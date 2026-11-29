// v11.4: o dono altera a situação de uma cria (nascimento), mesmo vendida, morta ou do histórico.
// Exemplo: a 3558 consta como vendida no histórico, mas é touro da fazenda: vira "Touro vivo" no cadastro de touros e a cria
// fica marcada "virou touro". A marca vai nas observações do nascimento (logica.marcarSituacaoDono) e vale sobre o histórico,
// a venda e a morte lançadas. Volta o plano: { mudancas: { eventos, matrizes }, touros, resumo } ou { erro }.
import { marcarSituacaoDono, idNovilha, padronizarLote, listarCrias, aplicarMudancasNoEstado, formatarDataBR } from './logica.js';
import { racaDoHistorico, CATEGORIAS_BOI } from './ficha.js';

export const ESCOLHAS_SITUACAO = [
  { id: 'mamando', nome: 'Na fazenda, mamando', sit: 'MAMANDO' },
  { id: 'desmamado', nome: 'Na fazenda, desmamado(a)', sit: 'NA FAZENDA' },
  { id: 'novilha', nome: 'Virou novilha (entra nas matrizes)', soFemea: true },
  { id: 'touro', nome: 'Virou touro da fazenda', sit: 'TOURO', soMacho: true },
  { id: 'boi', nome: 'Virou boi / garrote / rufião', sit: 'BOI', soMacho: true },
  { id: 'vendido', nome: 'Vendido(a)', sit: 'VENDIDO', data: true },
  { id: 'morto', nome: 'Morto(a)', sit: 'MORTO', data: true },
  { id: 'confirmar', nome: 'A confirmar', sit: 'A CONFIRMAR' },
];

export function planoSituacaoCria(ix, nascId, escolha, op) {
  const o = op || {};
  const c = ix.criaPorId.get(nascId);
  if (!c) return { erro: 'Cria não encontrada.' };
  const e = ESCOLHAS_SITUACAO.find((x) => x.id === escolha);
  if (!e) return { erro: 'Escolha a nova situação.' };
  if (e.soFemea && c.sexo !== 'Fêmea') return { erro: 'Só fêmea vira novilha.' };
  if (e.soMacho && c.sexo === 'Fêmea') return { erro: 'Fêmea não vira touro ou boi.' };
  if (e.data && !o.data) return { erro: 'Informe a data.' };
  if (c.novilha && escolha !== 'novilha') return { erro: `Esta cria já está no cadastro de matrizes (brinco ${c.novilha.brinco}). Altere pelo cadastro da matriz.` };
  const d = ix.dados;
  const hoje = o.hoje || ix.hoje;
  const now = o.agora || new Date().toISOString();
  const brinco = String(c.brinco || '').trim();
  const out = { mudancas: { eventos: [], matrizes: [] }, touros: [], resumo: '' };
  const lote = String(o.lote || '').trim();

  if (escolha === 'novilha') {
    if (c.novilha) return { erro: 'Já é novilha no cadastro.' };
    if (!brinco) return { erro: 'A cria não tem brinco.' };
    if (d.matrizes.some((m) => String(m.brinco).trim() === brinco && m.status !== 'Vendida' && m.status !== 'Morta')) return { erro: `Já existe matriz ativa com o brinco ${brinco}.` };
    out.mudancas.matrizes.push({
      id: idNovilha(nascId), brinco: /^\d+$/.test(brinco) ? Number(brinco) : brinco, categoria: 'Novilha', raca: racaDoHistorico(c.nasc) || '',
      lote: padronizarLote(lote || 'NOVILHAS', d.matrizes), dataNascimento: c.nascData || '', partosAnteriores: 0, status: 'Vazia', destino: '', dataBaixa: '', motivoBaixa: '', createdAt: now,
    });
    // tira a marca do dono, se houver (a novilha do cadastro passa a mandar)
    if (c.situacaoDono) out.mudancas.eventos.push({ tipo: 'nascimento', id: nascId, campos: { observacoes: String(c.nasc.observacoes || '').replace(/\s*(·\s*)?\[situa[çc][ãa]o definida pelo dono:[^\]]*\]/gi, '').trim() } });
    out.resumo = `${brinco} virou novilha no lote ${out.mudancas.matrizes[0].lote}.`;
    return out;
  }

  out.mudancas.eventos.push({ tipo: 'nascimento', id: nascId, campos: { observacoes: marcarSituacaoDono(c.nasc.observacoes, e.sit, e.data ? o.data : '', hoje) } });
  if (escolha === 'touro' || escolha === 'boi') {
    const ja = (d.touros || []).find((t) => String(t.brinco || '').trim() === brinco && brinco);
    if (!ja) {
      const cat = escolha === 'boi' ? (CATEGORIAS_BOI.includes(o.categoria) ? o.categoria : 'Boi') : '';
      out.touros.push({
        id: `${escolha === 'touro' ? 'tou' : 'boi'}-cria-${nascId}`, tipo: escolha === 'touro' ? 'Touro vivo' : 'Boi', nome: escolha === 'touro' ? `Touro ${brinco || 's/ nº'}` : `${cat} ${brinco || 's/ nº'}`,
        brinco, raca: racaDoHistorico(c.nasc) || '', dataNascimento: c.nascData || '', lote, origem: 'Nascido na fazenda', situacao: '',
        mae: c.maeBrinco || '', observacoes: `Cria ${brinco} nascida em ${c.nascData}${c.maeBrinco ? `, mãe ${c.maeBrinco}` : ''}`, createdAt: now,
      });
    }
    out.resumo = `${brinco} ${escolha === 'touro' ? 'virou touro da fazenda' : 'virou boi'}${ja ? ' (já estava no cadastro de touros e bois)' : ', cadastrado em Rebanho'}.`;
  } else {
    out.resumo = `${brinco || 'Cria'}: situação alterada para "${e.nome}".`;
  }
  return out;
}

// v11.7: reativar um animal vendido (só o dono). O brinco volta para o rebanho e a ligação dele com a venda é solta: a linha da venda
// continua lá (brinco, peso e valor), só deixa de apontar para este cadastro. Serve para o caso de o número vendido ter sido de OUTRO animal
// (número repetido) ou de uma venda lançada errada. Volta { mudancas: { eventos, matrizes }, resumo, vendas, repetido? } ou { erro }.
//   tipo 'm' = matriz/novilha do cadastro (id da matriz); tipo 'c' = cria sem cadastro de matriz (id do nascimento).
//   op: { status: 'Vazia' | 'Cheia' | 'Descarte' (matriz), sit: situação da cria quando o histórico ainda diz "vendido", permitirRepetido, hoje }
export const STATUS_REATIVAR = ['Vazia', 'Cheia', 'Descarte'];
export function planoReativar(ix, tipo, id, op) {
  const o = op || {};
  const d = ix.dados;
  const hoje = o.hoje || ix.hoje;
  const ativa = (m) => m.status !== 'Vendida' && m.status !== 'Morta';
  const out = { mudancas: { eventos: [], matrizes: [] }, vendas: [], resumo: '' };
  const itensDe = (pred) => d.eventos.filter((e) => e.tipo === 'vendaitem' && pred(e));
  const soltar = (itens) => itens.forEach((e) => {
    out.mudancas.eventos.push({ tipo: 'vendaitem', id: e.id, campos: { criaId: '', matrizId: '' } });
    const v = d.eventos.find((x) => x.tipo === 'venda' && x.id === e.vendaId);
    out.vendas.push({ vendaId: e.vendaId, data: e.data || (v && v.data) || '', comprador: e.comprador || (v && v.comprador) || '' });
  });
  const quando = () => (out.vendas.length ? ` A venda de ${out.vendas.map((v) => formatarDataBR(v.data)).join(' e ')} continua nas vendas, com o peso e o valor, só sem ligação com este brinco.` : '');

  if (tipo === 'm') {
    const m = ix.matPorId.get(id);
    if (!m) return { erro: 'Animal não encontrado.' };
    if (m.status === 'Morta') return { erro: 'Este animal consta como morto. Para voltar, anule a morte em Lançar > Morte.' };
    if (m.status !== 'Vendida') return { erro: 'Este animal já está ativo no rebanho.' };
    const brinco = String(m.brinco).trim();
    const outra = d.matrizes.find((x) => x.id !== m.id && String(x.brinco).trim() === brinco && ativa(x));
    if (outra && !o.permitirRepetido) return { erro: `Já existe ${outra.categoria === 'Novilha' ? 'novilha' : 'matriz'} ativa com o brinco ${brinco}. Reative só se os dois forem mesmo animais diferentes com o mesmo número.`, repetido: true };
    const status = STATUS_REATIVAR.includes(o.status) ? o.status : 'Vazia';
    out.mudancas.matrizes.push({ ...m, status, destino: m.destino === 'Venda' ? '' : m.destino, dataBaixa: '', motivoBaixa: '' });
    const nascId = String(m.id).startsWith('cria-') ? String(m.id).slice(5) : '';
    soltar(itensDe((e) => e.matrizId === m.id || (nascId && e.criaId === nascId)));
    out.resumo = `${brinco} voltou para o rebanho (${status.toLowerCase()}).${quando()}`;
    return out;
  }

  const c = ix.criaPorId.get(id);
  if (!c) return { erro: 'Cria não encontrada.' };
  if (c.novilha) return { erro: `Esta cria já está no cadastro de matrizes (brinco ${c.novilha.brinco}). Reative pelo cadastro da matriz.` };
  if (c.situacao !== 'vendido') return { erro: 'Esta cria não consta como vendida.' };
  soltar(itensDe((e) => e.criaId === c.id));
  // sem a ligação, a situação volta ao que o histórico diz. Se o histórico ainda diz "vendido", o dono define a situação nova
  const depois = aplicarMudancasNoEstado(d, out.mudancas);
  const nova = listarCrias(depois, hoje).find((x) => x.id === c.id);
  if (!nova || nova.situacao === 'vendido') {
    const e = ESCOLHAS_SITUACAO.find((x) => x.id === (o.sit || 'desmamado')) || ESCOLHAS_SITUACAO[1];
    out.mudancas.eventos.push({ tipo: 'nascimento', id: c.id, campos: { observacoes: marcarSituacaoDono(c.nasc.observacoes, e.sit, '', hoje) } });
  }
  out.resumo = `${c.brinco || 'Cria'} voltou para o rebanho.${quando()}`;
  return out;
}
