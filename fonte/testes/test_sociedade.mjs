// Testes da Sociedade (gado a meia, v11.8): cadastro, animais, rendimento 70/30, saída (volta/venda) e conta da conferência.
import assert from 'assert';
import { indiceRebanho } from '../src/ficha.js';
import { aplicarMudancasNoEstado, postsDeMudancas, listarCrias } from '../src/logica.js';
import { analisarConferencia, rebanhoAtivo, resumoConferencia } from '../src/conferencia.js';
import {
  planoNovaSociedade, planoAdicionarAnimais, planoDarSaida, planoEncerrar, planoAtualizarItem, planoAtualizarSociedade,
  listarSociedades, animaisComSocio, candidatosPorBrinco, ligacaoAutomatica, motivoSemLigacao, lerListaAnimais, calcularItem, sociedadesDoAnimal, textoDivisao,
} from '../src/sociedade.js';

import { cargaSociedade } from '../src/ferramentas/cargaSociedade.js';

let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const HOJE = '2026-11-29';
const nasc = (id, brinco, data, sexo, obs) => ({ id, tipo: 'nascimento', data, resultadoParto: 'Vivo', sexo, brincoBezerro: brinco, observacoes: obs || 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR' });
const base = () => ({
  matrizes: [
    { id: 'reb-5038', brinco: 5038, categoria: 'Novilha', status: 'Vazia', lote: 'Paridas', destino: '', dataNascimento: '2025-03-28' },
    { id: 'reb-5001', brinco: 5001, categoria: 'Novilha', status: 'Vazia', lote: 'Solteiras', destino: '', dataNascimento: '2025-01-07' },
    { id: 'reb-5044', brinco: 5044, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas', destino: '' },
    { id: 'reb-4052', brinco: 4052, categoria: 'Vaca', status: 'Vendida', lote: 'Paridas', destino: 'Venda' },
    { id: 'reb-1000', brinco: 1000, categoria: 'Vaca', status: 'Cheia', lote: 'Paridas', destino: '' },
  ],
  touros: [],
  eventos: [
    nasc('hist-5038-20250328', 5038, '2025-03-28', 'Fêmea', 'Histórico (planilha REBANHO 2026) · situação: MATRIZ'),
    nasc('hist-5001-20250107', 5001, '2025-01-07', 'Fêmea', 'Histórico (planilha REBANHO 2026) · situação: MATRIZ'),
    nasc('hist-5022-20250127', 5022, '2025-01-27', 'Fêmea'),
    nasc('hist-5075-20251008', 5075, '2025-10-08', 'Fêmea'),
    nasc('hist-4052-20240920', 4052, '2024-09-20', 'Macho', 'Histórico (planilha REBANHO 2026) · situação: VENDIDO'),
    { id: 'm1', tipo: 'manejo', data: '2026-10-30', etapa: 'Geral', descricao: 'Vermífugo', lote: 'Solteiras', presentes: 'reb-5001,reb-5044,reb-1000', ausentes: '', aplicacoes: '[]', foraDoLote: '[]' },
    { id: 'm2', tipo: 'manejo', data: '2026-10-24', etapa: 'Geral', descricao: 'Pour-on', lote: 'Paridas', presentes: 'reb-5038', ausentes: '', aplicacoes: '[]', foraDoLote: '[]' },
  ],
  config: {},
});
const aplicar = (d, p) => ({ ...aplicarMudancasNoEstado({ ...d, eventos: [...d.eventos, ...(p.eventosNovos || [])] }, p.mudancas) });
const criar = (d) => { const p = planoNovaSociedade({ socio: 'Edvan', data: '2026-03-08', percSocio: 70 }, { id: 'soc1', agora: '2026-11-29T20:00:00Z' }); assert.ok(!p.erro, p.erro); return aplicar(d, p); };

t('cria a sociedade: sócio, início, 70% sócio, sem data final', () => {
  const p = planoNovaSociedade({ socio: 'Edvan', data: '2026-03-08', percSocio: '70' }, { id: 'soc1', agora: '2026-11-29T20:00:00Z' });
  const e = p.eventosNovos[0];
  assert.equal(e.tipo, 'sociedade'); assert.equal(e.socio, 'Edvan'); assert.equal(e.data, '2026-03-08'); assert.equal(e.percSocio, 70); assert.equal(e.dataFim, ''); assert.equal(e.status, 'Em andamento');
  assert.match(e.regra, /70% Edvan e 30% fazenda/); assert.match(e.regra, /Sem data final/);
  const d = aplicar(base(), p);
  const [s] = listarSociedades(d);
  assert.equal(s.percSocio, 70); assert.equal(s.percFazenda, 30); assert.equal(textoDivisao(s), '70% Edvan / 30% fazenda'); assert.equal(s.status, 'Em andamento'); assert.equal(s.dataFim, '');
  assert.ok(planoNovaSociedade({ socio: '', data: '2026-03-08', percSocio: 70 }).erro);
  assert.ok(planoNovaSociedade({ socio: 'X', data: '', percSocio: 70 }).erro);
  assert.ok(planoNovaSociedade({ socio: 'X', data: '2026-03-08', percSocio: 120 }).erro);
  assert.match(planoNovaSociedade({ socio: 'X', data: '2026-03-08', percSocio: '' }).erro, /Digite a % do sócio/); // as % variam por sociedade: sem valor pronto
  const meio = planoNovaSociedade({ socio: 'Zé', data: '2026-03-08', percSocio: '50' }, { id: 's2' });
  assert.equal(listarSociedades(aplicar(base(), meio))[0].percFazenda, 50);
});

t('achar o animal pelo brinco: liga sozinho só quando é seguro (um candidato, não vaca, não passou no curral)', () => {
  const d = criar(base());
  const ix = indiceRebanho(d, HOJE); const an = analisarConferencia(ix);
  const cand = (b) => candidatosPorBrinco(ix, b, an.vistos, an.inicio);
  const c38 = cand('5038'); assert.equal(c38.length, 1); assert.equal(c38[0].matrizId, 'reb-5038'); assert.ok(c38[0].passou); // passou em 24/10
  const c22 = cand('5022'); assert.equal(c22.length, 1); assert.equal(c22[0].criaId, 'hist-5022-20250127'); assert.equal(c22[0].passou, '');
  assert.equal(ligacaoAutomatica(c22).criaId, 'hist-5022-20250127');
  assert.equal(ligacaoAutomatica(cand('5001')), null); assert.match(motivoSemLigacao(cand('5001')), /passou no curral em 30\/10\/26/);
  const c44 = cand('5044'); assert.equal(c44.length, 1); assert.equal(ligacaoAutomatica(c44), null); assert.match(motivoSemLigacao(c44), /outro animal/);
  assert.equal(cand('4052').length, 0); assert.match(motivoSemLigacao(cand('4052')), /não existe/); // vaca vendida e cria macho vendida
  assert.equal(cand('5046').length, 0);
});

t('adiciona animais (ligados e sem ligação) e confere duplicidade', () => {
  const d0 = criar(base());
  const linhas = [
    { brinco: '5022', peso: '162', cand: { criaId: 'hist-5022-20250127', matrizId: '' } },
    { brinco: '5038', peso: '180', cand: { criaId: '', matrizId: 'reb-5038' } },
    { brinco: '5001', peso: '191', cand: null },
    { brinco: '5018', peso: '155', cand: null, obs: 'cor preta' },
  ];
  const p = planoAdicionarAnimais(d0, 'soc1', linhas, { agora: '2026-11-29T20:00:00Z' });
  assert.ok(!p.erro, p.erro);
  assert.deepEqual(p.eventosNovos.map((e) => e.id), ['soc1-1', 'soc1-2', 'soc1-3', 'soc1-4']);
  assert.equal(p.eventosNovos[0].data, '2026-03-08'); assert.equal(p.eventosNovos[0].situacao, 'Com o sócio'); assert.equal(p.eventosNovos[3].observacoes, 'cor preta');
  assert.match(p.resumo, /4 animal\(is\) na sociedade com Edvan \(688 kg de saída\), 2 ligado\(s\) ao cadastro e 2 sem ligação/);
  const d = aplicar(d0, p);
  const [s] = listarSociedades(d);
  assert.equal(s.totais.qtd, 4); assert.equal(s.totais.ligados, 2); assert.equal(s.totais.semLigacao, 2); assert.equal(s.totais.pesoSaida, 688); assert.equal(s.totais.comSocio, 4);
  // de novo: duplicado
  assert.match(planoAdicionarAnimais(d, 'soc1', [{ brinco: '5022', peso: '170', cand: null }]).erro, /aparece duas vezes/);
  assert.match(planoAdicionarAnimais(d, 'soc1', [{ brinco: '9999', peso: '170', cand: { criaId: 'hist-5022-20250127', matrizId: '' } }]).erro, /já está nesta sociedade/);
  assert.match(planoAdicionarAnimais(d, 'soc1', [{ brinco: '7777', peso: '' }]).erro, /peso de saída inválido/);
  assert.match(planoAdicionarAnimais(d, 'xxx', linhas).erro, /não encontrada/);
});

t('rendimento = peso final menos saída; 70% sócio e 30% fazenda; em R$ pelo preço da venda', () => {
  const i = calcularItem({ id: 'a', brinco: '5022', pesoSaida: 162, pesoFinal: 230, situacao: 'Vendido', valorKg: '9,5', data: '2026-03-08' }, 70);
  assert.equal(i.ganho, 68); assert.equal(i.ganhoArrobas, 4.53); assert.equal(i.socioKg, 47.6); assert.equal(i.fazendaKg, 20.4);
  assert.equal(i.valor, 2185); assert.equal(i.socioValor, 452.2); assert.equal(i.fazendaValor, 1732.8);
  const sem = calcularItem({ id: 'b', brinco: '1', pesoSaida: 150 }, 70);
  assert.equal(sem.ganho, null); assert.equal(sem.socioKg, null); assert.equal(sem.situacao, 'Com o sócio');
  const perdeu = calcularItem({ id: 'c', brinco: '2', pesoSaida: 150, pesoFinal: 140, situacao: 'Voltou' }, 70);
  assert.equal(perdeu.ganho, -10); assert.ok(perdeu.perdeu);
});

t('a conferência não cobra quem está com o sócio; quando volta, volta para a conta', () => {
  let d = criar(base());
  const antes = analisarConferencia(indiceRebanho(d, HOJE));
  const p = planoAdicionarAnimais(d, 'soc1', [{ brinco: '5038', peso: '180', cand: { criaId: '', matrizId: 'reb-5038' } }, { brinco: '5022', peso: '162', cand: { criaId: 'hist-5022-20250127', matrizId: '' } }]);
  d = aplicar(d, p);
  const ix = indiceRebanho(d, HOJE); const dep = analisarConferencia(ix);
  assert.equal(dep.linhas.length, antes.linhas.length - 1); // a 5038 saiu da conta (a 5022 é "a confirmar": nunca esteve)
  assert.ok(!rebanhoAtivo(ix).some((a) => a.k === 'm:reb-5038'));
  assert.equal(dep.emSociedade.length, 2); assert.equal(resumoConferencia(dep).emSociedade, 2);
  assert.ok(animaisComSocio(d).has('m:reb-5038')); assert.ok(animaisComSocio(d).has('c:hist-5022-20250127'));
  // ela passou em 24/10: aparece como divergência "fora do rebanho / em sociedade"
  assert.ok(dep.fora.some((f) => f.brinco === '5038' && /sociedade com Edvan/.test(f.situacao)));
  // voltou: volta para a conta
  const v = planoDarSaida(ix, 'soc1', { situacao: 'Voltou', data: '2026-11-29' }, [{ brinco: '5038', pesoFinal: '260' }]);
  assert.ok(!v.erro, v.erro);
  const d2 = aplicar(d, v);
  const dep2 = analisarConferencia(indiceRebanho(d2, HOJE));
  assert.equal(dep2.linhas.length, antes.linhas.length); assert.equal(dep2.emSociedade.length, 1);
  assert.ok(!dep2.fora.some((f) => f.brinco === '5038'));
});

t('saída vendido: baixa da novilha do cadastro, da cria sem cadastro e só o item para o animal sem ligação', () => {
  let d = criar(base());
  d = aplicar(d, planoAdicionarAnimais(d, 'soc1', [
    { brinco: '5038', peso: '180', cand: { criaId: '', matrizId: 'reb-5038' } },
    { brinco: '5022', peso: '162', cand: { criaId: 'hist-5022-20250127', matrizId: '' } },
    { brinco: '5018', peso: '155', cand: null },
  ]));
  const ix = indiceRebanho(d, HOJE);
  const p = planoDarSaida(ix, 'soc1', { situacao: 'Vendido', data: '2026-12-20', comprador: 'Leandro', valorKg: '9,5', hoje: HOJE }, [{ brinco: '5038', pesoFinal: '260' }, { brinco: '5022', pesoFinal: '230' }, { brinco: '5018', pesoFinal: '210' }]);
  assert.ok(!p.erro, p.erro);
  assert.match(p.resumo, /3 animal\(is\) vendidos em 20\/12\/26, 700 kg, R\$/);
  const d2 = aplicar(d, p);
  const nov = d2.matrizes.find((m) => m.id === 'reb-5038');
  assert.equal(nov.status, 'Vendida'); assert.equal(nov.destino, 'Venda'); assert.equal(nov.dataBaixa, '2026-12-20'); assert.equal(nov.motivoBaixa, 'Venda');
  const n22 = d2.eventos.find((e) => e.id === 'hist-5022-20250127');
  assert.match(n22.observacoes, /situação definida pelo dono: VENDIDO em 20\/12\/2026/);
  assert.equal(listarCrias(d2, HOJE).find((c) => c.id === 'hist-5022-20250127').situacao, 'vendido');
  const sem = d2.matrizes.filter((m) => m.status === 'Vendida').map((m) => m.id).sort(); assert.deepEqual(sem, ['reb-4052', 'reb-5038']);
  const [s] = listarSociedades(d2);
  assert.equal(s.totais.vendidos, 3); assert.equal(s.totais.comSocio, 0); assert.equal(s.totais.valorVendido, 6650);
  // ganho: (260-180)+(230-162)+(210-155) = 203 kg; sócio 70% = 142,1 kg
  assert.equal(s.totais.ganho, 203); assert.equal(s.totais.socioKg, 142.1); assert.equal(s.totais.fazendaKg, 60.9);
  assert.equal(s.totais.socioValor, 1349.95); assert.equal(s.totais.fazendaValor, 5300.05); // 142,1 kg x 9,5 = 1.349,95 (o valor da venda menos isso fica com a fazenda)
  const ficha = sociedadesDoAnimal(d2, { matrizId: 'reb-5038', criaId: '' });
  assert.equal(ficha.length, 1); assert.equal(ficha[0].socio, 'Edvan'); assert.equal(ficha[0].situacao, 'Vendido');
  // vira post certo para a planilha
  const posts = postsDeMudancas(p.mudancas);
  assert.ok(posts.some((x) => x.action === 'atualizarCampos' && x.tipo === 'sociedadeitem' && x.itens.length === 3));
  assert.ok(posts.some((x) => x.action === 'atualizarCampos' && x.tipo === 'nascimento'));
  assert.ok(posts.some((x) => x.action === 'upsertMatrizes' && x.matrizes[0].id === 'reb-5038' && x.matrizes[0].status === 'Vendida'));
});

t('saída: erros (peso, preço, animal que não está com o sócio) e morto avisa para lançar a morte', () => {
  let d = criar(base());
  d = aplicar(d, planoAdicionarAnimais(d, 'soc1', [{ brinco: '5038', peso: '180', cand: { criaId: '', matrizId: 'reb-5038' } }, { brinco: '5018', peso: '155', cand: null }]));
  const ix = indiceRebanho(d, HOJE);
  assert.match(planoDarSaida(ix, 'soc1', { situacao: 'Vendido', data: '2026-12-20' }, [{ brinco: '5038', pesoFinal: '260' }]).erro, /valor por kg/);
  assert.match(planoDarSaida(ix, 'soc1', { situacao: 'Vendido', data: '2026-12-20', valorKg: '9' }, [{ brinco: '5038', pesoFinal: '' }]).erro, /peso final/);
  assert.match(planoDarSaida(ix, 'soc1', { situacao: 'Voltou', data: '2026-12-20' }, [{ brinco: '1234', pesoFinal: '200' }]).erro, /não está com o sócio/);
  assert.match(planoDarSaida(ix, 'soc1', { situacao: 'Voltou', data: '2026-12-20' }, [{ brinco: '5018', pesoFinal: '200' }, { brinco: '5018', pesoFinal: '200' }]).erro, /informado duas vezes/);
  assert.match(planoDarSaida(ix, 'soc1', { situacao: 'Voltou', data: '' }, [{ brinco: '5018', pesoFinal: '200' }]).erro, /Informe a data/);
  const m = planoDarSaida(ix, 'soc1', { situacao: 'Morto', data: '2026-12-01' }, [{ brinco: '5038' }]);
  assert.ok(!m.erro); assert.match(m.avisos[0], /Lançar > Morte/); assert.equal(m.mudancas.matrizes.length, 0);
});

t('encerrar, editar animal e editar sociedade', () => {
  let d = criar(base());
  d = aplicar(d, planoAdicionarAnimais(d, 'soc1', [{ brinco: '5018', peso: '155', cand: null }]));
  const e = planoEncerrar(d, 'soc1', '2027-01-15');
  assert.equal(e.mudancas.eventos[0].campos.status, 'Encerrada'); assert.equal(e.mudancas.eventos[0].campos.dataFim, '2027-01-15'); assert.match(e.avisos[0], /Ainda há 1 animal/);
  const u = planoAtualizarItem(d, 'soc1-1', { pesoSaida: '158,5', observacoes: 'preta' });
  assert.equal(u.mudancas.eventos[0].campos.pesoSaida, 158.5);
  assert.match(planoAtualizarItem(d, 'soc1-1', { pesoSaida: '0' }).erro, /inválido/);
  assert.match(planoAtualizarItem(d, 'zzz', { pesoSaida: '10' }).erro, /não encontrado/);
  const d2 = aplicar(d, u); assert.equal(listarSociedades(d2)[0].itens[0].pesoSaida, 158.5);
  const s = planoAtualizarSociedade(d, 'soc1', { percSocio: '60' });
  assert.equal(listarSociedades(aplicar(d, s))[0].percFazenda, 40);
  assert.match(planoAtualizarSociedade(d, 'soc1', { percSocio: '101' }).erro, /entre 0 e 100/);
});

t('colar a lista da folha (com hífen no brinco e P) e achar tudo', () => {
  const l2 = lerListaAnimais('5022 - 162\n50-02 - 194\n5018 - 155 - P\n5075 98\nlixo');
  assert.deepEqual(l2.map((x) => [x.brinco, x.peso, x.obs, !!x.erro]), [['5022', '162', '', false], ['5002', '194', '', false], ['5018', '155', 'P', false], ['5075', '98', '', false], ['lixo', '', '', true]]);
});

t('ferramenta de carga: monta os posts (sociedade + animais), liga só o seguro e confere o "sem ligação" esperado', () => {
  const d = base();
  // 5038 passou em 24/10 e 5001 em 30/10: não ligam; 5022 liga; 5044 só tem a vaca; 5046 não existe
  const texto = '5038 - 180\n5022 - 162\n50-01 - 191\n5044 - 214\n5046 - 167\n5018 - 155 - cor preta';
  const r = cargaSociedade(d, HOJE, { id: 'soc-x', socio: 'Edvan', data: '2026-03-08', percSocio: 70, texto, agora: '2026-11-29T20:00:00Z' });
  assert.ok(!r.erro, r.erro);
  assert.equal(r.total, 6); assert.equal(r.ligados, 1); assert.deepEqual(r.semLigacao, ['5001', '5018', '5038', '5044', '5046']);
  assert.equal(r.pesoTotal, 1069); assert.equal(r.posts.length, 1); assert.equal(r.posts[0].action, 'appendEventos');
  assert.deepEqual(r.posts[0].itens.map((x) => x.tipo), ['sociedade', ...Array(6).fill('sociedadeitem')]);
  assert.equal(r.posts[0].itens[0].evento.percSocio, 70); assert.equal(r.posts[0].itens[6].evento.observacoes, 'cor preta');
  assert.equal(r.posts[0].itens[2].evento.criaId, 'hist-5022-20250127');
  assert.equal(JSON.stringify(r.posts).includes('undefined'), false);
  assert.equal(r.simulacao.depois.emSociedade, 1); assert.ok(r.simulacao.antes.emSociedade === 0 && r.simulacao.depois.noSistema <= r.simulacao.antes.noSistema);
  // conferência do esperado: se não bater, não monta
  const ruim = cargaSociedade(d, HOJE, { id: 'soc-x', socio: 'Edvan', data: '2026-03-08', percSocio: 70, texto, semLigacaoEsperada: ['5001'] });
  assert.match(ruim.erro, /Sem ligação diferente do esperado/);
  // sociedade já existe: não duplica
  assert.match(cargaSociedade(aplicar(d, { eventosNovos: r.posts[0].itens.map((x) => x.evento), mudancas: { eventos: [], matrizes: [] } }), HOJE, { id: 'soc-x', socio: 'Edvan', data: '2026-03-08', percSocio: 70, texto }).erro, /já existe/);
  assert.match(cargaSociedade(d, HOJE, { id: 'soc-y', socio: 'Edvan', data: '2026-03-08', percSocio: '', texto }).erro, /Digite a % do sócio/);
  assert.match(cargaSociedade(d, HOJE, { id: 'soc-y', socio: 'Edvan', data: '2026-03-08', percSocio: 70, texto: '5022 - 162\nlixo' }).erro, /Linhas que não deu para ler/);
});

console.log(`${ok} testes da sociedade ok`);
