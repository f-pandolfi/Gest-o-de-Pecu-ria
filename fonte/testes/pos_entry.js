// TEMPORÁRIO (só leitura): gera os 5 relatórios do pós-toque de 05/12 com os dados reais, já com as pendências da folha.
import { normalizarTudo, elegiveisToque } from '../src/manejo.js';
import { mapearFolha } from '../src/folhaToque.js';
import { tratamentoDoUltimoToque, RELATORIOS_POS_TOQUE } from '../src/tratamentoToque.js';
import { lerRegras } from '../src/regrasToque.js';

const CAT = { V: 'Vaca', P: 'Primípara', N: 'Novilha', G: 'Garrote', T: 'Touro' };
const converter = (F) => F.map((r) => ({ n: r[0], brinco: r[1], categoria: CAT[r[2]] || '', situacao: r[3] === 'C' ? 'Cheia' : r[3] === 'T' ? '' : 'Vazia', cv: r[4], dias: r[5], obs: r[6], nota: r[7], rodape: !!r[8] }));

export function relatorios(bruto, F, hoje) {
  const dados = normalizarTudo(bruto);
  const mp = mapearFolha(dados, { data: '2026-12-05', linhas: converter(F) });
  const fora = elegiveisToque(dados).filter((m) => !mp.naFolha.has(m.id)).map((m) => m.id);
  const pend = { toqueId: 'tq-1796567391906-3hyt89', data: '2026-12-05', itens: mp.segurados, semCadastro: mp.semCadastro, foraDaFolha: fora, leitura: { paginas: 5, linhas: mp.resumo.linhas, em: '2026-12-06' } };
  const d2 = { ...dados, config: { ...(dados.config || {}), toquePendencias: JSON.stringify(pend) } };
  const tr = tratamentoDoUltimoToque(d2, hoje, lerRegras(d2.config));
  const rels = RELATORIOS_POS_TOQUE.map((def) => ({ id: def.id, ...def.fn(tr, d2, hoje) }));
  return { pend, kpis: tr.kpis, porMes: tr.porMes, resumoFolha: mp.resumo, alertasLeitura: mp.alertasLeitura, rels, folha: mp.linhas.map((l) => ({ n: l.n, brinco: l.brinco, cat: l.categoriaFolha, cv: l.cv, dias: l.diasTexto, obs: l.obs, status: l.status, motivo: l.motivo, confirmar: l.confirmar.map((c) => c.texto), nota: l.nota })) };
}
