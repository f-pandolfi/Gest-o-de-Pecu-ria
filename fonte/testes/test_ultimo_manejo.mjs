// App 11.13: colunas "Último manejo" (nome e data) e "Lote" na tela Rebanho. Regras (ultimoManejo.js, resumoAnimal, PDF da lista).
import assert from 'assert';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { build } from 'esbuild';
import { indiceRebanho, resumoAnimal } from '../src/ficha.js';
import { mapaUltimoManejo, comUltimoManejo } from '../src/ultimoManejo.js';
import { relatorioAnimais } from '../src/relatoriosCrias.js';
import { formatarDataBR } from '../src/logica.js';

let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pdf1113-'));
await build({ entryPoints: ['src/pdf.js'], bundle: true, format: 'esm', platform: 'node', outfile: path.join(tmp, 'pdf.mjs'), logLevel: 'silent' });
const { montarPDF } = await import(path.join(tmp, 'pdf.mjs'));
const textoPDF = (doc) => doc.internal.pages.map((p) => (p || []).join('\n')).join('\n');
const br = (d) => (d ? formatarDataBR(d) : '—');

const M = (id, brinco, extra) => ({ id, brinco, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas', ...extra });
const base = () => ({
  matrizes: [
    M('m1', '3001'), M('m2', '3002', { lote: '' }), M('m3', '4064'), M('n1', '5001', { categoria: 'Novilha', lote: 'NOVILHAS' }), M('m5', '3005', { lote: 'Maternidade' }),
  ],
  touros: [{ id: 'b1', tipo: 'Boi', brinco: '901', nome: 'Boi 901', lote: 'Bois' }, { id: 'tv', tipo: 'Touro vivo', brinco: '777', nome: 'Bravo', lote: 'Touro' }],
  eventos: [
    // cria mamando (mãe m5 no lote Maternidade) e cria a confirmar com o mesmo número da vaca 4064
    { id: 'p2', tipo: 'nascimento', data: '2026-10-31', matrizId: 'm5', sexo: 'Fêmea', brincoBezerro: '6002', resultadoParto: 'Vivo' },
    { id: 'h1', tipo: 'nascimento', data: '2024-10-22', matrizId: 'm2', sexo: 'Fêmea', brincoBezerro: '4064', resultadoParto: 'Vivo', observacoes: 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR · mesmo número da vaca 4064 do cadastro (outro animal)' },
    // manejos: m1 passou duas vezes (a última em 14/11, com dois manejos no mesmo dia); m3 só em 10/10; cria a confirmar (c:h1) em 14/11
    { id: 'mj1', tipo: 'manejo', etapa: 'Geral', data: '2026-10-10', lote: 'Paridas', descricao: 'Vermífugo', presentes: 'm1,m3' },
    { id: 'mj2', tipo: 'manejo', etapa: 'Geral', data: '2026-11-14', lote: 'Solteiras', descricao: 'Conferência', presentes: 'm1,c:h1,t:b1' },
    { id: 'mj3', tipo: 'manejo', etapa: 'Geral', data: '2026-11-14', lote: 'Solteiras', descricao: 'Pour-on no lombo', presentes: 'm1',
      foraDoLote: JSON.stringify([{ animal: '', brinco: '5001', semCadastro: true }]) },
    // toque e pesagem NÃO contam como manejo
    { id: 'dg1', tipo: 'diagnostico', data: '2026-11-20', matrizId: 'm2', resultado: 'Vazia' },
    { id: 'ps1', tipo: 'pesagem', data: '2026-11-25', matrizId: 'm5', brinco: '3005', peso: 450 },
  ],
  config: {},
});

t('último manejo = manejo mais recente do animal; mesmo dia junta os nomes; toque e pesagem não contam', () => {
  const ix = indiceRebanho(base(), '2026-11-30'); const mp = mapaUltimoManejo(ix);
  const m1 = mp.get('m:m1');
  assert.equal(m1.data, '2026-11-14'); assert.equal(m1.nome, 'Conferência + Pour-on no lombo'); assert.equal(m1.lote, 'Solteiras'); assert.equal(m1.vezes, 3);
  assert.equal(mp.get('m:m3').data, '2026-10-10'); assert.equal(mp.get('m:m3').nome, 'Vermífugo');
  assert.ok(!mp.has('m:m2'), 'só foi tocada: nunca passou em manejo');
  assert.ok(!mp.has('m:m5'), 'só foi pesada: não é manejo');
  assert.equal(mp.get('t:b1').data, '2026-11-14', 'boi');
  assert.ok(!mp.has('t:tv'), 'touro que não passou');
});

t('brinco anotado sem cadastro entra pelo brinco (sem o sufixo na tela)', () => {
  const ix = indiceRebanho(base(), '2026-11-30'); const mp = mapaUltimoManejo(ix);
  const n1 = mp.get('m:n1');
  assert.ok(n1, 'novilha 5001 foi anotada sem cadastro no manejo de 14/11'); assert.equal(n1.data, '2026-11-14'); assert.equal(n1.nome, 'Pour-on no lombo');
});

t('número repetido: o manejo vale só para o animal escolhido (vaca 4064 ≠ cria 4064)', () => {
  const ix = indiceRebanho(base(), '2026-11-30'); const mp = mapaUltimoManejo(ix);
  const cria = ix.crias.find((c) => c.id === 'h1');
  assert.ok(cria && cria.situacao === 'confirmar');
  assert.equal(mp.get('m:m3').data, '2026-10-10', 'a vaca 4064 passou em 10/10');
  assert.equal(mp.get('c:h1').data, '2026-11-14', 'a cria 4064 passou em 14/11');
});

t('lote do cadastro no resumo: vaca, novilha, boi, touro; mamando acompanha a mãe; sem lote vira vazio', () => {
  const ix = indiceRebanho(base(), '2026-11-30');
  const r = (k) => resumoAnimal(ix, k, br);
  assert.equal(r('m:m1').lote, 'Paridas'); assert.equal(r('m:m2').lote, ''); assert.equal(r('m:n1').lote, 'NOVILHAS');
  assert.equal(r('t:b1').lote, 'Bois'); assert.equal(r('t:tv').lote, 'Touro');
  const mama = ix.crias.find((c) => c.brinco === '6002');
  assert.equal(mama.situacao, 'mamando'); assert.equal(r(`c:${mama.id}`).lote, 'Maternidade (ao pé)');
  assert.equal(r('c:h1').lote, '', 'cria a confirmar não tem lote');
});

t('comUltimoManejo junta nome, data e lote do manejo; quem nunca passou fica com campos vazios (mas definidos)', () => {
  const ix = indiceRebanho(base(), '2026-11-30'); const mp = mapaUltimoManejo(ix);
  const rs = ['m:m1', 'm:m2'].map((k) => ({ k, r: resumoAnimal(ix, k, br) }));
  const [a, b] = comUltimoManejo(rs, mp);
  assert.equal(a.r.manejoData, '2026-11-14'); assert.equal(a.r.manejoNome, 'Conferência + Pour-on no lombo'); assert.equal(a.r.manejoLote, 'Solteiras'); assert.equal(a.r.brinco, '3001');
  assert.strictEqual(b.r.manejoNome, ''); assert.strictEqual(b.r.manejoData, ''); // definido: a tela sabe que é a lista com colunas
});

t('PDF da lista: com manejo ganha as colunas Último manejo, Data do manejo e Lote; sem manejo fica como antes', () => {
  const ix = indiceRebanho(base(), '2026-11-30'); const mp = mapaUltimoManejo(ix);
  const rs = ['m:m1', 'm:m2', 'm:m3'].map((k) => ({ k, r: resumoAnimal(ix, k, br) }));
  const sem = relatorioAnimais(rs, { titulo: 'Rebanho' });
  assert.deepEqual(sem.secoes[0].colunas.map((c) => c.k), ['brinco', 'rot', 'sit', 'det', 'peso', 'dataPeso']);
  const com = relatorioAnimais(comUltimoManejo(rs, mp), { titulo: 'Rebanho' });
  assert.deepEqual(com.secoes[0].colunas.map((c) => c.k), ['brinco', 'rot', 'sit', 'det', 'manejo', 'dataManejo', 'lote', 'peso', 'dataPeso']);
  const l = com.secoes[0].linhas;
  assert.equal(l[0].manejo, 'Conferência + Pour-on no lombo'); assert.equal(l[0].dataManejo, '14/11/26'); assert.equal(l[0].lote, 'Paridas');
  assert.equal(l[1].manejo, '—'); assert.equal(l[1].dataManejo, '—'); assert.equal(l[1].lote, '—');
  const txt = textoPDF(montarPDF(com, { paisagem: true }));
  assert.ok(/Último manejo/i.test(txt) && /Lote/.test(txt) && /14\/11\/26/.test(txt) && /Vermífugo/.test(txt), 'o PDF mostra as colunas e os dados');
});

console.log(`\n${ok} testes ok`);
