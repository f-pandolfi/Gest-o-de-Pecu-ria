// v11.10: relatórios em PDF das abas de Nascimentos (Nascimentos, Crias, Pesar, Para vender, Novilhas, Vendas) com os dados da cria e o peso.
// Só monta o objeto do relatório ({ titulo, subtitulo, resumo, secoes }); quem gera o PDF é o pdf.js (via baixarPDF). Sem tela aqui, para testar fácil.
import { formatarDataBR } from './logica.js';
import { fmtKg, fmtIdade, fmtGmd, fmtNum, fmtBRL } from './util.js';

const dataBR = (d) => (d ? formatarDataBR(d) : '—');
const ordemBrinco = (a, b) => String(a.brinco).localeCompare(String(b.brinco), 'pt-BR', { numeric: true });
export const ROTULO_SITUACAO = { mamando: 'Mamando', desmamado: 'Desmamado(a)', novilha: 'Novilha', matriz: 'Virou matriz', vendido: 'Vendido(a)', morto: 'Morto(a)', confirmar: 'A confirmar', touro: 'Touro', boi: 'Boi' };

// Totais de peso de uma lista de animais com campo pesoAtual: { n, comPeso, semPeso, kg, media }
export function totaisPeso(itens, pegarPeso) {
  const pesos = itens.map((x) => (pegarPeso ? pegarPeso(x) : x.pesoAtual)).map((p) => (p === null || p === undefined || p === '' || isNaN(Number(p)) ? null : Number(p)));
  const com = pesos.filter((p) => p !== null);
  const kg = com.reduce((s, p) => s + p, 0);
  return { n: itens.length, comPeso: com.length, semPeso: itens.length - com.length, kg, media: com.length ? kg / com.length : null };
}

const resumoPesos = (t) => [
  { rotulo: 'Animais', valor: t.n }, { rotulo: 'Com peso', valor: t.comPeso }, { rotulo: 'Sem peso', valor: t.semPeso },
  { rotulo: 'Peso total', valor: fmtKg(t.kg) }, { rotulo: 'Peso médio', valor: fmtKg(t.media) },
];
const resumoSexo = (crias) => [
  { rotulo: 'Machos', valor: crias.filter((c) => c.sexo === 'Macho').length }, { rotulo: 'Fêmeas', valor: crias.filter((c) => c.sexo === 'Fêmea').length },
];
const rotuloOrigem = (c) => (c.origem && c.origem.rotulo) || (typeof c.origem === 'string' ? c.origem : '') || '—';

export const COLUNAS_CRIA = [
  { k: 'brinco', label: 'Brinco', mono: true, largura: 15 }, { k: 'sexo', label: 'Sexo' }, { k: 'nasc', label: 'Nascimento', mono: true }, { k: 'idade', label: 'Idade' },
  { k: 'mae', label: 'Mãe', mono: true }, { k: 'origem', label: 'Origem / pai' }, { k: 'situacao', label: 'Situação' },
  { k: 'peso', label: 'Último peso', align: 'right', mono: true }, { k: 'dataPeso', label: 'Pesado em', mono: true }, { k: 'gmd', label: 'Ganho/dia', align: 'right', mono: true },
];

export const linhaCria = (c) => ({
  brinco: c.brinco || 's/ nº', sexo: c.sexo || '—', nasc: dataBR(c.nascData), idade: fmtIdade(c.idadeDias), mae: c.maeBrinco ? `${c.maeBrinco}${c.maeMorta ? ' (morreu)' : ''}` : '—',
  origem: rotuloOrigem(c), situacao: (ROTULO_SITUACAO[c.situacao] || c.situacao || '—') + (c.orfa ? ' · órfã' : ''),
  peso: c.pesoAtual === null || c.pesoAtual === undefined ? '—' : fmtKg(c.pesoAtual), dataPeso: dataBR(c.pesoData), gmd: fmtGmd(c.gmd),
});

// Aba Crias e aba Nascimentos: a lista como está na tela (filtros e ordem), com totais por sexo e pesos
export function relatorioCrias(crias, { titulo, subtitulo, nota, secaoTitulo } = {}) {
  const t = totaisPeso(crias);
  return {
    titulo: titulo || 'Crias',
    subtitulo: subtitulo || '',
    resumo: [{ rotulo: 'Crias', valor: crias.length }, ...resumoSexo(crias), ...resumoPesos(t).slice(1)],
    secoes: [{ titulo: secaoTitulo || 'Crias', nota: nota || '', colunas: COLUNAS_CRIA, linhas: crias.map(linhaCria), fonte: 8 }],
  };
}

// Aba Para vender: os machos da lista e, se houver, os marcados (quantidade, peso total, média, meta)
export function resumoMarcados(escolhidos, cfg) {
  const t = totaisPeso(escolhidos, (l) => (l.cria ? l.cria.pesoAtual : l.pesoAtual));
  const metaQtd = cfg && Number(cfg.metaQtdMacho) > 0 ? Number(cfg.metaQtdMacho) : null;
  const metaPeso = cfg && Number(cfg.metaPesoMacho) > 0 ? Number(cfg.metaPesoMacho) : null;
  const abaixo = metaPeso ? escolhidos.filter((l) => { const p = l.cria ? l.cria.pesoAtual : l.pesoAtual; return p !== null && p !== undefined && p < metaPeso; }).length : 0;
  return { ...t, metaQtd, metaPeso, faltamQtd: metaQtd ? Math.max(0, metaQtd - t.n) : null, passouQtd: metaQtd ? Math.max(0, t.n - metaQtd) : null, abaixoAlvo: abaixo };
}

const statusMacho = (l, metaPeso) => {
  const c = l.cria;
  if (c.pesoAtual === null) return 'sem peso';
  if (l.pronto) return 'no peso';
  return metaPeso ? `faltam ${fmtNum(metaPeso - c.pesoAtual, 1)} kg${l.dias ? ` · ~${l.dias} dias` : ''}` : 'em ganho';
};

export function relatorioParaVender({ linhas, escolhidos, cfg, filtroRotulo, valorKg, hoje }) {
  const m = resumoMarcados(escolhidos, cfg);
  const metaPeso = m.metaPeso;
  const colunas = [
    { k: 'brinco', label: 'Brinco', mono: true, largura: 15 }, { k: 'nasc', label: 'Nascimento', mono: true }, { k: 'idade', label: 'Idade' }, { k: 'mae', label: 'Mãe', mono: true },
    { k: 'origem', label: 'Origem / pai' }, { k: 'peso', label: 'Último peso', align: 'right', mono: true }, { k: 'dataPeso', label: 'Pesado em', mono: true },
    { k: 'gmd', label: 'Ganho/dia', align: 'right', mono: true }, { k: 'status', label: 'Situação' },
  ];
  const lin = (l) => { const c = l.cria; return { brinco: c.brinco || 's/ nº', nasc: dataBR(c.nascData), idade: fmtIdade(c.idadeDias), mae: c.maeBrinco || '—', origem: rotuloOrigem(c), peso: c.pesoAtual === null ? '—' : fmtKg(c.pesoAtual), dataPeso: dataBR(c.pesoData), gmd: fmtGmd(c.gmd), status: statusMacho(l, metaPeso) }; };
  const ordem = (a, b) => ordemBrinco(a.cria, b.cria);
  const resumo = [{ rotulo: 'Machos na lista', valor: linhas.length }];
  if (metaPeso) resumo.push({ rotulo: 'Peso alvo', valor: fmtKg(metaPeso) });
  if (m.metaQtd) resumo.push({ rotulo: 'Quantidade para negociar', valor: m.metaQtd });
  if (escolhidos.length) {
    resumo.push({ rotulo: 'Marcados', valor: m.n }, { rotulo: 'Peso total dos marcados', valor: fmtKg(m.kg) }, { rotulo: 'Peso médio dos marcados', valor: fmtKg(m.media) });
    if (m.semPeso) resumo.push({ rotulo: 'Marcados sem peso', valor: m.semPeso });
    if (m.faltamQtd) resumo.push({ rotulo: 'Faltam para a meta de quantidade', valor: m.faltamQtd });
    if (valorKg > 0) resumo.push({ rotulo: `Estimativa (R$ ${fmtNum(valorKg, 2)}/kg)`, valor: fmtBRL(m.kg * valorKg) });
  }
  const secoes = [];
  if (escolhidos.length) secoes.push({ titulo: 'Marcados para venda', colunas, linhas: escolhidos.slice().sort(ordem).map(lin), fonte: 8 });
  secoes.push({ titulo: `Machos (${filtroRotulo || 'lista'})`, colunas, linhas: linhas.slice().sort(ordem).map(lin), fonte: 8 });
  return { titulo: 'Machos para vender', subtitulo: `Fazenda Ibiraçu · ${dataBR(hoje)}${escolhidos.length ? ` · ${m.n} marcados, ${fmtKg(m.kg)}` : ''}`, resumo, secoes };
}

// Aba Novilhas
export function relatorioNovilhasLista({ mostradas, escolhidas, cfg, filtroRotulo, rotuloDestino, hoje }) {
  const colunas = [
    { k: 'brinco', label: 'Brinco', mono: true, largura: 15 }, { k: 'nasc', label: 'Nascimento', mono: true }, { k: 'idade', label: 'Idade' }, { k: 'mae', label: 'Mãe', mono: true },
    { k: 'destino', label: 'Destino' }, { k: 'peso', label: 'Último peso', align: 'right', mono: true }, { k: 'dataPeso', label: 'Pesada em', mono: true },
    { k: 'gmd', label: 'Ganho/dia', align: 'right', mono: true }, { k: 'status', label: 'Situação' },
  ];
  const lin = (n) => ({
    brinco: n.brinco, nasc: dataBR(n.nascData), idade: fmtIdade(n.idadeDias), mae: n.maeBrinco || '—', destino: (rotuloDestino && rotuloDestino[n.destino]) || n.destino || '—',
    peso: n.pesoAtual === null ? '—' : fmtKg(n.pesoAtual), dataPeso: dataBR(n.pesoData), gmd: fmtGmd(n.gmd),
    status: n.pesoAtual === null ? 'sem pesagem' : n.apta ? 'apta para matriz' : `faltam ${fmtNum(n.faltam, 1)} kg${n.diasParaApta ? ` · ~${n.diasParaApta} dias` : ''}`,
  });
  const ord = (a, b) => ordemBrinco(a, b);
  const t = totaisPeso(mostradas);
  const tm = totaisPeso(escolhidas);
  const resumo = [{ rotulo: 'Novilhas na lista', valor: mostradas.length }, { rotulo: `Aptas (${fmtNum(cfg.pesoMatriz, 0)} kg ou mais)`, valor: mostradas.filter((n) => n.apta).length }, { rotulo: 'Peso médio', valor: fmtKg(t.media) }, { rotulo: 'Sem peso', valor: t.semPeso }];
  if (escolhidas.length) resumo.push({ rotulo: 'Marcadas', valor: tm.n }, { rotulo: 'Peso total das marcadas', valor: fmtKg(tm.kg) });
  const secoes = [];
  if (escolhidas.length) secoes.push({ titulo: 'Marcadas', colunas, linhas: escolhidas.slice().sort(ord).map(lin), fonte: 8 });
  secoes.push({ titulo: `Novilhas (${filtroRotulo || 'todas'})`, colunas, linhas: mostradas.slice().sort(ord).map(lin), fonte: 8 });
  return { titulo: 'Novilhas em recria', subtitulo: `Fazenda Ibiraçu · ${dataBR(hoje)}`, resumo, secoes };
}

// Aba Vendas: uma venda, com os dados de cada cria vendida (quando o item está ligado a uma cria) e o peso
export function relatorioVendaPorPeso({ venda, itens, criasPorId, matrizPorId, dono = true }) {
  const colunas = [
    { k: 'brinco', label: 'Brinco', mono: true, largura: 15 }, { k: 'tipo', label: 'Tipo' }, { k: 'sexo', label: 'Sexo' }, { k: 'nasc', label: 'Nascimento', mono: true }, { k: 'idade', label: 'Idade na venda' },
    { k: 'mae', label: 'Mãe', mono: true }, { k: 'peso', label: 'Peso', align: 'right', mono: true },
    ...(dono ? [{ k: 'valor', label: 'Valor', align: 'right', mono: true }] : []),
  ];
  const idadeNaVenda = (c) => (c && c.nascData && venda.data ? Math.round((new Date(`${venda.data}T12:00:00`) - new Date(`${c.nascData}T12:00:00`)) / 86400000) : null);
  const lin = (i) => {
    let c = i.criaId && criasPorId ? criasPorId.get(i.criaId) : null;
    if (!c && i.matrizId && matrizPorId && matrizPorId.get(i.matrizId)) { const m = matrizPorId.get(i.matrizId); c = { sexo: 'Fêmea', nascData: m.dataNascimento || '', maeBrinco: '' }; }
    return {
      brinco: i.brinco || 's/ nº', tipo: i.tipoAnimal || '—', sexo: (c && c.sexo) || '—', nasc: c ? dataBR(c.nascData) : '—', idade: c ? fmtIdade(idadeNaVenda(c)) : '—',
      mae: (c && c.maeBrinco) || '—', peso: i.peso === '' || i.peso === undefined ? '—' : fmtKg(Number(i.peso)), valor: i.valor === '' || i.valor === undefined || i.valor === null ? '—' : fmtBRL(Number(i.valor)),
    };
  };
  const ord = itens.slice().sort((a, b) => String(a.brinco || '~').localeCompare(String(b.brinco || '~'), 'pt-BR', { numeric: true }));
  const t = totaisPeso(itens, (i) => (i.peso === '' ? null : i.peso));
  const resumo = [{ rotulo: 'Data', valor: dataBR(venda.data) }, { rotulo: 'Comprador', valor: venda.comprador || '—' }, { rotulo: 'Animais', valor: itens.length || venda.qtd || '—' }, { rotulo: 'Peso total', valor: t.comPeso ? fmtKg(t.kg) : venda.pesoTotal ? fmtKg(Number(venda.pesoTotal)) : '—' }, { rotulo: 'Peso médio', valor: fmtKg(t.media) }];
  if (dono && venda.valorKg) resumo.push({ rotulo: 'Valor do kg', valor: fmtBRL(Number(venda.valorKg)) });
  if (dono && venda.frete) resumo.push({ rotulo: 'Frete', valor: fmtBRL(Number(venda.frete)) });
  if (dono && venda.valorTotal) resumo.push({ rotulo: 'Total', valor: fmtBRL(Number(venda.valorTotal)) });
  return { titulo: `Venda de ${dataBR(venda.data)}${venda.comprador ? ` · ${venda.comprador}` : ''}`, subtitulo: 'Fazenda Ibiraçu · venda por peso', resumo, secoes: [{ titulo: 'Animais vendidos', colunas, linhas: ord.map(lin), fonte: 8 }] };
}

// Aba Vendas: todas as vendas, uma linha por venda
export function relatorioVendasLista({ vendas, dono = true }) {
  const colunas = [
    { k: 'data', label: 'Data', mono: true }, { k: 'comprador', label: 'Comprador' }, { k: 'animais', label: 'Animais' }, { k: 'qtd', label: 'Qtd', align: 'right', mono: true }, { k: 'kg', label: 'Peso total', align: 'right', mono: true },
    { k: 'media', label: 'Peso médio', align: 'right', mono: true },
    ...(dono ? [{ k: 'valorKg', label: 'R$/kg', align: 'right', mono: true }, { k: 'total', label: 'Total', align: 'right', mono: true }] : []),
  ];
  const linhas = vendas.map(({ venda, itens }) => {
    const t = totaisPeso(itens, (i) => (i.peso === '' ? null : i.peso));
    const kg = t.comPeso ? t.kg : Number(venda.pesoTotal) || null;
    const qtd = itens.length || Number(venda.qtd) || 0;
    return { data: dataBR(venda.data), comprador: venda.comprador || '—', animais: venda.animais || '—', qtd, kg: kg === null ? '—' : fmtKg(kg), media: t.media === null ? '—' : fmtKg(t.media), valorKg: venda.valorKg ? fmtBRL(Number(venda.valorKg)) : '—', total: venda.valorTotal ? fmtBRL(Number(venda.valorTotal)) : '—' };
  });
  const kgTotal = vendas.reduce((s, { venda, itens }) => { const t = totaisPeso(itens, (i) => (i.peso === '' ? null : i.peso)); return s + (t.comPeso ? t.kg : Number(venda.pesoTotal) || 0); }, 0);
  return { titulo: 'Vendas por peso', subtitulo: 'Fazenda Ibiraçu', resumo: [{ rotulo: 'Vendas', valor: vendas.length }, { rotulo: 'Animais', valor: linhas.reduce((s, l) => s + l.qtd, 0) }, { rotulo: 'Peso total', valor: fmtKg(kgTotal) }], secoes: [{ titulo: 'Vendas', colunas, linhas, fonte: 8.5 }] };
}

// ---------------------------------------------------------------- listas de animais (Rebanho e telas parecidas)
// rs: [{ k, r }] com r = resumoAnimal(...) (brinco, rot, cat, titulo, linha, pill, peso, pesoData)
export function totaisAnimais(rs) {
  const porCat = new Map();
  rs.forEach(({ r }) => porCat.set(r.cat || r.rot || 'Animais', (porCat.get(r.cat || r.rot || 'Animais') || 0) + 1));
  return { ...totaisPeso(rs.map((x) => x.r), (r) => r.peso), porCat: [...porCat.entries()] };
}
export const ORDENS_ANIMAIS = [['padrao', 'Como está'], ['brinco', 'Número do brinco'], ['pesados', 'Mais pesados'], ['leves', 'Mais leves']];
export function ordenarAnimais(rs, ordem) {
  if (!ordem || ordem === 'padrao') return rs;
  const cmpB = (a, b) => String(a.r.brinco).localeCompare(String(b.r.brinco), 'pt-BR', { numeric: true });
  const tem = (x) => x.r.peso !== null && x.r.peso !== undefined;
  if (ordem === 'brinco') return rs.slice().sort(cmpB);
  const sinal = ordem === 'pesados' ? -1 : 1;
  return rs.slice().sort((a, b) => (tem(a) === tem(b) ? (tem(a) ? sinal * (a.r.peso - b.r.peso) || cmpB(a, b) : cmpB(a, b)) : tem(a) ? -1 : 1)); // sem peso vai para o fim
}
export function relatorioAnimais(rs, { titulo = 'Animais', subtitulo = '', ordemRotulo = '' } = {}) {
  const t = totaisAnimais(rs);
  // v11.13: na tela Rebanho a lista traz o último manejo (nome e data) e o lote; o PDF acompanha
  const comManejo = rs.length > 0 && rs[0].r.manejoNome !== undefined;
  const colunas = [
    { k: 'brinco', label: 'Brinco', mono: true, largura: 15 }, { k: 'rot', label: 'Categoria' }, { k: 'sit', label: 'Situação' }, { k: 'det', label: 'Detalhes', quebra: true },
    ...(comManejo ? [{ k: 'manejo', label: 'Último manejo', quebra: true }, { k: 'dataManejo', label: 'Data do manejo', mono: true }, { k: 'lote', label: 'Lote', quebra: true }] : []),
    { k: 'peso', label: 'Último peso', align: 'right', mono: true }, { k: 'dataPeso', label: 'Pesado em', mono: true },
  ];
  const linhas = rs.map(({ r }) => ({
    brinco: r.brinco, rot: r.rot, sit: r.pill ? r.pill.t : '', det: [r.titulo, r.linha].filter(Boolean).join(' · '), peso: r.peso === null || r.peso === undefined ? '—' : fmtKg(r.peso), dataPeso: r.pesoData ? dataBR(r.pesoData) : '—',
    ...(comManejo ? { manejo: r.manejoNome || '—', dataManejo: r.manejoData ? dataBR(r.manejoData) : '—', lote: r.lote || '—' } : {}),
  }));
  return {
    titulo, subtitulo: subtitulo || `Fazenda Ibiraçu${ordemRotulo ? ` · ordem: ${ordemRotulo.toLowerCase()}` : ''}`,
    resumo: [{ rotulo: 'Animais', valor: t.n }, ...t.porCat.map(([c, n]) => ({ rotulo: c, valor: n })), { rotulo: 'Com peso', valor: t.comPeso }, { rotulo: 'Sem peso', valor: t.semPeso }, { rotulo: 'Peso total', valor: t.comPeso ? fmtKg(t.kg) : '—' }, { rotulo: 'Peso médio', valor: t.media === null ? '—' : fmtKg(t.media) }],
    secoes: [{ titulo, colunas, linhas, fonte: 8.5 }],
  };
}
