// App 11.6: número de brinco repetido (vaca e novilha/cria). O alerta usa brincosRepetidos, buscarAnimais e tipoDaFicha.
import assert from 'assert';
import { createRequire } from 'module';
import * as L from '../src/logica.js';
import * as M from '../src/manejo.js';
import * as G from '../src/manejoGeral.js';
const require = createRequire(import.meta.url);
const { dadosExemplo } = require('./dados_exemplo.cjs');
let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const HOJE = '2026-11-29';

const base = () => M.normalizarTudo({ ...dadosExemplo(), protocolos: [], config: {} });
// vaca 4064 (cadastro) + cria do histórico 4064 "A CONFIRMAR" (outro animal, nascido em 2024)
function comRepetido() {
  const d = base();
  const vaca = { id: 'reb-4064', brinco: 4064, categoria: 'Vaca', raca: 'Nelore', lote: 'Paridas', dataNascimento: '', partosAnteriores: 0, status: 'Vazia', createdAt: '2026-08-13T14:35:16.579Z', destino: '', dataBaixa: '', motivoBaixa: '' };
  const cria = { id: 'hist-4064-20241022', tipo: 'nascimento', data: '2024-10-22', matrizId: '', resultadoParto: 'Vivo', sexo: 'Fêmea', pesoNascer: '', brincoBezerro: 4064, pelagem: '', touroId: '', touroOutro: '', tipoParto: '',
    observacoes: 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR · raça Nelore · mãe 22195 (fora do cadastro) · mesmo número da vaca 4064 do cadastro (outro animal)', createdAt: '2026-11-01T11:50:00.000Z' };
  return { ...d, matrizes: [...d.matrizes, vaca], eventos: [...d.eventos, cria] };
}

t('número repetido: vaca e cria do histórico com o mesmo brinco entram em brincosRepetidos', () => {
  const d = comRepetido();
  const rep = G.brincosRepetidos(d, G.indiceBusca(d, HOJE), HOJE);
  assert.ok(rep.has('4064'), 'o 4064 é repetido');
  assert.ok(rep.has(G.chaveBrinco('04064')), 'a chave ignora zero à esquerda');
  const sem = G.brincosRepetidos(base(), null, HOJE);
  assert.ok(!sem.has('4064'));
});

t('busca: duas fichas, uma VACA e uma NOVILHA/CRIA, cada uma com o seu animal', () => {
  const d = comRepetido();
  const fs = G.buscarAnimais(d, 'Solteiras', '4064', HOJE);
  assert.strictEqual(fs.length, 2);
  assert.deepStrictEqual(fs.map((f) => G.tipoDaFicha(f)).sort(), ['NOVILHA/CRIA', 'VACA']);
  const vaca = fs.find((f) => f.tipo === 'matriz'); const cria = fs.find((f) => f.tipo === 'cria');
  assert.strictEqual(vaca.animal, 'reb-4064'); assert.strictEqual(cria.animal, 'c:hist-4064-20241022');
  assert.ok(/nasceu em/.test(cria.situacao.texto), cria.situacao.texto);
  assert.ok(cria.ativo && vaca.ativo);
});

t('vaca vendida: o número deixa de ser repetido entre os ativos (a ficha da vaca avisa que consta vendida)', () => {
  const d = comRepetido();
  const vend = { ...d.matrizes.find((m) => m.id === 'reb-4064'), status: 'Vendida', dataBaixa: '2026-01-21', motivoBaixa: 'Venda', destino: 'Venda' };
  const d2 = { ...d, matrizes: d.matrizes.map((m) => (m.id === vend.id ? vend : m)) };
  assert.ok(!G.brincosRepetidos(d2, null, HOJE).has('4064'));
  const fs = G.buscarAnimais(d2, 'Solteiras', '4064', HOJE);
  assert.strictEqual(fs.length, 2);
  assert.strictEqual(fs.filter((f) => f.ativo).length, 1);
  assert.ok(/VENDIDA/.test(fs.find((f) => f.tipo === 'matriz').obs));
});

t('cria que já virou novilha no cadastro conta uma vez só (a novilha), junto com a vaca', () => {
  const d = comRepetido();
  const nov = { id: 'cria-hist-4064-20241022', brinco: 4064, categoria: 'Novilha', raca: 'Nelore', lote: 'Solteiras', dataNascimento: '2024-10-22', partosAnteriores: 0, status: 'Vazia', createdAt: '2026-11-29T00:00:00.000Z', destino: '', dataBaixa: '', motivoBaixa: '' };
  const d2 = { ...d, matrizes: [...d.matrizes, nov] };
  const rep = G.brincosRepetidos(d2, null, HOJE);
  assert.ok(rep.has('4064'));
  const fs = G.buscarAnimais(d2, 'Solteiras', '4064', HOJE).filter((f) => f.ativo);
  assert.strictEqual(fs.length, 2, fs.map((f) => f.chave).join(','));
  assert.deepStrictEqual(fs.map((f) => f.titulo).sort(), ['Novilha', 'Vaca']);
});

t('manejo gravado na novilha/cria (c:) e não na vaca: presença fica no animal certo', () => {
  const d = comRepetido();
  const fs = G.buscarAnimais(d, 'Solteiras', '4064', HOJE);
  const cria = fs.find((f) => f.tipo === 'cria');
  const r = G.aplicarManejoGeral(d, { data: '2026-11-29', lote: 'Solteiras', descricao: 'Vermífugo', esperados: [], marcados: [], fora: [G.itemFora(cria)] }, { now: '2026-11-29T12:00:00.000Z' });
  assert.deepStrictEqual(r.erros, []);
  const e = r.eventosNovos[0];
  assert.strictEqual(e.presentes, 'c:hist-4064-20241022');
  assert.ok(!e.presentes.includes('reb-4064'));
});

console.log(`${ok} testes de número repetido ok`);
