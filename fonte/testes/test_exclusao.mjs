// App 11.11: dono exclui animal inteiro pela ficha (só cadastro sem lançamento ligado) e busca de brinco única em todas as telas.
import assert from 'assert';
import { createRequire } from 'module';
import * as L from '../src/logica.js';
import * as M from '../src/manejo.js';
import { planoExcluirAnimal, resumoExclusaoAnimal } from '../src/exclusao.js';
import { rankBrinco, temBrinco, porRelevancia } from '../src/buscaBrinco.js';
const require = createRequire(import.meta.url);
const { dadosExemplo } = require('./dados_exemplo.cjs');
let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };

const vaca = (id, brinco, extra) => ({ id, brinco, categoria: 'Vaca', raca: 'Nelore', lote: 'Paridas', dataNascimento: '', partosAnteriores: 0, status: 'Vazia', createdAt: '2026-08-13T14:35:16.579Z', destino: '', ...extra });
const nasc = (id, brinco, mae, extra) => ({ id, tipo: 'nascimento', data: '2026-02-01', matrizId: mae || '', resultadoParto: 'Vivo', sexo: 'Macho', pesoNascer: '', brincoBezerro: brinco, pelagem: '', touroId: '', touroOutro: '', observacoes: '', createdAt: '2026-02-01T10:00:00Z', ...extra });
const pes = (id, extra) => ({ id, tipo: 'pesagem', data: '2026-10-01', criaId: '', matrizId: '', brinco: '', peso: 200, observacoes: '', createdAt: '2026-10-01T10:00:00Z', ...extra });
function cenario() {
  const d = M.normalizarTudo({ ...dadosExemplo(), protocolos: [{ id: 'pr1', tipo: 'IATF', nome: 'Lote 1', touros: ['tx-usado'], animais: [], manejos: [] }], config: {} });
  return {
    ...d,
    matrizes: [...d.matrizes, vaca('x-livre', 9001), vaca('x-comparto', 9002), vaca('x-compesagem', 9003), vaca('cria-xn-nov', 9104, { categoria: 'Novilha', destino: 'A definir' })],
    touros: [...d.touros, { id: 'tx-livre', nome: 'Livre', brinco: '', tipo: 'Touro vivo' }, { id: 'tx-usado', nome: 'Usado', brinco: '', tipo: 'Touro vivo' }, { id: 'boi-1', nome: 'Boi 8001', brinco: '8001', tipo: 'Boi', situacao: 'Ativo' }],
    eventos: [...d.eventos,
      nasc('xn-1', 9101, 'x-comparto'), nasc('xn-2', 9102, ''), nasc('xn-3', 9103, ''), nasc('xn-nov', 9104, ''),
      pes('xp-1', { matrizId: 'x-compesagem', brinco: '9003' }), pes('xp-2', { criaId: 'xn-2', brinco: '9102' }), pes('xp-nov', { matrizId: 'cria-xn-nov', brinco: '9104' }), pes('xp-boi', { brinco: '8001' }),
      { id: 'xv-1', tipo: 'vendaitem', vendaId: 'xv', data: '2026-11-01', brinco: '9103', tipoAnimal: 'Bezerro', peso: 250, valorKg: 10, valor: 2500, criaId: 'xn-3', matrizId: '', comprador: 'Z', createdAt: '2026-11-01T10:00:00Z' },
      { id: 'xi-1', tipo: 'iatf', data: '2026-03-01', matrizId: 'x-comparto', tipoServico: 'IATF', numeroServico: 1, dataInicioProtocolo: '', touroId: 'tx-usado', touroOutro: '', tecnico: '', custo: '', observacoes: '', createdAt: '2026-03-01T10:00:00Z' },
    ],
  };
}

t('vaca sem nada ligado: pode excluir; a vaca com parto/IATF não, e o motivo diz o que tem', () => {
  const d = cenario();
  const livre = planoExcluirAnimal(d, 'm:x-livre');
  assert.ok(livre.ok && livre.pesagens === 0 && livre.mudancas.excluirCadastros[0].id === 'x-livre');
  const comparto = planoExcluirAnimal(d, 'm:x-comparto');
  assert.ok(!comparto.ok); assert.ok(comparto.bloqueios.some((b) => /parto/.test(b)) && comparto.bloqueios.some((b) => /IATF/.test(b)), comparto.bloqueios.join('|'));
});

t('vaca só com pesagem: pode, e as pesagens saem junto (excluir pesagem antes do cadastro)', () => {
  const d = cenario();
  const p = planoExcluirAnimal(d, 'm:x-compesagem');
  assert.ok(p.ok && p.pesagens === 1);
  assert.deepStrictEqual(p.mudancas.excluir, [{ tipo: 'pesagem', id: 'xp-1' }]);
  const posts = L.postsDeMudancas(p.mudancas);
  assert.deepStrictEqual(posts, [{ action: 'excluirEventos', tipo: 'pesagem', ids: ['xp-1'] }, { action: 'excluirMatrizes', ids: ['x-compesagem'] }]);
  const novo = L.aplicarMudancasNoEstado(d, p.mudancas);
  assert.ok(!novo.matrizes.some((m) => m.id === 'x-compesagem') && !novo.eventos.some((e) => e.id === 'xp-1'));
  assert.strictEqual(novo.matrizes.length, d.matrizes.length - 1);
});

t('cria: com venda ligada não exclui; só com pesagem exclui nascimento e pesagem; novilha dela vai junto (ficha da novilha leva à cria)', () => {
  const d = cenario();
  const vendida = planoExcluirAnimal(d, 'c:xn-3'); assert.ok(!vendida.ok && vendida.bloqueios.some((b) => /venda/.test(b)));
  const c2 = planoExcluirAnimal(d, 'c:xn-2');
  assert.ok(c2.ok); assert.deepStrictEqual(c2.mudancas.excluir, [{ tipo: 'pesagem', id: 'xp-2' }, { tipo: 'nascimento', id: 'xn-2' }]);
  assert.deepStrictEqual(L.postsDeMudancas(c2.mudancas).map((p) => p.action + ':' + (p.tipo || '')), ['excluirEventos:pesagem', 'excluirEventos:nascimento']);
  const nov = planoExcluirAnimal(d, 'c:xn-nov');
  assert.ok(nov.ok); assert.strictEqual(nov.mudancas.excluirCadastros[0].id, 'cria-xn-nov'); assert.strictEqual(nov.pesagens, 1);
  assert.ok(/novilha/.test(nov.titulo));
  const daNovilha = planoExcluirAnimal(d, 'm:cria-xn-nov');
  assert.deepStrictEqual(daNovilha.mudancas, nov.mudancas);
  const novo = L.aplicarMudancasNoEstado(d, nov.mudancas);
  assert.ok(!novo.eventos.some((e) => e.id === 'xn-nov') && !novo.matrizes.some((m) => m.id === 'cria-xn-nov'));
  assert.deepStrictEqual(L.postsDeMudancas(nov.mudancas).map((p) => p.action + ':' + (p.tipo || '')), ['excluirEventos:pesagem', 'excluirEventos:nascimento', 'excluirMatrizes:']);
  assert.ok(c2.avisos.length === 0 && planoExcluirAnimal(d, 'c:xn-1').avisos.length === 1, 'aviso sobre a mãe quando há mãe');
});

t('touro e boi: touro usado em IATF ou protocolo não exclui; livre exclui; boi leva as pesagens dele', () => {
  const d = cenario();
  const usado = planoExcluirAnimal(d, 't:tx-usado'); assert.ok(!usado.ok && usado.bloqueios.length === 2, usado.bloqueios.join('|'));
  const livre = planoExcluirAnimal(d, 't:tx-livre'); assert.ok(livre.ok);
  assert.deepStrictEqual(L.postsDeMudancas(livre.mudancas), [{ action: 'excluirTouros', ids: ['tx-livre'] }]);
  const boi = planoExcluirAnimal(d, 't:boi-1'); assert.ok(boi.ok && boi.pesagens === 1);
  assert.ok(/Boi 8001/.test(boi.titulo));
  const novo = L.aplicarMudancasNoEstado(d, boi.mudancas);
  assert.ok(!novo.touros.some((x) => x.id === 'boi-1') && !novo.eventos.some((e) => e.id === 'xp-boi'));
  assert.ok(planoExcluirAnimal(d, 'm:nao-existe').erro && planoExcluirAnimal(d, 'z:1').erro);
  assert.ok(/e 1 pesagem/.test(resumoExclusaoAnimal(boi)));
});

t('busca única: exato, começa, no meio (a partir do 2º número) e ordem por relevância', () => {
  assert.strictEqual(rankBrinco('2194', '2194'), 0); assert.strictEqual(rankBrinco('02194', '2194'), 0);
  assert.strictEqual(rankBrinco('21945', '2194'), 1); assert.strictEqual(rankBrinco('12194', '2194'), 2);
  assert.strictEqual(rankBrinco('12194', '1'), 1); assert.strictEqual(rankBrinco('2194', '1'), -1, '1 número só acha os que começam');
  assert.ok(!temBrinco('', '21') && !temBrinco('2194', ''));
  const lista = ['12194', '2195', '2194', '21941', '3219'];
  assert.deepStrictEqual(porRelevancia(lista, '2194', (x) => x), ['2194', '21941', '12194', '2195', '3219']);
  assert.deepStrictEqual(porRelevancia(lista, '21', (x) => x), ['2195', '2194', '21941', '12194', '3219']);
  assert.strictEqual(porRelevancia(lista, '2', (x) => x), lista, '1 número não reordena');
  assert.deepStrictEqual(porRelevancia([{ a: '77', b: '12194' }, { a: '2194', b: '5' }], '2194', (x) => [x.a, x.b]).map((x) => x.a), ['2194', '77']);
});
console.log(`${ok} testes do app 11.11 ok`);
