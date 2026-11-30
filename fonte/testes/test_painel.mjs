// App 11.12: Painel para o funcionário (leitura, sem dinheiro), composição do rebanho, agenda de partos, vendas por kg e PDF do painel.
import assert from 'assert';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createRequire } from 'module';
import { build } from 'esbuild';
import * as L from '../src/logica.js';
import * as M from '../src/manejo.js';
import { resumoPainel, relatorioPainel, composicaoRebanho, agendaPartos, vendasDoAno } from '../src/painel.js';
import { descreverEvento } from '../src/util.js';
const require = createRequire(import.meta.url);
const { dadosExemplo } = require('./dados_exemplo.cjs');
let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pdfpainel-'));
await build({ entryPoints: ['src/pdf.js'], bundle: true, format: 'esm', platform: 'node', outfile: path.join(tmp, 'pdf.mjs'), logLevel: 'silent' });
const { montarPDF } = await import(path.join(tmp, 'pdf.mjs'));
const textoPDF = (doc) => doc.internal.pages.map((p) => (p || []).join('\n')).join('\n');

const base = () => M.normalizarTudo(dadosExemplo());
const somaDias = (iso, n) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
// um "hoje" 3 dias antes da primeira previsão de parto, para a agenda ter partos pela frente
function hojeComAgenda(d) {
  const prev = L.linhasPrevisao(d.matrizes, d.eventos, 'Cheia', '2026-11-29', '').map((l) => l.previsao).filter(Boolean).sort();
  assert.ok(prev.length > 3, 'os dados de exemplo precisam ter cheias com previsão');
  return somaDias(prev[0], -3);
}

t('composição do rebanho: soma dos grupos igual ao total, mesma regra da tela Rebanho, kg só de quem tem peso', () => {
  const d = base(); const crias = L.listarCrias(d, '2026-11-29');
  const b = composicaoRebanho(d, crias);
  assert.strictEqual(b.total, b.vacas + b.novilhas + b.bezerros + b.bois + b.touros);
  const plantel = d.matrizes.filter((m) => m.status !== 'Vendida' && m.status !== 'Morta');
  assert.strictEqual(b.vacas, plantel.filter((m) => m.categoria !== 'Novilha').length);
  assert.strictEqual(b.novilhas, plantel.filter((m) => m.categoria === 'Novilha').length);
  assert.strictEqual(b.vacasCheias + b.vacasVazias <= b.vacas, true);
  assert.strictEqual(b.bezM + b.bezF, b.bezerros);
  assert.ok(b.comPeso > 0 && b.kg > 0 && b.comPeso <= b.vacas + b.novilhas + b.bezerros + b.bois);
  assert.strictEqual(b.semPeso, b.vacas + b.novilhas + b.bezerros + b.bois - b.comPeso);
  // vendida e morta não contam
  d.matrizes.push({ ...d.matrizes[0], id: 'x-vend', brinco: 9991, status: 'Vendida' }, { ...d.matrizes[0], id: 'x-mort', brinco: 9992, status: 'Morta' });
  assert.strictEqual(composicaoRebanho(d, crias).total, b.total);
});

t('agenda de partos: próximos em ordem de data, faltam dias certos, meses somam com o "depois" e as vencidas vão à parte', () => {
  const d = base(); const hoje = hojeComAgenda(d);
  const a = agendaPartos(d, hoje);
  assert.ok(a.proximos.length > 0 && a.proximos.length <= 8);
  assert.strictEqual(a.proximos[0].dias, 3);
  const datas = a.proximos.map((p) => p.previsao); assert.deepStrictEqual(datas, datas.slice().sort());
  assert.ok(a.em7 <= a.em30 && a.em30 <= a.cheias);
  assert.strictEqual(a.porMes.reduce((s, [, n]) => s + n, 0) + a.depois, a.cheias - a.atrasadas - a.semPrevisao);
  assert.strictEqual(a.porMes.length, 6); assert.strictEqual(a.porMes[0][0], hoje.slice(0, 7));
  const tarde = agendaPartos(d, '2026-11-29'); assert.strictEqual(tarde.atrasadas, 12); assert.strictEqual(tarde.proximos.length, 0);
});

t('vendas do ano: animais, kg e preço médio por kg só com os itens que têm peso e valor', () => {
  const v = vendasDoAno([
    { tipo: 'vendaitem', peso: 200, valor: 2000 }, { tipo: 'vendaitem', peso: 300, valor: 3300 },
    { tipo: 'vendaitem', peso: '', valor: 1500 }, { tipo: 'vendaitem', peso: 100, valor: '' }, { tipo: 'nascimento', peso: 999, valor: 999 },
  ]);
  assert.strictEqual(v.n, 4); assert.strictEqual(v.kg, 600); assert.strictEqual(v.precoKg, 5300 / 500);
  assert.deepStrictEqual(vendasDoAno([]), { n: 0, kg: 0, precoKg: null });
});

t('crias do painel seguem a tela Rebanho: só as que estão na fazenda (não conta cria antiga "a confirmar")', () => {
  const d = base(); const r = resumoPainel(d, 'todos', '2026-11-29'); const crias = L.listarCrias(d, '2026-11-29');
  const naFaz = crias.filter((c) => !c.novilha && (c.situacao === 'mamando' || c.situacao === 'desmamado'));
  assert.strictEqual(r.crias.ativas, naFaz.length); assert.strictEqual(r.crias.ativas, r.rebanho.bezerros);
  assert.strictEqual(r.crias.semPeso, naFaz.filter((c) => c.pesoAtual === null).length);
  assert.strictEqual(r.crias.machos + r.crias.femeas, r.crias.ativas);
});

t('atenção hoje: do mais urgente ao menos, com a tela de destino de cada item', () => {
  const d = base(); const r = resumoPainel(d, 'todos', '2026-11-29');
  assert.strictEqual(r.pendencias[0].id, 'atrasadas'); assert.strictEqual(r.pendencias[0].destino, 'parto');
  const ids = r.pendencias.map((p) => p.id); assert.ok(ids.includes('vacinas') && ids.indexOf('vacinas') < ids.indexOf('semPeso'));
  assert.strictEqual(new Set(ids).size, ids.length);
  assert.strictEqual(r.pendencias.find((p) => p.id === 'vacinas').destino, 'manejo');
});

t('o texto da atividade recente não mostra o valor da venda para o funcionário (e o dono continua vendo)', () => {
  const d = base(); const ev = { id: 'v1', tipo: 'venda', data: '2026-11-01', animais: '6901, 6902', valorTotal: '5300', createdAt: '2026-11-01T10:00:00Z' };
  assert.ok(!/R\$/.test(descreverEvento(ev, d, { semValores: true })));
  assert.ok(/R\$/.test(descreverEvento(ev, d)));
  assert.ok(/6901/.test(descreverEvento(ev, d, { semValores: true })), 'o resto da descrição continua');
});

t('PDF do painel: o do funcionário não tem nenhuma parte de dinheiro; o do dono tem', () => {
  const d = base(); d.eventos.push(
    { id: 'vi1', tipo: 'vendaitem', vendaId: 'vv', data: '2026-10-05', brinco: '6901', tipoAnimal: 'Bezerro', peso: 250, valorKg: 10, valor: 2500, criaId: '', matrizId: '', comprador: 'Z', createdAt: '2026-10-05T10:00:00Z' },
    { id: 'vv', tipo: 'venda', data: '2026-10-05', animais: '6901', valorTotal: '2500', comprador: 'Z', createdAt: '2026-10-05T10:00:00Z' });
  const r = resumoPainel(d, 'todos', hojeComAgenda(d));
  const func = relatorioPainel(r, { dono: false }); const dono = relatorioPainel(r, { dono: true });
  const js = JSON.stringify(func);
  for (const proibido of ['Dinheiro', 'R$', 'Margem', 'Custos', 'Preço médio', 'Vendas']) assert.ok(!js.includes(proibido), `funcionário não pode ver "${proibido}"`);
  assert.ok(/funcionário/.test(func.subtitulo));
  assert.ok(dono.secoes.some((s) => /^Dinheiro/.test(s.titulo)) && /R\$/.test(JSON.stringify(dono)));
  const pf = textoPDF(montarPDF(func)); const pd = textoPDF(montarPDF(dono));
  assert.ok(/Painel da fazenda/.test(pf) && /Rebanho hoje/.test(pf) && /Próximos partos/.test(pf) && /A conferir/.test(pf));
  assert.ok(!/Dinheiro|R\$/.test(pf), 'PDF do funcionário sem dinheiro');
  assert.ok(/Dinheiro/.test(pd) && /R\$/.test(pd), 'PDF do dono com dinheiro');
  assert.ok(/Total/.test(pf));
});

t('o painel funciona com a fazenda vazia (sem animais, sem eventos)', () => {
  const r = resumoPainel(M.normalizarTudo({ matrizes: [], touros: [], eventos: [], protocolos: [], config: {} }), '2026', '2026-11-29');
  assert.strictEqual(r.rebanho.total, 0); assert.strictEqual(r.agenda.proximos.length, 0); assert.strictEqual(r.pendencias.length, 0);
  assert.ok(montarPDF(relatorioPainel(r, { dono: true })));
});
console.log(`${ok} testes do painel 11.12 ok`);
