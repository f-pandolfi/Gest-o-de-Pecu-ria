// v11.11: regra única da busca de brinco em todas as telas. 1 número: só os que COMEÇAM com ele. A partir do 2º número: o exato,
// depois os que começam e por último os que têm o número no meio (ex.: 2194 também acha 12194). Cada grupo mantém a ordem da lista.
export const MIN_DIGITOS = 2;
const igualNum = (a, b) => a === b || (/^\d+$/.test(a) && /^\d+$/.test(b) && Number(a) === Number(b));
// 0 = exato, 1 = começa com, 2 = tem no meio, -1 = não casa
export function rankBrinco(brinco, q) {
  const b = String(brinco ?? '').trim(); const t = String(q ?? '').trim();
  if (!b || !t) return -1;
  if (igualNum(b, t)) return 0;
  if (b.startsWith(t)) return 1;
  if (t.length >= MIN_DIGITOS && b.includes(t)) return 2;
  return -1;
}
export const temBrinco = (brinco, q) => rankBrinco(brinco, q) >= 0;
// Ordena por relevância (exato, começa, tem no meio) sem mudar a ordem dentro de cada grupo. pegar(x) devolve os brincos a considerar (um ou vários).
export function porRelevancia(lista, q, pegar) {
  const t = String(q ?? '').trim();
  if (t.length < MIN_DIGITOS) return lista;
  const melhor = (x) => { const v = pegar(x); const arr = Array.isArray(v) ? v : [v]; const r = arr.map((b) => rankBrinco(b, t)).filter((n) => n >= 0); return r.length ? Math.min(...r) : 9; };
  return lista.map((x, i) => ({ x, i, r: melhor(x) })).sort((a, b) => a.r - b.r || a.i - b.i).map((o) => o.x);
}
