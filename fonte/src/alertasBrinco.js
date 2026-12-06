// v11.15: alertas do dono por número de brinco (config "alertasBrinco" na aba Config, precisa do script 19).
// Serve para o caso de número repetido (vaca e novilha/cria com o mesmo brinco): o dono deixa uma observação e o app
// avisa na ficha do animal (vaca e cria), na leitura da folha do toque e no painel pós-toque, até alguém dar baixa.
// Lista guardada como JSON: [{ id, brinco, texto, origem, data, resolvido }]  ("resolvido" = data da baixa, vazio enquanto ativo)

export const chaveBrinco = (b) => { const s = String(b ?? '').trim().replace(/\s+/g, ''); return /^\d+$/.test(s) ? String(Number(s)) : s.toLowerCase(); };

export function lerAlertasBrinco(config) {
  let g = config && config.alertasBrinco;
  if (typeof g === 'string') { try { g = JSON.parse(g); } catch (e) { g = null; } }
  if (!Array.isArray(g)) return [];
  return g
    .filter((a) => a && a.id && a.brinco !== undefined && a.brinco !== '' && String(a.texto || '').trim())
    .map((a) => ({ id: String(a.id), brinco: String(a.brinco).trim(), texto: String(a.texto).trim(), origem: String(a.origem || ''), data: String(a.data || ''), resolvido: String(a.resolvido || '') }));
}

export const alertasAtivos = (config) => lerAlertasBrinco(config).filter((a) => !a.resolvido);
export const alertasAtivosDoBrinco = (config, brinco) => { const k = chaveBrinco(brinco); return k ? alertasAtivos(config).filter((a) => chaveBrinco(a.brinco) === k) : []; };

// Devolve o JSON novo da lista (para gravar em setConfig). Não mexe em nada fora da chave.
export function comNovoAlerta(config, { brinco, texto, origem, data, id }) {
  const lista = lerAlertasBrinco(config);
  const novo = { id: id || `ab-${chaveBrinco(brinco)}-${String(data || '').replace(/\D/g, '') || Date.now()}`, brinco: String(brinco).trim(), texto: String(texto).trim(), origem: origem || '', data: data || '', resolvido: '' };
  return JSON.stringify([...lista.filter((a) => a.id !== novo.id), novo]);
}
export function comBaixaNoAlerta(config, id, hoje) {
  return JSON.stringify(lerAlertasBrinco(config).map((a) => (a.id === id ? { ...a, resolvido: hoje || new Date().toISOString().slice(0, 10) } : a)));
}
