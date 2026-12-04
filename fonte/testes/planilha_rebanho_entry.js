// Linhas da planilha do rebanho (mesma lista da tela Rebanho > Todos), só leitura.
import { normalizarTudo } from '../src/manejo.js';
import { indiceRebanho, resumoAnimal, boisDe, boiAtivo, naFazenda } from '../src/ficha.js';
import { idadeMesesDias } from '../src/logica.js';

const ord = (a, b) => String(a.brinco).localeCompare(String(b.brinco), 'pt-BR', { numeric: true });
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
export function idadeLonga(nasc, hoje) {
  const x = nasc && idadeMesesDias(nasc, hoje);
  if (!x) return '';
  if (x.meses >= 12) { const a = Math.floor(x.meses / 12), m = x.meses % 12; return m ? `${plural(a, 'ano', 'anos')} e ${plural(m, 'mês', 'meses')}` : plural(a, 'ano', 'anos'); }
  return x.texto;
}
export function linhasRebanho(bruto, hoje) {
  const dados = normalizarTudo(bruto); const ix = indiceRebanho(dados, hoje);
  const plantel = dados.matrizes.filter((m) => m.status !== 'Vendida' && m.status !== 'Morta');
  const vacas = plantel.filter((m) => m.categoria !== 'Novilha').sort(ord);
  const novs = plantel.filter((m) => m.categoria === 'Novilha').sort(ord);
  const bez = ix.crias.filter(naFazenda).sort(ord);
  const bois = boisDe(dados).filter(boiAtivo).sort(ord);
  const touros = (dados.touros || []).filter((t) => String(t.tipo || '').toLowerCase() !== 'boi');
  const chaves = [...vacas.map((m) => `m:${m.id}`), ...novs.map((m) => `m:${m.id}`), ...bez.map((c) => `c:${c.id}`), ...bois.map((t) => `t:${t.id}`), ...touros.map((t) => `t:${t.id}`)];
  const br = (d) => d;
  return chaves.map((k) => {
    const r = resumoAnimal(ix, k, (d) => { const [y, m, dd] = String(d).slice(0, 10).split('-'); return dd ? `${dd}/${m}/${y.slice(2)}` : d; });
    if (!r) return null;
    const id = k.slice(2); let ultParto = '', nasc = '';
    if (k[0] === 'm') {
      const m = ix.matPorId.get(id); const p = ix.partos.get(id) || [];
      if (m.categoria !== 'Novilha') ultParto = p[0] ? String(p[0].data).slice(0, 10) : '';
      nasc = m.dataNascimento || (m.categoria === 'Novilha' && ix.criaDaMatriz.get(id) ? ix.criaDaMatriz.get(id).nascData : '') || '';
    } else if (k[0] === 'c') nasc = ix.criaPorId.get(id).nascData || '';
    else { const t = (dados.touros || []).find((x) => x.id === id); nasc = (t && (t.dataNascimento || t.nascimento)) || ''; }
    nasc = String(nasc || '').slice(0, 10);
    return { k, brinco: r.brinco, cat: r.rot, sit: r.pill ? r.pill.t : '', lote: r.lote || '', det: [r.titulo, r.linha].filter(Boolean).join(' · '), ultParto, peso: r.peso === null || r.peso === undefined ? '' : r.peso, nasc, idade: idadeLonga(nasc, hoje) };
  }).filter(Boolean);
}
