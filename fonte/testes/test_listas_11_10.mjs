// App 11.10: busca de brinco inteligente, totais/peso/ordem nas listas de animais, resumo dos marcados e PDFs das abas de Nascimentos.
import assert from 'assert';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';
import { build } from 'esbuild';
import * as L from '../src/logica.js';
import * as M from '../src/manejo.js';
import * as F from '../src/ficha.js';
import * as R from '../src/relatoriosCrias.js';
const require = createRequire(import.meta.url);
const { dadosExemplo } = require('./dados_exemplo.cjs');
let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const HOJE = '2026-11-29';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pdf1110-'));
await build({ entryPoints: ['src/pdf.js'], bundle: true, format: 'esm', platform: 'node', outfile: path.join(tmp, 'pdf.mjs'), logLevel: 'silent' });
const { montarPDF } = await import(path.join(tmp, 'pdf.mjs'));
const textoPDF = (doc) => doc.internal.pages.map((p) => (p || []).join('\n')).join('\n');

const vaca = (id, brinco, extra) => ({ id, brinco, categoria: 'Vaca', raca: 'Nelore', lote: 'Paridas', dataNascimento: '', partosAnteriores: 0, status: 'Vazia', createdAt: '2026-08-13T14:35:16.579Z', destino: '', ...extra });
const nasc = (id, brinco, sexo, data, extra) => ({ id, tipo: 'nascimento', data, matrizId: '', resultadoParto: 'Vivo', sexo, pesoNascer: '', brincoBezerro: brinco, pelagem: '', touroId: '', touroOutro: '', observacoes: '', createdAt: `${data}T10:00:00Z`, ...extra });
const pes = (id, data, peso, extra) => ({ id, tipo: 'pesagem', data, criaId: '', matrizId: '', brinco: '', peso, observacoes: '', createdAt: `${data}T10:00:00Z`, ...extra });

function cenario() {
  const d = M.normalizarTudo({ ...dadosExemplo(), protocolos: [], config: { metaPesoMacho: 300, metaQtdMacho: 3 } });
  const matrizes = [...d.matrizes, vaca('v-2194', 2194), vaca('v-2195', 2195), vaca('v-12194', 12194), vaca('v-4064', 4064)];
  const eventos = [
    ...d.eventos,
    nasc('n-4064', 4064, 'Fêmea', '2024-10-22', { observacoes: 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR · mesmo número da vaca 4064 do cadastro (outro animal)' }),
    nasc('n-6901', 6901, 'Macho', '2026-02-01', { matrizId: 'v-2194' }),
    nasc('n-6902', 6902, 'Macho', '2026-02-10', { matrizId: 'v-2195' }),
    nasc('n-6903', 6903, 'Fêmea', '2026-02-20', { matrizId: 'v-2195' }),
    pes('p-v4064', '2026-10-01', 480, { matrizId: 'v-4064', brinco: '4064' }),
    pes('p-c4064', '2026-10-02', 310, { criaId: 'n-4064', brinco: '4064' }),
    pes('p-6901', '2026-10-05', 250, { criaId: 'n-6901', brinco: '6901' }),
    pes('p-6902', '2026-10-05', 320, { criaId: 'n-6902', brinco: '6902' }),
  ];
  return { ...d, matrizes, eventos };
}

t('busca inteligente: exato primeiro, depois começa com, depois tem no meio; 1 dígito só traz o exato', () => {
  const d = cenario(); const ix = F.indiceRebanho(d, HOJE);
  const r = F.buscarAnimais(ix, '2194');
  assert.strictEqual(r[0].grupo, 'exato');
  assert.ok(r.some((x) => x.grupo === 'contem' && x.k === 'm:v-12194'), '12194 tem 2194 no meio');
  const r2 = F.buscarAnimais(ix, '219');
  assert.deepStrictEqual(r2.filter((x) => x.grupo === 'comeca').map((x) => x.k), ['m:v-2194', 'm:v-2195']);
  assert.ok(r2.some((x) => x.grupo === 'contem' && x.k === 'm:v-12194'));
  assert.ok(r2.every((x) => !x.exato));
  assert.strictEqual(F.buscarAnimais(ix, '2').length, 0);
  assert.strictEqual(F.buscarAnimais(ix, '').length, 0);
  assert.ok(F.MIN_DIGITOS_BUSCA === 2);
});

t('busca: brinco repetido (vaca e cria) volta os dois como exatos, em ordem numérica dentro de cada grupo', () => {
  const d = cenario(); const ix = F.indiceRebanho(d, HOJE);
  const r = F.buscarAnimais(ix, '4064');
  const ex = r.filter((x) => x.grupo === 'exato');
  assert.strictEqual(ex.length, 2, JSON.stringify(r));
  const comeca = F.buscarAnimais(ix, '69').filter((x) => x.grupo === 'comeca').map((x) => x.k);
  assert.strictEqual(comeca.length, 3);
  const nums = comeca.map((k) => ix.criaPorId.get(k.slice(2)).brinco);
  assert.deepStrictEqual(nums.map(String), ['6901', '6902', '6903']);
});

t('último peso da vaca vem pelo id dela, não pelo brinco igual ao de uma cria', () => {
  const d = cenario(); const ix = F.indiceRebanho(d, HOJE);
  const v = F.resumoAnimal(ix, 'm:v-4064', (x) => x);
  assert.strictEqual(v.peso, 480); assert.strictEqual(v.cat, 'Vacas');
  const c = F.resumoAnimal(ix, 'c:n-4064', (x) => x);
  assert.strictEqual(c.peso, 310);
  const semPeso = F.resumoAnimal(ix, 'm:v-2194', (x) => x);
  assert.strictEqual(semPeso.peso, null);
  const m = F.resumoAnimal(ix, 'c:n-6902', (x) => x);
  assert.strictEqual(m.peso, 320); assert.ok(/Bezerro/.test(m.cat));
});

t('totais da lista: quantidade por categoria, soma e média só de quem tem peso, e ordem por peso (sem peso no fim)', () => {
  const d = cenario(); const ix = F.indiceRebanho(d, HOJE);
  const chaves = ['m:v-4064', 'm:v-2194', 'c:n-6901', 'c:n-6902', 'c:n-6903'];
  const rs = chaves.map((k) => ({ k, r: F.resumoAnimal(ix, k, (x) => x) }));
  const tot = R.totaisAnimais(rs);
  assert.strictEqual(tot.n, 5); assert.strictEqual(tot.comPeso, 3); assert.strictEqual(tot.semPeso, 2);
  assert.strictEqual(tot.kg, 480 + 250 + 320); assert.strictEqual(Math.round(tot.media), 350);
  const vacas = tot.porCat.find((x) => x[0] === 'Vacas');
  assert.strictEqual(vacas[1], 2);
  assert.deepStrictEqual(R.ordenarAnimais(rs, 'pesados').map((x) => x.k), ['m:v-4064', 'c:n-6902', 'c:n-6901', 'm:v-2194', 'c:n-6903']);
  assert.deepStrictEqual(R.ordenarAnimais(rs, 'leves').map((x) => x.k).slice(0, 3), ['c:n-6901', 'c:n-6902', 'm:v-4064']);
  assert.deepStrictEqual(R.ordenarAnimais(rs, 'brinco').map((x) => String(x.r.brinco)), ['2194', '4064', '6901', '6902', '6903']);
  assert.strictEqual(R.ordenarAnimais(rs, 'padrao'), rs);
});

t('PDF da lista de animais: resumo com categorias e peso, uma linha por animal com o último peso', () => {
  const d = cenario(); const ix = F.indiceRebanho(d, HOJE);
  const rs = ['m:v-4064', 'c:n-6901', 'c:n-6903'].map((k) => ({ k, r: F.resumoAnimal(ix, k, (x) => x) }));
  const rel = R.relatorioAnimais(rs, { titulo: 'Rebanho · Todos' });
  const val = (r) => (rel.resumo.find((x) => x.rotulo === r) || {}).valor;
  assert.strictEqual(val('Animais'), 3); assert.strictEqual(val('Sem peso'), 1); assert.strictEqual(val('Com peso'), 2);
  assert.ok(/730/.test(String(val('Peso total'))), val('Peso total'));
  assert.strictEqual(rel.secoes[0].linhas.length, 3);
  assert.ok(rel.secoes[0].colunas.some((c) => c.k === 'peso'));
  assert.strictEqual(rel.secoes[0].linhas[2].peso, '—');
});

t('Para vender: resumo dos marcados (quantidade, peso, média, meta, abaixo do alvo, sem peso)', () => {
  const cfg = { metaPesoMacho: 300, metaQtdMacho: 3 };
  const l = (peso) => ({ cria: { pesoAtual: peso }, pronto: peso >= 300 });
  const m = R.resumoMarcados([l(250), l(320), l(null)], cfg);
  assert.strictEqual(m.n, 3); assert.strictEqual(m.kg, 570); assert.strictEqual(m.media, 285);
  assert.strictEqual(m.semPeso, 1); assert.strictEqual(m.abaixoAlvo, 1);
  assert.strictEqual(m.faltamQtd, 0); assert.strictEqual(m.passouQtd, 0);
  const m2 = R.resumoMarcados([l(320)], cfg);
  assert.strictEqual(m2.faltamQtd, 2);
  const m3 = R.resumoMarcados([], {});
  assert.strictEqual(m3.n, 0); assert.strictEqual(m3.media, null); assert.strictEqual(m3.faltamQtd, null);
});

t('relatórios das abas de Nascimentos: Crias, Para vender, Novilhas e Vendas trazem dados da cria e peso', () => {
  const d = cenario();
  const crias = L.listarCrias(d, HOJE).filter((c) => ['6901', '6902', '6903'].includes(String(c.brinco)));
  assert.strictEqual(crias.length, 3);
  const rc = R.relatorioCrias(crias, { titulo: 'Crias' });
  const cols = rc.secoes[0].colunas.map((c) => c.k);
  ['brinco', 'sexo', 'nasc', 'idade', 'mae', 'origem', 'situacao', 'peso', 'dataPeso', 'gmd'].forEach((k) => assert.ok(cols.includes(k), k));
  assert.strictEqual(rc.secoes[0].linhas.length, 3);
  const l6902 = rc.secoes[0].linhas.find((x) => x.brinco === '6902');
  assert.ok(/320/.test(l6902.peso)); assert.strictEqual(l6902.mae, '2195');
  assert.strictEqual(rc.resumo.find((x) => x.rotulo === 'Machos').valor, 2);

  const an = L.analiseMachos(crias, { metaPesoMacho: 300, metaQtdMacho: 3 });
  const rv = R.relatorioParaVender({ linhas: an.linhas, escolhidos: an.linhas.filter((x) => x.cria.brinco === 6902 || x.cria.brinco === '6902'), cfg: an.cfg, filtroRotulo: 'todos', valorKg: 10, hoje: HOJE });
  assert.ok(rv.secoes.length === 2 && rv.secoes[0].titulo === 'Marcados para venda');
  assert.ok(rv.resumo.some((x) => x.rotulo === 'Marcados' && x.valor === 1));
  assert.ok(rv.resumo.some((x) => /Estimativa/.test(x.rotulo)));
  const rv0 = R.relatorioParaVender({ linhas: an.linhas, escolhidos: [], cfg: an.cfg, filtroRotulo: 'todos', valorKg: 0, hoje: HOJE });
  assert.strictEqual(rv0.secoes.length, 1);

  const nov = L.listarNovilhas({ ...d, matrizes: d.matrizes.map((m) => (m.id === 'v-2194' ? { ...m, categoria: 'Novilha', destino: 'A definir' } : m)) }, d.config, HOJE);
  const rn = R.relatorioNovilhasLista({ mostradas: nov, escolhidas: nov.slice(0, 1), cfg: L.configCompleta(d.config), filtroRotulo: 'todas', rotuloDestino: { 'A definir': 'A definir' }, hoje: HOJE });
  assert.ok(rn.secoes[0].titulo === 'Marcadas');

  const venda = { id: 'vd1', tipo: 'venda', data: '2026-11-20', comprador: 'Zé', qtd: 2, pesoTotal: 570, valorKg: 12, valorTotal: 6840 };
  const itens = [{ id: 'vd1-1', brinco: '6902', tipoAnimal: 'Bezerro', peso: 320, valor: 3840, criaId: 'n-6902' }, { id: 'vd1-2', brinco: '6901', tipoAnimal: 'Bezerro', peso: 250, valor: 3000, criaId: 'n-6901' }];
  const cp = new Map(crias.map((c) => [c.id, c]));
  const rvd = R.relatorioVendaPorPeso({ venda, itens, criasPorId: cp });
  assert.strictEqual(rvd.secoes[0].linhas.length, 2);
  assert.strictEqual(rvd.secoes[0].linhas[0].brinco, '6901'); // brincos em ordem numérica
  assert.ok(rvd.secoes[0].colunas.some((c) => c.k === 'valor'));
  assert.ok(!R.relatorioVendaPorPeso({ venda, itens, criasPorId: cp, dono: false }).secoes[0].colunas.some((c) => c.k === 'valor'));
  const rl = R.relatorioVendasLista({ vendas: [{ venda, itens }] });
  assert.strictEqual(rl.secoes[0].linhas[0].qtd, 2);
  assert.ok(/570/.test(rl.resumo.find((x) => x.rotulo === 'Peso total').valor));
});

t('exclusão de pesagem: sai do histórico do animal e gera a ação excluirEventos tipo pesagem', () => {
  const d = cenario();
  const mud = { eventos: [], matrizes: [], excluir: [{ tipo: 'pesagem', id: 'p-v4064' }] };
  const novo = L.aplicarMudancasNoEstado(d, mud);
  assert.ok(!novo.eventos.some((e) => e.id === 'p-v4064'));
  assert.deepStrictEqual(L.postsDeMudancas(mud), [{ action: 'excluirEventos', tipo: 'pesagem', ids: ['p-v4064'] }]);
  const ix = F.indiceRebanho(novo, HOJE);
  assert.strictEqual(F.resumoAnimal(ix, 'm:v-4064', (x) => x).peso, null);
  const ed = { eventos: [{ tipo: 'pesagem', id: 'p-6901', campos: { peso: 260, data: '2026-10-06' } }], matrizes: [] };
  const ix2 = F.indiceRebanho(L.aplicarMudancasNoEstado(d, ed), HOJE);
  assert.strictEqual(F.resumoAnimal(ix2, 'c:n-6901', (x) => x).peso, 260);
  assert.deepStrictEqual(L.postsDeMudancas(ed), [{ action: 'atualizarCampos', tipo: 'pesagem', itens: [{ id: 'p-6901', campos: { peso: 260, data: '2026-10-06' } }] }]);
});

t('os PDFs das abas saem de verdade (jsPDF): cria, peso e Nº em cada tabela', () => {
  const d = cenario(); const ix = F.indiceRebanho(d, HOJE);
  const crias = L.listarCrias(d, HOJE).filter((c) => ['6901', '6902', '6903'].includes(String(c.brinco)));
  const an = L.analiseMachos(crias, { metaPesoMacho: 300, metaQtdMacho: 3 });
  const rs = ['m:v-4064', 'c:n-6901'].map((k) => ({ k, r: F.resumoAnimal(ix, k, (x) => x) }));
  const venda = { id: 'vd1', tipo: 'venda', data: '2026-11-20', comprador: 'Zé', qtd: 1, pesoTotal: 320, valorKg: 12, valorTotal: 3840 };
  const itens = [{ id: 'vd1-1', brinco: '6902', tipoAnimal: 'Bezerro', peso: 320, valor: 3840, criaId: 'n-6902' }];
  const rels = [
    R.relatorioCrias(crias, { titulo: 'Crias' }),
    R.relatorioParaVender({ linhas: an.linhas, escolhidos: an.linhas.slice(0, 2), cfg: an.cfg, filtroRotulo: 'todos', valorKg: 10, hoje: HOJE }),
    R.relatorioAnimais(rs, { titulo: 'Rebanho' }),
    R.relatorioVendaPorPeso({ venda, itens, criasPorId: new Map(crias.map((c) => [c.id, c])) }),
    R.relatorioVendasLista({ vendas: [{ venda, itens }] }),
  ];
  rels.forEach((rel) => {
    const doc = montarPDF(rel);
    assert.ok(doc.getNumberOfPages() >= 1);
    const tx = textoPDF(doc);
    assert.ok(/\(N.\) Tj/.test(tx), `${rel.titulo}: coluna Nº`);
  });
  assert.ok(/320/.test(textoPDF(montarPDF(rels[0]))), 'peso de 6902 no PDF das crias');
});

console.log(`${ok} testes do app 11.10 ok`);
