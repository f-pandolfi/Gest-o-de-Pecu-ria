// v11.5: Relatório "Animais que não passaram no curral". Pega o inventário da rodada de conferência (inventario.js) e, para cada animal
// que está no sistema e não apareceu em nada da rodada, junta tudo que ajuda a atualizar o cadastro: situação, lote, toque (com a DATA),
// previsão de parto, último parto e serviço, cria ao pé, peso, última vez que apareceu em qualquer registro e o que fazer.
// Só regras (sem tela). Usado em Relatórios (aba Curral) e no Inventário (aba Não passaram).
import { formatarDataBR, diasEntre, ultimosToques, resultadoToqueDg, antesDoParto, todayISO } from './logica.js';
import { analisarInventario, CATS_INV } from './inventario.js';
import { ultimoServico } from './manejo.js';

const br = (d) => (d ? formatarDataBR(d) : '');
const ordemBrinco = (a, b) => String(a).localeCompare(String(b), 'pt-BR', { numeric: true });
const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : '—');
const colunas = (pares) => pares.map(([k, label, extra]) => ({ k, label, ...(extra || {}) }));
const txtVisto = (v) => (v ? `${br(v.data)} · ${String(v.fonte).replace('(Prenhe)', '(Cheia)')}${v.lote ? ` · lote ${v.lote}` : ''}` : 'nunca aparece em registro');

// Texto "o que fazer" de cada animal (sugestão; a decisão é do dono)
export function oQueFazer(l, hoje) {
  const base = 'Se saiu da fazenda: lançar venda ou morte. Se está: anotar o brinco no próximo manejo.';
  if (l.cat === 'vaca' || l.cat === 'novilha') {
    if (l.status === 'Descarte') return `Marcada para descarte e não passou: ver se já saiu. ${base}`;
    if (l.status === 'Cheia' && l.previsao && l.previsao < hoje) return `Previsão de parto venceu em ${br(l.previsao)}: pode ter parido sem lançar. Procurar a vaca com bezerro. ${base}`;
    if (l.status === 'Cheia' && l.previsao) return `Cheia, parto previsto para ${br(l.previsao)}: procurar na maternidade. ${base}`;
    if (l.ultimoParto && diasEntre(l.ultimoParto, hoje) <= 90) return `Pariu em ${br(l.ultimoParto)}: procurar com a cria ao pé. ${base}`;
    if (l.motivos.length) return `Já era suspeita (${l.motivos.join('; ')}). ${base}`;
    return `Procurar no pasto. ${base}`;
  }
  if (l.cat === 'mamando') {
    return l.maeNaoPassou
      ? `Mãe${l.mae ? ` ${l.mae}` : ''} também não passou: procurar as duas. Se a cria morreu, lançar a morte.`
      : `Mãe${l.mae ? ` ${l.mae}` : ''} apareceu em registro da rodada, mas a cria não: ver se continua ao pé. Se morreu, lançar a morte.`;
  }
  if (l.cat === 'desmamado') return `Procurar. ${base}`;
  if (l.cat === 'touro') return `Touro vivo no cadastro: ver se está no pasto. Se saiu, dar a saída em Rebanho > Touros.`;
  return `Boi no cadastro: ver se está no pasto. Se foi vendido ou morreu, dar a saída em Rebanho > Bois.`;
}

// Uma linha por animal que não passou. Colunas comuns + as de cada categoria.
function linhaDe(l, ix, toques, hoje) {
  const m = l.k.startsWith('m:') ? ix.matPorId.get(l.k.slice(2)) : null;
  const t = m ? toques.get(m.id) : null;
  const serv = m ? ultimoServico(ix.dados, m.id).texto : '';
  const v = l.ultimoVisto;
  return {
    k: l.k, cat: l.cat, brinco: l.brinco,
    categoria: [l.rot, l.raca].filter(Boolean).join(' · ') || '—',
    lote: l.loteSistema || (l.cat === 'mamando' ? '(ao pé da mãe)' : 'sem lote'),
    situacao: l.status || '—',
    dataToque: t ? br(t.data) : m ? 'sem toque' : '',
    toque: t ? `${resultadoToqueDg(t)}${antesDoParto(t, l.ultimoParto)}` : '',
    previsao: l.previsao ? br(l.previsao) : '',
    ultimoParto: l.ultimoParto ? br(l.ultimoParto) : (m ? 'sem parto' : ''),
    partos: m ? l.nPartos + (parseInt(m.partosAnteriores, 10) || 0) : '',
    criaAoPe: l.criaAoPe ? `${l.criaAoPe.brinco} (${br(l.criaAoPe.nasc)})` : '',
    servico: serv || (m ? '—' : ''),
    mae: l.mae ? `${l.mae}${l.maeNaoPassou ? ' (também não passou)' : ''}` : '',
    nascimento: l.nasc ? `${br(l.nasc)}${l.idadeMeses !== null ? ` · ${l.idadeMeses} m` : ''}` : '',
    peso: l.peso ? `${String(l.peso.peso).replace('.', ',')} kg${l.peso.data ? ` (${br(l.peso.data)})` : ''}` : '',
    visto: txtVisto(v),
    diasSemVer: l.diasSemVer === null || l.diasSemVer === undefined ? '' : l.diasSemVer,
    rodadas: l.rodadasVistas.length > 1 ? `${l.rodadasVistas.filter((x) => !x).length} de ${l.rodadasVistas.length}` : '',
    suspeita: l.motivos.join('; '),
    acao: oQueFazer(l, hoje),
    anotacao: ' ', // em branco, para escrever no PDF impresso
    _l: l,
  };
}

const COL_VACA = colunas([
  ['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria', { quebra: true }], ['lote', 'Lote no sistema', { quebra: true }], ['situacao', 'Situação'],
  ['dataToque', 'Data do toque', { mono: true }], ['toque', 'Resultado do toque'], ['previsao', 'Previsão de parto', { mono: true }],
  ['ultimoParto', 'Último parto', { mono: true }], ['partos', 'Partos', { align: 'right', mono: true }], ['servico', 'Último serviço', { quebra: true }],
  ['visto', 'Última vez que apareceu', { quebra: true }], ['diasSemVer', 'Dias sem ver', { align: 'right', mono: true }], ['rodadas', 'Rodadas sem passar', { align: 'right' }],
  ['acao', 'O que fazer', { quebra: true, largura: 48 }], ['anotacao', 'Anotação do curral', { quebra: true, largura: 32 }],
]);
const COL_CRIA = colunas([
  ['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria', { quebra: true }], ['lote', 'Lote (o da mãe)', { quebra: true }], ['situacao', 'Situação'],
  ['nascimento', 'Nascimento', { mono: true }], ['mae', 'Mãe', { quebra: true }], ['peso', 'Último peso', { quebra: true }],
  ['visto', 'Última vez que apareceu', { quebra: true }], ['diasSemVer', 'Dias sem ver', { align: 'right', mono: true }], ['rodadas', 'Rodadas sem passar', { align: 'right' }],
  ['acao', 'O que fazer', { quebra: true, largura: 55 }], ['anotacao', 'Anotação do curral', { quebra: true, largura: 36 }],
]);
const COL_TOURO = colunas([
  ['brinco', 'Brinco', { mono: true }], ['categoria', 'Tipo', { quebra: true }], ['lote', 'Lote no sistema', { quebra: true }], ['situacao', 'Situação'],
  ['peso', 'Último peso', { quebra: true }], ['visto', 'Última vez que apareceu', { quebra: true }], ['diasSemVer', 'Dias sem ver', { align: 'right', mono: true }],
  ['rodadas', 'Rodadas sem passar', { align: 'right' }], ['acao', 'O que fazer', { quebra: true, largura: 60 }], ['anotacao', 'Anotação do curral', { quebra: true, largura: 40 }],
]);
const COLS_SEC = { vaca: COL_VACA, novilha: COL_VACA, mamando: COL_CRIA, desmamado: COL_CRIA, touro: COL_TOURO, boi: COL_TOURO };

// opcoes: { rodada, cat, lote } (cat = id de CATS_INV; lote = lote no sistema)
export function relatorioNaoPassaram(ix, opcoes) {
  const op = opcoes || {};
  const hoje = ix.hoje || todayISO();
  const inv = analisarInventario(ix, { rodada: op.rodada });
  const rod = inv.rodada;
  const multi = inv.rodadas.length > 1;
  const toques = ultimosToques(ix.dados.eventos);
  const noSis = inv.animais.filter((l) => !l.confirmada);
  const porK = new Map(inv.animais.map((l) => [l.k, l]));
  // bezerro mamando: avisa se a mãe também ficou de fora (o resultado 'nao' já quer dizer isso; aqui só deixa escrito)
  inv.animais.forEach((l) => { if (l.cat === 'mamando' && l.maeK) { const mae = porK.get(l.maeK); l.maeNaoPassou = !!(mae && mae.resultado === 'nao'); } });
  let faltam = inv.animais.filter((l) => l.resultado === 'nao');
  if (op.cat) faltam = faltam.filter((l) => l.cat === op.cat);
  if (op.lote) faltam = faltam.filter((l) => l.loteSistema === op.lote);
  const linhas = faltam.map((l) => linhaDe(l, ix, toques, hoje)).sort((a, b) => ordemBrinco(a.brinco, b.brinco));

  const nao = noSis.filter((l) => l.resultado === 'nao').length;
  const passaram = noSis.length - nao;
  const filtroTxt = [op.cat ? (CATS_INV.find((c) => c.id === op.cat) || {}).nome : '', op.lote ? `lote ${op.lote}` : ''].filter(Boolean).join(' · ');
  const porCat = CATS_INV.map((c) => {
    const ls = noSis.filter((l) => l.cat === c.id);
    return { nome: c.nome, total: ls.length, passaram: ls.filter((l) => l.resultado !== 'nao').length, nao: ls.filter((l) => l.resultado === 'nao').length };
  }).filter((c) => c.total > 0);
  const lotes = new Map();
  noSis.forEach((l) => {
    const k = l.loteSistema || (l.cat === 'mamando' ? '(ao pé da mãe)' : 'sem lote');
    if (!lotes.has(k)) lotes.set(k, { lote: k, total: 0, nao: 0, cats: {} });
    const x = lotes.get(k); x.total++;
    if (l.resultado === 'nao') { x.nao++; x.cats[l.catNome] = (x.cats[l.catNome] || 0) + 1; }
  });
  const secoes = [
    {
      titulo: 'Resumo por categoria',
      colunas: colunas([['nome', 'Categoria'], ['total', 'No sistema', { align: 'right', mono: true }], ['passaram', 'Passaram', { align: 'right', mono: true }], ['nao', 'Não passaram', { align: 'right', mono: true }], ['pct', '% que faltou', { align: 'right', mono: true }]]),
      linhas: [...porCat.map((c) => ({ ...c, pct: pct(c.nao, c.total) })), { nome: 'Total', total: noSis.length, passaram, nao, pct: pct(nao, noSis.length) }],
    },
    {
      titulo: 'Resumo por lote no sistema',
      nota: 'Lote do cadastro. Bezerro mamando fica com o lote da mãe.',
      colunas: colunas([['lote', 'Lote'], ['total', 'No sistema', { align: 'right', mono: true }], ['nao', 'Não passaram', { align: 'right', mono: true }], ['cats', 'Quem faltou', { quebra: true }]]),
      linhas: [...lotes.values()].sort((a, b) => b.nao - a.nao || ordemBrinco(a.lote, b.lote)).map((x) => ({ lote: x.lote, total: x.total, nao: x.nao, cats: Object.entries(x.cats).map(([k, n]) => `${k} ${n}`).join(' · ') })),
    },
  ];
  const sus = linhas.filter((r) => r._l.suspeita);
  if (sus.length) {
    secoes.push({
      titulo: 'Mais suspeitos (já pesavam contra na Produtividade)',
      nota: 'Não passaram e já tinham sinal de problema: nunca pariu, vazia há muito tempo, previsão de parto vencida. São os primeiros candidatos a venda ou morte sem lançamento.',
      fonte: 7.5,
      colunas: colunas([['brinco', 'Brinco', { mono: true }], ['categoria', 'Categoria', { quebra: true }], ['lote', 'Lote no sistema', { quebra: true }], ['situacao', 'Situação'], ['dataToque', 'Data do toque', { mono: true }], ['toque', 'Resultado do toque'], ['ultimoParto', 'Último parto', { mono: true }], ['suspeita', 'Por que é suspeita', { quebra: true }], ['visto', 'Última vez que apareceu', { quebra: true }], ['anotacao', 'Anotação do curral', { quebra: true, largura: 40 }]]),
      linhas: sus,
    });
  }
  CATS_INV.forEach((c) => {
    const ls = linhas.filter((r) => r.cat === c.id);
    if (!ls.length) return;
    secoes.push({
      titulo: `${c.nome} que não passaram`,
      nota: c.id === 'mamando' ? 'Bezerros mamando só ficam aqui quando nem o brinco deles nem o da mãe passou no curral.' : c.id === 'vaca' || c.id === 'novilha' ? 'Data e resultado do toque são do último toque lançado para a vaca. A coluna "Anotação do curral" fica em branco para você escrever no PDF impresso.' : undefined,
      fonte: 7.5,
      colunas: multi ? COLS_SEC[c.id] : COLS_SEC[c.id].filter((x) => x.k !== 'rodadas'),
      linhas: ls,
    });
  });
  // bezerros contados só pela mãe: brinco não anotado (útil para o cadastro)
  const peloMae = (op.cat && op.cat !== 'mamando') || op.lote ? [] : inv.animais.filter((l) => l.resultado === 'mae').sort((a, b) => ordemBrinco(a.brinco, b.brinco));
  if (peloMae.length) {
    secoes.push({
      titulo: 'Bezerros contados só pela mãe (brinco não anotado)',
      nota: 'Não estão em "não passaram": a mãe passou no curral. Mas o brinco do bezerro não foi anotado em nenhum manejo da rodada.',
      colunas: colunas([['brinco', 'Brinco', { mono: true }], ['mae', 'Mãe', { mono: true }], ['nascimento', 'Nascimento', { mono: true }], ['quando', 'Mãe passou em', { quebra: true }]]),
      linhas: peloMae.map((l) => ({ brinco: l.brinco, mae: l.mae, nascimento: l.nasc ? `${br(l.nasc)}${l.idadeMeses !== null ? ` · ${l.idadeMeses} m` : ''}` : '', quando: l.conf ? `${br(l.conf.data)} · ${l.conf.fonte}` : '' })),
    });
  }
  return {
    titulo: `Animais que não passaram no curral${filtroTxt ? ` · ${filtroTxt}` : ''}`,
    subtitulo: `${rod.nome}: desde ${br(rod.inicio)}${rod.fim ? ` até ${br(rod.fim)}` : ''} · gerado em ${br(hoje)}`,
    resumo: [
      { rotulo: 'No sistema', valor: noSis.length }, { rotulo: 'Passaram', valor: `${passaram} (${pct(passaram, noSis.length)})` },
      { rotulo: 'Não passaram', valor: nao }, { rotulo: 'Suspeitos', valor: inv.animais.filter((l) => l.suspeita).length },
      ...(inv.rodadas.length > 1 ? [{ rotulo: 'Faltaram em todas as rodadas', valor: inv.animais.filter((l) => l.faltouTodas).length }] : []),
    ],
    secoes: secoes.map((s) => ({ ...s, linhas: s.linhas.map(({ _l, k, cat, ...r }) => r) })),
    paisagem: true,
  };
}

