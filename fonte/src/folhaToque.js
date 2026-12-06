// v11.14: da leitura da folha do toque (foto ou PDF do rascunho) para as marcações do toque.
// Entrada (leitura): { data: 'AAAA-MM-DD' | '', linhas: [{ n, brinco, categoria, cv, dias, obs, situacao, nota, rodape }], anotacoes: [texto] }
//   categoria: Vaca | Primípara | Novilha | Garrote | Touro (ou V, P, N, G, T) · cv: C (cheia) | V (vazia) | '' (sem marca)
//   dias: dias de prenhez (número, ou "4 meses") ou a letra D (descarte) · obs: texto da coluna observação · situacao: Cheia | Vazia impressa na folha
//   rodape: true para o que foi escrito à mão embaixo da página (animal que não estava na lista impressa)
// Saída: uma linha por linha da folha com o destino (ok, segurar, sem marca, ignorada, sem cadastro, ambígua) e as marcações prontas para aplicarToque.
// NÃO grava nada. O que gera dúvida de verdade (dias ilegíveis, descarte, animal fora do cadastro) fica como "segurar" para o dono decidir.
import { lerRegras, achaPalavra, semAcento } from './regrasToque.js';
import { alertasAtivosDoBrinco } from './alertasBrinco.js';
import { addDias, diasEntre, ultimoPartoDe, formatarDataBR } from './logica.js';

const CATEGORIAS = { v: 'Vaca', vaca: 'Vaca', p: 'Primípara', primipara: 'Primípara', n: 'Novilha', novilha: 'Novilha', g: 'Garrote', garrote: 'Garrote', t: 'Touro', touro: 'Touro', b: 'Boi', boi: 'Boi' };
export const categoriaDaFolha = (c) => CATEGORIAS[semAcento(c).trim()] || '';
const numB = (b) => { const s = String(b ?? '').trim().replace(/\s+/g, ''); return /^\d+$/.test(s) ? String(Number(s)) : s.toLowerCase(); };
const limpa = (t) => String(t ?? '').replace(/\s+/g, ' ').trim();

// "120" -> 120 · "4 meses" -> 4 x diasPorMes · "D" -> descarte · outra coisa -> inválido
export function lerDias(texto, diasPorMes) {
  const t = semAcento(texto).trim();
  if (!t) return { tipo: 'vazio' };
  if (/^d\.?$/.test(t)) return { tipo: 'descarte' };
  const m = t.match(/^(\d+)\s*(m|mes|meses)\b/);
  if (m) return { tipo: 'dias', dias: parseInt(m[1], 10) * (diasPorMes || 30), emMeses: true };
  if (/^\d{1,3}$/.test(t)) return { tipo: 'dias', dias: parseInt(t, 10) };
  return { tipo: 'invalido', texto: String(texto) };
}

const ehDescarte = (obs, dias) => dias.tipo === 'descarte' || /\bdescart/.test(semAcento(obs)) || /^(obs\.?:?\s*)?d\.?$/.test(semAcento(obs).trim());

// opc: { regras, ativos: lista de matrizes que podem receber marcação (padrão: ativas do cadastro) }
export function mapearFolha(dados, leitura, opc) {
  const op = opc || {};
  const R = op.regras || lerRegras(dados.config);
  const ativos = op.ativos || dados.matrizes.filter((m) => m.status !== 'Vendida' && m.status !== 'Morta');
  const porBrinco = new Map();
  ativos.forEach((m) => { const k = numB(m.brinco); if (!porBrinco.has(k)) porBrinco.set(k, []); porBrinco.get(k).push(m); });
  const criasPorBrinco = new Map();
  dados.eventos.filter((e) => e.tipo === 'nascimento' && e.brincoBezerro !== undefined && e.brincoBezerro !== '').forEach((e) => {
    const k = numB(e.brincoBezerro); if (!criasPorBrinco.has(k)) criasPorBrinco.set(k, []); criasPorBrinco.get(k).push(e);
  });
  const linhas = [];
  const marcas = [];
  const alertasLeitura = [];
  const usado = new Map();

  (leitura.linhas || []).forEach((l, idx) => {
    const cat = categoriaDaFolha(l.categoria) || (l.rodape ? 'Novilha' : '');
    const cv = String(l.cv || '').trim().toUpperCase().charAt(0);
    const obs = limpa(l.obs);
    const dias = lerDias(l.dias, R.diasPorMes);
    const L = {
      idx, n: l.n, brinco: limpa(l.brinco), categoriaFolha: cat, cv: cv === 'C' || cv === 'V' ? cv : '', diasTexto: limpa(l.dias), obs, situacaoImpressa: limpa(l.situacao), rodape: !!l.rodape,
      nota: limpa(l.nota), status: '', motivo: '', confirmar: [], matrizId: '', marca: null, matriz: null,
    };
    linhas.push(L);
    alertasAtivosDoBrinco(dados.config, L.brinco).forEach((a) => L.confirmar.push({ nivel: 'media', texto: `Alerta do dono neste brinco: ${a.texto}` }));

    if (['Garrote', 'Touro', 'Boi'].includes(cat)) {
      L.status = 'ignorada'; L.motivo = `${cat} não é matriz e não entra no toque`;
      if (L.cv) L.confirmar.push({ nivel: 'media', texto: `${cat} com marcação ${L.cv} na folha` });
      return;
    }
    const todos = porBrinco.get(numB(L.brinco)) || [];
    const querNovilha = cat === 'Novilha';
    let cands = cat ? todos.filter((m) => (m.categoria === 'Novilha') === querNovilha) : todos;
    if (!cands.length && todos.length && cat) {
      // só existe o outro animal com esse número (vaca no cadastro e novilha na folha, ou o contrário)
      const outras = todos.map((m) => `${m.categoria} ${m.status}`).join(', ');
      const cria = (criasPorBrinco.get(numB(L.brinco)) || []).filter((e) => e.sexo === 'Fêmea' && !(e.resultadoParto || '').match(/natimorto|morto/i));
      L.status = 'sem cadastro';
      L.motivo = `A folha diz ${cat.toLowerCase()}, mas no cadastro só existe ${outras} com o número ${L.brinco}.${cria.length ? ' Há cria fêmea com este número no histórico (a confirmar), ainda não virou novilha cadastrada.' : ''}`;
      return;
    }
    if (!cands.length) {
      L.status = 'sem cadastro'; L.motivo = `O número ${L.brinco} não existe no cadastro de matrizes ativas.`;
      const cria = (criasPorBrinco.get(numB(L.brinco)) || []);
      if (cria.length) L.motivo += ' Existe cria com este número no histórico.';
      return;
    }
    if (cands.length > 1) { L.status = 'ambigua'; L.motivo = `Mais de um animal ativo com o número ${L.brinco} (${cands.map((m) => `${m.categoria} ${m.status}`).join(' e ')}); a categoria da folha não resolveu.`; return; }
    const m = cands[0];
    L.matriz = m; L.matrizId = m.id;
    if (cat && (m.categoria === 'Novilha') !== querNovilha) L.confirmar.push({ nivel: 'media', texto: `Categoria da folha (${cat}) difere do cadastro (${m.categoria})` });
    if (L.situacaoImpressa) {
      const cheiaFolha = /^c/i.test(L.situacaoImpressa);
      if (cheiaFolha !== (m.status === 'Cheia')) L.confirmar.push({ nivel: 'media', texto: `Situação impressa na folha (${L.situacaoImpressa}) difere do cadastro (${m.status})` });
    }
    if (usado.has(m.id)) { L.status = 'ambigua'; L.motivo = `Este animal já apareceu na linha ${usado.get(m.id).n === undefined ? usado.get(m.id).idx + 1 : usado.get(m.id).n}.`; return; }
    usado.set(m.id, L);

    // ---------- marcação
    const aptaSim = achaPalavra(obs, R.palavrasApta); const fraca = achaPalavra(obs, R.palavrasFraca);
    const descarte = L.cv !== 'C' && ehDescarte(obs, dias);
    if (!L.cv && !descarte) {
      L.status = 'sem marca';
      L.motivo = obs || L.diasTexto ? `Sem C/V, mas com anotação (${[L.diasTexto, obs].filter(Boolean).join(' · ')}).` : 'Sem marcação na folha';
      if (obs || L.diasTexto) L.confirmar.push({ nivel: 'media', texto: `Anotação sem C/V: ${[L.diasTexto, obs].filter(Boolean).join(' · ')}` });
      return;
    }
    const base = { matrizId: m.id, observacoes: obs, motivo: '', apta: '', dg: '' };
    if (descarte) {
      L.marca = { ...base, resultado: 'Descarte', motivo: obs || 'Descarte no toque' };
      L.confirmar.push({ nivel: 'alta', texto: `Descarte lido da folha${m.status === 'Cheia' ? ' (e o cadastro diz que estava CHEIA)' : ''}: confirme antes de gravar` });
      L.status = 'segurar'; L.motivo = 'Descarte pede confirmação do dono';
      return;
    }
    if (L.cv === 'C') {
      if (dias.tipo === 'dias') {
        L.marca = { ...base, resultado: 'Cheia', dg: String(dias.dias) };
        if (dias.emMeses) L.confirmar.push({ nivel: 'info', texto: `Dias anotados em meses (${L.diasTexto}); convertido com ${R.diasPorMes} dias por mês` });
        if (dias.dias > R.diasPrenhezMax) L.confirmar.push({ nivel: 'alta', texto: `${dias.dias} dias de prenhez (limite ${R.diasPrenhezMax}): confira o número` });
        else if (dias.dias < R.diasPrenhezMin) L.confirmar.push({ nivel: 'media', texto: `${dias.dias} dias de prenhez (muito poucos): confira` });
        else if (dias.dias >= 270) L.confirmar.push({ nivel: 'alta', texto: `${dias.dias} dias de prenhez: parto praticamente agora. Confira se não é 180 ou 120` });
        const dataToque = leitura.data || op.data || '';
        const parto = ultimoPartoDe(m.id, dados.eventos.filter((e) => !dataToque || !e.data || e.data <= dataToque));
        if (dataToque && parto) {
          const conc = addDias(dataToque, -dias.dias);
          if (conc <= parto) L.confirmar.push({ nivel: 'alta', texto: `${dias.dias} dias de prenhez dá concepção em ${formatarDataBR(conc)}, antes do parto de ${formatarDataBR(parto)}: o número pode ser de outro animal (ex.: novilha com o mesmo brinco)` });
        }
      } else { L.marca = { ...base, resultado: 'Cheia', dg: '' }; L.confirmar.push({ nivel: 'alta', texto: dias.tipo === 'invalido' ? `Dias ilegíveis ("${dias.texto}")` : 'Cheia sem os dias de prenhez' }); }
      if (String(l.nota || '').match(/rasur|ileg|duvid|dúvid|prov/i)) L.confirmar.push({ nivel: 'alta', texto: `Dias com dúvida na leitura: ${limpa(l.nota)}` });
    } else {
      L.marca = { ...base, resultado: 'Vazia' };
      if (m.categoria === 'Novilha') {
        if (fraca) { L.marca.apta = 'Não'; if (aptaSim) L.confirmar.push({ nivel: 'media', texto: `Observação traz "boa" e "fraca" ao mesmo tempo (${obs})` }); }
        else if (aptaSim) L.marca.apta = 'Sim';
      } else if (L.diasTexto && dias.tipo === 'dias') L.confirmar.push({ nivel: 'media', texto: `Marcada vazia, mas com ${L.diasTexto} em dias de prenhez` });
    }
    const alta = L.confirmar.some((c) => c.nivel === 'alta');
    L.status = alta ? 'segurar' : 'ok';
    if (alta) L.motivo = L.confirmar.filter((c) => c.nivel === 'alta').map((c) => c.texto).join('; ');
  });

  // buracos na numeração impressa (a folha pode ter sido impressa sem alguns animais)
  const ns = linhas.filter((x) => !x.rodape && Number.isFinite(Number(x.n))).map((x) => Number(x.n));
  for (let i = 1; i < ns.length; i++) if (ns[i] - ns[i - 1] > 1) alertasLeitura.push({ nivel: 'media', assunto: 'Numeração da folha pula', detalhe: `Do Nº ${ns[i - 1]} vai para ${ns[i]}: ${ns[i] - ns[i - 1] - 1} ${ns[i] - ns[i - 1] - 1 === 1 ? 'número não aparece' : 'números não aparecem'} na folha.` });

  const forcar = op.forcar instanceof Set ? op.forcar : new Set();
  linhas.forEach((L) => {
    if (L.status === 'segurar' && forcar.has(L.idx) && L.marca) { L.status = 'ok'; L.forcada = true; }
    if (L.status === 'ok') marcas.push(L.marca);
  });
  const por = (s) => linhas.filter((x) => x.status === s);
  const naFolha = new Set(linhas.filter((x) => x.matrizId).map((x) => x.matrizId));
  return {
    data: leitura.data || '', regras: R, linhas, marcas, alertasLeitura, naFolha,
    segurados: por('segurar').map((x) => ({ matrizId: x.matrizId, brinco: x.brinco, motivo: x.motivo, marca: x.marca })),
    semCadastro: linhas.filter((x) => x.status === 'sem cadastro' || x.status === 'ambigua').map((x) => ({ brinco: x.brinco, categoria: x.categoriaFolha, cv: x.cv, dias: x.diasTexto, obs: x.obs, motivo: x.motivo })),
    resumo: {
      linhas: linhas.length, ok: por('ok').length, segurar: por('segurar').length, semMarca: por('sem marca').length, ignoradas: por('ignorada').length,
      semCadastro: por('sem cadastro').length, ambiguas: por('ambigua').length,
      cheias: marcas.filter((x) => x.resultado === 'Cheia').length, vazias: marcas.filter((x) => x.resultado === 'Vazia').length,
    },
  };
}
