// Script v16 no simulador: lê a planilha da v15 sem perder nada e grava sociedade e itens (abas Sociedades e SociedadeItens).
const assert = require('assert');
const path = require('path');
const { carregarScript } = require('./simulador.cjs');
const { dadosExemplo } = require('./dados_exemplo.cjs');
const v15 = carregarScript(path.join(__dirname, '..', 'Code_v15.gs'));
v15.post({ action: 'syncAll', ...dadosExemplo(), forcar: true });
const antes = v15.get();
const r15 = (() => { try { return v15.post({ action: 'appendEvento', tipo: 'sociedade', evento: { id: 's0' } }); } catch (e) { return { error: String(e.message || e) }; } })();
assert.ok(r15.error && /desconhecido/.test(r15.error), 'v15 não conhece sociedade');
const v16 = carregarScript(path.join(__dirname, '..', 'Code_v16.gs'), { ss: v15.ss, abas: v15.abas });
const d1 = v16.get();
assert.strictEqual(d1.versao, 16);
assert.deepStrictEqual(d1.matrizes, antes.matrizes); assert.deepStrictEqual(d1.eventos, antes.eventos); assert.deepStrictEqual(d1.touros, antes.touros);

const soc = { id: 'soc-1', data: '2026-03-08', socio: 'Edvan', percSocio: 70, dataFim: '', status: 'Em andamento', regra: 'Rendimento = peso final menos peso de saída; 30% fazenda e 70% sócio', observacoes: 'Saída de novilhas', createdAt: '2026-11-29T20:00:00.000Z' };
const itens = [
  { id: 'soc-1-1', sociedadeId: 'soc-1', data: '2026-03-08', brinco: '5022', tipoAnimal: 'Novilha', pesoSaida: 162, criaId: 'hist-5022-20250127', matrizId: '', situacao: 'Com o sócio', dataFim: '', pesoFinal: '', comprador: '', valorKg: '', valor: '', observacoes: '', createdAt: '2026-11-29T20:00:00.000Z' },
  { id: 'soc-1-2', sociedadeId: 'soc-1', data: '2026-03-08', brinco: '5047', tipoAnimal: 'Novilha', pesoSaida: 175, criaId: 'hist-5047-20250421', matrizId: 'reb-5047', situacao: 'Com o sócio', dataFim: '', pesoFinal: '', comprador: '', valorKg: '', valor: '', observacoes: 'cor preta', createdAt: '2026-11-29T20:00:00.000Z' },
];
v16.post({ action: 'appendEvento', tipo: 'sociedade', evento: soc });
const r = v16.post({ action: 'appendEventos', itens: itens.map((evento) => ({ tipo: 'sociedadeitem', evento })) });
assert.strictEqual(r.gravados, 2);
// reenvio não duplica
const r2 = v16.post({ action: 'appendEventos', itens: itens.map((evento) => ({ tipo: 'sociedadeitem', evento })) });
assert.strictEqual(r2.ignorados, 2);
let d2 = v16.get();
const s = d2.eventos.filter((e) => e.tipo === 'sociedade'); const it = d2.eventos.filter((e) => e.tipo === 'sociedadeitem');
assert.strictEqual(s.length, 1); assert.strictEqual(it.length, 2);
assert.strictEqual(s[0].socio, 'Edvan'); assert.strictEqual(String(s[0].data).slice(0, 10), '2026-03-08'); assert.strictEqual(Number(s[0].percSocio), 70);
assert.strictEqual(String(it[1].brinco), '5047'); assert.strictEqual(it[1].matrizId, 'reb-5047'); assert.strictEqual(Number(it[1].pesoSaida), 175);
// editar (volta, venda, data final) usa atualizarCampos
const a = v16.post({ action: 'atualizarCampos', tipo: 'sociedadeitem', itens: [{ id: 'soc-1-1', campos: { situacao: 'Vendido', dataFim: '2026-12-20', pesoFinal: 230, comprador: 'Leandro', valorKg: 9.5, valor: 2185 } }] });
assert.strictEqual(a.alterados, 1);
v16.post({ action: 'atualizarCampos', tipo: 'sociedade', itens: [{ id: 'soc-1', campos: { dataFim: '2026-12-20', status: 'Encerrada' } }] });
d2 = v16.get();
const i1 = d2.eventos.find((e) => e.id === 'soc-1-1'); const s1 = d2.eventos.find((e) => e.id === 'soc-1');
assert.strictEqual(i1.situacao, 'Vendido'); assert.strictEqual(Number(i1.pesoFinal), 230); assert.strictEqual(String(i1.dataFim).slice(0, 10), '2026-12-20'); assert.strictEqual(Number(i1.valor), 2185);
assert.strictEqual(String(s1.dataFim).slice(0, 10), '2026-12-20'); assert.strictEqual(s1.status, 'Encerrada');
// as outras abas continuam iguais
assert.deepStrictEqual(d2.matrizes, antes.matrizes); assert.deepStrictEqual(d2.touros, antes.touros);
assert.strictEqual(d2.eventos.filter((e) => !['sociedade', 'sociedadeitem'].includes(e.tipo)).length, antes.eventos.length);
// só manejo geral pode ser excluído (regra da v14 continua)
const ex = v16.post({ action: 'excluirEventos', tipo: 'sociedadeitem', ids: ['soc-1-1'] });
assert.ok(ex.error, 'sociedade não pode ser excluída pela ação de excluir');
console.log('script v16: ok');
