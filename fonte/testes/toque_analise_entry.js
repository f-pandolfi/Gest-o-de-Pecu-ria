// TEMPORÁRIO (só leitura até chamar gravarReal): mapeia a folha do toque de 05/12 e roda o tratamento com os dados reais.
import { normalizarTudo, aplicarToque } from '../src/manejo.js';
import { mapearFolha } from '../src/folhaToque.js';
import { tratarToque, RELATORIOS_POS_TOQUE } from '../src/tratamentoToque.js';
import { lerRegras } from '../src/regrasToque.js';
import { indiceRebanho } from '../src/ficha.js';
import { novoId } from '../src/logica.js';

export function converter(F) {
  const CAT = { V: 'Vaca', P: 'Primípara', N: 'Novilha', G: 'Garrote', T: 'Touro' };
  return F.map((r) => ({ n: r[0], brinco: r[1], categoria: CAT[r[2]] || '', situacao: r[3] === 'C' ? 'Cheia' : r[3] === 'T' ? '' : 'Vazia', cv: r[4], dias: r[5], obs: r[6], nota: r[7], rodape: !!r[8] }));
}
export function rodar(bruto, F, hoje, opcoes) {
  const dados = normalizarTudo(bruto);
  const leitura = { data: '2026-12-05', linhas: converter(F) };
  const mp = mapearFolha(dados, leitura);
  const ix = indiceRebanho(dados, hoje);
  const tr = tratarToque(dados, { data: '2026-12-05', marcas: mp.marcas, segurados: mp.segurados, naFolha: mp.naFolha }, { hoje, ix });
  return { dados, mp, tr, ix };
}
export { aplicarToque, novoId, RELATORIOS_POS_TOQUE, lerRegras, normalizarTudo };
