// Testes do app 11.5: data do toque nos relatórios e relatório "Animais que não passaram no curral".
import assert from 'assert';
import { indiceRebanho } from '../src/ficha.js';
import { rotuloToque, resultadoToqueDg, ultimosToques, relatorioPrevisaoParto } from '../src/logica.js';
import { relatorioVacasPorStatus, relatorioDescartes, relatorioToque, RELATORIOS_APP } from '../src/manejo.js';
import { relatorioNaoPassaram } from '../src/naoPassaram.js';

let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const M = (id, brinco, extra) => ({ id, brinco, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas', raca: 'Nelore', ...extra });
const HOJE = '2026-11-29';
const dados = () => ({
  matrizes: [
    M('m1', '3001', { status: 'Cheia' }), M('m2', '3002'), M('m3', '3003', { status: 'Cheia', lote: 'Leiteiras' }),
    M('m4', '3004', { status: 'Descarte' }), M('m5', '3005', { status: 'Cheia' }), M('m6', '3006'), M('m7', '3007', { status: 'Descarte' }),
    M('n1', '5001', { categoria: 'Novilha', lote: 'NOVILHAS', dataNascimento: '2024-11-01' }),
  ],
  touros: [{ id: 'b1', tipo: 'Boi', nome: 'Boi 9001', brinco: '9001', lote: 'Bois', categoria: 'Boi' }],
  protocolos: [],
  eventos: [
    { id: 'p1', tipo: 'nascimento', data: '2026-04-01', matrizId: 'm1', sexo: 'Macho', brincoBezerro: '6001', resultadoParto: 'Vivo' },
    { id: 'p2', tipo: 'nascimento', data: '2026-04-05', matrizId: 'm2', sexo: 'Fêmea', brincoBezerro: '6002', resultadoParto: 'Vivo' },
    { id: 'p3', tipo: 'nascimento', data: '2026-05-05', matrizId: 'm3', sexo: 'Fêmea', brincoBezerro: '6003', resultadoParto: 'Vivo' },
    // toques: m1 cheia (Prenhe + dg) em 25/10, m3 cheia em 20/09 (previsão vencida? 20/09 com 60 d => parto ~ 22/06/27, ainda não), m4 descarte em 25/10, m5 vazia antes e cheia depois
    { id: 'd1', tipo: 'diagnostico', data: '2026-10-25', matrizId: 'm1', resultado: 'Prenhe', dg: 60, toqueId: 'T2' },
    { id: 'd2', tipo: 'diagnostico', data: '2026-09-20', matrizId: 'm3', resultado: 'Prenhe', dg: 60, toqueId: 'T1' },
    { id: 'd3', tipo: 'diagnostico', data: '2026-10-25', matrizId: 'm4', resultado: 'Descarte', motivo: 'Vazia repetida', toqueId: 'T2' },
    { id: 'd4', tipo: 'diagnostico', data: '2026-08-10', matrizId: 'm5', resultado: 'Vazia', toqueId: 'T0' },
    { id: 'd5', tipo: 'diagnostico', data: '2026-02-01', matrizId: 'm5', resultado: 'Prenhe', dg: 90, toqueId: 'T00' },
    { id: 'd8', tipo: 'diagnostico', data: '2026-03-01', matrizId: 'm2', resultado: 'Prenhe', dg: 90, toqueId: 'T00' },
    { id: 'd7', tipo: 'diagnostico', data: '2026-09-25', matrizId: 'm7', resultado: 'Descarte', motivo: 'Idade', toqueId: 'T1' },
    { id: 'dn', tipo: 'diagnostico', data: '2026-10-25', matrizId: 'n1', resultado: 'Vazia', apta: 'Sim', toqueId: 'T2' },
    { id: 'ds', tipo: 'descarte', data: '2026-10-26', matrizId: 'm4', motivo: 'Vazia repetida' },
    { id: 'iat', tipo: 'iatf', data: '2026-08-01', matrizId: 'm6', tipoServico: 'IATF' },
    { id: 'pz', tipo: 'pesagem', data: '2026-10-10', criaId: 'p2', peso: 150 },
    // só m1, m2, n1 e a cria 6002 passaram no curral da rodada
    { id: 'mA', tipo: 'manejo', etapa: 'Geral', data: '2026-10-10', lote: 'Maternidade', descricao: 'Vermífugo', presentes: 'm1,m2,c:p2,n1' },
  ],
  config: {},
});

t('Ajudantes: data + resultado (Prenhe vira Cheia, com os dias de gestação)', () => {
  const d = dados().eventos;
  assert.equal(rotuloToque(d.find((e) => e.id === 'd1')), '25/10/26 Cheia (60 d)');
  assert.equal(rotuloToque(d.find((e) => e.id === 'd3')), '25/10/26 Descarte');
  assert.equal(rotuloToque(d.find((e) => e.id === 'dn')), '25/10/26 Apta', 'novilha avaliada');
  assert.equal(rotuloToque(null), '');
  assert.equal(resultadoToqueDg({ resultado: 'Vazia', dg: 30 }), 'Vazia');
  const u = ultimosToques(d);
  assert.equal(u.get('m5').id, 'd4', 'o toque mais recente da vaca');
  assert.equal(u.size, 7);
});

t('Relatórios de prenhas, vazias e situação mostram a data do toque', () => {
  const E = dados();
  const pren = relatorioVacasPorStatus(E, 'Cheia', HOJE).secoes[0];
  assert.ok(pren.colunas.some((c) => c.k === 'dataToque' && c.label === 'Data do toque'));
  const l1 = pren.linhas.find((l) => l.brinco === '3001'); assert.equal(l1.dataToque, '25/10/26'); assert.equal(l1.toque, 'Cheia (60 d)');
  const l3 = pren.linhas.find((l) => l.brinco === '3003'); assert.equal(l3.dataToque, '20/09/26');
  const vaz = relatorioVacasPorStatus(E, 'Vazia', HOJE).secoes[0];
  assert.ok(vaz.colunas.some((c) => c.k === 'dataToque'));
  assert.equal(vaz.linhas.find((l) => l.brinco === '3006').dataToque, '—', 'sem toque');
  assert.equal(vaz.linhas.find((l) => l.brinco === '3002').toque, 'Cheia (90 d) · antes do último parto', 'toque velho: a vaca pariu depois');
  const todas = relatorioVacasPorStatus(E, '', HOJE).secoes[0];
  assert.ok(todas.colunas.some((c) => c.k === 'dataToque'));
  assert.equal(todas.linhas.find((l) => l.brinco === '3005').dataToque, '10/08/26'); assert.equal(todas.linhas.find((l) => l.brinco === '3005').toque, 'Vazia');
});

t('Descartes: marcadas e lançamentos trazem o toque com a data', () => {
  const r = relatorioDescartes(dados(), 'todos');
  const marc = r.secoes[0]; const l = marc.linhas.find((x) => x.brinco === '3004');
  assert.ok(marc.colunas.some((c) => c.k === 'dataToque'));
  assert.equal(l.dataToque, '25/10/26'); assert.equal(l.toque, 'Descarte'); assert.equal(l.motivo, 'Vazia repetida');
  const lanc = r.secoes[1].linhas[0]; assert.equal(lanc.toque, '25/10/26 Descarte'); assert.equal(lanc.data, '26/10/26');
});

t('Toque: vaca por vaca com a data e os que não passaram com o toque anterior', () => {
  const r = relatorioToque(dados(), 'T2');
  const cav = r.secoes.find((s) => s.titulo === 'Vaca por vaca');
  assert.ok(cav.colunas.some((c) => c.k === 'dataToque'));
  assert.equal(cav.linhas.find((l) => l.brinco === '3001').dataToque, '25/10/26');
  const aus = r.secoes.find((s) => s.titulo === 'Não passaram no toque');
  const x3 = aus.linhas.find((l) => l.brinco === '3003');
  assert.equal(x3.dataToque, '20/09/26'); assert.equal(x3.toque, 'Cheia (60 d)'); assert.equal(x3.parto, '05/05/26');
  assert.equal(aus.linhas.find((l) => l.brinco === '3006').dataToque, 'nunca');
});

t('Previsão de parto: vaca por vaca traz a data do toque', () => {
  const r = relatorioPrevisaoParto(dados().matrizes, dados().eventos, HOJE);
  const cav = r.secoes.find((s) => s.titulo === 'Vaca por vaca');
  assert.ok(cav.colunas.some((c) => c.k === 'dataToque'));
  assert.equal(cav.linhas.find((l) => l.brinco === '3001').dataToque, '25/10/26');
});

t('Relatório dos que não passaram: totais, categorias e linhas', () => {
  const ix = indiceRebanho(dados(), HOJE);
  const rel = relatorioNaoPassaram(ix, {});
  assert.ok(RELATORIOS_APP.some((r) => r.id === 'curral' && r.todos));
  assert.equal(rel.paisagem, true);
  const val = (r) => rel.resumo.find((x) => x.rotulo === r).valor;
  const noSis = val('No sistema'); const nao = val('Não passaram');
  assert.ok(nao >= 5, 'faltaram m3, m4, m5, m6, boi, bezerros');
  assert.ok(String(val('Passaram')).startsWith(String(noSis - nao)));
  const resumoCat = rel.secoes.find((s) => s.titulo === 'Resumo por categoria').linhas;
  assert.equal(resumoCat[resumoCat.length - 1].nome, 'Total'); assert.equal(resumoCat[resumoCat.length - 1].nao, nao);
  const vacas = rel.secoes.find((s) => s.titulo === 'Vacas que não passaram');
  assert.deepEqual(vacas.linhas.map((l) => l.brinco), ['3003', '3005', '3006', '3007'], 'a 3004 passou: o toque de 25/10 conta como visto');
  const c = (b) => vacas.linhas.find((l) => l.brinco === b);
  assert.equal(c('3003').dataToque, '20/09/26'); assert.equal(c('3003').toque, 'Cheia (60 d)'); assert.equal(c('3003').situacao, 'Cheia');
  assert.equal(c('3003').previsao, '03/05/27'); assert.equal(c('3003').ultimoParto, '05/05/26');
  assert.equal(c('3007').dataToque, '25/09/26'); assert.equal(c('3007').toque, 'Descarte'); assert.match(c('3007').acao, /descarte/i);
  assert.equal(c('3006').dataToque, 'sem toque'); assert.equal(c('3006').ultimoParto, 'sem parto'); assert.match(c('3006').servico, /IATF 01\/08\/26/);
  assert.match(c('3005').visto, /nunca aparece|Toque/); assert.ok(c('3005').visto.includes('10/08/26'), 'último registro: o toque de 10/08');
  assert.equal(c('3005').diasSemVer, 111);
  assert.equal(c('3003').anotacao.trim(), '', 'coluna em branco para anotar no PDF');
  assert.ok(vacas.colunas.some((x) => x.label === 'Data do toque') && vacas.colunas.some((x) => x.label === 'O que fazer'));
  // não aparecem os que passaram
  assert.ok(!rel.secoes.some((s) => s.linhas.some((l) => ['3001', '3002', '5001'].includes(l.brinco) && /que não passaram/.test(s.titulo))));
  // bezerro mamando: 6001 (mãe m1 passou) conta pela mãe; 6003 (mãe m3 não passou) falta
  const mam = rel.secoes.find((s) => s.titulo === 'Mamando que não passaram');
  assert.deepEqual(mam.linhas.map((l) => l.brinco), ['6003']); assert.match(mam.linhas[0].acao, /também não passou/);
  const pelaMae = rel.secoes.find((s) => s.titulo === 'Bezerros contados só pela mãe (brinco não anotado)');
  assert.deepEqual(pelaMae.linhas.map((l) => l.brinco), ['6001']);
  const bois = rel.secoes.find((s) => s.titulo === 'Bois que não passaram'); assert.equal(bois.linhas[0].brinco, '9001');
});

t('Mais suspeitos e filtros de categoria e lote', () => {
  const ix = indiceRebanho(dados(), HOJE);
  const rel = relatorioNaoPassaram(ix, {});
  const sus = rel.secoes.find((s) => s.titulo.startsWith('Mais suspeitos'));
  assert.ok(sus && sus.linhas.some((l) => l.brinco === '3006'), 'vaca que nunca pariu e não passou');
  assert.ok(sus.linhas.every((l) => l.suspeita));
  const so = relatorioNaoPassaram(ix, { cat: 'vaca' });
  assert.match(so.titulo, /Vacas/); assert.ok(!so.secoes.some((s) => s.titulo.startsWith('Bois')));
  const lote = relatorioNaoPassaram(ix, { lote: 'Leiteiras' });
  const v = lote.secoes.find((s) => s.titulo === 'Vacas que não passaram'); assert.deepEqual(v.linhas.map((l) => l.brinco), ['3003']);
  assert.ok(!lote.secoes.some((s) => s.titulo.startsWith('Bezerros contados')), 'com filtro de lote não lista os pela mãe');
});

t('Segunda rodada: toque geral abre rodada nova e conta as rodadas sem passar', () => {
  const E = dados();
  for (let i = 0; i < 10; i++) E.eventos.push({ id: `tg${i}`, tipo: 'diagnostico', data: '2026-11-20', matrizId: i === 0 ? 'm2' : `x${i}`, resultado: 'Vazia', toqueId: 'TG' });
  const ix = indiceRebanho(E, HOJE);
  const rel = relatorioNaoPassaram(ix, {});
  assert.match(rel.subtitulo, /Rodada 2/);
  assert.ok(rel.resumo.some((r) => r.rotulo === 'Faltaram em todas as rodadas'));
  const vacas = rel.secoes.find((s) => s.titulo === 'Vacas que não passaram');
  assert.equal(vacas.linhas.find((l) => l.brinco === '3006').rodadas, '2 de 2');
  assert.ok(vacas.colunas.some((c) => c.k === 'rodadas'), 'com mais de uma rodada mostra as rodadas sem passar');
  assert.ok(!relatorioNaoPassaram(indiceRebanho(dados(), HOJE), {}).secoes.find((s) => s.titulo === 'Vacas que não passaram').colunas.some((c) => c.k === 'rodadas'), 'com uma rodada só, a coluna some');
  const r1 = relatorioNaoPassaram(ix, { rodada: 0 });
  assert.match(r1.subtitulo, /Rodada 1/);
});

console.log(`${ok} testes do app 11.5 ok`);
