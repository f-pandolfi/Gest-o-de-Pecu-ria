// v11.11: o dono exclui um animal inteiro (vaca/novilha, cria, touro/boi) pela ficha. Só regras, sem tela.
// Regra de segurança: só apaga o cadastro "lançado por engano": se houver lançamento ligado (parto, toque, IATF, venda, morte, sociedade,
// manejo...) o app não apaga e manda usar a baixa (vendido, morto) ou "Alterar situação". As pesagens do animal saem junto (com cópia).
// O script da planilha (v18) confere de novo e guarda cópia de tudo na aba Excluidos.
import { eventosDoAnimal, ehBoi, boiAtivo } from './ficha.js';

export const PREFIXO_NOVILHA = 'cria-';
const mesmoNum = (a, b) => { const x = String(a ?? '').trim(); const y = String(b ?? '').trim(); return !!x && !!y && (x === y || (/^\d+$/.test(x) && /^\d+$/.test(y) && Number(x) === Number(y))); };
const listaIds = (v) => String(v || '').split(',').map((x) => x.trim()).filter(Boolean);
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

const ROTULO_MATRIZ = {
  nascimento: ['parto em que é a mãe', 'partos em que é a mãe'], iatf: ['IATF/monta', 'IATFs/montas'], diagnostico: ['toque/diagnóstico', 'toques/diagnósticos'],
  recria: ['registro de recria', 'registros de recria'], descarte: ['descarte', 'descartes'], morte: ['morte', 'mortes'], vendaitem: ['venda', 'vendas'], sociedadeitem: ['animal em sociedade', 'animais em sociedade'],
};

function ligadosDaMatriz(estado, m, ignorarNascimentoId) {
  const ev = estado.eventos || [];
  const meus = ev.filter((e) => e.matrizId === m.id && !(e.tipo === 'nascimento' && e.id === ignorarNascimentoId));
  const pesagens = meus.filter((e) => e.tipo === 'pesagem').map((e) => e.id);
  const bloqueios = [];
  Object.keys(ROTULO_MATRIZ).forEach((t) => { const n = meus.filter((e) => e.tipo === t).length; if (n) bloqueios.push(plural(n, ROTULO_MATRIZ[t][0], ROTULO_MATRIZ[t][1])); });
  const manejos = eventosDoAnimal(estado, [m.id], m.brinco).filter((e) => e.tipo === 'manejo').length;
  if (manejos) bloqueios.push(plural(manejos, 'manejo em que ela passou', 'manejos em que ela passou'));
  return { pesagens, bloqueios };
}

// k = chave do animal ("m:<id>", "c:<id>", "t:<id>"). Devolve { ok, titulo, brinco, tipo, bloqueios[], avisos[], pesagens, mudancas, resumo }
export function planoExcluirAnimal(estado, k) {
  const tipo = String(k || '')[0]; let id = String(k || '').slice(2);
  // novilha criada de uma cria nascida na fazenda: a exclusão é pela cria (nascimento) e leva a novilha junto
  if (tipo === 'm' && id.startsWith(PREFIXO_NOVILHA) && (estado.eventos || []).some((e) => e.tipo === 'nascimento' && e.id === id.slice(PREFIXO_NOVILHA.length))) return planoExcluirAnimal(estado, `c:${id.slice(PREFIXO_NOVILHA.length)}`);

  if (tipo === 'm') {
    const m = (estado.matrizes || []).find((x) => x.id === id);
    if (!m) return { ok: false, erro: 'Não achei esse animal.' };
    const { pesagens, bloqueios } = ligadosDaMatriz(estado, m);
    const b = { ok: !bloqueios.length, tipo: 'matriz', titulo: `${m.categoria || 'Matriz'} ${m.brinco}`, brinco: m.brinco, bloqueios, avisos: [], pesagens: pesagens.length };
    b.mudancas = { eventos: [], matrizes: [], excluir: pesagens.map((p) => ({ tipo: 'pesagem', id: p })), excluirCadastros: [{ tipo: 'matriz', id: m.id }] };
    return b;
  }
  if (tipo === 'c') {
    const n = (estado.eventos || []).find((e) => e.tipo === 'nascimento' && e.id === id);
    if (!n) return { ok: false, erro: 'Não achei essa cria.' };
    const ev = estado.eventos || [];
    const nov = (estado.matrizes || []).find((x) => x.id === `${PREFIXO_NOVILHA}${id}`) || null;
    const bloqueios = []; const avisos = [];
    const pesDaCria = ev.filter((e) => e.tipo === 'pesagem' && e.criaId === id).map((e) => e.id);
    const conta = (lista, um, varios) => { if (lista.length) bloqueios.push(plural(lista.length, um, varios)); };
    conta(ev.filter((e) => e.tipo === 'vendaitem' && (e.criaId === id || (nov && e.matrizId === nov.id))), 'venda', 'vendas');
    conta(ev.filter((e) => e.tipo === 'morte' && (e.criaId === id || (nov && e.matrizId === nov.id))), 'morte', 'mortes');
    conta(ev.filter((e) => e.tipo === 'sociedadeitem' && (e.criaId === id || (nov && e.matrizId === nov.id))), 'animal em sociedade', 'animais em sociedade');
    const desm = ev.filter((e) => e.tipo === 'desmama' && mesmoNum(e.brincoBezerro, n.brincoBezerro) && String(e.data) >= String(n.data));
    if (desm.length) bloqueios.push(plural(desm.length, 'desmama', 'desmamas'));
    const manejos = eventosDoAnimal(estado, [id, `c:${id}`, nov ? nov.id : ''], n.brincoBezerro).filter((e) => e.tipo === 'manejo').length;
    if (manejos) bloqueios.push(plural(manejos, 'manejo em que passou', 'manejos em que passou'));
    let pesNov = [];
    if (nov) {
      const l = ligadosDaMatriz(estado, nov, id); pesNov = l.pesagens;
      l.bloqueios.forEach((x) => bloqueios.push(`(novilha) ${x}`));
    }
    if (n.matrizId) avisos.push('O status e a contagem de partos da mãe não voltam sozinhos: confira a ficha dela depois.');
    const pesagens = [...pesDaCria, ...pesNov];
    const excluir = [...pesagens.map((p) => ({ tipo: 'pesagem', id: p })), { tipo: 'nascimento', id }];
    return {
      ok: !bloqueios.length, tipo: 'cria', titulo: `Cria ${n.brincoBezerro || 'sem número'} (nascida em ${String(n.data).slice(0, 10).split('-').reverse().join('/')})${nov ? ' e a novilha dela' : ''}`,
      brinco: n.brincoBezerro, bloqueios, avisos, pesagens: pesagens.length,
      mudancas: { eventos: [], matrizes: [], excluir, excluirCadastros: nov ? [{ tipo: 'matriz', id: nov.id }] : [] },
    };
  }
  if (tipo === 't') {
    const t = (estado.touros || []).find((x) => x.id === id);
    if (!t) return { ok: false, erro: 'Não achei esse touro ou boi.' };
    const ev = estado.eventos || [];
    const bloqueios = [];
    const partos = ev.filter((e) => (e.tipo === 'nascimento' || e.tipo === 'iatf') && e.touroId === id).length;
    if (partos) bloqueios.push(plural(partos, 'parto ou IATF com este touro', 'partos ou IATFs com este touro'));
    const prot = (estado.protocolos || []).filter((p) => listaIds(Array.isArray(p.touros) ? p.touros.join(',') : p.touros).includes(id) || String(p.touros || '').includes(id)).length;
    if (prot) bloqueios.push(plural(prot, 'protocolo que usa este touro', 'protocolos que usam este touro'));
    let pesagens = [];
    if (ehBoi(t)) {
      pesagens = ev.filter((e) => e.tipo === 'pesagem' && !e.criaId && !e.matrizId && mesmoNum(e.brinco, t.brinco)).map((e) => e.id);
      const vend = ev.filter((e) => e.tipo === 'vendaitem' && !e.criaId && !e.matrizId && mesmoNum(e.brinco, t.brinco)).length;
      if (vend) bloqueios.push(plural(vend, 'venda', 'vendas'));
    }
    return {
      ok: !bloqueios.length, tipo: 'touro', titulo: `${ehBoi(t) ? 'Boi' : 'Touro'} ${t.brinco || t.nome}`, brinco: t.brinco, bloqueios, avisos: [], pesagens: pesagens.length,
      mudancas: { eventos: [], matrizes: [], excluir: pesagens.map((p) => ({ tipo: 'pesagem', id: p })), excluirCadastros: [{ tipo: 'touro', id: t.id }] },
    };
  }
  return { ok: false, erro: 'Animal desconhecido.' };
}

export const resumoExclusaoAnimal = (plano) => `${plano.titulo}${plano.pesagens ? ` e ${plural(plano.pesagens, 'pesagem', 'pesagens')}` : ''}`;
export { boiAtivo };
