// v11.12: números do Painel (tela e PDF). O funcionário também vê o Painel, só leitura e SEM dinheiro:
// o que é dinheiro (vendas, custos, margem, preço por kg) só aparece quando o dono passa { dono: true }.
import {
  calcularKPIs, filtrarPorAno, linhasPrevisao, listarCrias, listarNovilhas, analiseMachos, noPlantel, rotuloAno,
  indicePesos, ultimoPesoDaMatriz, mesCurto, formatarDataBR,
} from './logica.js';
import { boisDe, boiAtivo, naFazenda, ultimoPesoBoi } from './ficha.js';
import { pendenciasVacinas } from './manejo.js';
import { fmtBRL, fmtKg } from './util.js';

const eTouro = (t) => String(t.tipo || '').toLowerCase() !== 'boi';

// Quantos animais há na fazenda, por grupo (mesma regra da tela Rebanho) e o peso que já foi anotado.
export function composicaoRebanho(dados, crias) {
  const plantel = dados.matrizes.filter((m) => m.status !== 'Vendida' && m.status !== 'Morta');
  const vacas = plantel.filter((m) => m.categoria !== 'Novilha');
  const novilhas = plantel.filter((m) => m.categoria === 'Novilha');
  const bezerros = crias.filter(naFazenda);
  const bois = boisDe(dados).filter(boiAtivo);
  const touros = (dados.touros || []).filter(eTouro);
  const idx = indicePesos(dados.eventos);
  let kg = 0; let comPeso = 0;
  const soma = (p) => { const x = p && Number(p.peso); if (x > 0) { kg += x; comPeso += 1; } };
  vacas.concat(novilhas).forEach((m) => soma(ultimoPesoDaMatriz(idx, m)));
  bezerros.forEach((c) => soma(c.pesoAtual === null || c.pesoAtual === undefined ? null : { peso: c.pesoAtual }));
  bois.forEach((t) => soma(ultimoPesoBoi(dados, t)));
  const total = vacas.length + novilhas.length + bezerros.length + bois.length + touros.length;
  return {
    total, vacas: vacas.length, vacasCheias: vacas.filter((m) => m.status === 'Cheia').length, vacasVazias: vacas.filter((m) => m.status === 'Vazia').length,
    novilhas: novilhas.length, bezerros: bezerros.length, bezM: bezerros.filter((c) => c.sexo === 'Macho').length, bezF: bezerros.filter((c) => c.sexo === 'Fêmea').length,
    bois: bois.length, touros: touros.length, kg, comPeso, semPeso: Math.max(0, vacas.length + novilhas.length + bezerros.length + bois.length - comPeso),
  };
}

// Próximos partos (só vacas cheias com previsão) e quantos nascem em cada um dos próximos meses.
export function agendaPartos(dados, hoje, meses = 6) {
  const cheias = linhasPrevisao(dados.matrizes, dados.eventos, 'Cheia', hoje, '');
  const futuras = cheias.filter((l) => l.dias !== null && l.dias >= 0);
  let [a, m] = String(hoje).slice(0, 7).split('-').map(Number);
  const lista = [];
  for (let i = 0; i < meses; i += 1) { lista.push(`${a}-${String(m).padStart(2, '0')}`); m += 1; if (m > 12) { m = 1; a += 1; } }
  return {
    proximos: futuras.slice(0, 8).map((l) => ({ id: l.matriz.id, brinco: l.matriz.brinco, previsao: l.previsao, dias: l.dias, lote: l.matriz.lote || '' })),
    porMes: lista.map((ym) => [ym, futuras.filter((l) => l.previsao.startsWith(ym)).length]),
    depois: futuras.filter((l) => !lista.includes(l.previsao.slice(0, 7))).length,
    atrasadas: cheias.filter((l) => l.dias !== null && l.dias < 0).length,
    semPrevisao: cheias.filter((l) => l.dias === null).length,
    em7: futuras.filter((l) => l.dias <= 7).length,
    em30: futuras.filter((l) => l.dias <= 30).length,
    cheias: cheias.length,
  };
}

// Dinheiro das vendas do ano (só para o dono): animais vendidos, kg e preço médio por kg (só dos itens com peso e valor).
export function vendasDoAno(eventosAno) {
  const itens = eventosAno.filter((e) => e.tipo === 'vendaitem');
  let kg = 0; let kgComValor = 0; let valorComPeso = 0;
  itens.forEach((e) => {
    const p = Number(e.peso); const v = Number(e.valor);
    if (p > 0) { kg += p; if (v > 0) { kgComValor += p; valorComPeso += v; } }
  });
  return { n: itens.length, kg, precoKg: kgComValor > 0 ? valorComPeso / kgComValor : null };
}

export function resumoPainel(dados, ano, hoje) {
  const evsAno = filtrarPorAno(dados.eventos, ano);
  const k = calcularKPIs(dados.matrizes, evsAno);
  const crias = listarCrias(dados, hoje);
  const ativas = crias.filter((c) => c.ativa);
  const naFaz = crias.filter(naFazenda); // mesma regra da tela Rebanho (mamando ou desmamado, fora as novilhas): não conta cria antiga ainda "a confirmar"
  const rebanho = composicaoRebanho(dados, crias);
  const agenda = agendaPartos(dados, hoje);
  const machos = analiseMachos(crias, dados.config);
  const novilhas = listarNovilhas(dados, dados.config, hoje);
  const plantel = dados.matrizes.filter(noPlantel);
  const brincos = {};
  plantel.forEach((m) => { brincos[m.brinco] = (brincos[m.brinco] || 0) + 1; });
  let vacinas = 0;
  try { vacinas = pendenciasVacinas(dados, dados.config, hoje).filter((p) => p.nivel !== 'futura').length; } catch (e) { vacinas = 0; }

  const nascIncompletos = evsAno.filter((e) => e.tipo === 'nascimento' && (!e.matrizId || !e.sexo || !String(e.brincoBezerro ?? '').trim())).length;
  const semRacaLote = plantel.filter((m) => m.status !== 'Descarte' && (!m.raca || !m.lote)).length;
  const semPesoCrias = naFaz.filter((c) => c.pesoAtual === null).length;
  const orfas = ativas.filter((c) => c.orfa).length;
  const aConfirmar = crias.filter((c) => !c.novilha && c.situacao === 'confirmar').length;
  const duplicados = Object.values(brincos).filter((n) => n > 1).length;
  const rot = rotuloAno(ano);

  // O que precisa de atenção, do mais urgente para o menos: destino = tela para onde o toque leva
  const pendencias = [
    agenda.atrasadas > 0 && { id: 'atrasadas', rotulo: 'Previsões de parto já vencidas (conferir se pariram)', valor: agenda.atrasadas, destino: 'parto', cor: 'late' },
    vacinas > 0 && { id: 'vacinas', rotulo: 'Vacinas pendentes ou atrasadas', valor: vacinas, destino: 'manejo', cor: 'amber' },
    orfas > 0 && { id: 'orfas', rotulo: 'Crias órfãs (a mãe morreu) ainda mamando', valor: orfas, destino: 'crias', cor: 'amber' },
    aConfirmar > 0 && { id: 'confirmar', rotulo: 'Crias com a situação a confirmar', valor: aConfirmar, destino: 'rebanho', cor: 'amber' },
    agenda.semPrevisao > 0 && { id: 'semPrev', rotulo: 'Cheias sem previsão calculada', valor: agenda.semPrevisao, destino: 'parto' },
    nascIncompletos > 0 && { id: 'incompletos', rotulo: `Nascimentos de ${rot} com mãe, sexo ou brinco faltando (corrigir em Lançar)`, valor: nascIncompletos, destino: 'lancar' },
    semPesoCrias > 0 && { id: 'semPeso', rotulo: 'Bezerros(as) na fazenda ainda sem nenhuma pesagem', valor: semPesoCrias, destino: 'crias' },
    semRacaLote > 0 && { id: 'semRacaLote', rotulo: 'Matrizes sem raça ou lote no cadastro', valor: semRacaLote, destino: 'rebanho' },
    duplicados > 0 && { id: 'duplicados', rotulo: 'Brincos repetidos no cadastro', valor: duplicados, destino: null, cor: 'late' },
  ].filter(Boolean);

  const porMesNasc = {};
  evsAno.filter((e) => e.tipo === 'nascimento' && e.data).forEach((e) => { const kk = e.data.slice(0, 7); porMesNasc[kk] = (porMesNasc[kk] || 0) + 1; });
  return {
    ano, rot, hoje, k, evsAno, rebanho, agenda, pendencias,
    crias: {
      ativas: naFaz.length, machos: naFaz.filter((c) => c.sexo === 'Macho').length, femeas: naFaz.filter((c) => c.sexo === 'Fêmea').length,
      semPeso: semPesoCrias, orfas, prontos: machos.prontos, cfgMachos: machos.cfg, novilhasAptas: novilhas.filter((n) => n.apta).length, novilhasTotal: novilhas.length,
    },
    nascPorMes: Object.entries(porMesNasc).sort().slice(-12),
    vendas: vendasDoAno(evsAno),
  };
}

const pct = (n, t) => (t ? `${((n / t) * 100).toFixed(0)}%` : '0%');

// PDF do Painel (retrato). Funcionário: sem a seção de dinheiro. Dono: com ela.
export function relatorioPainel(r, { dono = false } = {}) {
  const { rebanho: b, agenda: a, k, crias: c } = r;
  const ativos = k.cheias + k.vazias;
  const secoes = [
    {
      titulo: 'Rebanho hoje',
      colunas: [{ k: 'grupo', label: 'Grupo' }, { k: 'qtd', label: 'Quantidade', align: 'right', mono: true }, { k: 'det', label: 'Detalhe', quebra: true }],
      linhas: [
        { grupo: 'Vacas', qtd: b.vacas, det: `${b.vacasCheias} cheias · ${b.vacasVazias} vazias` },
        { grupo: 'Novilhas', qtd: b.novilhas, det: '' },
        { grupo: 'Bezerros(as) na fazenda', qtd: b.bezerros, det: `${b.bezM} machos · ${b.bezF} fêmeas` },
        { grupo: 'Bois', qtd: b.bois, det: '' },
        { grupo: 'Touros / sêmen', qtd: b.touros, det: '' },
        { grupo: 'Total', qtd: b.total, det: b.comPeso ? `${fmtKg(b.kg)} anotados em ${b.comPeso} animais com peso` : '' },
      ],
    },
    {
      titulo: `Matrizes (${k.total})`,
      colunas: [{ k: 'situ', label: 'Situação' }, { k: 'qtd', label: 'Quantidade', align: 'right', mono: true }, { k: 'pc', label: '% das ativas', align: 'right', mono: true }],
      linhas: [
        { situ: 'Cheias', qtd: k.cheias, pc: pct(k.cheias, ativos) }, { situ: 'Vazias', qtd: k.vazias, pc: pct(k.vazias, ativos) },
        { situ: 'Descarte', qtd: k.descartes, pc: '' }, { situ: 'Novilhas em recria', qtd: k.emRecria, pc: '' },
      ],
    },
    {
      titulo: 'Próximos partos',
      nota: a.proximos.length ? `${a.em7} nos próximos 7 dias · ${a.em30} nos próximos 30 dias` : 'Nenhuma cheia com previsão daqui para frente.',
      colunas: [{ k: 'brinco', label: 'Brinco', mono: true, largura: 20 }, { k: 'lote', label: 'Lote' }, { k: 'prev', label: 'Previsão', mono: true }, { k: 'dias', label: 'Falta', align: 'right', mono: true }],
      linhas: a.proximos.map((p) => ({ brinco: p.brinco, lote: p.lote, prev: formatarDataBR(p.previsao), dias: p.dias === 0 ? 'hoje' : `${p.dias} dias` })),
    },
    {
      titulo: 'Partos previstos por mês',
      colunas: [{ k: 'mes', label: 'Mês' }, { k: 'qtd', label: 'Partos', align: 'right', mono: true }],
      linhas: a.porMes.map(([ym, n]) => ({ mes: mesCurto(ym), qtd: n })).concat(a.depois ? [{ mes: 'Depois disso', qtd: a.depois }] : []),
    },
    {
      titulo: `Crias e novilhas`,
      colunas: [{ k: 'item', label: 'Indicador' }, { k: 'qtd', label: 'Valor', align: 'right', mono: true }, { k: 'det', label: 'Detalhe', quebra: true }],
      linhas: [
        { item: 'Bezerros(as) na fazenda', qtd: c.ativas, det: `${c.machos} machos · ${c.femeas} fêmeas` },
        { item: c.cfgMachos.metaPesoMacho ? `Machos com ${c.cfgMachos.metaPesoMacho} kg ou mais` : 'Machos no peso alvo', qtd: c.cfgMachos.metaPesoMacho ? c.prontos : '—', det: c.cfgMachos.metaQtdMacho ? `meta ${c.cfgMachos.metaQtdMacho}` : '' },
        { item: 'Novilhas aptas', qtd: c.novilhasAptas, det: c.novilhasTotal ? `de ${c.novilhasTotal} no lote` : '' },
        { item: 'Bezerros(as) sem pesagem', qtd: c.semPeso, det: '' },
      ],
    },
    {
      titulo: `Movimento de ${r.rot}`,
      colunas: [{ k: 'item', label: 'Indicador' }, { k: 'qtd', label: 'Valor', align: 'right', mono: true }, { k: 'det', label: 'Detalhe', quebra: true }],
      linhas: [
        { item: 'Nascimentos', qtd: k.nascimentos + k.natimortos, det: `${k.machos} machos · ${k.femeas} fêmeas` },
        { item: 'IATF / coberturas', qtd: k.iatfs, det: '' },
        { item: 'Toques', qtd: k.diagnosticos, det: k.diagnosticos ? `${k.taxaPrenhez.toFixed(0)}% prenhes` : '' },
        { item: 'Desmamas', qtd: k.desmamas, det: k.desmamas ? `peso médio ${k.pesoMedioDesmama.toFixed(0)} kg` : '' },
        { item: 'Mortes', qtd: k.mortes, det: k.mortes ? `${k.mortesCrias} crias · ${k.mortes - k.mortesCrias} outros` : '' },
        { item: 'Perda ao nascer (natimortos)', qtd: k.natimortos, det: `${k.taxaPerda.toFixed(0)}%` },
      ],
    },
    {
      titulo: 'A conferir',
      nota: r.pendencias.length ? '' : 'Nada pendente. Tudo em ordem.',
      colunas: [{ k: 'item', label: 'O que', quebra: true }, { k: 'qtd', label: 'Quantos', align: 'right', mono: true }],
      linhas: r.pendencias.map((p) => ({ item: p.rotulo, qtd: p.valor })),
    },
  ];
  if (dono) {
    secoes.push({
      titulo: `Dinheiro de ${r.rot}`,
      colunas: [{ k: 'item', label: 'Indicador' }, { k: 'valor', label: 'Valor', align: 'right', mono: true }, { k: 'det', label: 'Detalhe', quebra: true }],
      linhas: [
        { item: 'Vendas', valor: fmtBRL(k.receitaTotal), det: r.vendas.n ? `${r.vendas.n} animais${r.vendas.kg ? ` · ${fmtKg(r.vendas.kg)}` : ''}` : '' },
        { item: 'Preço médio por kg', valor: r.vendas.precoKg ? fmtBRL(r.vendas.precoKg) : '—', det: '' },
        { item: 'Custos', valor: fmtBRL(k.custoTotal), det: 'IATF, toque, insumo e frete' },
        { item: 'Custo por bezerro', valor: fmtBRL(k.custoPorBezerro), det: '' },
        { item: 'Margem', valor: fmtBRL(k.margem), det: '' },
      ],
    });
  }
  return {
    titulo: 'Painel da fazenda',
    subtitulo: `Fazenda Ibiraçu · ${r.rot} · situação em ${formatarDataBR(r.hoje)}${dono ? '' : ' · versão do funcionário'}`,
    resumo: [
      { rotulo: 'Animais na fazenda', valor: b.total }, { rotulo: 'Matrizes', valor: k.total }, { rotulo: 'Cheias', valor: k.cheias }, { rotulo: 'Vazias', valor: k.vazias },
      { rotulo: 'Partos em 30 dias', valor: a.em30 }, { rotulo: 'A conferir', valor: r.pendencias.length },
    ],
    secoes,
  };
}
