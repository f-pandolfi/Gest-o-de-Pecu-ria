// v11.14: leitura da folha do curral (foto ou PDF do rascunho). O app prepara as imagens (reduz o tamanho, separa o PDF em páginas),
// manda uma página de cada vez para o script da planilha (ação lerFolha), que pergunta ao Claude, e junta as páginas numa leitura só.
// Ler NÃO grava nada na planilha: o resultado vai para a tela de conferência. Por isso funciona também no modo teste.
import { URL_API } from './api.js';
import { VERSAO_APP } from './logica.js';

export const MAX_ARQUIVO_MB = 25;
const LADO_MAX = 1800;
const VERSAO_ARQ = VERSAO_APP.split(' ')[0];

export function bytesParaBase64(bytes) {
  let s = ''; const bloco = 0x8000;
  for (let i = 0; i < bytes.length; i += bloco) s += String.fromCharCode.apply(null, bytes.subarray(i, i + bloco));
  return btoa(s);
}

async function reduzirImagem(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, LADO_MAX / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.88));
  return new Uint8Array(await blob.arrayBuffer());
}

// files: FileList/array. Devolve [{ nome, tipo, dados(base64) }], uma entrada por foto ou página de PDF.
export async function prepararArquivos(files) {
  const saida = [];
  for (const f of Array.from(files || [])) {
    if (f.size > MAX_ARQUIVO_MB * 1024 * 1024) throw new Error(`O arquivo ${f.name} tem mais de ${MAX_ARQUIVO_MB} MB.`);
    const ehPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
    if (ehPdf) {
      const url = new URL(`./pdfdividir.js?v=${VERSAO_ARQ}`, import.meta.url).href;
      const mod = await import(/* @vite-ignore */ url);
      const paginas = await mod.dividirPdf(new Uint8Array(await f.arrayBuffer()));
      paginas.forEach((b, i) => saida.push({ nome: `${f.name} (página ${i + 1} de ${paginas.length})`, tipo: 'application/pdf', dados: bytesParaBase64(b) }));
    } else if (/^image\//.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name)) {
      saida.push({ nome: f.name, tipo: 'image/jpeg', dados: bytesParaBase64(await reduzirImagem(f)) });
    } else throw new Error(`Não sei ler o arquivo ${f.name}. Use foto (JPG, PNG) ou PDF.`);
  }
  if (!saida.length) throw new Error('Nenhum arquivo escolhido.');
  return saida;
}

async function chamar(payload, limiteMs) {
  if (typeof window !== 'undefined' && typeof window.__lerFolhaFake === 'function') return window.__lerFolhaFake(payload); // testes automáticos
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), limiteMs);
  try {
    const res = await fetch(URL_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctl.signal });
    const j = await res.json();
    if (j && j.error && /ação desconhecida/.test(j.error)) return { error: 'A planilha ainda está com um script antigo: para ler folha ela precisa do script 19 (arquivo Code_v19.gs).', fatal: true };
    return j;
  } catch (e) {
    throw new Error(e && e.name === 'AbortError' ? 'A leitura demorou demais e foi cortada. Tente de novo (ou mande uma página por vez).' : 'Sem internet, ou a planilha não respondeu.');
  } finally { clearTimeout(t); }
}

// "n|brinco|categoria|situação impressa|c/v|dias|observação|nota"  ->  objeto (mesma ordem das colunas da folha)
export function interpretarLinha(txt) {
  const p = String(txt).split('|').map((x) => x.trim());
  return { n: p[0] === '' ? undefined : (/^\d+$/.test(p[0]) ? Number(p[0]) : p[0]), brinco: p[1] || '', categoria: p[2] || '', situacao: p[3] || '', cv: (p[4] || '').toUpperCase().charAt(0), dias: p[5] || '', obs: p[6] || '', nota: p[7] || '', rodape: false };
}
// rodapé: "brinco|categoria|c/v|dias|observação|texto"
export function interpretarRodape(txt) {
  const p = String(txt).split('|').map((x) => x.trim());
  return { n: 'R', brinco: p[0] || '', categoria: p[1] || 'Novilha', cv: (p[2] || '').toUpperCase().charAt(0), dias: p[3] || '', situacao: '', obs: p[4] || '', nota: p[5] || 'rodapé escrito à mão', rodape: true };
}

// arquivos: saída de prepararArquivos. Lê até 3 páginas ao mesmo tempo. onProgresso(feitas, total, nomeDaUltima). Devolve { leitura, erros, uso, paginasLidas }.
export async function lerFolha(arquivos, opc, onProgresso) {
  const op = opc || {};
  const total = arquivos.length;
  const resultados = new Array(total);
  let proximo = 0; let feitas = 0; let parar = false;
  async function trabalhador() {
    while (!parar) {
      const i = proximo++;
      if (i >= total) return;
      const a = arquivos[i];
      let r;
      try { r = await chamar({ action: 'lerFolha', modo: op.modo || 'toque', arquivo: { tipo: a.tipo, dados: a.dados }, nome: a.nome, hoje: op.hoje || '' }, 115000); } catch (e) { r = { error: e.message }; }
      if (r && r.error && r.fatal) parar = true;
      resultados[i] = r;
      feitas += 1;
      if (onProgresso) onProgresso(feitas, total, a.nome);
    }
  }
  await Promise.all([trabalhador(), trabalhador(), trabalhador()].slice(0, Math.max(1, Math.min(3, total))));
  const linhas = []; const anotacoes = []; const erros = []; let data = ''; const uso = { chamadas: 0, entrada: 0, saida: 0 }; let paginasLidas = 0;
  arquivos.forEach((a, i) => {
    const r = resultados[i];
    if (!r) { erros.push(`${a.nome}: não foi lida (a leitura parou antes).`); return; }
    if (r.error) { erros.push(`${a.nome}: ${r.error}`); return; }
    const L = r.leitura || {};
    paginasLidas += 1; uso.chamadas += 1; if (r.uso) { uso.entrada += r.uso.input_tokens || 0; uso.saida += r.uso.output_tokens || 0; }
    if (!data && L.data) data = L.data;
    (L.linhas || []).forEach((t) => linhas.push({ ...interpretarLinha(t), pagina: i + 1 }));
    (L.rodapes || []).forEach((t) => linhas.push({ ...interpretarRodape(t), pagina: i + 1 }));
    (L.anotacoes || []).forEach((t) => anotacoes.push(`${a.nome}: ${t}`));
    if (L.pagina_ilegivel) erros.push(`${a.nome}: o Claude avisou que a página está difícil de ler. Confira com atenção.`);
  });
  return { leitura: { data, linhas, anotacoes }, erros, uso, paginasLidas };
}
