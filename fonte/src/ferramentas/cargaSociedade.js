// Ferramenta de carga (29/11/26): lança uma sociedade com a lista da folha (ex.: 28 novilhas com o Edvan em 08/03/26).
// Só monta a carga (NÃO grava): devolve os posts que o navegador do dono manda para a planilha DEPOIS do script 16.
// A lista (brincos e pesos) entra em tempo de execução, nada da fazenda fica no código nem no repositório.
// Ligação ao cadastro: só a automática e segura (um candidato, não vaca, não passou no curral na rodada). O resto fica sem ligação.
import { indiceRebanho } from '../ficha.js';
import { analisarConferencia } from '../conferencia.js';
import { analisarInventario, resumoInventario } from '../inventario.js';
import { candidatosPorBrinco, ligacaoAutomatica, motivoSemLigacao, lerListaAnimais, planoNovaSociedade, planoAdicionarAnimais } from '../sociedade.js';

// opcoes: { id, socio, data, percSocio, texto, semLigacaoEsperada?: ['5001', ...], agora?, regra?, observacoes? }
export function cargaSociedade(dados, hoje, opcoes) {
  const o = opcoes || {};
  const agora = o.agora || new Date().toISOString();
  const nova = planoNovaSociedade({ socio: o.socio, data: o.data, percSocio: o.percSocio, regra: o.regra, observacoes: o.observacoes }, { id: o.id, agora });
  if (nova.erro) return { erro: nova.erro };
  const ja = (dados.eventos || []).some((e) => e.tipo === 'sociedade' && e.id === nova.eventosNovos[0].id);
  if (ja) return { erro: `A sociedade ${nova.eventosNovos[0].id} já existe na planilha. Nada a montar.` };
  const lidas = lerListaAnimais(o.texto || '');
  const ruins = lidas.filter((x) => x.erro);
  if (ruins.length) return { erro: `Linhas que não deu para ler: ${ruins.map((x) => x.brinco || '?').join(', ')}.` };
  const ix = indiceRebanho(dados, hoje); const an = analisarConferencia(ix);
  const linhas = []; const relatorio = [];
  lidas.forEach((x) => {
    const cands = candidatosPorBrinco(ix, x.brinco, an.vistos, an.inicio);
    const auto = ligacaoAutomatica(cands);
    linhas.push({ brinco: x.brinco, peso: x.peso, obs: x.obs, cand: auto ? { criaId: auto.criaId, matrizId: auto.matrizId } : null });
    relatorio.push({ brinco: x.brinco, peso: x.peso, obs: x.obs, ligado: !!auto, criaId: auto ? auto.criaId : '', matrizId: auto ? auto.matrizId : '', motivo: auto ? '' : motivoSemLigacao(cands), candidatos: cands.length });
  });
  const semLig = relatorio.filter((r) => !r.ligado).map((r) => r.brinco).sort();
  if (o.semLigacaoEsperada) {
    const esp = [...o.semLigacaoEsperada].map(String).sort();
    if (JSON.stringify(esp) !== JSON.stringify(semLig)) return { erro: `Sem ligação diferente do esperado. Esperado: ${esp.join(', ')}. Achado: ${semLig.join(', ')}.`, relatorio };
  }
  // os animais entram na sociedade já existente no estado: monta o estado com a sociedade nova para o plano dos animais
  const estado = { ...dados, eventos: [...(dados.eventos || []), ...nova.eventosNovos] };
  const itens = planoAdicionarAnimais(estado, nova.eventosNovos[0].id, linhas, { agora });
  if (itens.erro) return { erro: itens.erro, relatorio };
  const todos = [...nova.eventosNovos, ...itens.eventosNovos].map((e) => ({ tipo: e.tipo, evento: e }));
  const posts = [];
  for (let i = 0; i < todos.length; i += 40) posts.push({ action: 'appendEventos', itens: todos.slice(i, i + 40) });
  // simulação do Inventário antes e depois (só leitura, nada é gravado)
  const foto = (est) => { const i2 = indiceRebanho(est, hoje); const r = resumoInventario(analisarInventario(i2)); return { noSistema: r.total, aConfirmar: r.aConfirmar, conferidos: r.vivos, naoPassaram: r.nao, emSociedade: analisarConferencia(i2).emSociedade.length }; };
  const simulacao = { antes: foto(dados), depois: foto({ ...dados, eventos: [...(dados.eventos || []), ...todos.map((x) => x.evento)] }) };
  const pesoTotal = itens.eventosNovos.reduce((s, e) => s + Number(e.pesoSaida || 0), 0);
  return { posts, relatorio, simulacao, semLigacao: semLig, total: itens.eventosNovos.length, ligados: relatorio.filter((r) => r.ligado).length, pesoTotal, resumo: itens.resumo, sociedadeId: nova.eventosNovos[0].id };
}
