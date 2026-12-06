// v11.14: tratamento detalhado do toque. Pega as marcações (cheia, vazia, descarte, ausente; apta ou não nas novilhas e vazias; dias de
// prenhez; observação) e separa cada animal no seu destino:
//   cheia (com previsão de parto) · inseminação (novilhas aptas + vacas paridas depois da retirada dos touros) · indução (novilhas fracas)
//   · vazia que já estava com touro (decidir) · descarte · sem avaliação · não passou no toque
// e lista, animal por animal, tudo que precisa de análise. NÃO muda lote nenhum e NÃO grava nada: só lê e classifica.
// As regras vêm de regrasToque.js (ajustáveis pelo dono).
import {
  addDias, diasEntre, formatarDataBR, todayISO, ultimoPartoDe, PERIODO_GESTACAO_DIAS, previsaoPartoInfo, idadeMesesDias,
} from './logica.js';
import { elegiveisToque, partosDe, origemDaPrenhez, listarToques } from './manejo.js';
import { inducoesDe, indiceRebanho } from './ficha.js';
import { vistoNoCurral, textoVisto, INICIO_CONFERENCIA } from './conferencia.js';
import { lerRegras, achaPalavra } from './regrasToque.js';

const ordemBrinco = (a, b) => String(a).localeCompare(String(b), 'pt-BR', { numeric: true });
const br = (d) => (d ? formatarDataBR(d) : '');
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const rotuloMes = (iso) => (iso ? `${MESES[parseInt(iso.slice(5, 7), 10) - 1]}/${iso.slice(2, 4)}` : '');
const nDias = (n) => `${n} ${Math.abs(n) === 1 ? 'dia' : 'dias'}`;

export const GRUPOS = {
  cheia: 'Cheia',
  inseminacao: 'Lote de inseminação',
  naoApta: 'Não apta (reavaliar)',
  inducao: 'Indução (novilha fraca)',
  vaziaExposta: 'Vazia que já estava com o touro',
  semAvaliacao: 'Novilha sem avaliação de aptidão',
  descarte: 'Descarte',
  ausente: 'Não passou no toque',
  segurado: 'Aguardando sua confirmação',
};

// Marcações de um toque já gravado (diagnósticos com o mesmo toqueId)
export function marcasDoToque(dados, toqueId) {
  return dados.eventos.filter((e) => e.tipo === 'diagnostico' && e.toqueId === toqueId).map((e) => ({
    matrizId: e.matrizId, resultado: e.resultado === 'Prenhe' ? 'Cheia' : e.resultado, dg: e.dg, apta: e.apta || '', observacoes: e.observacoes || '', motivo: e.motivo || '',
  }));
}
export const ultimoToqueId = (dados) => { const t = listarToques(dados)[0]; return t ? t.id : ''; };

function alertar(lista, row, nivel, assunto, detalhe) {
  const a = { nivel, brinco: row.brinco, categoria: row.categoria, lote: row.lote, assunto, detalhe, matrizId: row.m ? row.m.id : '' };
  row.alertas.push(a); lista.push(a);
}

// toque: { data, marcas: [{ matrizId, resultado: Cheia|Vazia|Descarte|Ausente, dg, apta: Sim|Não|'', observacoes, motivo }] }
// opc: { hoje, regras, ix }
export function tratarToque(dados, toque, opc) {
  const op = opc || {};
  const hoje = op.hoje || todayISO();
  const R = op.regras || lerRegras(dados.config);
  const ix = op.ix || indiceRebanho(dados, hoje);
  const data = toque.data || hoje;
  const marcas = (toque.marcas || []).filter((x) => x && x.matrizId);
  const marcaPor = new Map(marcas.filter((x) => x.resultado && x.resultado !== 'Ausente').map((x) => [x.matrizId, x]));
  const temToque = marcaPor.size > 0;
  const seguradosMap = new Map((toque.segurados || []).filter((x) => x && x.matrizId).map((x) => [x.matrizId, x]));
  const naFolha = toque.naFolha instanceof Set ? toque.naFolha : null;
  const eleg = elegiveisToque(dados);
  const matPorId = new Map(dados.matrizes.map((m) => [m.id, m]));
  const alertas = [];
  const linhas = [];

  const dadosAntes = { ...dados, eventos: dados.eventos.filter((e) => !e.data || e.data < data) };
  const brincosRepetidos = new Map();
  eleg.forEach((m) => brincosRepetidos.set(String(m.brinco), (brincosRepetidos.get(String(m.brinco)) || 0) + 1));

  const novaLinha = (m, mk) => {
    const partoHoje = ultimoPartoDe(m.id, dados.eventos);
    const partoNoToque = ultimoPartoDe(m.id, dadosAntes.eventos.concat(dados.eventos.filter((e) => e.data === data)));
    const partos = partosDe(m, dados.eventos);
    const cria = ix.criaDaMatriz.get(m.id);
    const nasc = m.dataNascimento || (cria && cria.nascData) || '';
    const u = ix.ultimoPesoMatriz ? ix.ultimoPesoMatriz(m) : ix.ultimoPeso(m.brinco);
    const inds = inducoesDe(dados, m.id);
    return {
      m, brinco: String(m.brinco), categoria: m.categoria || '', lote: m.lote || '', statusCadastro: m.status, partos,
      ultimoParto: partoHoje, diasParida: partoHoje ? diasEntre(partoHoje, hoje) : null, partoNoToque,
      resultado: mk ? mk.resultado : '', dg: mk ? mk.dg : '', apta: mk ? mk.apta || '' : '', obs: mk ? String(mk.observacoes || '').trim() : '', motivo: mk ? mk.motivo || '' : '',
      grupo: '', detalhe: '', origem: '', concepcao: '', previsao: '', diasAteParto: null, mesParto: '', aptaEm: '', diasParaApta: null,
      peso: u && u.peso ? u.peso : null, pesoData: u && u.data ? u.data : '', nasc, idade: nasc ? idadeMesesDias(nasc, hoje) : null,
      induzidaEm: inds.length ? inds[inds.length - 1].data : '', alertas: [],
    };
  };

  // ---------- quem foi avaliado
  marcaPor.forEach((mk, id) => {
    const m = matPorId.get(id);
    if (!m) { alertas.push({ nivel: 'alta', brinco: '?', categoria: '', lote: '', assunto: 'Animal do toque não está no cadastro', detalhe: `id ${id}`, matrizId: id }); return; }
    const L = novaLinha(m, mk);
    linhas.push(L);
    const novilha = m.categoria === 'Novilha' && L.partos === 0;
    const fraca = achaPalavra(L.obs, R.palavrasFraca);
    const sugDescarte = achaPalavra(L.obs, R.palavrasDescarte);
    if (L.resultado === 'Cheia') {
      L.grupo = 'cheia';
      const dgN = parseInt(L.dg, 10);
      if (!Number.isFinite(dgN)) { alertar(alertas, L, 'alta', 'Cheia sem dias de prenhez', 'Sem os dias não dá para calcular a previsão de parto.'); L.detalhe = 'sem dias de prenhez'; }
      else {
        L.concepcao = addDias(data, -dgN); L.previsao = addDias(L.concepcao, PERIODO_GESTACAO_DIAS);
        L.diasAteParto = diasEntre(hoje, L.previsao); L.mesParto = L.previsao.slice(0, 7);
        if (dgN > R.diasPrenhezMax) alertar(alertas, L, 'alta', 'Dias de prenhez acima do limite', `${dgN} dias (limite ${R.diasPrenhezMax}). Confira a anotação.`);
        else if (dgN < R.diasPrenhezMin) alertar(alertas, L, 'media', 'Poucos dias de prenhez', `${dgN} dias. Confira se não foi anotado em meses.`);
        if (L.partoNoToque && L.concepcao <= L.partoNoToque) alertar(alertas, L, 'alta', 'Prenhez não bate com o último parto', `Concepção calculada em ${br(L.concepcao)}, antes do parto de ${br(L.partoNoToque)}.`);
        else if (L.partoNoToque && diasEntre(L.partoNoToque, L.concepcao) < 20) alertar(alertas, L, 'media', 'Concepção muito perto do parto', `Só ${nDias(diasEntre(L.partoNoToque, L.concepcao))} depois do parto de ${br(L.partoNoToque)}.`);
        const ori = origemDaPrenhez(dadosAntes, m.id, L.concepcao);
        if (ori) L.origem = ori.rotulo;
        else if (L.concepcao <= R.retiradaTouros) L.origem = `Monta natural (touros no pasto até ${br(R.retiradaTouros)})`;
        else { L.origem = 'Sem IATF nem monta registrada'; alertar(alertas, L, 'media', 'Concepção depois da retirada dos touros', `Concepção calculada em ${br(L.concepcao)} (touros saíram em ${br(R.retiradaTouros)}) e não há IATF registrada. Confira os dias.`); }
        const ant = previsaoPartoInfo(m.id, dadosAntes.eventos);
        if (ant && ant.origem === 'iatf' && ant.data && L.origem && !/IATF/.test(L.origem)) L.iatfNaoPegou = ant.base;
        if (ant && ant.origem === 'toque' && ant.data && Math.abs(diasEntre(ant.data, L.previsao)) > 20) alertar(alertas, L, 'media', 'Previsão mudou em relação ao toque anterior', `Era ${br(ant.data)}, agora ${br(L.previsao)} (${nDias(Math.abs(diasEntre(ant.data, L.previsao)))} de diferença).`);
        L.detalhe = `${dgN} dias de prenhez`;
      }
      if (L.diasParida !== null && L.diasParida < 20 && L.ultimoParto > data) alertar(alertas, L, 'alta', 'Parto lançado depois do toque', `Parto em ${br(L.ultimoParto)}, depois do toque que a marcou cheia.`);
      if (fraca) alertar(alertas, L, 'info', 'Observação diz fraca', `"${L.obs}"`);
    } else if (L.resultado === 'Descarte') {
      L.grupo = 'descarte'; L.detalhe = L.motivo || 'descarte no toque';
      if (L.diasParida !== null && L.diasParida < 120) alertar(alertas, L, 'info', 'Descarte de vaca parida recentemente', `Parto em ${br(L.ultimoParto)}; veja se a cria ao pé vai junto.`);
    } else { // Vazia
      const prevAnt = previsaoPartoInfo(m.id, dadosAntes.eventos);
      if (prevAnt && prevAnt.data && prevAnt.data >= addDias(data, -30)) {
        if (prevAnt.origem === 'toque') alertar(alertas, L, 'alta', 'Estava cheia e deu vazia', `Prenhez confirmada em toque (previsão ${br(prevAnt.data)}). Perda de prenhez ou erro de anotação?`);
        else if (prevAnt.origem === 'iatf') { L.iatfSemPrenhez = prevAnt.base; alertar(alertas, L, 'info', 'IATF sem prenhez confirmada', `A IATF de ${br(prevAnt.base)} (previsão ${br(prevAnt.data)}) não se confirmou: vazia no toque.`); }
      }
      if (novilha) {
        if (fraca || L.apta === 'Não') {
          L.grupo = 'inducao'; L.detalhe = fraca ? `observação: "${L.obs}"` : 'marcada não apta';
          if (L.apta === 'Sim' && fraca) alertar(alertas, L, 'media', 'Marcada apta, mas a observação diz fraca', `"${L.obs}". Coloquei na indução; confirme.`);
          if (L.induzidaEm) alertar(alertas, L, 'media', 'Já foi induzida e continua fraca', `Indução anterior em ${br(L.induzidaEm)}.`);
          if (L.peso === null) alertar(alertas, L, 'info', 'Novilha sem peso registrado', 'Pese antes da indução para acompanhar.');
        } else if (L.apta === 'Sim') { L.grupo = 'inseminacao'; L.origem = 'Novilha apta'; L.detalhe = 'novilha apta'; L.aptaEm = data; L.diasParaApta = 0; }
        else { L.grupo = 'semAvaliacao'; L.detalhe = 'sem Apta/Não apta'; alertar(alertas, L, 'media', 'Novilha vazia sem avaliação de aptidão', 'Marque Apta ou Não apta para ela entrar no lote certo.'); }
        if (L.idade && L.idade.meses >= R.idadeNovilhaVelhaMeses) alertar(alertas, L, 'media', 'Novilha velha sem parir', `${L.idade.texto} e nunca pariu. Avaliar descarte.`);
      } else {
        const pariuDepois = L.ultimoParto && L.ultimoParto > R.retiradaTouros;
        if (pariuDepois && L.apta !== 'Não' && !fraca) {
          L.grupo = 'inseminacao'; L.origem = `Parida em ${br(L.ultimoParto)} (depois da retirada dos touros)`;
          L.aptaEm = addDias(L.ultimoParto, R.diasMinPosParto); L.diasParaApta = Math.max(0, diasEntre(hoje, L.aptaEm)); L.detalhe = L.diasParaApta ? `apta em ${br(L.aptaEm)}` : 'apta agora';
        } else if (pariuDepois) {
          L.grupo = 'naoApta'; L.detalhe = fraca ? `observação: "${L.obs}"` : 'parida depois da retirada e marcada não apta';
          L.aptaEm = addDias(L.ultimoParto, R.diasMinPosParto);
          alertar(alertas, L, 'media', 'Parida após a retirada dos touros mas não apta', `${fraca ? `Observação "${L.obs}". ` : ''}Reavaliar antes da inseminação.`);
        } else {
          L.grupo = 'vaziaExposta';
          L.detalhe = L.ultimoParto ? `último parto ${br(L.ultimoParto)} (${nDias(diasEntre(L.ultimoParto, data))} antes do toque)` : 'sem parto registrado';
          alertar(alertas, L, 'media', 'Vazia mesmo exposta aos touros', `${L.ultimoParto ? `Último parto em ${br(L.ultimoParto)}` : 'Sem parto registrado'}${L.apta ? `, marcada ${L.apta === 'Sim' ? 'apta' : 'não apta'}` : ''}. Decidir: repasse/IATF ou descarte.`);
        }
        if (L.partos === 0 && L.categoria !== 'Novilha') alertar(alertas, L, 'media', 'Vaca que nunca pariu', `Categoria ${L.categoria || 'sem categoria'} sem nenhum parto registrado.`);
      }
      if (sugDescarte) alertar(alertas, L, 'media', 'Observação sugere descarte', `"${L.obs}" (palavra: ${sugDescarte}).`);
    }
    if (L.categoria === 'Novilha' && L.partos > 0) alertar(alertas, L, 'media', 'Categoria desatualizada', 'Está como Novilha mas já tem parto registrado.');
    if ((brincosRepetidos.get(L.brinco) || 0) > 1) alertar(alertas, L, 'info', 'Brinco repetido no cadastro', 'Existe mais de um animal ativo com este número (vaca e novilha). Conferi pelo cadastro, não pelo número.');
  });

  // ---------- paridas depois da retirada dos touros que não foram avaliadas no toque (entram no lote de inseminação do mesmo jeito)
  const jaNaLista = new Set(linhas.map((l) => l.m.id));
  eleg.forEach((m) => {
    if (jaNaLista.has(m.id) || seguradosMap.has(m.id)) return;
    const novilha = m.categoria === 'Novilha' && partosDe(m, dados.eventos) === 0;
    const parto = ultimoPartoDe(m.id, dados.eventos);
    if (novilha || !parto || parto <= R.retiradaTouros || m.status === 'Cheia' || m.status === 'Descarte') return;
    const L = novaLinha(m, null);
    L.grupo = 'inseminacao'; L.origem = `Parida em ${br(parto)} (depois da retirada dos touros)`; L.semToque = true;
    L.aptaEm = addDias(parto, R.diasMinPosParto); L.diasParaApta = Math.max(0, diasEntre(hoje, L.aptaEm)); L.detalhe = L.diasParaApta ? `apta em ${br(L.aptaEm)}` : 'apta agora';
    if (temToque) alertar(alertas, L, 'media', 'Parida após a retirada, não passou no toque', 'Entra no lote de inseminação, mas a aptidão não foi avaliada.');
    linhas.push(L);
  });

  // ---------- lidos da folha mas segurados (dias ilegíveis, descarte, ...): esperam a decisão do dono
  const segurados = [];
  seguradosMap.forEach((sg, id) => {
    const m = matPorId.get(id); if (!m) return;
    const L = novaLinha(m, sg.marca || null); L.grupo = 'segurado'; L.detalhe = sg.motivo || 'aguardando confirmação';
    alertar(alertas, L, 'alta', 'Aguardando sua confirmação', sg.motivo || 'Leitura da folha com dúvida.');
    segurados.push(L);
  });

  // ---------- quem não passou no toque
  const ausentes = [];
  if (temToque) {
    eleg.filter((m) => !marcaPor.has(m.id) && !seguradosMap.has(m.id) && !(m.dataBaixa && m.dataBaixa < data)).forEach((m) => {
      const L = novaLinha(m, null); L.grupo = 'ausente'; L.naFolha = naFolha ? naFolha.has(m.id) : null;
      const v = vistoNoCurral(ix, `m:${m.id}`).ultimo;
      L.visto = v ? textoVisto(v) : ''; L.vistoData = v ? v.data : '';
      const p = m.status === 'Cheia' ? previsaoPartoInfo(m.id, dados.eventos) : null;
      L.previsao = p && p.data ? p.data : '';
      L.detalhe = v ? `visto no curral em ${textoVisto(v)}` : `nenhum manejo desde ${br(INICIO_CONFERENCIA)}`;
      if (naFolha && !L.naFolha) L.detalhe = `não estava na folha impressa · ${L.detalhe}`;
      if (m.status === 'Cheia') alertar(alertas, L, 'media', 'Cheia no cadastro e não passou no toque', `Previsão ${L.previsao ? br(L.previsao) : 'sem data'}. Vale conferir se ainda está na fazenda.`);
      else if (!v) alertar(alertas, L, 'media', 'Não passou no toque nem em manejo algum', `Nenhuma passagem no curral desde ${br(INICIO_CONFERENCIA)}.`);
      ausentes.push(L);
    });
  }

  const dos = (g) => linhas.filter((l) => l.grupo === g).sort((a, b) => ordemBrinco(a.brinco, b.brinco));
  const por = (g) => (g === 'ausente' ? ausentes.slice().sort((a, b) => ordemBrinco(a.brinco, b.brinco)) : g === 'segurado' ? segurados.slice().sort((a, b) => ordemBrinco(a.brinco, b.brinco)) : dos(g));
  const cheias = dos('cheia').sort((a, b) => (a.previsao || '9999').localeCompare(b.previsao || '9999') || ordemBrinco(a.brinco, b.brinco));
  const insem = dos('inseminacao');
  const porMes = new Map();
  cheias.filter((l) => l.mesParto).forEach((l) => porMes.set(l.mesParto, (porMes.get(l.mesParto) || 0) + 1));
  const ordemNivel = { alta: 0, media: 1, info: 2 };
  alertas.sort((a, b) => ordemNivel[a.nivel] - ordemNivel[b.nivel] || ordemBrinco(a.brinco, b.brinco));
  const avaliadasPrenhez = linhas.filter((l) => l.resultado === 'Cheia' || l.resultado === 'Vazia');
  const nCheias = cheias.length; const nVaz = linhas.filter((l) => l.resultado === 'Vazia').length;
  return {
    data, hoje, regras: R, temToque, linhas, ausentes, alertas, semCadastro: toque.semCadastro || [],
    grupos: { cheia: cheias, inseminacao: insem, naoApta: dos('naoApta'), inducao: dos('inducao'), vaziaExposta: dos('vaziaExposta'), semAvaliacao: dos('semAvaliacao'), descarte: dos('descarte'), segurado: por('segurado'), ausente: por('ausente') },
    porMes: [...porMes.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([mes, n]) => ({ mes, rotulo: rotuloMes(`${mes}-01`), n })),
    kpis: {
      elegiveis: eleg.length, avaliadas: marcaPor.size, cheias: nCheias, vazias: nVaz, descartes: dos('descarte').length,
      taxaPrenhez: nCheias + nVaz ? Math.round((nCheias / (nCheias + nVaz)) * 100) : null,
      inseminacao: insem.length, novilhasAptas: insem.filter((l) => l.origem === 'Novilha apta').length, paridasAposRetirada: insem.filter((l) => l.origem !== 'Novilha apta').length,
      aptasAgora: insem.filter((l) => l.diasParaApta === 0).length, inducao: dos('inducao').length, vaziaExposta: dos('vaziaExposta').length, naoApta: dos('naoApta').length,
      semAvaliacao: dos('semAvaliacao').length, ausentes: ausentes.length, segurados: segurados.length, alertasAltos: alertas.filter((a) => a.nivel === 'alta').length, alertas: alertas.length,
      janelaInducaoAte: addDias(data, R.diasInducao), avaliadasPrenhez: avaliadasPrenhez.length,
    },
  };
}

// ---------------------------------------------------------------- relatórios (mesmo formato dos outros: titulo, resumo, secoes)
const col = (pares) => pares.map(([k, label, extra]) => ({ k, label, ...(extra || {}) }));
const atencaoDe = (l) => l.alertas.map((a) => a.assunto).join(' · ');
const idadeTxt = (l) => (l.idade ? l.idade.texto : '');
const pesoTxt = (l) => (l.peso ? `${l.peso} kg${l.pesoData ? ` (${br(l.pesoData)})` : ''}` : '');
const linhaBasica = (l) => ({ brinco: l.brinco, categoria: l.categoria, lote: l.lote, atencao: atencaoDe(l) });

export function relatorioAptas(tr) {
  const R = tr.regras; const k = tr.kpis;
  const novilhas = tr.grupos.inseminacao.filter((l) => l.origem === 'Novilha apta');
  const vacas = tr.grupos.inseminacao.filter((l) => l.origem !== 'Novilha apta').sort((a, b) => (a.aptaEm || '').localeCompare(b.aptaEm || '') || ordemBrinco(a.brinco, b.brinco));
  return {
    titulo: tr.temToque ? `Aptas à inseminação (toque de ${br(tr.data)})` : 'Aptas à inseminação (rebanho de hoje, sem toque)',
    resumo: [
      { rotulo: 'No lote de inseminação', valor: k.inseminacao }, { rotulo: 'Novilhas aptas', valor: k.novilhasAptas },
      { rotulo: `Vacas paridas após ${br(R.retiradaTouros)}`, valor: k.paridasAposRetirada }, { rotulo: 'Aptas agora', valor: k.aptasAgora },
      { rotulo: 'Em indução (ainda não entram)', valor: k.inducao }, { rotulo: 'Não aptas', valor: k.naoApta },
    ],
    secoes: [
      { titulo: 'Novilhas aptas', nota: 'Novilhas marcadas Apta no toque. Entram no lote de inseminação junto com as vacas abaixo.', colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['peso', 'Último peso'], ['idade', 'Idade'], ['obs', 'Observação do toque'], ['atencao', 'Atenção']]), linhas: novilhas.map((l) => ({ ...linhaBasica(l), peso: pesoTxt(l), idade: idadeTxt(l), obs: l.obs })) },
      { titulo: `Vacas paridas depois de ${br(R.retiradaTouros)} (ordem da data em que ficam aptas)`, nota: `Apta = parida há pelo menos ${R.diasMinPosParto} dias (regra ajustável). Quem ainda não completou os dias espera o ciclo.`, colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['parto', 'Último parto', { mono: true }], ['dias', 'Dias de parida', { align: 'right' }], ['aptaEm', 'Apta em', { mono: true }], ['faltam', 'Faltam', { align: 'right' }], ['toque', 'No toque'], ['atencao', 'Atenção']]), linhas: vacas.map((l) => ({ ...linhaBasica(l), parto: br(l.ultimoParto), dias: l.diasParida, aptaEm: br(l.aptaEm), faltam: l.diasParaApta === 0 ? 'apta' : l.diasParaApta, toque: l.semToque ? 'não passou' : l.resultado || '' })) },
    ],
  };
}

export function relatorioCheiasPrevisao(tr, dados, hoje) {
  const cheias = tr.grupos.cheia;
  const no = new Set(cheias.map((l) => l.m.id));
  const antigas = tr.ausentes.filter((l) => l.statusCadastro === 'Cheia' && !no.has(l.m.id));
  const linhaC = (l, fonte) => ({ ...linhaBasica(l), dg: l.dg === '' || l.dg === undefined ? '' : l.dg, concepcao: br(l.concepcao), previsao: br(l.previsao), dias: l.diasAteParto, origem: l.origem, fonte });
  return {
    titulo: tr.temToque ? `Vacas cheias com previsão de parto (toque de ${br(tr.data)})` : 'Vacas cheias com previsão de parto',
    resumo: [{ rotulo: 'Cheias no toque', valor: cheias.length }, { rotulo: 'Cheias do cadastro fora do toque', valor: antigas.length }, { rotulo: 'Taxa de prenhez', valor: tr.kpis.taxaPrenhez === null ? '—' : `${tr.kpis.taxaPrenhez}%` },
      { rotulo: 'Primeiro parto previsto', valor: cheias.length ? br(cheias[0].previsao) : '—' }, { rotulo: 'Último parto previsto', valor: cheias.length ? br(cheias[cheias.length - 1].previsao) : '—' }],
    secoes: [
      { titulo: 'Partos previstos por mês', colunas: col([['mes', 'Mês'], ['n', 'Partos previstos', { align: 'right' }]]), linhas: tr.porMes.map((x) => ({ mes: x.rotulo, n: x.n })) },
      { titulo: `Cheias avaliadas no toque (ordem da previsão de parto)`, nota: `Previsão = data do toque, menos os dias de prenhez, mais ${PERIODO_GESTACAO_DIAS} dias.`, colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['dg', 'Dias de prenhez', { align: 'right' }], ['concepcao', 'Concepção', { mono: true }], ['previsao', 'Previsão de parto', { mono: true }], ['dias', 'Dias até o parto', { align: 'right' }], ['origem', 'Origem'], ['atencao', 'Atenção']]), linhas: cheias.map((l) => linhaC(l, 'toque')) },
      { titulo: 'Cheias do cadastro que não passaram no toque', nota: 'Continuam Cheias no cadastro com a previsão anterior. Precisam ser conferidas no curral.', colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['previsao', 'Previsão anterior', { mono: true }], ['visto', 'Visto no curral'], ['atencao', 'Atenção']]), linhas: antigas.map((l) => ({ ...linhaBasica(l), previsao: br(l.previsao), visto: l.visto || 'nenhum manejo desde 01/10/26' })) },
    ],
  };
}

export function relatorioInducao(tr) {
  const R = tr.regras; const l0 = tr.grupos.inducao;
  return {
    titulo: `Novilhas para indução (toque de ${br(tr.data)})`,
    resumo: [{ rotulo: 'Novilhas para induzir', valor: l0.length }, { rotulo: 'Janela de indução até', valor: br(tr.kpis.janelaInducaoAte) }, { rotulo: 'Já induzidas antes', valor: l0.filter((l) => l.induzidaEm).length }, { rotulo: 'Sem peso registrado', valor: l0.filter((l) => l.peso === null).length }],
    secoes: [{ titulo: 'Lista para a indução (ordem do brinco)', nota: `Protocolo da fazenda: D0 implante de progesterona, D12 retirada com cipionato e avaliação no toque. Janela de ${R.diasInducao} dias a partir do toque. Ao ciclar, a novilha entra no lote de inseminação.`, colunas: col([['brinco', 'Brinco', { mono: true }], ['lote', 'Lote'], ['peso', 'Último peso'], ['idade', 'Idade'], ['induzida', 'Induzida antes'], ['motivo', 'Por que entrou'], ['atencao', 'Atenção']]), linhas: l0.map((l) => ({ brinco: l.brinco, lote: l.lote, peso: pesoTxt(l), idade: idadeTxt(l), induzida: br(l.induzidaEm), motivo: l.detalhe, atencao: atencaoDe(l) })) }],
  };
}

export function relatorioAusentesToque(tr) {
  const por = (c) => tr.ausentes.filter((l) => c(l));
  const cat = (n) => tr.ausentes.filter((l) => l.categoria === n).length;
  return {
    titulo: `Animais que não passaram no toque de ${br(tr.data)}`,
    resumo: [{ rotulo: 'Não passaram', valor: tr.ausentes.length }, { rotulo: 'Vacas e primíparas', valor: tr.ausentes.filter((l) => l.categoria !== 'Novilha').length }, { rotulo: 'Novilhas', valor: cat('Novilha') }, { rotulo: 'Cheias no cadastro', valor: por((l) => l.statusCadastro === 'Cheia').length }, { rotulo: 'Sem nenhum manejo desde 01/10', valor: por((l) => !l.visto).length }],
    secoes: [{ titulo: 'Lista (ordem do brinco)', nota: 'Elegíveis do toque (matrizes e novilhas ativas) sem marcação. "Visto no curral" mostra a última passagem em qualquer manejo, toque, IATF ou pesagem desde 01/10/26. Ausência não prova venda ou morte.', colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['status', 'Situação no cadastro'], ['parto', 'Último parto', { mono: true }], ['previsao', 'Previsão de parto', { mono: true }], ['folha', 'Na folha'], ['visto', 'Visto no curral'], ['atencao', 'Atenção']]), linhas: tr.ausentes.slice().sort((a, b) => ordemBrinco(a.brinco, b.brinco)).map((l) => ({ ...linhaBasica(l), status: l.statusCadastro, parto: br(l.ultimoParto), previsao: br(l.previsao), folha: l.naFolha === false ? 'não estava impressa' : l.naFolha ? 'sem marcação' : '', visto: l.visto || 'nenhum desde 01/10/26' })) }],
  };
}

export function relatorioAtencaoToque(tr) {
  const n = (v) => tr.alertas.filter((a) => a.nivel === v).length;
  const rot = { alta: 'Corrigir', media: 'Analisar', info: 'Informação' };
  const g = (nivel) => ({ titulo: `${rot[nivel]} (${n(nivel)})`, colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['assunto', 'Situação'], ['detalhe', 'Detalhe']]), linhas: tr.alertas.filter((a) => a.nivel === nivel) });
  return {
    titulo: `Pontos de atenção do toque de ${br(tr.data)}`,
    resumo: [{ rotulo: 'Corrigir', valor: n('alta') }, { rotulo: 'Analisar', valor: n('media') }, { rotulo: 'Informação', valor: n('info') }, { rotulo: 'Aguardando confirmação', valor: tr.kpis.segurados }, { rotulo: 'Sem cadastro', valor: (tr.semCadastro || []).length }, { rotulo: 'Vazias que já estavam com touro', valor: tr.kpis.vaziaExposta }, { rotulo: 'Novilhas sem avaliação', valor: tr.kpis.semAvaliacao }],
    secoes: [g('alta'), g('media'), g('info'),
      { titulo: 'Aguardando sua confirmação (lidos da folha, ainda não gravados)', nota: 'Ficaram de fora do lançamento de propósito: dias rasurados ou impossíveis, descarte e prenhez que não bate com o parto. Confirme cada um para gravar.', colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['lida', 'Lido na folha'], ['obs', 'Observação'], ['detalhe', 'Por que ficou de fora']]), linhas: tr.grupos.segurado.map((l) => ({ brinco: l.brinco, categoria: l.categoria, lote: l.lote, lida: `${l.resultado || ''}${l.dg ? ` ${l.dg} dias` : ''}`.trim(), obs: l.obs, detalhe: l.detalhe })) },
      { titulo: 'Animais da folha que não estão cadastrados como matriz', nota: 'Não dá para lançar o toque deles sem o cadastro. Cadastre (ou confirme a cria como novilha) e lance depois.', colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['cv', 'C/V'], ['dias', 'Dias'], ['obs', 'Observação'], ['motivo', 'Situação no sistema']]), linhas: (tr.semCadastro || []).map((x) => ({ brinco: x.brinco, categoria: x.categoria, cv: x.cv, dias: x.dias, obs: x.obs, motivo: x.motivo })) },
      { titulo: 'Vazias que já estavam com o touro (decidir o destino)', colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['detalhe', 'Situação'], ['apta', 'Aptidão'], ['obs', 'Observação do toque']]), linhas: tr.grupos.vaziaExposta.map((l) => ({ brinco: l.brinco, categoria: l.categoria, lote: l.lote, detalhe: l.detalhe, apta: l.apta === 'Sim' ? 'apta' : l.apta === 'Não' ? 'não apta' : '', obs: l.obs })) },
      { titulo: 'Descartes do toque', colunas: col([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria'], ['lote', 'Lote'], ['detalhe', 'Motivo'], ['obs', 'Observação']]), linhas: tr.grupos.descarte.map((l) => ({ brinco: l.brinco, categoria: l.categoria, lote: l.lote, detalhe: l.detalhe, obs: l.obs })) }],
  };
}

export const RELATORIOS_POS_TOQUE = [
  { id: 'tq-aptas', titulo: 'Aptas à inseminação', curto: 'Aptas', fn: (tr) => relatorioAptas(tr) },
  { id: 'tq-cheias', titulo: 'Cheias com previsão de parto', curto: 'Cheias', fn: (tr, d, h) => relatorioCheiasPrevisao(tr, d, h) },
  { id: 'tq-inducao', titulo: 'Novilhas para indução', curto: 'Indução', fn: (tr) => relatorioInducao(tr) },
  { id: 'tq-ausentes', titulo: 'Não passaram no toque', curto: 'Não passaram', fn: (tr) => relatorioAusentesToque(tr) },
  { id: 'tq-atencao', titulo: 'Pontos de atenção do toque', curto: 'Atenção', fn: (tr) => relatorioAtencaoToque(tr) },
];

// Pendências do toque lido da folha (config "toquePendencias"): o que foi segurado para o dono decidir, o que não tem cadastro e quem nem estava na folha impressa
export function lerPendencias(config) {
  let g = config && config.toquePendencias;
  if (typeof g === 'string') { try { g = JSON.parse(g); } catch (e) { g = null; } }
  return g && typeof g === 'object' && g.toqueId ? { toqueId: g.toqueId, data: g.data || '', itens: Array.isArray(g.itens) ? g.itens : [], semCadastro: Array.isArray(g.semCadastro) ? g.semCadastro : [], foraDaFolha: Array.isArray(g.foraDaFolha) ? g.foraDaFolha : [], leitura: g.leitura || null } : null;
}
// Toque mais recente já gravado (ou nenhum): o tratamento usa as marcações gravadas
export function tratamentoDoUltimoToque(dados, hoje, regras) {
  const id = ultimoToqueId(dados);
  if (!id) return tratarToque(dados, { data: hoje, marcas: [] }, { hoje, regras });
  const t = listarToques(dados).find((x) => x.id === id);
  const pend = lerPendencias(dados.config);
  const aqui = pend && pend.toqueId === id ? pend : null;
  const fora = new Set(aqui ? aqui.foraDaFolha : []);
  const naFolha = aqui ? new Set(elegiveisToque(dados).filter((m) => !fora.has(m.id)).map((m) => m.id)) : null;
  const segurados = aqui ? aqui.itens.filter((x) => x && x.matrizId && !dados.eventos.some((e) => e.tipo === 'diagnostico' && e.toqueId === id && e.matrizId === x.matrizId)) : [];
  return tratarToque(dados, { data: t.data, marcas: marcasDoToque(dados, id), segurados, naFolha, semCadastro: aqui ? aqui.semCadastro : [] }, { hoje, regras });
}
export function montarRelatorioPosToque(id, dados, hoje, regras) {
  const def = RELATORIOS_POS_TOQUE.find((r) => r.id === id);
  if (!def) return null;
  return def.fn(tratamentoDoUltimoToque(dados, hoje, regras), dados, hoje);
}
