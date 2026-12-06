// App 11.14: tratamento do toque (lote de inseminação, indução, cheias com previsão, não passaram, pontos de atenção). Dados inventados.
import assert from 'assert';
import { mapearFolha } from '../src/folhaToque.js';
import { aplicarToque } from '../src/manejo.js';
import { tratarToque, tratamentoDoUltimoToque, RELATORIOS_POS_TOQUE, lerPendencias } from '../src/tratamentoToque.js';
import { lerRegras } from '../src/regrasToque.js';

let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const HOJE = '2026-12-06'; const DATA = '2026-12-05';
const M = (id, brinco, extra) => ({ id, brinco, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas', raca: 'Nelore', ...extra });
const N = (id, brinco, extra) => M(id, brinco, { categoria: 'Novilha', lote: 'NOVILHAS', dataNascimento: '2024-08-01', ...extra });
const nasc = (id, mae, data, bez) => ({ id, tipo: 'nascimento', data, matrizId: mae, sexo: 'Fêmea', brincoBezerro: bez, resultadoParto: 'Vivo' });
const dados = () => ({
  matrizes: [
    M('v1', '3001', { status: 'Cheia' }), M('v2', '3002'), M('v3', '3003'), M('v4', '3004'), M('v5', '3005'), M('v6', '3006', { status: 'Cheia' }), M('v7', '3007'),
    M('v8', '3008'), // pariu depois da retirada dos touros e não passou no curral
    M('v9', '3009'), // pariu depois da retirada, parida há mais de 35 dias
    N('n1', '5001'), N('n2', '5002'), N('n3', '5003'), N('n4', '5004'),
  ],
  touros: [], protocolos: [],
  eventos: [
    nasc('p1', 'v1', '2026-03-01', '6001'), nasc('p2', 'v2', '2026-03-05', '6002'), nasc('p3', 'v3', '2026-03-10', '6003'), nasc('p4', 'v4', '2026-03-01', '6004'),
    nasc('p5', 'v5', '2026-02-01', '6005'), nasc('p6', 'v6', '2026-01-20', '6006'), nasc('p7', 'v7', '2026-03-20', '6007'),
    nasc('p8', 'v8', '2026-11-20', '6008'), nasc('p9', 'v9', '2026-10-30', '6009'),
    // cheia do cadastro (v6) com previsão antiga do toque anterior
    { id: 'd0', tipo: 'diagnostico', data: '2026-07-01', matrizId: 'v6', resultado: 'Prenhe', dg: 60, toqueId: 'T0' },
  ],
  config: {},
});
const L = (n, brinco, cat, cv, dias, obs) => ({ n, brinco, categoria: cat, situacao: 'V', cv, dias: dias || '', obs: obs || '', nota: '', rodape: false });
function rodar(extraLinhas) {
  const d = dados();
  const folha = mapearFolha(d, { data: DATA, linhas: [
    L(1, '3001', 'V', 'C', '120'), L(2, '3002', 'V', 'C', '150'), L(3, '3003', 'V', 'V'), L(4, '3004', 'V', 'V', '', 'Descarte'),
    L(5, '3007', 'V', 'C', '280'), L(6, '3009', 'V', 'V'),
    L(7, '5001', 'N', 'V', '', 'BOA'), L(8, '5002', 'N', 'V', '', 'Fraca'), L(9, '5003', 'N', 'C', '60'),
    ...(extraLinhas || []),
  ] });
  const sessao = { id: 'tq-teste', data: DATA, veterinario: 'Vet', metodo: 'Toque retal', aplicacoes: [], observacoes: '' };
  const r = aplicarToque(d, sessao, folha.marcas);
  return { d, folha, r, estado: r.estado };
}

t('aplicarToque grava cheia, vazia e novilha e atualiza o status das cheias', () => {
  const { r, estado } = rodar();
  assert.ok(r.aplicados.length >= 6); assert.strictEqual(r.rejeitados.length, 0);
  assert.strictEqual(estado.matrizes.find((m) => m.id === 'v2').status, 'Cheia'); assert.strictEqual(estado.matrizes.find((m) => m.id === 'v3').status, 'Vazia');
  assert.strictEqual(estado.matrizes.find((m) => m.id === 'n3').status, 'Cheia');
  assert.ok(r.eventosParaGravar.filter((e) => e.tipo === 'diagnostico').every((e) => e.evento.toqueId === 'tq-teste'));
});
t('previsão de parto = data do toque − dias de prenhez + 285', () => {
  const { estado, folha } = rodar();
  const tr = tratamentoDoUltimoToque(estado, HOJE, lerRegras({}));
  const c = tr.grupos.cheia.find((l) => l.brinco === '3001');
  assert.strictEqual(c.dg, '120'); assert.strictEqual(c.previsao, '2027-05-19'); assert.strictEqual(c.mesParto, '2027-05'); assert.strictEqual(folha.marcas.length, 7);
});
t('novilha apta e vaca parida depois da retirada dos touros entram no lote de inseminação; fraca vai para indução', () => {
  const { estado } = rodar();
  const tr = tratamentoDoUltimoToque(estado, HOJE, lerRegras({}));
  const insem = tr.grupos.inseminacao.map((l) => l.brinco);
  assert.ok(insem.includes('5001'), 'novilha BOA'); assert.ok(insem.includes('3008'), 'parida em 20/11, depois da retirada (não passou no curral)'); assert.ok(!insem.includes('3009'), 'parida em 30/10 é ANTES da retirada em 01/11');
  assert.deepStrictEqual(tr.grupos.inducao.map((l) => l.brinco), ['5002']);
  const v8 = tr.grupos.inseminacao.find((l) => l.brinco === '3008');
  assert.strictEqual(v8.aptaEm, '2026-12-25'); assert.strictEqual(v8.diasParaApta, 19);
  assert.strictEqual(tr.kpis.janelaInducaoAte, '2027-01-04');
});
t('o lote do animal NÃO muda sozinho', () => {
  const { d, estado } = rodar();
  const antes = new Map(d.matrizes.map((m) => [m.id, m.lote]));
  estado.matrizes.forEach((m) => assert.strictEqual(m.lote, antes.get(m.id), `lote de ${m.brinco}`));
});
t('quem não passou no curral aparece em "Não passaram" e fora dos outros grupos de resultado', () => {
  const { estado } = rodar();
  const tr = tratamentoDoUltimoToque(estado, HOJE, lerRegras({}));
  const aus = tr.ausentes.map((l) => l.brinco);
  ['3005', '3006', '3008', '5004'].forEach((b) => assert.ok(aus.includes(b), `${b} não passou`));
  ['3001', '3002', '3003', '5001', '5002', '5003'].forEach((b) => assert.ok(!aus.includes(b), `${b} passou`));
  assert.strictEqual(tr.kpis.ausentes, aus.length);
});
t('descarte e dias impossíveis ficam aguardando confirmação e não entram como avaliação gravada', () => {
  const { folha, estado, d } = rodar();
  assert.deepStrictEqual(folha.segurados.map((s) => s.matrizId).sort(), ['v4', 'v7']);
  const diags = estado.eventos.filter((e) => e.tipo === 'diagnostico' && e.toqueId === 'tq-teste').map((e) => e.matrizId);
  assert.ok(!diags.includes('v4') && !diags.includes('v7'));
  // sem as pendências o painel não sabe; com elas (config do toque) mostra o grupo
  const cfg = { toquePendencias: JSON.stringify({ toqueId: 'tq-teste', data: DATA, itens: folha.segurados, semCadastro: [], foraDaFolha: d.matrizes.filter((m) => !folha.naFolha.has(m.id)).map((m) => m.id) }) };
  const tr = tratamentoDoUltimoToque({ ...estado, config: cfg }, HOJE, lerRegras({}));
  assert.deepStrictEqual(tr.grupos.segurado.map((l) => l.brinco), ['3004', '3007']); assert.strictEqual(tr.kpis.segurados, 2);
  assert.ok(!tr.ausentes.some((l) => ['3004', '3007'].includes(l.brinco)), 'segurado não é "não passou"');
  assert.strictEqual(tr.ausentes.find((l) => l.brinco === '3005').naFolha, false, '3005 nem estava na folha desta leitura');
  assert.ok(lerPendencias(cfg) && lerPendencias(cfg).itens.length === 2); assert.strictEqual(lerPendencias({}), null); assert.strictEqual(lerPendencias({ toquePendencias: 'lixo' }), null);
});
t('regras ajustáveis mudam o resultado: retirada dos touros e dias mínimos de parida', () => {
  const { estado } = rodar();
  const a = tratamentoDoUltimoToque(estado, HOJE, lerRegras({ regrasToque: JSON.stringify({ retiradaTouros: '2026-10-01' }) }));
  assert.ok(a.grupos.inseminacao.some((l) => l.brinco === '3009'), 'com a retirada em 01/10, a parida de 30/10 entra');
  const b = tratamentoDoUltimoToque(estado, HOJE, lerRegras({ regrasToque: JSON.stringify({ diasMinPosParto: 60 }) }));
  assert.strictEqual(b.grupos.inseminacao.find((l) => l.brinco === '3008').aptaEm, '2027-01-19');
  const c = tratamentoDoUltimoToque(estado, HOJE, lerRegras({ regrasToque: JSON.stringify({ diasInducao: 45 }) }));
  assert.strictEqual(c.kpis.janelaInducaoAte, '2027-01-19');
});
t('relatórios: cada um tem título, resumo e seções com colunas; brincos em ordem crescente', () => {
  const { estado } = rodar();
  const tr = tratamentoDoUltimoToque(estado, HOJE, lerRegras({}));
  assert.strictEqual(RELATORIOS_POS_TOQUE.length, 5);
  RELATORIOS_POS_TOQUE.forEach((def) => {
    const rel = def.fn(tr, estado, HOJE);
    assert.ok(rel.titulo && Array.isArray(rel.resumo) && rel.secoes.length >= 1, def.id);
    rel.secoes.forEach((s) => { assert.ok(s.colunas.length && Array.isArray(s.linhas), `${def.id} ${s.titulo}`); s.linhas.forEach((l) => s.colunas.forEach((c) => assert.ok(c.k in l || l[c.k] === undefined, c.k))); });
  });
  const aus = RELATORIOS_POS_TOQUE.find((d) => d.id === 'tq-ausentes').fn(tr, estado, HOJE).secoes[0].linhas.map((l) => Number(l.brinco));
  assert.deepStrictEqual(aus, aus.slice().sort((a, b) => a - b));
  const ind = RELATORIOS_POS_TOQUE.find((d) => d.id === 'tq-inducao').fn(tr, estado, HOJE);
  assert.ok(ind.secoes[0].linhas.some((l) => l.brinco === '5002'));
});
t('sem nenhum toque o tratamento diz que não há toque e não quebra', () => {
  const d = dados(); d.eventos = d.eventos.filter((e) => e.tipo !== 'diagnostico');
  const tr = tratamentoDoUltimoToque(d, HOJE, lerRegras({}));
  assert.strictEqual(tr.temToque, false);
  RELATORIOS_POS_TOQUE.forEach((def) => assert.ok(def.fn(tr, d, HOJE).titulo));
});
t('tratarToque direto (antes de gravar) com as marcações da folha', () => {
  const { d, folha } = rodar();
  const tr = tratarToque(d, { data: DATA, marcas: folha.marcas, segurados: folha.segurados, naFolha: folha.naFolha }, { hoje: HOJE, regras: lerRegras({}) });
  assert.strictEqual(tr.kpis.cheias, 3); assert.strictEqual(tr.kpis.segurados, 2);
});
console.log(`\ntratamento do toque: ${ok} testes passaram`);
