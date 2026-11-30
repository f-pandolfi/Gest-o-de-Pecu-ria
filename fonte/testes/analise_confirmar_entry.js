// Análise (só leitura) das crias "a confirmar": cruza com o rebanho ativo do sistema e com quem passou no curral.
import { normalizarTudo } from '../src/manejo.js';
import { indiceRebanho, categoriaCria } from '../src/ficha.js';
import { avistamentos, rebanhoAtivo, INICIO_CONFERENCIA } from '../src/conferencia.js';
import { animaisComSocio } from '../src/sociedade.js';
const num = (b) => { const s = String(b ?? '').trim(); return /^\d+$/.test(s) ? String(Number(s)) : s.toLowerCase(); };
const ord = (a, b) => String(a).localeCompare(String(b), 'pt-BR', { numeric: true });
export function analisar(bruto, hoje) {
  const dados = normalizarTudo(bruto); const ix = indiceRebanho(dados, hoje);
  const soc = animaisComSocio(dados);
  const { vistos } = avistamentos(ix, INICIO_CONFERENCIA);
  const ativos = rebanhoAtivo(ix);
  const porBrinco = new Map(); ativos.forEach((a) => { const n = num(a.brinco); if (!porBrinco.has(n)) porBrinco.set(n, []); porBrinco.get(n).push(a); });
  const vistoDesde = (k) => (vistos.get(k) || []).filter((x) => x.data >= INICIO_CONFERENCIA && x.fonte !== 'Pariu' && x.fonte !== 'Nasceu');
  const conf = ix.crias.filter((c) => !c.novilha && c.situacao === 'confirmar' && !soc.has(`c:${c.id}`));
  const grupos = { A_curral: [], B_mesmoNumeroAtivo_novilha: [], B_mesmoNumeroAtivo_outro: [], C_sem_perfil: [] };
  const anos = {}; const sexos = { Macho: 0, 'Fêmea': 0, outro: 0 };
  conf.forEach((c) => {
    const ano = String(c.nascData || '').slice(0, 4); anos[ano] = (anos[ano] || 0) + 1; sexos[c.sexo === 'Macho' || c.sexo === 'Fêmea' ? c.sexo : 'outro']++;
    const proprio = vistoDesde(`c:${c.id}`);
    const iguais = (porBrinco.get(num(c.brinco)) || []).filter((a) => a.k !== `c:${c.id}`);
    const item = { brinco: String(c.brinco || 's/ nº'), sexo: c.sexo || '', ano, mae: c.maeBrinco || '', curral: proprio[0] ? `${proprio[0].data} ${proprio[0].fonte}` : '',
      iguais: iguais.map((a) => `${a.rot}${a.status ? ' ' + a.status : ''}${a.lote ? ' lote ' + a.lote : ''}${vistoDesde(a.k).length ? ' (passou no curral ' + vistoDesde(a.k)[0].data + ')' : ' (não passou)'}`) };
    if (proprio.length) grupos.A_curral.push(item);
    else if (iguais.length) { (iguais.some((a) => a.rot === 'Novilha') ? grupos.B_mesmoNumeroAtivo_novilha : grupos.B_mesmoNumeroAtivo_outro).push(item); }
    else grupos.C_sem_perfil.push(item);
  });
  Object.values(grupos).forEach((g) => g.sort((a, b) => ord(a.brinco, b.brinco)));
  const resumo = Object.fromEntries(Object.entries(grupos).map(([k, g]) => [k, { n: g.length, femeas: g.filter((x) => x.sexo === 'Fêmea').length, machos: g.filter((x) => x.sexo === 'Macho').length }]));
  return { totalAConfirmar: conf.length, hoje, anos, sexos, resumo, grupos, ativosTotal: ativos.length };
}
