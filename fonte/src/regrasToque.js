// v11.14: regras do tratamento do toque, ajustáveis pelo dono (ficam na aba Config, chave "regrasToque", precisa do script 19).
// Sem a chave na planilha valem os padrões abaixo. Os lotes NÃO mudam sozinhos: "lote de inseminação" e "indução" são grupos de trabalho.
export const REGRAS_PADRAO = {
  retiradaTouros: '2026-11-01', // vaca que pariu depois desta data entra no lote de inseminação (se estiver apta)
  diasInducao: 30, // janela para induzir as novilhas fracas antes de entrarem no lote de inseminação
  diasMinPosParto: 35, // dias de parida para a vaca poder ser inseminada (vale também o valor "diasMinPosParto" já existente na Config)
  diasPorMes: 30, // quando a folha traz a prenhez em meses (ex.: "4 meses"), converte em dias
  diasPrenhezMax: 290,
  diasPrenhezMin: 20,
  idadeNovilhaVelhaMeses: 36, // novilha acima disso sem ter parido vai para a lista de atenção
  palavrasApta: 'boa, bom, apta, apto',
  palavrasFraca: 'fraca, fraco, fundo, magra, magro, leve, pequena, pequeno, baixo peso, baixa condição, induzir, indução, implante', // FUNDO = novilha fraca também (decisão do dono, 06/12/26)
  palavrasDescarte: 'descarte, descartar, velha, velho, sem dente, úbere, ubere, casco, cega, cego',
  nomeLoteInseminacao: 'Inseminação',
  nomeLoteInducao: 'Indução',
};

export const ROTULOS_REGRAS = {
  retiradaTouros: 'Data da retirada dos touros',
  diasInducao: 'Dias para induzir as novilhas',
  diasMinPosParto: 'Dias mínimos de parida para inseminar',
  diasPorMes: 'Dias por mês (prenhez anotada em meses)',
  palavrasApta: 'Palavras que marcam novilha como apta (ex.: BOA)',
  palavrasFraca: 'Palavras que marcam novilha ou vaca como fraca',
  palavrasDescarte: 'Palavras que sugerem descarte na observação',
};

const num = (v, pad, min, max) => { const n = parseInt(v, 10); return Number.isFinite(n) && n >= min && n <= max ? n : pad; };
const dataIso = (v, pad) => (/^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : pad);
const txt = (v, pad) => (typeof v === 'string' && v.trim() ? v.trim() : pad);

// config = dados.config; guardado = objeto ou JSON vindo da planilha. Devolve sempre um conjunto completo e válido.
export function lerRegras(config, guardado) {
  let g = guardado;
  if (g === undefined) g = config && config.regrasToque;
  if (typeof g === 'string') { try { g = JSON.parse(g); } catch (e) { g = null; } }
  g = g && typeof g === 'object' ? g : {};
  const P = REGRAS_PADRAO;
  const minCfg = parseInt(config && config.diasMinPosParto, 10);
  return {
    retiradaTouros: dataIso(g.retiradaTouros, P.retiradaTouros),
    diasInducao: num(g.diasInducao, P.diasInducao, 1, 365),
    diasMinPosParto: num(g.diasMinPosParto, Number.isFinite(minCfg) && minCfg > 0 ? minCfg : P.diasMinPosParto, 1, 365),
    diasPorMes: num(g.diasPorMes, P.diasPorMes, 28, 31),
    diasPrenhezMax: num(g.diasPrenhezMax, P.diasPrenhezMax, 200, 400),
    diasPrenhezMin: num(g.diasPrenhezMin, P.diasPrenhezMin, 1, 120),
    idadeNovilhaVelhaMeses: num(g.idadeNovilhaVelhaMeses, P.idadeNovilhaVelhaMeses, 18, 120),
    palavrasApta: txt(g.palavrasApta, P.palavrasApta),
    palavrasFraca: txt(g.palavrasFraca, P.palavrasFraca),
    palavrasDescarte: txt(g.palavrasDescarte, P.palavrasDescarte),
    nomeLoteInseminacao: txt(g.nomeLoteInseminacao, P.nomeLoteInseminacao),
    nomeLoteInducao: txt(g.nomeLoteInducao, P.nomeLoteInducao),
  };
}

export const regrasParaPlanilha = (r) => JSON.stringify(lerRegras(null, r));

// texto -> lista de palavras sem acento e em minúscula
export const semAcento = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const listaDePalavras = (t) => semAcento(t).split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
// a observação "casa" com alguma palavra? devolve a palavra achada ou ''
export function achaPalavra(observacao, palavras) {
  const o = ` ${semAcento(observacao).replace(/[^a-z0-9]+/g, ' ')} `;
  if (!o.trim()) return '';
  return listaDePalavras(palavras).find((p) => o.includes(` ${p.replace(/[^a-z0-9]+/g, ' ')} `) || o.includes(` ${p.replace(/[^a-z0-9]+/g, ' ')}`) ) || '';
}
