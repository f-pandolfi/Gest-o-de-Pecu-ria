// Testes da reativação de animal vendido pelo dono (v11.7): vaca, novilha, cria e número repetido.
import assert from 'assert';
import { indiceRebanho } from '../src/ficha.js';
import { listarCrias, aplicarVenda, validarVenda, listarVendas, noPlantel, aplicarMudancasNoEstado, postsDeMudancas } from '../src/logica.js';
import { planoReativar } from '../src/situacao.js';

let ok = 0;
const t = (nome, fn) => { fn(); ok++; console.log('  ok', nome); };
const HOJE = '2026-11-29';
const base = () => ({
  matrizes: [
    { id: 'reb-1004', brinco: 1004, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas', destino: '' },
    { id: 'reb-4064', brinco: 4064, categoria: 'Vaca', status: 'Vazia', lote: 'Paridas', destino: '' },
    { id: 'cria-h4064', brinco: 4064, categoria: 'Novilha', status: 'Vazia', lote: 'NOVILHAS', destino: 'A definir', dataNascimento: '2024-10-22' },
    { id: 'cria-h4044', brinco: 4044, categoria: 'Novilha', status: 'Vazia', lote: 'NOVILHAS', destino: 'Matriz', dataNascimento: '2024-08-23' },
  ],
  touros: [],
  eventos: [
    { id: 'h4064', tipo: 'nascimento', data: '2024-10-22', resultadoParto: 'Vivo', sexo: 'Fêmea', brincoBezerro: 4064, observacoes: 'Histórico (planilha REBANHO 2026) · situação: NA FAZENDA · raça Nelore' },
    { id: 'h4044', tipo: 'nascimento', data: '2024-08-23', resultadoParto: 'Vivo', sexo: 'Fêmea', brincoBezerro: 4044, observacoes: 'Histórico (planilha REBANHO 2026)' },
    { id: 'h2037', tipo: 'nascimento', data: '2022-01-29', resultadoParto: 'Vivo', sexo: 'Fêmea', brincoBezerro: 2037, observacoes: 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR' },
    { id: 'h3558', tipo: 'nascimento', data: '2023-08-27', resultadoParto: 'Vivo', sexo: 'Macho', brincoBezerro: 3558, observacoes: 'Histórico (planilha REBANHO 2026) · situação: VENDIDO · raça Nelore' },
  ],
  config: {},
});
const aplicarPlano = (d, p) => ({ ...aplicarMudancasNoEstado(d, p.mudancas) });
const vender = (d, itens, id) => aplicarVenda(d, { data: '2025-03-17', comprador: 'Heitor', valorKg: '8,5', itens }, { hoje: HOJE, id, now: '2025-03-17T10:00:00Z' }).estado;

t('vaca vendida: volta para o rebanho, solta a venda e pode ser vendida de novo', () => {
  let d = vender(base(), [{ brinco: '1004', tipoAnimal: 'Vaca', peso: '276' }], 'v1');
  assert.equal(d.matrizes.find((m) => m.id === 'reb-1004').status, 'Vendida');
  const ix = indiceRebanho(d, HOJE);
  const p = planoReativar(ix, 'm', 'reb-1004', { status: 'Cheia' });
  assert.ok(!p.erro, p.erro);
  const m = p.mudancas.matrizes[0];
  assert.equal(m.status, 'Cheia'); assert.equal(m.destino, ''); assert.equal(m.dataBaixa, ''); assert.equal(m.motivoBaixa, '');
  assert.deepEqual(p.mudancas.eventos, [{ tipo: 'vendaitem', id: 'v1-1', campos: { criaId: '', matrizId: '' } }]);
  assert.equal(p.vendas[0].comprador, 'Heitor'); assert.match(p.resumo, /17\/03\/25/);
  d = aplicarPlano(d, p);
  assert.equal(d.matrizes.find((x) => x.id === 'reb-1004').status, 'Cheia');
  const v = listarVendas(d)[0];
  assert.equal(v.itens.length, 1); assert.equal(v.itens[0].peso, 276); assert.equal(v.itens[0].valor, 2346); assert.equal(v.venda.valorTotal, 2346);
  const val = validarVenda(d, { data: '2026-12-01', comprador: 'X', valorKg: '9', itens: [{ brinco: '1004', tipoAnimal: 'Vaca', peso: '300' }] }, HOJE);
  assert.deepEqual(val.erros, []);
});

t('vai para a planilha como atualizarCampos (vendaitem) e upsertMatrizes', () => {
  const d = vender(base(), [{ brinco: '1004', tipoAnimal: 'Vaca', peso: '276' }], 'v1');
  const p = planoReativar(indiceRebanho(d, HOJE), 'm', 'reb-1004', {});
  const posts = postsDeMudancas(p.mudancas);
  assert.equal(posts.length, 2);
  assert.equal(posts[0].action, 'atualizarCampos'); assert.equal(posts[0].tipo, 'vendaitem'); assert.deepEqual(posts[0].itens, [{ id: 'v1-1', campos: { criaId: '', matrizId: '' } }]);
  assert.equal(posts[1].action, 'upsertMatrizes'); assert.equal(posts[1].matrizes[0].status, 'Vazia');
});

t('novilha vendida volta ao plantel (destino Venda sai) e solta criaId e matrizId do item', () => {
  let d = base();
  d = { ...d, matrizes: d.matrizes.map((m) => (m.id === 'cria-h4044' ? { ...m, destino: 'Venda' } : m)) };
  d = vender(d, [{ brinco: '4044', tipoAnimal: 'Novilha', peso: '414' }], 'v2');
  const nov = d.matrizes.find((m) => m.id === 'cria-h4044');
  assert.equal(nov.status, 'Vendida');
  const item = d.eventos.find((e) => e.id === 'v2-1');
  assert.equal(item.matrizId, 'cria-h4044'); assert.equal(item.criaId, 'h4044');
  const p = planoReativar(indiceRebanho(d, HOJE), 'm', 'cria-h4044', {});
  assert.ok(!p.erro, p.erro);
  assert.equal(p.mudancas.eventos.length, 1);
  d = aplicarPlano(d, p);
  const m = d.matrizes.find((x) => x.id === 'cria-h4044');
  assert.equal(m.status, 'Vazia'); assert.equal(m.destino, ''); assert.ok(noPlantel(m));
  const c = listarCrias(d, HOJE).find((x) => x.id === 'h4044');
  assert.equal(c.situacao, 'novilha'); assert.ok(c.ativa);
});

t('número repetido: não reativa a vaca 4064 enquanto a novilha 4064 está ativa, a não ser que o dono confirme', () => {
  let d = base();
  // venda lançada direto na vaca (como a venda de janeiro/26 dos números repetidos)
  d = {
    ...d,
    matrizes: d.matrizes.map((m) => (m.id === 'reb-4064' ? { ...m, status: 'Vendida', destino: 'Venda', dataBaixa: '2026-01-21', motivoBaixa: 'Venda' } : m)),
    eventos: [...d.eventos, { id: 'v3', tipo: 'venda', data: '2026-01-21', comprador: 'Alao', qtd: 1, pesoTotal: 300 }, { id: 'v3-1', tipo: 'vendaitem', vendaId: 'v3', data: '2026-01-21', brinco: '4064', tipoAnimal: 'Vaca', peso: 300, criaId: '', matrizId: 'reb-4064', comprador: 'Alao' }],
  };
  const ix = indiceRebanho(d, HOJE);
  const bloqueado = planoReativar(ix, 'm', 'reb-4064', {});
  assert.ok(bloqueado.erro && bloqueado.repetido, 'avisa do número repetido');
  assert.match(bloqueado.erro, /novilha ativa/);
  assert.deepEqual(bloqueado.mudancas, undefined);
  const forcado = planoReativar(ix, 'm', 'reb-4064', { permitirRepetido: true });
  assert.ok(!forcado.erro, forcado.erro);
  assert.equal(forcado.mudancas.matrizes[0].status, 'Vazia'); assert.equal(forcado.mudancas.matrizes[0].destino, '');
  assert.deepEqual(forcado.mudancas.eventos, [{ tipo: 'vendaitem', id: 'v3-1', campos: { criaId: '', matrizId: '' } }]);
  // a novilha 4064 não é mexida
  assert.ok(!forcado.mudancas.matrizes.some((m) => m.id === 'cria-h4064'));
});

t('cria vendida pelo item de venda: sem a ligação volta a ser cria ativa (a confirmar)', () => {
  let d = vender(base(), [{ brinco: '2037', tipoAnimal: 'Novilha', peso: '383' }], 'v4');
  let c = listarCrias(d, HOJE).find((x) => x.id === 'h2037');
  assert.equal(c.situacao, 'vendido'); assert.ok(!c.ativa);
  const p = planoReativar(indiceRebanho(d, HOJE), 'c', 'h2037', {});
  assert.ok(!p.erro, p.erro);
  assert.equal(p.mudancas.eventos.filter((e) => e.tipo === 'vendaitem').length, 1);
  d = aplicarPlano(d, p);
  c = listarCrias(d, HOJE).find((x) => x.id === 'h2037');
  assert.notEqual(c.situacao, 'vendido'); assert.ok(c.ativa);
  assert.equal(listarVendas(d)[0].itens.length, 1, 'a linha da venda continua');
});

t('cria que o histórico diz "VENDIDO": o dono define a situação nova (marca no nascimento)', () => {
  let d = base();
  const ix = indiceRebanho(d, HOJE);
  assert.equal(ix.criaPorId.get('h3558').situacao, 'vendido');
  const p = planoReativar(ix, 'c', 'h3558', {});
  assert.ok(!p.erro, p.erro);
  const nasc = p.mudancas.eventos.find((e) => e.tipo === 'nascimento');
  assert.ok(nasc && /situação definida pelo dono: NA FAZENDA/.test(nasc.campos.observacoes));
  d = aplicarPlano(d, p);
  const c = listarCrias(d, HOJE).find((x) => x.id === 'h3558');
  assert.equal(c.situacao, 'desmamado'); assert.ok(c.ativa);
});

t('erros: animal ativo, morto, cria que não consta como vendida, cria que já é novilha', () => {
  const d = base();
  const ix = indiceRebanho(d, HOJE);
  assert.match(planoReativar(ix, 'm', 'reb-1004', {}).erro, /já está ativo/);
  assert.match(planoReativar(ix, 'm', 'nao-existe', {}).erro, /não encontrado/);
  assert.match(planoReativar(ix, 'c', 'h2037', {}).erro, /não consta como vendida/);
  assert.match(planoReativar(ix, 'c', 'h4044', {}).erro, /cadastro de matrizes/);
  const morta = { ...d, matrizes: d.matrizes.map((m) => (m.id === 'reb-1004' ? { ...m, status: 'Morta' } : m)) };
  assert.match(planoReativar(indiceRebanho(morta, HOJE), 'm', 'reb-1004', {}).erro, /anule a morte/);
});

console.log(`${ok} testes de reativação ok`);
