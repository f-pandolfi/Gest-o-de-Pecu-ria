// v11.9: coluna Nº (1, 2, 3...) em toda tabela de relatório (tela, PDF e Excel) e brincos em ordem numérica.
import assert from 'assert';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';
import XLSX from 'xlsx';
import * as M from '../src/manejo.js';
import { indiceRebanho } from '../src/ficha.js';
import { relatorioNaoPassaram } from '../src/naoPassaram.js';
import { numerarSecao, numerarRelatorio, ehLinhaTotal, CHAVE_N } from '../src/numeracao.js';
import { build } from 'esbuild';
const require = createRequire(import.meta.url);
const { dadosExemplo } = require('./dados_exemplo.cjs');
let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const HOJE = '2026-11-29';
// pdf.js importa o autotable de um jeito que só o empacotador resolve: empacota para o teste, como o build faz
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pdfnum-'));
await build({ entryPoints: ['src/pdf.js'], bundle: true, format: 'esm', platform: 'node', outfile: path.join(tmp, 'pdf.mjs'), logLevel: 'silent' });
const { montarPDF } = await import(path.join(tmp, 'pdf.mjs'));
await build({ entryPoints: ['src/excel.js'], bundle: true, format: 'esm', platform: 'node', outfile: path.join(tmp, 'excel.mjs'), logLevel: 'silent', banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" } });
const { exportarRelatorioExcel } = await import(path.join(tmp, 'excel.mjs'));
const dados = M.normalizarTudo({ ...dadosExemplo(), protocolos: [], config: {} });

const secao = {
  titulo: 'Teste', colunas: [{ k: 'cat', label: 'Categoria' }, { k: 'qtd', label: 'Qtd', align: 'right' }],
  linhas: [{ cat: 'Vaca', qtd: 10 }, { cat: 'Novilha', qtd: 5 }, { cat: 'Total', qtd: 15 }],
};

t('numerarSecao: Nº na frente, recomeça por tabela, Total sem número, não mexe no original e não numera duas vezes', () => {
  const n = numerarSecao(secao);
  assert.strictEqual(n.colunas[0].k, CHAVE_N); assert.strictEqual(n.colunas[0].label, 'Nº'); assert.strictEqual(n.colunas.length, 3);
  assert.deepStrictEqual(n.linhas.map((l) => l[CHAVE_N]), [1, 2, '']);
  assert.strictEqual(secao.colunas.length, 2); assert.ok(!(CHAVE_N in secao.linhas[0]));
  assert.strictEqual(numerarSecao(n), n);
  const rel = numerarRelatorio({ secoes: [secao, secao] });
  assert.deepStrictEqual(rel.secoes.map((s) => s.linhas[0][CHAVE_N]), [1, 1]);
  assert.ok(ehLinhaTotal(secao, secao.linhas[2]) && !ehLinhaTotal(secao, secao.linhas[0]));
  assert.deepStrictEqual(numerarSecao({ ...secao, linhas: [] }).linhas, []);
});

t('PDF: toda tabela sai com a coluna Nº e a linha Total continua em destaque (primeira coluna de verdade)', () => {
  const doc = montarPDF({ titulo: 'Relatório', secoes: [secao, secao] });
  const texto = doc.internal.pages.map((p) => (p || []).join('\n')).join('\n');
  assert.strictEqual((texto.match(/\(N.\) Tj/g) || []).length, 2, 'cabeçalho Nº em cada tabela');
  assert.ok(/\(1\) Tj/.test(texto) && /\(2\) Tj/.test(texto));
  assert.ok(!/\(3\) Tj/.test(texto), 'o Total não ganha número');
  assert.strictEqual(doc.getNumberOfPages() >= 1, true);
});

t('Excel: Nº na primeira coluna de cada aba, Total sem número', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'num-'));
  const cwd = process.cwd();
  process.chdir(dir);
  try {
    const arq = exportarRelatorioExcel({ titulo: 'Rel', resumo: [{ rotulo: 'x', valor: 1 }], secoes: [secao] }, 2026, HOJE);
    const wb = XLSX.read(fs.readFileSync(path.join(dir, arq)));
    const aba = XLSX.utils.sheet_to_json(wb.Sheets.Teste, { header: 1 });
    assert.deepStrictEqual(aba[0], ['Nº', 'Categoria', 'Qtd']);
    assert.deepStrictEqual(aba[1], [1, 'Vaca', 10]); assert.deepStrictEqual(aba[2], [2, 'Novilha', 5]);
    assert.strictEqual(aba[3][0] === '' || aba[3][0] === undefined, true); assert.strictEqual(aba[3][1], 'Total');
  } finally { process.chdir(cwd); fs.rmSync(dir, { recursive: true, force: true }); }
});

// Relatórios do app: todos montam com tabela numerável e, quando há coluna de brinco, ela vem do menor para o maior,
// salvo as que seguem outra referência (urgência da vacina, peso do macho, ranking).
const OUTRA_REFERENCIA = new Set(['vacinas|Para vacinar agora', 'vacinas|Próximas', 'crias|Machos para venda', 'crias|Fêmeas para matriz', 'melhores|Melhores vacas', 'melhores|Para observar']);
const numBrinco = (b) => { const m = String(b ?? '').match(/\d+/); return m ? Number(m[0]) : Infinity; };

t('todos os relatórios do app: Nº em toda tabela e brincos em ordem crescente (salvo outra referência)', () => {
  const rels = M.RELATORIOS_APP.map((r) => [r.id, r.id === 'curral' ? relatorioNaoPassaram(indiceRebanho(dados, HOJE), {}) : M.montarRelatorioApp(r.id, dados, 'todos', HOJE, { dono: true })]);
  let tabelas = 0; let comBrinco = 0;
  rels.forEach(([id, rel]) => numerarRelatorio(rel).secoes.forEach((s) => {
    tabelas++;
    assert.strictEqual(s.colunas[0].k, CHAVE_N, `${id}: ${s.titulo}`);
    const n = s.linhas.filter((l) => l[CHAVE_N] !== '').map((l) => l[CHAVE_N]);
    assert.deepStrictEqual(n, n.map((_, i) => i + 1), `${id}: ${s.titulo} numera 1..n`);
    const cb = s.colunas.find((c) => c.k === 'brinco');
    if (!cb || OUTRA_REFERENCIA.has(`${id}|${s.titulo}`)) return;
    const v = s.linhas.filter((l) => l[CHAVE_N] !== '').map((l) => numBrinco(l[cb.k]));
    comBrinco++;
    assert.ok(v.every((x, i) => i === 0 || v[i - 1] <= x), `${id}: "${s.titulo}" fora de ordem: ${s.linhas.map((l) => l[cb.k]).slice(0, 10).join(' ')}`);
  }));
  assert.ok(tabelas > 20 && comBrinco > 5, `${tabelas} tabelas, ${comBrinco} com brinco`);
});

t('listas de brincos em texto saem ordenadas (previsão de parto e situação das matrizes)', () => {
  rels2().forEach((l) => {
    const nums = l.split(/,\s*/).map(numBrinco);
    assert.ok(nums.every((x, i) => i === 0 || nums[i - 1] <= x), `fora de ordem: ${l.slice(0, 80)}`);
  });
  function rels2() {
    const out = [];
    ['previsao', 'situacao2'].forEach((id) => M.montarRelatorioApp(id, dados, 'todos', HOJE, { dono: true }).secoes.forEach((s) => s.linhas.forEach((l) => { if (typeof l.brincos === 'string' && l.brincos.includes(',')) out.push(l.brincos); })));
    return out;
  }
});

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${ok} testes de numeração ok`);
