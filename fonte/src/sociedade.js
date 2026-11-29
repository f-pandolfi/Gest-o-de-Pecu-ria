// v11.8: Sociedade (gado a meia). O dono manda animais para um sócio (ex.: Edvan) por um prazo que NÃO tem data final:
// a sociedade fecha quando for combinada a venda e o peso. O rendimento é o ganho de peso (peso final menos peso de saída)
// e é dividido em % entre o sócio e a fazenda (padrão do Pandolfi: 70% sócio e 30% fazenda).
// Dois tipos de evento na planilha (script 16): "sociedade" (o contrato) e "sociedadeitem" (um animal por linha).
// O animal "Com o sócio" não está na fazenda: sai da conta da conferência/inventário, mas continua sendo da fazenda.
// Só regras (sem tela). Os planos devolvem { eventosNovos, mudancas: { eventos, matrizes }, resumo, avisos } ou { erro }.
import { KG_POR_ARROBA, novoId, formatarDataBR } from './logica.js';
import { categoriaCria } from './ficha.js';
import { planoSituacaoCria } from './situacao.js';

export const SIT_COM_SOCIO = 'Com o sócio';
export const SITUACOES_ITEM = ['Com o sócio', 'Voltou', 'Vendido', 'Morto'];
export const PERC_SOCIO_PADRAO = 70;

const num = (v) => { if (v === null || v === undefined) return null; let t = String(v).trim(); if (!t) return null; if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.'); const n = Number(t); return Number.isFinite(n) ? n : null; };
const arred = (n, c = 2) => { const f = 10 ** c; return Math.round((n + Number.EPSILON) * f) / f; };
const norm = (b) => { const s = String(b ?? '').trim(); return /^\d+$/.test(s) ? String(Number(s)) : s.toLowerCase(); };
const dia = (d) => String(d || '').slice(0, 10);
const ordemBrinco = (a, b) => String(a).localeCompare(String(b), 'pt-BR', { numeric: true });
const evs = (dados, tipo) => (dados.eventos || []).filter((e) => e.tipo === tipo);

// ---------------------------------------------------------------- cálculo de um animal e da sociedade
// perc = % do sócio no rendimento. Rendimento = peso final menos peso de saída (em kg). Em R$ usa o R$/kg da venda (ou do acerto).
export function calcularItem(i, perc) {
  const p = num(perc) ?? PERC_SOCIO_PADRAO;
  const pesoSaida = num(i.pesoSaida);
  const pesoFinal = num(i.pesoFinal);
  const situacao = i.situacao || SIT_COM_SOCIO;
  const valorKg = num(i.valorKg);
  const ganho = pesoSaida !== null && pesoFinal !== null ? arred(pesoFinal - pesoSaida, 2) : null;
  let valor = num(i.valor);
  if (valor === null && situacao === 'Vendido' && valorKg !== null && pesoFinal !== null) valor = arred(pesoFinal * valorKg, 2);
  const socioKg = ganho !== null ? arred(ganho * p / 100, 2) : null;
  const fazendaKg = ganho !== null ? arred(ganho - socioKg, 2) : null;
  const socioValor = socioKg !== null && valorKg !== null ? arred(socioKg * valorKg, 2) : null;
  const fazendaValor = situacao === 'Vendido' && valor !== null && socioValor !== null ? arred(valor - socioValor, 2) : null;
  return {
    id: i.id, sociedadeId: i.sociedadeId, brinco: String(i.brinco ?? '').trim(), tipoAnimal: i.tipoAnimal || '', situacao,
    dataSaida: dia(i.data), dataFim: dia(i.dataFim), pesoSaida, pesoFinal, ganho, ganhoArrobas: ganho !== null ? arred(ganho / KG_POR_ARROBA, 2) : null,
    socioKg, fazendaKg, valorKg, valor, socioValor, fazendaValor, comprador: i.comprador || '',
    criaId: i.criaId || '', matrizId: i.matrizId || '', ligado: !!(i.criaId || i.matrizId), obs: i.observacoes || '', perdeu: ganho !== null && ganho < 0,
  };
}

function totaisSociedade(itens, perc) {
  const soma = (ls, f) => arred(ls.reduce((a, x) => a + (f(x) || 0), 0), 2);
  const fin = itens.filter((x) => x.ganho !== null);
  const vend = itens.filter((x) => x.situacao === 'Vendido');
  const porSituacao = {};
  SITUACOES_ITEM.forEach((s) => { porSituacao[s] = itens.filter((x) => x.situacao === s).length; });
  const ganho = soma(fin, (x) => x.ganho);
  const socioKg = arred(ganho * (num(perc) ?? PERC_SOCIO_PADRAO) / 100, 2);
  return {
    qtd: itens.length, ligados: itens.filter((x) => x.ligado).length, semLigacao: itens.filter((x) => !x.ligado).length, porSituacao,
    comSocio: porSituacao[SIT_COM_SOCIO] || 0,
    pesoSaida: soma(itens, (x) => x.pesoSaida), comPesoFinal: fin.length, pesoSaidaFin: soma(fin, (x) => x.pesoSaida), pesoFinal: soma(fin, (x) => x.pesoFinal),
    ganho, ganhoArrobas: arred(ganho / KG_POR_ARROBA, 2), socioKg, fazendaKg: arred(ganho - socioKg, 2),
    vendidos: vend.length, valorVendido: soma(vend, (x) => x.valor), socioValor: soma(vend, (x) => x.socioValor), fazendaValor: soma(vend, (x) => x.fazendaValor),
  };
}

// Todas as sociedades, com os animais calculados e os totais. Mais recente primeiro.
export function listarSociedades(dados) {
  const itens = evs(dados, 'sociedadeitem');
  return evs(dados, 'sociedade').filter((s) => s.status !== 'Cancelada').map((s) => {
    const perc = num(s.percSocio) ?? PERC_SOCIO_PADRAO;
    const meus = itens.filter((i) => i.sociedadeId === s.id && i.situacao !== 'Cancelado').map((i) => calcularItem(i, perc)).sort((a, b) => ordemBrinco(a.brinco, b.brinco));
    return {
      id: s.id, socio: s.socio || '', data: dia(s.data), dataFim: dia(s.dataFim), percSocio: perc, percFazenda: arred(100 - perc, 2),
      status: s.status || (dia(s.dataFim) ? 'Encerrada' : 'Em andamento'), regra: s.regra || '', obs: s.observacoes || '',
      itens: meus, totais: totaisSociedade(meus, perc),
    };
  }).sort((a, b) => b.data.localeCompare(a.data));
}

export const textoDivisao = (s) => `${arred(s.percSocio, 1).toLocaleString('pt-BR')}% ${s.socio || 'sócio'} / ${arred(s.percFazenda, 1).toLocaleString('pt-BR')}% fazenda`;

// ---------------------------------------------------------------- quem está com o sócio (a conferência não cobra esses animais)
// Map(chave do animal -> { sociedadeId, socio, item }). Chaves iguais às da conferência: "m:<matriz>" e "c:<nascimento>".
export function animaisComSocio(dados) {
  const out = new Map();
  const socs = new Map(evs(dados, 'sociedade').filter((s) => s.status !== 'Cancelada').map((s) => [s.id, s]));
  if (!socs.size) return out;
  evs(dados, 'sociedadeitem').forEach((i) => {
    const s = socs.get(i.sociedadeId);
    if (!s || (i.situacao || SIT_COM_SOCIO) !== SIT_COM_SOCIO) return;
    const info = { sociedadeId: s.id, socio: s.socio || '', item: i };
    if (i.matrizId) out.set(`m:${i.matrizId}`, info);
    if (i.criaId) out.set(`c:${i.criaId}`, info);
  });
  return out;
}

// Sociedades em que o animal já esteve (mais recente primeiro): para a ficha. ids: { matrizId, criaId }
export function sociedadesDoAnimal(dados, ids) {
  const socs = new Map(evs(dados, 'sociedade').map((s) => [s.id, s]));
  return evs(dados, 'sociedadeitem')
    .filter((i) => i.situacao !== 'Cancelado' && ((ids.matrizId && i.matrizId === ids.matrizId) || (ids.criaId && i.criaId === ids.criaId)))
    .map((i) => { const s = socs.get(i.sociedadeId) || {}; return { ...calcularItem(i, s.percSocio), socio: s.socio || '', percSocio: num(s.percSocio) ?? PERC_SOCIO_PADRAO }; })
    .sort((a, b) => b.dataSaida.localeCompare(a.dataSaida));
}

// ---------------------------------------------------------------- achar o animal do cadastro pelo brinco
// Candidatos ativos com o brinco (matriz/novilha do cadastro e cria na fazenda). vistos/inicio vêm da conferência:
// "passou" é a data em que o animal passou no curral na rodada (se passou, provavelmente o número é de OUTRO animal).
export function candidatosPorBrinco(ix, brinco, vistos, inicio) {
  const n = norm(brinco);
  if (!n) return [];
  const passou = (k) => {
    const v = vistos && vistos.get(k);
    const x = v && v.find((a) => a.data >= (inicio || '') && a.fonte !== 'Pariu' && a.fonte !== 'Nasceu');
    return x ? x.data : '';
  };
  const out = [];
  ix.dados.matrizes.forEach((m) => {
    if (norm(m.brinco) !== n || m.status === 'Vendida' || m.status === 'Morta') return;
    const cr = ix.criaDaMatriz.get(m.id);
    out.push({ k: `m:${m.id}`, tipo: 'matriz', matrizId: m.id, criaId: cr ? cr.id : '', rot: m.categoria || 'Matriz', situacao: m.status || '', lote: m.lote || '', nasc: m.dataNascimento || (cr && cr.nascData) || '', sexo: 'Fêmea', passou: passou(`m:${m.id}`) });
  });
  ix.crias.forEach((c) => {
    if (c.novilha || norm(c.brinco) !== n || !c.ativa) return;
    out.push({ k: `c:${c.id}`, tipo: 'cria', matrizId: '', criaId: c.id, rot: categoriaCria(c), situacao: c.situacao === 'confirmar' ? 'a confirmar' : c.situacao, lote: '', nasc: c.nascData || '', sexo: c.sexo || '', mae: c.maeBrinco || '', passou: passou(`c:${c.id}`) });
  });
  return out;
}

// Ligação automática: só quando há UM candidato, que não é vaca e que não passou no curral na rodada
export function ligacaoAutomatica(cands) {
  if (cands.length !== 1) return null;
  const c = cands[0];
  if (c.passou || c.rot === 'Vaca' || c.rot === 'Matriz') return null;
  return c;
}
export function motivoSemLigacao(cands) {
  if (!cands.length) return 'não existe no sistema';
  if (cands.length > 1) return 'mais de um animal com este número';
  const c = cands[0];
  if (c.passou) return `${c.rot} do sistema passou no curral em ${formatarDataBR(c.passou)}: provavelmente é outro animal`;
  if (c.rot === 'Vaca' || c.rot === 'Matriz') return `só existe a vaca ${c.situacao ? `(${c.situacao})` : ''} com este número: provavelmente é outro animal`;
  return '';
}

// ---------------------------------------------------------------- planos de gravação
const campo = (v) => (v === undefined || v === null ? '' : v);

export function planoNovaSociedade(form, op) {
  const o = op || {};
  const socio = String(form.socio || '').trim();
  const data = dia(form.data);
  const perc = num(form.percSocio);
  if (!socio) return { erro: 'Informe o sócio.' };
  if (!data) return { erro: 'Informe a data de início.' };
  if (perc === null) return { erro: 'Digite a % do sócio (as porcentagens variam de uma sociedade para outra, por isso não há valor pronto).' };
  if (perc < 0 || perc > 100) return { erro: 'O % do sócio precisa estar entre 0 e 100.' };
  const e = {
    id: o.id || novoId(), tipo: 'sociedade', data, socio, percSocio: perc, dataFim: '', status: 'Em andamento',
    regra: String(form.regra || `Rendimento = peso final menos peso de saída, dividido ${arred(perc, 1)}% ${socio} e ${arred(100 - perc, 1)}% fazenda. Sem data final: fecha quando combinar a venda e o peso.`).trim(),
    observacoes: String(form.observacoes || '').trim(), createdAt: o.agora || new Date().toISOString(),
  };
  return { eventosNovos: [e], mudancas: { eventos: [], matrizes: [] }, resumo: `Sociedade com ${socio} criada (início em ${formatarDataBR(data)}).`, avisos: [] };
}

// linhas: [{ brinco, peso, cand: { criaId, matrizId } | null, obs?, tipo? }]. cand null = animal fora do cadastro.
export function planoAdicionarAnimais(dados, sociedadeId, linhas, op) {
  const o = op || {};
  const s = evs(dados, 'sociedade').find((x) => x.id === sociedadeId);
  if (!s) return { erro: 'Sociedade não encontrada.' };
  const lista = (linhas || []).filter((l) => String(l.brinco ?? '').trim() || num(l.peso) !== null);
  if (!lista.length) return { erro: 'Nenhum animal para incluir.' };
  const ja = evs(dados, 'sociedadeitem').filter((i) => i.sociedadeId === sociedadeId && i.situacao !== 'Cancelado');
  const jaBrinco = new Set(ja.map((i) => norm(i.brinco)));
  const jaLigado = new Set(ja.flatMap((i) => [i.matrizId && `m:${i.matrizId}`, i.criaId && `c:${i.criaId}`]).filter(Boolean));
  const erros = []; const vistos = new Set(); const vistosLig = new Set();
  lista.forEach((l, n) => {
    const b = norm(l.brinco); const rot = `Linha ${n + 1}`;
    if (!b) { erros.push(`${rot}: falta o brinco.`); return; }
    if (!(num(l.peso) > 0)) erros.push(`${rot} (${l.brinco}): peso de saída inválido.`);
    if (vistos.has(b) || jaBrinco.has(b)) erros.push(`${rot}: o brinco ${l.brinco} aparece duas vezes nesta sociedade.`);
    vistos.add(b);
    const ks = l.cand ? [l.cand.matrizId && `m:${l.cand.matrizId}`, l.cand.criaId && `c:${l.cand.criaId}`].filter(Boolean) : [];
    if (ks.some((k) => jaLigado.has(k) || vistosLig.has(k))) erros.push(`${rot}: o animal do cadastro ligado ao ${l.brinco} já está nesta sociedade.`);
    ks.forEach((k) => vistosLig.add(k));
  });
  if (erros.length) return { erro: erros.join(' ') };
  const seq0 = ja.reduce((m, i) => { const x = /-(\d+)$/.exec(String(i.id)); return x ? Math.max(m, Number(x[1])) : m; }, 0);
  const agora = o.agora || new Date().toISOString();
  const eventosNovos = lista.map((l, n) => ({
    id: `${sociedadeId}-${seq0 + n + 1}`, tipo: 'sociedadeitem', sociedadeId, data: dia(o.data || s.data), brinco: String(l.brinco).trim(),
    tipoAnimal: l.tipo || o.tipoPadrao || 'Novilha', pesoSaida: num(l.peso), criaId: campo(l.cand && l.cand.criaId), matrizId: campo(l.cand && l.cand.matrizId),
    situacao: SIT_COM_SOCIO, dataFim: '', pesoFinal: '', comprador: '', valorKg: '', valor: '', observacoes: String(l.obs || '').trim(), createdAt: agora,
  }));
  const kg = eventosNovos.reduce((a, e) => a + e.pesoSaida, 0);
  const lig = eventosNovos.filter((e) => e.criaId || e.matrizId).length;
  return {
    eventosNovos, mudancas: { eventos: [], matrizes: [] }, avisos: [],
    resumo: `${eventosNovos.length} animal(is) na sociedade com ${s.socio} (${arred(kg, 1).toLocaleString('pt-BR')} kg de saída), ${lig} ligado(s) ao cadastro e ${eventosNovos.length - lig} sem ligação.`,
  };
}

// Corrigir campos de um animal da sociedade (peso de saída, situação, peso final, venda, observação, ligação...)
const CAMPOS_ITEM = ['brinco', 'tipoAnimal', 'pesoSaida', 'criaId', 'matrizId', 'situacao', 'dataFim', 'pesoFinal', 'comprador', 'valorKg', 'valor', 'observacoes', 'data'];
export function planoAtualizarItem(dados, itemId, campos) {
  const i = evs(dados, 'sociedadeitem').find((x) => x.id === itemId);
  if (!i) return { erro: 'Animal da sociedade não encontrado.' };
  const c = {};
  Object.keys(campos || {}).forEach((k) => { if (CAMPOS_ITEM.includes(k)) c[k] = campos[k]; });
  if ('pesoSaida' in c) { const n = num(c.pesoSaida); if (!(n > 0)) return { erro: 'Peso de saída inválido.' }; c.pesoSaida = n; }
  ['pesoFinal', 'valorKg', 'valor'].forEach((k) => { if (k in c) { const n = num(c[k]); c[k] = n === null ? '' : n; } });
  if (c.situacao && !SITUACOES_ITEM.includes(c.situacao) && c.situacao !== 'Cancelado') return { erro: 'Situação desconhecida.' };
  if (!Object.keys(c).length) return { erro: 'Nada para alterar.' };
  return { eventosNovos: [], mudancas: { eventos: [{ tipo: 'sociedadeitem', id: itemId, campos: c }], matrizes: [] }, resumo: `Animal ${i.brinco} atualizado.`, avisos: [] };
}

export function planoAtualizarSociedade(dados, sociedadeId, campos) {
  const s = evs(dados, 'sociedade').find((x) => x.id === sociedadeId);
  if (!s) return { erro: 'Sociedade não encontrada.' };
  const c = {};
  ['socio', 'data', 'percSocio', 'dataFim', 'status', 'regra', 'observacoes'].forEach((k) => { if (k in (campos || {})) c[k] = campos[k]; });
  if ('percSocio' in c) { const n = num(c.percSocio); if (n === null || n < 0 || n > 100) return { erro: 'O % do sócio precisa estar entre 0 e 100.' }; c.percSocio = n; }
  if ('socio' in c && !String(c.socio).trim()) return { erro: 'Informe o sócio.' };
  if (!Object.keys(c).length) return { erro: 'Nada para alterar.' };
  return { eventosNovos: [], mudancas: { eventos: [{ tipo: 'sociedade', id: sociedadeId, campos: c }], matrizes: [] }, resumo: 'Sociedade atualizada.', avisos: [] };
}

// Dar saída: o sócio devolveu (Voltou), vendeu (Vendido) ou o animal morreu (Morto). linhas: [{ brinco, pesoFinal }].
// form: { situacao, data, comprador?, valorKg? }. Vendido com animal ligado ao cadastro dá a baixa dele (como venda); Voltou volta para
// a conta do Inventário sozinho (o animal deixa de estar "Com o sócio").
export function planoDarSaida(ix, sociedadeId, form, linhas) {
  const dados = ix.dados;
  const s = evs(dados, 'sociedade').find((x) => x.id === sociedadeId);
  if (!s) return { erro: 'Sociedade não encontrada.' };
  const sit = form.situacao;
  if (!['Voltou', 'Vendido', 'Morto'].includes(sit)) return { erro: 'Escolha: voltou para a fazenda, vendido ou morto.' };
  const data = dia(form.data);
  if (!data) return { erro: 'Informe a data.' };
  const vkg = num(form.valorKg);
  if (sit === 'Vendido' && !(vkg > 0)) return { erro: 'Informe o valor por kg da venda.' };
  const lista = (linhas || []).filter((l) => String(l.brinco ?? '').trim());
  if (!lista.length) return { erro: 'Nenhum animal informado.' };
  const abertos = evs(dados, 'sociedadeitem').filter((i) => i.sociedadeId === sociedadeId && (i.situacao || SIT_COM_SOCIO) === SIT_COM_SOCIO);
  const erros = []; const feitos = new Set();
  const out = { eventosNovos: [], mudancas: { eventos: [], matrizes: [] }, avisos: [], resumo: '' };
  let kgTot = 0; let valTot = 0;
  lista.forEach((l, n) => {
    const rot = `Linha ${n + 1} (${l.brinco})`;
    const achados = abertos.filter((i) => norm(i.brinco) === norm(l.brinco));
    if (!achados.length) { erros.push(`${rot}: não está com o sócio nesta sociedade.`); return; }
    if (achados.length > 1) { erros.push(`${rot}: aparece mais de uma vez na sociedade.`); return; }
    const i = achados[0];
    if (feitos.has(i.id)) { erros.push(`${rot}: informado duas vezes.`); return; }
    feitos.add(i.id);
    const pf = num(l.pesoFinal);
    if (sit !== 'Morto' && !(pf > 0)) { erros.push(`${rot}: informe o peso final.`); return; }
    const campos = { situacao: sit, dataFim: data, pesoFinal: pf === null ? '' : pf, comprador: String(form.comprador || '').trim(), valorKg: vkg === null ? '' : vkg, valor: sit === 'Vendido' ? arred(pf * vkg, 2) : '' };
    out.mudancas.eventos.push({ tipo: 'sociedadeitem', id: i.id, campos });
    if (pf > 0) kgTot += pf;
    if (sit === 'Vendido') valTot += pf * vkg;
    if (sit === 'Vendido' && i.matrizId) {
      const m = dados.matrizes.find((x) => x.id === i.matrizId);
      if (m && m.status !== 'Vendida') out.mudancas.matrizes.push({ ...m, status: 'Vendida', destino: 'Venda', dataBaixa: data, motivoBaixa: 'Venda' });
    } else if (sit === 'Vendido' && i.criaId) {
      const p = planoSituacaoCria(ix, i.criaId, 'vendido', { data, hoje: form.hoje });
      if (p.erro) out.avisos.push(`${i.brinco}: a baixa da cria não foi feita (${p.erro})`);
      else { out.mudancas.eventos.push(...p.mudancas.eventos); out.mudancas.matrizes.push(...p.mudancas.matrizes); }
    } else if (sit === 'Morto' && (i.matrizId || i.criaId)) out.avisos.push(`${i.brinco}: lance também a morte em Lançar > Morte para dar baixa no cadastro.`);
  });
  if (erros.length) return { erro: erros.join(' ') };
  const nome = sit === 'Voltou' ? 'voltaram para a fazenda' : sit === 'Vendido' ? 'vendidos' : 'mortos';
  out.resumo = `${feitos.size} animal(is) ${nome} em ${formatarDataBR(data)}${kgTot ? `, ${arred(kgTot, 1).toLocaleString('pt-BR')} kg` : ''}${sit === 'Vendido' ? `, ${arred(valTot, 2).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}` : ''}.`;
  return out;
}

export function planoEncerrar(dados, sociedadeId, dataFim) {
  const s = evs(dados, 'sociedade').find((x) => x.id === sociedadeId);
  if (!s) return { erro: 'Sociedade não encontrada.' };
  const d = dia(dataFim);
  if (!d) return { erro: 'Informe a data de encerramento.' };
  const abertos = evs(dados, 'sociedadeitem').filter((i) => i.sociedadeId === sociedadeId && (i.situacao || SIT_COM_SOCIO) === SIT_COM_SOCIO).length;
  return {
    eventosNovos: [], mudancas: { eventos: [{ tipo: 'sociedade', id: sociedadeId, campos: { dataFim: d, status: 'Encerrada' } }], matrizes: [] },
    resumo: `Sociedade com ${s.socio} encerrada em ${formatarDataBR(d)}.`, avisos: abertos ? [`Ainda há ${abertos} animal(is) marcado(s) como "Com o sócio". Dê saída neles (voltou, vendido ou morto).`] : [],
  };
}

// Colar uma lista, um animal por linha: "5022 162", "5022 - 162" ou "50-02 - 194 - preta" (brinco, peso e o resto vira observação)
export function lerListaAnimais(texto) {
  return String(texto || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    let partes = l.split(/\s+[-–:;]\s+|\t|;/).map((x) => x.trim()).filter(Boolean);
    if (partes.length < 2) partes = l.split(/\s+/);
    const [b, p, ...resto] = partes;
    const brinco = /^[\d\s-]+$/.test(b || '') ? b.replace(/\D/g, '') : (b || '');
    const peso = p ? String(p).replace(/kg$/i, '') : '';
    return { brinco, peso, obs: resto.join(' '), erro: !brinco || num(peso) === null };
  });
}
