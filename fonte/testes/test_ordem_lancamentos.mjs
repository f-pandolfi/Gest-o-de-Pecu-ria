// App 11.16: listas de lançamentos mostram o último LANÇADO no topo (hora do lançamento antes da data do fato).
import assert from 'assert';
import * as L from '../src/logica.js';

let n = 0;
const ok = (nome, fn) => { fn(); n++; console.log('  ok', nome); };

ok('listarMortes: a morte lançada por último vem primeiro, mesmo com data do fato mais antiga', () => {
  const estado = {
    matrizes: [{ id: 'm1', brinco: '3001', status: 'Vazia', categoria: 'Multípara' }],
    eventos: [
      { id: 'a', tipo: 'morte', data: '2026-12-08', matrizId: 'm1', animalTipo: 'matriz', createdAt: '2026-12-09T10:00:00.000Z' },
      { id: 'b', tipo: 'morte', data: '2026-12-01', matrizId: 'm1', animalTipo: 'matriz', createdAt: '2026-12-10T09:00:00.000Z' },
      { id: 'c', tipo: 'morte', data: '2026-12-09', matrizId: 'm1', animalTipo: 'matriz', createdAt: '' },
    ],
    config: {}, touros: [],
  };
  const ids = L.listarMortes(estado).map((x) => x.e.id);
  assert.deepStrictEqual(ids, ['b', 'a', 'c'], ids.join(','));
});

ok('listarMortes: sem hora de lançamento (dado antigo) vale a data, a mais nova primeiro', () => {
  const estado = {
    matrizes: [], touros: [], config: {},
    eventos: [
      { id: 'x', tipo: 'morte', data: '2026-03-01', animalTipo: 'cria', createdAt: '' },
      { id: 'y', tipo: 'morte', data: '2026-05-01', animalTipo: 'cria', createdAt: '' },
    ],
  };
  assert.deepStrictEqual(L.listarMortes(estado).map((x) => x.e.id), ['y', 'x']);
});

console.log(`${n} testes de ordem dos lançamentos (11.16) ok`);
