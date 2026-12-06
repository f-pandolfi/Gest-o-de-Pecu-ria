// App 11.15: alertas do dono por brinco, FUNDO = fraca, ordem das regras. Dados inventados.
import assert from 'assert';
import { lerAlertasBrinco, alertasAtivosDoBrinco, comNovoAlerta, comBaixaNoAlerta, chaveBrinco } from '../src/alertasBrinco.js';
import { mapearFolha } from '../src/folhaToque.js';
import { lerRegras, achaPalavra } from '../src/regrasToque.js';

let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };

t('chave do brinco ignora zeros à esquerda e caixa', () => { assert.strictEqual(chaveBrinco(' 04049 '), '4049'); assert.strictEqual(chaveBrinco('E5'), 'e5'); assert.strictEqual(chaveBrinco('219/1413'), '219/1413'); });
t('cria, lê, acha pelo brinco e dá baixa', () => {
  let cfg = {};
  cfg = { alertasBrinco: comNovoAlerta(cfg, { brinco: 4049, texto: 'Observar duplicidade: vaca 4049 e novilha 4049', origem: 'toque 05/12/26', data: '2026-12-06' }) };
  assert.strictEqual(lerAlertasBrinco(cfg).length, 1);
  assert.strictEqual(alertasAtivosDoBrinco(cfg, '4049').length, 1); assert.strictEqual(alertasAtivosDoBrinco(cfg, 4049).length, 1); assert.strictEqual(alertasAtivosDoBrinco(cfg, '4050').length, 0);
  const id = lerAlertasBrinco(cfg)[0].id;
  cfg = { alertasBrinco: comBaixaNoAlerta(cfg, id, '2026-12-20') };
  assert.strictEqual(alertasAtivosDoBrinco(cfg, '4049').length, 0); assert.strictEqual(lerAlertasBrinco(cfg)[0].resolvido, '2026-12-20'); // a baixa guarda o histórico
});
t('config inválida ou vazia não quebra', () => { assert.deepStrictEqual(lerAlertasBrinco({}), []); assert.deepStrictEqual(lerAlertasBrinco({ alertasBrinco: 'lixo' }), []); assert.deepStrictEqual(lerAlertasBrinco({ alertasBrinco: '[{"id":"x"}]' }), []); });
t('o mesmo alerta gravado duas vezes não duplica', () => {
  const a = { brinco: '4049', texto: 'x', data: '2026-12-06' };
  const c1 = { alertasBrinco: comNovoAlerta({}, a) }; const c2 = { alertasBrinco: comNovoAlerta(c1, a) };
  assert.strictEqual(lerAlertasBrinco(c2).length, 1);
});
t('FUNDO marca como fraca (indução)', () => {
  const R = lerRegras({}); assert.ok(achaPalavra('Fraca / FUNDO', R.palavrasFraca)); assert.ok(achaPalavra('FUNDO', R.palavrasFraca)); assert.ok(!achaPalavra('BOA', R.palavrasFraca));
});
t('a leitura da folha avisa quando o brinco tem alerta do dono, sem segurar a linha', () => {
  const dados = {
    matrizes: [{ id: 'v4049', brinco: 4049, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas' }], touros: [], protocolos: [], eventos: [],
    config: { alertasBrinco: comNovoAlerta({}, { brinco: '4049', texto: 'Observar duplicidade', data: '2026-12-06' }) },
  };
  const r = mapearFolha(dados, { data: '2026-12-05', linhas: [{ n: 1, brinco: '4049', categoria: 'V', situacao: 'V', cv: 'C', dias: '90', obs: '', nota: '', rodape: false }], anotacoes: [] });
  const l = r.linhas[0];
  assert.ok(l.confirmar.some((c) => /Alerta do dono neste brinco: Observar duplicidade/.test(c.texto)));
  assert.strictEqual(l.status, 'ok'); // o alerta é aviso (média), não segura
});
console.log(`${ok} testes ok`);
