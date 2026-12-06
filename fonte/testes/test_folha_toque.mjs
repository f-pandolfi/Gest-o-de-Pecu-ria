// App 11.14: leitura da folha do curral -> marcações do toque. Dados inventados (nenhum animal real).
import assert from 'assert';
import { mapearFolha, lerDias } from '../src/folhaToque.js';
import { interpretarLinha, interpretarRodape } from '../src/leituraFolha.js';
import { lerRegras } from '../src/regrasToque.js';

let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const M = (id, brinco, extra) => ({ id, brinco, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas', raca: 'Nelore', ...extra });
const nasc = (id, mae, data, bez, sexo) => ({ id, tipo: 'nascimento', data, matrizId: mae, sexo: sexo || 'Fêmea', brincoBezerro: bez, resultadoParto: 'Vivo' });
const dados = () => ({
  matrizes: [
    M('m1', '3001'), M('m2', '3002'), M('m3', '3003', { status: 'Cheia' }), M('m4', '3004'), M('m5', '3005'), M('m6', '3006'), M('m7', '3007'), M('m8', '3008'),
    M('n1', '5001', { categoria: 'Novilha', lote: 'NOVILHAS' }), M('n2', '5002', { categoria: 'Novilha', lote: 'NOVILHAS' }), M('n3', '5003', { categoria: 'Novilha', lote: 'NOVILHAS' }),
    M('v4053', '4053', { status: 'Cheia' }), // vaca com o mesmo número de uma novilha da folha
    M('vend', '3099', { status: 'Vendida' }),
  ],
  touros: [], protocolos: [],
  eventos: [
    nasc('p1', 'm1', '2026-03-01', '6001'), nasc('p3', 'm3', '2026-03-10', '6003'), nasc('p4', 'm4', '2026-03-01', '6004'), nasc('p6', 'm6', '2026-02-01', '6006'),
    nasc('p7', 'm7', '2026-03-01', '6007'), nasc('p8', 'm8', '2026-03-31', '6008'), nasc('p53', 'v4053', '2026-11-06', '6053'), nasc('c5001', 'm2', '2025-02-01', '5001'), nasc('c4053', 'm2', '2025-03-01', '4053'),
  ],
  config: {},
});
const L = (n, brinco, cat, sit, cv, dias, obs, nota) => ({ n, brinco, categoria: cat, situacao: sit, cv, dias, obs: obs || '', nota: nota || '', rodape: false });
const leitura = (linhas) => ({ data: '2026-12-05', linhas, anotacoes: [] });
const por = (r, brinco) => r.linhas.find((x) => x.brinco === brinco);

t('interpreta as linhas no formato da folha (n|brinco|categoria|situação|c/v|dias|obs|nota)', () => {
  assert.deepStrictEqual(interpretarLinha('20|1111|V|V|V|D|estava tremendo. Descarte.|D = descarte'), { n: 20, brinco: '1111', categoria: 'V', situacao: 'V', cv: 'V', dias: 'D', obs: 'estava tremendo. Descarte.', nota: 'D = descarte', rodape: false });
  assert.strictEqual(interpretarLinha('9|504|V|C||||').cv, ''); assert.strictEqual(interpretarLinha('9|504|V|C||||').situacao, 'C');
  const r = interpretarRodape('4053|N|c|90||rodapé'); assert.strictEqual(r.cv, 'C'); assert.strictEqual(r.rodape, true); assert.strictEqual(r.dias, '90');
});
t('dias: número, meses, D e lixo', () => {
  assert.deepStrictEqual(lerDias('120', 30), { tipo: 'dias', dias: 120 }); assert.strictEqual(lerDias('4 meses', 30).dias, 120);
  assert.strictEqual(lerDias('D', 30).tipo, 'descarte'); assert.strictEqual(lerDias('', 30).tipo, 'vazio'); assert.strictEqual(lerDias('1x0', 30).tipo, 'invalido');
});
t('cheia com dias vira marcação; vazia também; sem marca não grava e fica como "sem marca"', () => {
  const r = mapearFolha(dados(), leitura([L(1, '3001', 'V', 'V', 'C', '120'), L(2, '3002', 'V', 'V', 'V', ''), L(3, '3005', 'V', 'V', '', '')]));
  assert.strictEqual(por(r, '3001').status, 'ok'); assert.deepStrictEqual({ r: por(r, '3001').marca.resultado, dg: por(r, '3001').marca.dg }, { r: 'Cheia', dg: '120' });
  assert.strictEqual(por(r, '3002').marca.resultado, 'Vazia'); assert.strictEqual(por(r, '3005').status, 'sem marca');
  assert.strictEqual(r.marcas.length, 2); assert.strictEqual(r.resumo.cheias, 1); assert.strictEqual(r.resumo.vazias, 1);
});
t('novilha: BOA = apta, Fraca = não apta (indução); casa novilha com novilha e vaca com vaca', () => {
  const r = mapearFolha(dados(), leitura([L(1, '5001', 'N', 'V', 'V', '', 'BOA'), L(2, '5002', 'N', 'V', 'V', '', 'Fraca'), L(3, '5003', 'N', 'V', '', '')]));
  assert.strictEqual(por(r, '5001').marca.apta, 'Sim'); assert.strictEqual(por(r, '5002').marca.apta, 'Não'); assert.strictEqual(por(r, '5003').status, 'sem marca');
  assert.strictEqual(por(r, '5001').matrizId, 'n1');
});
t('descarte (D ou palavra) fica segurado até o dono confirmar, e sai da lista de segurados quando ele manda gravar', () => {
  const lin = [L(1, '3004', 'V', 'V', 'V', 'D', 'estava tremendo. Descarte.'), L(2, '3006', 'V', 'V', 'V', '', 'Obs: D.')];
  const r = mapearFolha(dados(), leitura(lin));
  assert.strictEqual(por(r, '3004').status, 'segurar'); assert.strictEqual(por(r, '3006').status, 'segurar'); assert.strictEqual(r.marcas.length, 0); assert.strictEqual(r.segurados.length, 2);
  const f = mapearFolha(dados(), leitura(lin), { forcar: new Set([0]) });
  assert.strictEqual(por(f, '3004').status, 'ok'); assert.strictEqual(por(f, '3004').marca.resultado, 'Descarte'); assert.strictEqual(f.segurados.length, 1); assert.strictEqual(f.marcas.length, 1);
});
t('dias impossíveis (280), rasurados e prenhez que começou antes do último parto ficam segurados', () => {
  const r = mapearFolha(dados(), leitura([
    L(1, '3008', 'V', 'V', 'C', '280'),
    L(2, '3007', 'V', 'V', 'C', '210', '', 'dias rasurados, leitura 210'),
    L(3, '4053', 'V', 'V', 'C', '90'), // parto em 06/11/26: 90 dias de prenhez em 05/12 seria concepção antes do parto
  ]));
  assert.strictEqual(por(r, '3008').status, 'segurar'); assert.strictEqual(por(r, '3007').status, 'segurar'); assert.strictEqual(por(r, '4053').status, 'segurar');
  assert.ok(/parto/i.test(por(r, '4053').motivo));
});
t('brinco que não existe, novilha da folha só com vaca no cadastro, garrote, vendida e linha vazia', () => {
  const r = mapearFolha(dados(), leitura([L(1, '9999', 'V', 'V', 'C', '60'), L(2, '4053', 'N', 'V', 'C', '90'), L(3, '3564', 'G', 'D', '', ''), L(4, '3099', 'V', 'V', 'C', '90'), L(5, '', 'V', 'V', '', '')]));
  assert.strictEqual(por(r, '9999').status, 'sem cadastro'); assert.strictEqual(por(r, '4053').status, 'sem cadastro'); assert.ok(/cria/i.test(por(r, '4053').motivo));
  assert.strictEqual(por(r, '3564').status, 'ignorada'); assert.strictEqual(por(r, '3099').status, 'sem cadastro');
  assert.strictEqual(r.marcas.length, 0); assert.ok(r.semCadastro.length >= 3);
});
t('rodapé escrito à mão vale como novilha e entra com a marcação', () => {
  const rod = { ...interpretarRodape('5003|N|V||Fraca|rodapé'), };
  const r = mapearFolha(dados(), leitura([rod]));
  assert.strictEqual(por(r, '5003').status, 'ok'); assert.strictEqual(por(r, '5003').marca.apta, 'Não');
});
t('a mesma vaca duas vezes na folha não vira duas marcações', () => {
  const r = mapearFolha(dados(), leitura([L(1, '3001', 'V', 'V', 'C', '120'), L(2, '3001', 'V', 'V', 'C', '120')]));
  assert.ok(r.marcas.filter((m) => m.matrizId === 'm1').length <= 1);
  assert.ok(r.linhas.some((x) => x.confirmar.length || x.motivo || x.status !== 'ok'));
});
t('sequência de números da folha com salto vira alerta de leitura', () => {
  const r = mapearFolha(dados(), leitura([L(1, '3001', 'V', 'V', 'C', '120'), L(2, '3002', 'V', 'V', 'V', ''), L(5, '3003', 'V', 'C', '', '')]));
  assert.ok(r.alertasLeitura.length >= 1);
});
t('naFolha tem só os animais que apareceram na folha', () => {
  const r = mapearFolha(dados(), leitura([L(1, '3001', 'V', 'V', 'C', '120')]));
  assert.ok(r.naFolha.has('m1') && !r.naFolha.has('m2'));
});
t('regras: palavras e padrões válidos mesmo com lixo na planilha', () => {
  const R = lerRegras({ regrasToque: '{"diasInducao":"abc","retiradaTouros":"ontem","palavrasApta":" ok "}' });
  assert.strictEqual(R.diasInducao, 30); assert.strictEqual(R.retiradaTouros, '2026-11-01'); assert.strictEqual(R.palavrasApta, 'ok');
  assert.strictEqual(lerRegras({ regrasToque: 'isto não é json' }).diasInducao, 30);
});
console.log(`\nfolha do toque: ${ok} testes passaram`);
