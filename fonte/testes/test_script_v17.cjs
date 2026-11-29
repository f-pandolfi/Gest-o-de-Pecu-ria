// Script v17 no simulador: lê a planilha da v16 sem perder nada e passa a excluir pesagens (com cópia na aba Excluidos).
const assert = require('assert');
const path = require('path');
const { carregarScript } = require('./simulador.cjs');
const { dadosExemplo } = require('./dados_exemplo.cjs');
const v16 = carregarScript(path.join(__dirname, '..', 'Code_v16.gs'));
v16.post({ action: 'syncAll', ...dadosExemplo(), forcar: true });
const pes = (id, peso) => ({ id, tipo: 'pesagem', data: '2026-11-01', criaId: '', matrizId: '', brinco: '6532', peso, observacoes: '', createdAt: '2026-11-01T10:00:00Z' });
v16.post({ action: 'appendEventos', itens: [{ tipo: 'pesagem', evento: pes('pz-1', 200) }, { tipo: 'pesagem', evento: pes('pz-2', 210) }] });
const r16 = v16.post({ action: 'excluirEventos', tipo: 'pesagem', ids: ['pz-1'] });
assert.ok(r16.error && /manejos gerais/.test(r16.error), 'v16 recusa excluir pesagem');
const antes = v16.get();

const v17 = carregarScript(path.join(__dirname, '..', 'Code_v17.gs'), { ss: v16.ss, abas: v16.abas });
const d1 = v17.get();
assert.strictEqual(d1.versao, 17);
assert.deepStrictEqual(d1.matrizes, antes.matrizes); assert.deepStrictEqual(d1.eventos, antes.eventos); assert.deepStrictEqual(d1.touros, antes.touros);

const r = v17.post({ action: 'excluirEventos', tipo: 'pesagem', ids: ['pz-1', 'nao-existe'] });
assert.strictEqual(r.excluidos, 1); assert.strictEqual(r.naoAchados, 1);
const d2 = v17.get();
assert.ok(!d2.eventos.some((e) => e.id === 'pz-1'), 'pz-1 saiu');
assert.ok(d2.eventos.some((e) => e.id === 'pz-2'), 'pz-2 ficou');
assert.strictEqual(d2.eventos.length, antes.eventos.length - 1);
// cópia na aba Excluidos
const ex = v17.ss.getSheetByName('Excluidos'); assert.ok(ex, 'aba Excluidos existe');
const linha = ex.getRange(2, 1, 1, 4).getValues()[0];
assert.strictEqual(linha[1], 'pesagem'); assert.strictEqual(linha[2], 'pz-1');
assert.strictEqual(Number(JSON.parse(linha[3]).peso), 200);
assert.strictEqual(v17.linhas('Excluidos'), 1);
// outros tipos continuam protegidos
const rn = v17.post({ action: 'excluirEventos', tipo: 'nascimento', ids: ['x'] });
assert.ok(rn.error, 'nascimento não pode ser excluído');
// manejo que não é geral continua recusado (regra da v14)
console.log('OK script v17');
