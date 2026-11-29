// Script v18 no simulador: lê a planilha da v17 sem perder nada e exclui matriz, touro e nascimento (com travas e cópia em Excluidos).
const assert = require('assert');
const path = require('path');
const { carregarScript } = require('./simulador.cjs');
const { dadosExemplo } = require('./dados_exemplo.cjs');
let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const v17 = carregarScript(path.join(__dirname, '..', 'Code_v17.gs'));
v17.post({ action: 'syncAll', ...dadosExemplo(), forcar: true });
const M = (id, brinco) => ({ id, brinco, categoria: 'Vaca', raca: 'Nelore', lote: 'Paridas', dataNascimento: '', partosAnteriores: 0, status: 'Vazia', createdAt: '2026-08-13T14:35:16.579Z', destino: '', dataBaixa: '', motivoBaixa: '' });
const nasc = (id, brinco, mae, extra) => ({ id, tipo: 'nascimento', data: '2026-02-01', matrizId: mae || '', resultadoParto: 'Vivo', sexo: 'Macho', pesoNascer: '', brincoBezerro: brinco, pelagem: '', touroId: '', touroOutro: '', observacoes: '', createdAt: '2026-02-01T10:00:00Z', ...extra });
const pes = (id, extra) => ({ id, tipo: 'pesagem', data: '2026-10-01', criaId: '', matrizId: '', brinco: '', peso: 200, observacoes: '', createdAt: '2026-10-01T10:00:00Z', ...extra });
v17.post({ action: 'upsertMatrizes', matrizes: [M('x-livre', 9001), M('x-comparto', 9002), M('x-compesagem', 9003), M('x-nova', 9004)] });
v17.post({ action: 'appendEventos', itens: [
  { tipo: 'nascimento', evento: nasc('xn-1', 9101, 'x-comparto') },
  { tipo: 'nascimento', evento: nasc('xn-2', 9102, '') },
  { tipo: 'nascimento', evento: nasc('xn-3', 9103, '') },
  { tipo: 'pesagem', evento: pes('xp-1', { matrizId: 'x-compesagem', brinco: '9003' }) },
  { tipo: 'pesagem', evento: pes('xp-2', { criaId: 'xn-2', brinco: '9102' }) },
  { tipo: 'vendaitem', evento: { id: 'xv-1', tipo: 'vendaitem', vendaId: 'xv', data: '2026-11-01', brinco: '9103', tipoAnimal: 'Bezerro', peso: 250, valorKg: 10, valor: 2500, criaId: 'xn-3', matrizId: '', comprador: 'Z', createdAt: '2026-11-01T10:00:00Z' } },
] });
v17.post({ action: 'appendTouro', touro: { id: 'tx-livre', nome: 'Livre', raca: 'Nelore', tipo: 'Touro vivo', createdAt: '2026-08-13T14:35:16.579Z' } });
v17.post({ action: 'appendTouro', touro: { id: 'tx-usado', nome: 'Usado', raca: 'Nelore', tipo: 'Touro vivo', createdAt: '2026-08-13T14:35:16.579Z' } });
v17.post({ action: 'appendEvento', tipo: 'iatf', evento: { id: 'xi-1', tipo: 'iatf', data: '2026-03-01', matrizId: 'x-livre-fora', tipoServico: 'Monta', numeroServico: 1, dataInicioProtocolo: '', touroId: 'tx-usado', touroOutro: '', tecnico: '', custo: '', observacoes: '', createdAt: '2026-03-01T10:00:00Z' } });
const antes = v17.get();
const r17 = v17.post({ action: 'excluirMatrizes', ids: ['x-livre'] });
assert.ok(r17.error && /desconhecida/.test(r17.error), 'v17 não conhece excluirMatrizes');

const v18 = carregarScript(path.join(__dirname, '..', 'Code_v18.gs'), { ss: v17.ss, abas: v17.abas });
t('lê a planilha da v17 sem perder nada', () => {
  const d = v18.get(); assert.strictEqual(d.versao, 18);
  assert.deepStrictEqual(d.matrizes, antes.matrizes); assert.deepStrictEqual(d.eventos, antes.eventos); assert.deepStrictEqual(d.touros, antes.touros);
});
t('matriz sem nada ligado é apagada e a cópia vai para Excluidos; as outras ficam', () => {
  const n0 = v18.get().matrizes.length;
  const r = v18.post({ action: 'excluirMatrizes', ids: ['x-livre', 'nao-existe'] });
  assert.strictEqual(r.excluidos, 1); assert.strictEqual(r.naoAchados, 1); assert.strictEqual(r.recusados, 0);
  const d = v18.get();
  assert.strictEqual(d.matrizes.length, n0 - 1); assert.ok(!d.matrizes.some((m) => m.id === 'x-livre'));
  assert.ok(d.matrizes.some((m) => m.id === 'x-comparto') && d.matrizes.some((m) => m.id === 'x-nova'));
  const ex = v18.ss.getSheetByName('Excluidos'); const l = ex.getRange(2, 1, 1, 4).getValues()[0];
  assert.strictEqual(l[1], 'matriz'); assert.strictEqual(l[2], 'x-livre'); assert.strictEqual(String(JSON.parse(l[3]).brinco), '9001');
});
t('matriz com parto ligado é recusada com o motivo; com pesagem só depois de apagar a pesagem', () => {
  const r = v18.post({ action: 'excluirMatrizes', ids: ['x-comparto'] });
  assert.strictEqual(r.excluidos, 0); assert.strictEqual(r.recusados, 1); assert.ok(/parto/.test(r.motivos['x-comparto']), JSON.stringify(r));
  const r2 = v18.post({ action: 'excluirMatrizes', ids: ['x-compesagem'] });
  assert.strictEqual(r2.recusados, 1); assert.ok(/pesagem/.test(r2.motivos['x-compesagem']));
  v18.post({ action: 'excluirEventos', tipo: 'pesagem', ids: ['xp-1'] });
  const r3 = v18.post({ action: 'excluirMatrizes', ids: ['x-compesagem'] });
  assert.strictEqual(r3.excluidos, 1);
  assert.ok(v18.get().matrizes.some((m) => m.id === 'x-comparto'));
});
t('touro: livre sai; touro usado em IATF é recusado', () => {
  const r = v18.post({ action: 'excluirTouros', ids: ['tx-livre', 'tx-usado'] });
  assert.strictEqual(r.excluidos, 1); assert.strictEqual(r.recusados, 1); assert.ok(/IATF/.test(r.motivos['tx-usado']));
  const d = v18.get(); assert.ok(!d.touros.some((x) => x.id === 'tx-livre')); assert.ok(d.touros.some((x) => x.id === 'tx-usado'));
});
t('nascimento: com venda ou pesagem ligada é recusado; sem nada sai (e as outras linhas ficam)', () => {
  const r = v18.post({ action: 'excluirEventos', tipo: 'nascimento', ids: ['xn-3', 'xn-2', 'xn-1'] });
  assert.strictEqual(r.excluidos, 1, JSON.stringify(r)); assert.strictEqual(r.recusados, 2);
  let d = v18.get(); assert.ok(!d.eventos.some((e) => e.id === 'xn-1')); assert.ok(d.eventos.some((e) => e.id === 'xn-2') && d.eventos.some((e) => e.id === 'xn-3'));
  v18.post({ action: 'excluirEventos', tipo: 'pesagem', ids: ['xp-2'] });
  const r2 = v18.post({ action: 'excluirEventos', tipo: 'nascimento', ids: ['xn-2'] });
  assert.strictEqual(r2.excluidos, 1);
  d = v18.get(); assert.ok(!d.eventos.some((e) => e.id === 'xn-2')); assert.ok(d.eventos.some((e) => e.id === 'xn-3'));
});
t('outros tipos continuam protegidos; manejo só o geral; pesagem (v17) continua', () => {
  assert.ok(v18.post({ action: 'excluirEventos', tipo: 'iatf', ids: ['xi-1'] }).error);
  assert.ok(v18.post({ action: 'excluirEventos', tipo: 'diagnostico', ids: ['x'] }).error);
  assert.ok(v18.get().eventos.some((e) => e.id === 'xi-1'));
});
console.log(`script v18: ${ok} ok`);
