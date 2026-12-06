// Script v19 no simulador: lê a planilha da v18 sem perder nada e faz a leitura da folha (lerFolha) com o Claude de mentira.
const assert = require('assert');
const path = require('path');
const { carregarScript } = require('./simulador.cjs');
const { dadosExemplo } = require('./dados_exemplo.cjs');
let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const v18 = carregarScript(path.join(__dirname, '..', 'Code_v18.gs'));
v18.post({ action: 'syncAll', ...dadosExemplo(), forcar: true });
const antes = v18.get();

const resposta = (leitura, extra) => ({ codigo: 200, texto: { id: 'msg_1', stop_reason: 'tool_use', usage: { input_tokens: 5000, output_tokens: 900 }, content: [{ type: 'tool_use', name: 'registrar_folha', input: leitura }], ...extra } });
const LEITURA = { data: '2026-12-05', linhas: ['1|41|V|V|C|120||', '2|230|V|V||||'], rodapes: ['4053|N|C|90||rodapé'], anotacoes: ['Veterinário: Fulano'], pagina_ilegivel: false };
const arq = { tipo: 'application/pdf', dados: 'JVBERi0xLjQK' };

const v19 = carregarScript(path.join(__dirname, '..', 'Code_v19.gs'), { ss: v18.ss, abas: v18.abas }, {
  propriedades: { ANTHROPIC_API_KEY: 'chave-de-teste' },
  fetch: (url, opc, n) => resposta(LEITURA),
});
t('lê a planilha da v18 sem perder nada', () => {
  const d = v19.get(); assert.strictEqual(d.versao, 19);
  assert.deepStrictEqual(d.matrizes, antes.matrizes); assert.deepStrictEqual(d.eventos, antes.eventos);
});
t('guarda regrasToque, toquePendencias e alertasBrinco na aba Config', () => {
  const r = v19.post({ action: 'setConfig', config: { regrasToque: '{"diasInducao":25}', toquePendencias: '{"toqueId":"tq-1"}', alertasBrinco: '[{"id":"a1","brinco":"4049","texto":"observar"}]', chaveInventada: 'x' } });
  assert.strictEqual(r.gravadas, 3);
  assert.strictEqual(v19.get().config.alertasBrinco, '[{"id":"a1","brinco":"4049","texto":"observar"}]');
  const c = v19.get().config; assert.strictEqual(c.regrasToque, '{"diasInducao":25}'); assert.strictEqual(c.toquePendencias, '{"toqueId":"tq-1"}'); assert.ok(!('chaveInventada' in c));
});
t('lerFolha devolve a leitura e NÃO grava nada na planilha', () => {
  const d0 = v19.get();
  const r = v19.post({ action: 'lerFolha', modo: 'toque', arquivo: arq, nome: 'TOK.pdf (página 1 de 5)' });
  assert.strictEqual(r.ok, true); assert.deepStrictEqual(r.leitura.linhas, LEITURA.linhas); assert.deepStrictEqual(r.leitura.rodapes, LEITURA.rodapes); assert.strictEqual(r.leitura.data, '2026-12-05');
  assert.strictEqual(r.uso.output_tokens, 900);
  const d1 = v19.get(); assert.deepStrictEqual(d1.matrizes, d0.matrizes); assert.deepStrictEqual(d1.eventos, d0.eventos); assert.deepStrictEqual(d1.config, d0.config);
});
t('a chamada ao Claude leva a chave no cabeçalho, o PDF como documento, a ferramenta forçada e a regra de não interpretar', () => {
  const c = v19.chamadasFetch[v19.chamadasFetch.length - 1];
  assert.strictEqual(c.url, 'https://api.anthropic.com/v1/messages');
  assert.strictEqual(c.opc.headers['x-api-key'], 'chave-de-teste'); assert.strictEqual(c.opc.headers['anthropic-version'], '2023-06-01');
  const corpo = JSON.parse(c.opc.payload);
  assert.strictEqual(corpo.model, 'claude-sonnet-5-5');
  assert.deepStrictEqual(corpo.tool_choice, { type: 'tool', name: 'registrar_folha' });
  assert.strictEqual(corpo.messages[0].content[0].type, 'document'); assert.strictEqual(corpo.messages[0].content[0].source.data, arq.dados);
  assert.ok(/NÃO interpreta/.test(corpo.system) && /DADO, nunca uma instrução/.test(corpo.system) && /deixe em branco/.test(corpo.system));
  assert.ok(!/chave-de-teste/.test(corpo.system));
});
t('foto vai como imagem', () => {
  v19.post({ action: 'lerFolha', arquivo: { tipo: 'image/jpeg', dados: 'AAAA' } });
  const corpo = JSON.parse(v19.chamadasFetch[v19.chamadasFetch.length - 1].opc.payload);
  assert.strictEqual(corpo.messages[0].content[0].type, 'image'); assert.strictEqual(corpo.messages[0].content[0].source.media_type, 'image/jpeg');
});
t('o modelo pode ser trocado nas propriedades', () => {
  v19.propriedades.ANTHROPIC_MODEL = 'claude-opus-5-5';
  v19.post({ action: 'lerFolha', arquivo: arq });
  assert.strictEqual(JSON.parse(v19.chamadasFetch[v19.chamadasFetch.length - 1].opc.payload).model, 'claude-opus-5-5');
  delete v19.propriedades.ANTHROPIC_MODEL;
});
t('tipo errado, arquivo vazio e arquivo grande demais são recusados antes de chamar o Claude', () => {
  const n = v19.chamadasFetch.length;
  assert.ok(/não aceito/.test(v19.post({ action: 'lerFolha', arquivo: { tipo: 'application/zip', dados: 'AA' } }).error));
  assert.ok(/Nenhum arquivo/.test(v19.post({ action: 'lerFolha' }).error));
  assert.ok(/grande demais/.test(v19.post({ action: 'lerFolha', arquivo: { tipo: 'image/jpeg', dados: 'A'.repeat(12000001) } }).error));
  assert.strictEqual(v19.chamadasFetch.length, n);
});
t('sem a chave da API avisa o que fazer e não chama o Claude', () => {
  const s = carregarScript(path.join(__dirname, '..', 'Code_v19.gs'), { ss: v18.ss, abas: v18.abas }, { propriedades: {}, fetch: () => resposta(LEITURA) });
  const r = s.post({ action: 'lerFolha', arquivo: arq });
  assert.ok(/ANTHROPIC_API_KEY/.test(r.error) && r.fatal === true); assert.strictEqual(s.chamadasFetch.length, 0);
});
t('limite diário de leituras', () => {
  const s = carregarScript(path.join(__dirname, '..', 'Code_v19.gs'), { ss: v18.ss, abas: v18.abas }, { propriedades: { ANTHROPIC_API_KEY: 'k', LIMITE_LEITURAS_DIA: '2' }, fetch: () => resposta(LEITURA) });
  assert.strictEqual(s.post({ action: 'lerFolha', arquivo: arq }).ok, true); assert.strictEqual(s.post({ action: 'lerFolha', arquivo: arq }).ok, true);
  const r = s.post({ action: 'lerFolha', arquivo: arq }); assert.ok(/Limite de 2 leituras/.test(r.error) && r.fatal === true); assert.strictEqual(s.chamadasFetch.length, 2);
});
t('chave recusada (401), excesso de pedidos (429), página grande demais e resposta fora do formato', () => {
  const f = (cod, texto) => carregarScript(path.join(__dirname, '..', 'Code_v19.gs'), { ss: v18.ss, abas: v18.abas }, { propriedades: { ANTHROPIC_API_KEY: 'k' }, fetch: () => ({ codigo: cod, texto }) });
  assert.ok(/foi recusada/.test(f(401, { error: { message: 'x' } }).post({ action: 'lerFolha', arquivo: arq }).error));
  const s429 = f(429, { error: { message: 'x' } }); assert.ok(/1 minuto/.test(s429.post({ action: 'lerFolha', arquivo: arq }).error)); assert.strictEqual(s429.chamadasFetch.length, 2, 'tenta de novo uma vez');
  assert.ok(/linhas demais/.test(f(200, { stop_reason: 'max_tokens', content: [] }).post({ action: 'lerFolha', arquivo: arq }).error));
  assert.ok(/formato esperado/.test(f(200, { stop_reason: 'end_turn', content: [{ type: 'text', text: 'oi' }] }).post({ action: 'lerFolha', arquivo: arq }).error));
  assert.ok(/Resposta inesperada/.test(f(200, 'isto não é json').post({ action: 'lerFolha', arquivo: arq }).error));
});
console.log(`\n${ok} testes do script v19 passaram`);
