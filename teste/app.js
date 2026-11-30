// src/app.jsx
import React36, { useState as useState34, useEffect as useEffect14, useMemo as useMemo31, useRef as useRef11 } from "react";
import { createRoot } from "react-dom/client";
import {
  Plus as Plus13,
  ClipboardCheck as ClipboardCheck2,
  List,
  LayoutDashboard,
  FileText,
  Lock as Lock4,
  Unlock,
  Loader2 as Loader223,
  ChevronDown as ChevronDown2,
  Baby,
  CloudOff,
  AlertTriangle as AlertTriangle2,
  RefreshCw as RefreshCw2,
  Trash2 as Trash28,
  Syringe as Syringe2,
  Search as Search12,
  Settings,
  TrendingUp,
  ClipboardList as ClipboardList2,
  Handshake
} from "lucide-react";

// src/logica.js
var VERSAO_APP = "11.13 (30/11/26)";
var VERSAO_MINIMA_SCRIPT = 12;
var PERIODO_GESTACAO_DIAS = 285;
var TIPOS_FUNCIONARIO = ["nascimento", "desmama", "insumo", "descarte", "pesagem", "morte"];
var CAUSAS_MORTE = ["Doen\xE7a", "Acidente", "Picada de cobra", "Raio", "Parto dif\xEDcil", "N\xE3o sabe", "Outra"];
var TIPOS_ANIMAL_MORTE = ["Cria", "Novilha", "Matriz", "Touro", "Boi", "Outro"];
var TIPOS_EVENTO = [
  { id: "cadastro", label: "Nova Matriz" },
  { id: "touro", label: "Touro / S\xEAmen" },
  { id: "iatf", label: "Insemina\xE7\xE3o (IATF)" },
  { id: "diagnostico", label: "Diagn\xF3stico (Toque)" },
  { id: "nascimento", label: "Nascimento" },
  { id: "desmama", label: "Desmama" },
  { id: "recria", label: "Recria (pesagem)" },
  { id: "pesagem", label: "Pesagem" },
  { id: "venda", label: "Venda" },
  { id: "vendaitem", label: "Animal vendido" },
  { id: "insumo", label: "Sal / Medicamento" },
  { id: "descarte", label: "Descarte" },
  { id: "morte", label: "Morte" },
  { id: "manejo", label: "Manejo" }
];
var CAMPOS_EDICAO_MATRIZ = [
  { key: "brinco", label: "Brinco / ID", type: "text", required: true },
  { key: "categoria", label: "Categoria", type: "select", options: ["Novilha", "Prim\xEDpara", "Mult\xEDpara", "Vaca"] },
  { key: "raca", label: "Ra\xE7a", type: "text", cadastro: "racas" },
  { key: "lote", label: "Lote / piquete", type: "text", cadastro: "lotes" },
  { key: "dataNascimento", label: "Data de nascimento", type: "date" },
  { key: "partosAnteriores", label: "Partos antes de entrar na fazenda", type: "number" },
  { key: "status", label: "Status", type: "select", options: ["Vazia", "Cheia", "Descarte", "Vendida", "Morta"] }
];
var CAMPOS = {
  cadastro: [
    { key: "brinco", label: "Brinco / ID", type: "text", required: true },
    { key: "categoria", label: "Categoria", type: "select", options: ["Novilha", "Prim\xEDpara", "Mult\xEDpara", "Vaca"] },
    { key: "raca", label: "Ra\xE7a", type: "text", cadastro: "racas" },
    { key: "lote", label: "Lote / piquete", type: "text", cadastro: "lotes" },
    { key: "dataNascimento", label: "Data de nascimento", type: "date" },
    { key: "partosAnteriores", label: "Partos antes de entrar na fazenda", type: "number" },
    { key: "statusInicial", label: "Status inicial", type: "select", options: ["Vazia", "Cheia"] }
  ],
  touro: [
    { key: "nome", label: "Nome do touro / s\xEAmen", type: "text", required: true },
    { key: "raca", label: "Ra\xE7a", type: "text", required: true, cadastro: "racas" },
    { key: "fornecedor", label: "Central / fornecedor", type: "text" },
    { key: "anoAquisicao", label: "Ano de aquisi\xE7\xE3o", type: "number" },
    { key: "doses", label: "Doses adquiridas", type: "number" },
    { key: "custoDose", label: "Custo por dose (R$)", type: "number" },
    { key: "observacoes", label: "Observa\xE7\xF5es", type: "text" }
  ],
  iatf: [
    { key: "matrizId", label: "Matriz", type: "matriz", required: true },
    { key: "tipoServico", label: "Tipo", type: "select", options: ["IATF", "Repasse (monta natural)"] },
    { key: "numeroServico", label: "N\xBA da tentativa", type: "select", options: ["1\xAA", "2\xAA", "3\xAA ou mais"] },
    { key: "data", label: "Data da IA / cobertura", type: "date", required: true },
    { key: "dataInicioProtocolo", label: "In\xEDcio do protocolo", type: "date" },
    { key: "touroId", label: "S\xEAmen / touro", type: "touro" },
    { key: "touroOutro", label: "Nome (n\xE3o cadastrado)", type: "text", showIf: (f) => f.touroId === "__outro__" },
    { key: "tecnico", label: "T\xE9cnico", type: "text", cadastro: "pessoas" },
    { key: "observacoes", label: "Observa\xE7\xF5es", type: "text" }
  ],
  diagnostico: [
    { key: "matrizId", label: "Matriz", type: "matriz", required: true },
    { key: "data", label: "Data do exame", type: "date", required: true },
    { key: "resultado", label: "Resultado", type: "select", options: ["Prenhe", "Vazia", "Descarte"], required: true },
    { key: "metodo", label: "M\xE9todo", type: "select", options: ["Toque retal", "Ultrassom"] },
    { key: "dg", label: "DG (dias de gesta\xE7\xE3o)", type: "number" },
    { key: "motivo", label: "Motivo do descarte", type: "text", cadastro: "motivosDescarte", showIf: (f) => f.resultado === "Descarte" },
    { key: "veterinario", label: "Veterin\xE1rio", type: "text", cadastro: "pessoas" },
    { key: "custo", label: "Custo (R$)", type: "number" }
  ],
  nascimento: [
    { key: "matrizId", label: "Matriz (m\xE3e)", type: "matriz", required: true },
    { key: "data", label: "Data do nascimento", type: "date", required: true },
    { key: "resultadoParto", label: "Resultado", type: "select", options: ["Vivo", "Natimorto"], required: true, default: "Vivo" },
    { key: "sexo", label: "Sexo", type: "select", options: ["F\xEAmea", "Macho"], required: true },
    { key: "brincoBezerro", label: "Brinco do bezerro (sugerido automaticamente)", type: "text", required: true },
    { key: "pelagem", label: "Pelagem", type: "text", cadastro: "pelagens" },
    // Sem campo "Pai": a origem da cria (IATF ou monta) e o pai são deduzidos depois, cruzando o parto
    // com o IATF da mãe (ver origemDaCria). Sem IATF compatível, a cria é de monta natural.
    { key: "tipoParto", label: "Tipo de parto", type: "select", options: ["Normal", "Dist\xF3cico (com dificuldade)"], default: "Normal" },
    { key: "observacoes", label: "Observa\xE7\xF5es", type: "text" }
  ],
  desmama: [
    { key: "brincoBezerro", label: "Brinco do bezerro", type: "text", required: true },
    { key: "data", label: "Data da desmama", type: "date", required: true },
    { key: "pesoDesmama", label: "Peso na desmama (kg)", type: "number" },
    { key: "idadeDias", label: "Idade (dias)", type: "number" }
  ],
  recria: [
    { key: "matrizId", label: "Novilha", type: "matriz", required: true },
    { key: "data", label: "Data da pesagem", type: "date", required: true },
    { key: "pesoAtual", label: "Peso atual (kg)", type: "number" },
    { key: "aptaReproducao", label: "Apta para reprodu\xE7\xE3o?", type: "select", options: ["Ainda n\xE3o", "Sim, apta"] },
    { key: "observacoes", label: "Observa\xE7\xF5es", type: "text" }
  ],
  // Pesagem de cria ou novilha. O animal é achado pelo brinco (ver acharAnimal); a tela de Crias também manda criaId/matrizId.
  pesagem: [
    { key: "brinco", label: "Brinco do animal", type: "text", required: true },
    { key: "data", label: "Data da pesagem", type: "date", required: true },
    { key: "peso", label: "Peso (kg)", type: "number", required: true },
    { key: "observacoes", label: "Observa\xE7\xF5es", type: "text" }
  ],
  venda: [
    { key: "data", label: "Data da venda", type: "date", required: true },
    { key: "categoria", label: "Categoria do animal", type: "select", options: ["Bezerro(a) (mamando)", "Novilha (recria)", "Boi/Boiadinho (engorda)", "Vaca de descarte"] },
    { key: "animais", label: "Animais (descri\xE7\xE3o/qtd)", type: "text" },
    { key: "pesoTotal", label: "Peso total (kg)", type: "number" },
    { key: "valorArroba", label: "Valor por arroba (R$)", type: "number" },
    { key: "valorTotal", label: "Valor total da venda (R$)", type: "number", required: true },
    { key: "frete", label: "Frete / comiss\xE3o (R$)", type: "number" },
    { key: "comprador", label: "Comprador", type: "text", cadastro: "compradores" }
  ],
  insumo: [
    { key: "data", label: "Data", type: "date", required: true },
    { key: "produto", label: "Produto", type: "select", options: ["Sal Mineral", "Medicamento", "Vacina", "Outro"], cadastro: "produtos" },
    { key: "quantidade", label: "Quantidade", type: "number" },
    { key: "unidade", label: "Unidade", type: "select", options: ["kg", "L", "un", "dose"], cadastro: "unidades" },
    { key: "custo", label: "Custo (R$)", type: "number" },
    { key: "categoriaAnimal", label: "Categoria de animal", type: "text" }
  ],
  descarte: [
    { key: "matrizId", label: "Matriz", type: "matriz", required: true },
    { key: "data", label: "Data", type: "date", required: true },
    { key: "motivo", label: "Motivo", type: "text", cadastro: "motivosDescarte" }
  ],
  // Morte de qualquer animal. O animal é achado pelo brinco (cria, novilha ou matriz); sem cadastro, escolhe-se o tipo (ver validarMorte).
  morte: [
    { key: "brinco", label: "Brinco do animal", type: "text" },
    { key: "data", label: "Data da morte", type: "date", required: true },
    { key: "causa", label: "Causa", type: "select", options: CAUSAS_MORTE, required: true, cadastro: "causasMorte" },
    { key: "tipoAnimal", label: "Que animal \xE9", type: "select", options: TIPOS_ANIMAL_MORTE },
    { key: "observacoes", label: "Observa\xE7\xE3o", type: "text" }
  ]
};
var p2 = (n) => String(n).padStart(2, "0");
function todayISO() {
  const d = /* @__PURE__ */ new Date();
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
}
function paraUTC(iso) {
  const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}
function addDias(dataISO, dias) {
  return new Date(paraUTC(dataISO) + dias * 864e5).toISOString().slice(0, 10);
}
function diasEntre(deISO, ateISO) {
  return Math.round((paraUTC(ateISO) - paraUTC(deISO)) / 864e5);
}
function normalizarDataISO(v) {
  if (v === null || v === void 0 || v === "") return "";
  if (typeof v !== "string") return String(v);
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  if (/^\d{4}-\d{2}-\d{2}T/.test(v)) {
    const t = new Date(v).getTime();
    if (!isNaN(t)) return new Date(t - 3 * 3600 * 1e3).toISOString().slice(0, 10);
  }
  return v;
}
function formatarDataBR(iso) {
  if (!iso || typeof iso !== "string") return iso || "";
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso;
  const [, ano, mes, dia3] = m;
  return `${dia3}/${mes}/${ano.slice(2)}`;
}
var MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
function mesCurto(aaaamm) {
  const [a, m] = String(aaaamm).split("-");
  return `${MESES[parseInt(m, 10) - 1] || m}/${String(a).slice(2)}`;
}
function parseDataFlex(txt2, hoje) {
  hoje = hoje || todayISO();
  if (txt2 === null || txt2 === void 0) return "";
  const s2 = String(txt2).trim();
  if (!s2) return "";
  let m = s2.match(/^(\d{4})-(\d{2})-(\d{2})/);
  let ano;
  let mes;
  let dia3;
  if (m) {
    ano = +m[1];
    mes = +m[2];
    dia3 = +m[3];
  } else {
    m = s2.match(/^(\d{1,2})[/.\-](\d{1,2})(?:[/.\-](\d{2}|\d{4}))?$/);
    if (!m) return "";
    dia3 = +m[1];
    mes = +m[2];
    if (m[3]) ano = m[3].length === 2 ? 2e3 + +m[3] : +m[3];
    else {
      ano = parseInt(hoje.slice(0, 4), 10);
      const cand = `${ano}-${p2(mes)}-${p2(dia3)}`;
      if (!isNaN(paraUTC(cand)) && diasEntre(hoje, cand) > 60) ano -= 1;
    }
  }
  const iso = `${ano}-${p2(mes)}-${p2(dia3)}`;
  const d = new Date(Date.UTC(ano, mes - 1, dia3));
  if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia3) return "";
  return iso;
}
function anoDe(iso) {
  const m = /^(\d{4})-/.exec(iso || "");
  return m ? parseInt(m[1], 10) : null;
}
function anosDisponiveis(eventos, hoje) {
  const set = /* @__PURE__ */ new Set([anoDe(hoje || todayISO())]);
  eventos.forEach((e) => {
    const a = anoDe(e.data);
    if (a) set.add(a);
  });
  return [...set].sort((a, b) => b - a);
}
function filtrarPorAno(eventos, ano) {
  if (ano === "todos" || ano === null || ano === void 0) return eventos;
  return eventos.filter((e) => anoDe(e.data) === ano);
}
function rotuloAno(ano) {
  return ano === "todos" ? "todos os anos" : String(ano);
}
function normalizarDados(data) {
  const matrizes = (data.matrizes || []).map((m) => ({
    ...m,
    brinco: String(m.brinco ?? ""),
    dataNascimento: normalizarDataISO(m.dataNascimento),
    dataBaixa: normalizarDataISO(m.dataBaixa)
  }));
  const eventos = (data.eventos || []).map((e) => ({
    ...e,
    data: normalizarDataISO(e.data),
    dataInicioProtocolo: normalizarDataISO(e.dataInicioProtocolo),
    brincoBezerro: e.brincoBezerro === void 0 || e.brincoBezerro === null ? "" : String(e.brincoBezerro)
  }));
  return { matrizes: reconciliarMortes(matrizes, eventos), touros: data.touros || [], eventos, config: data.config && typeof data.config === "object" ? data.config : {} };
}
function reconciliarMortes(matrizes, eventos) {
  const porMatriz = /* @__PURE__ */ new Map();
  eventos.forEach((e) => {
    if (e.tipo === "morte" && e.matrizId) {
      if (!porMatriz.has(e.matrizId)) porMatriz.set(e.matrizId, []);
      porMatriz.get(e.matrizId).push(e);
    }
  });
  if (!porMatriz.size) return matrizes;
  return matrizes.map((m) => {
    const mortes = porMatriz.get(m.id);
    if (!mortes) return m;
    const ativa2 = mortes.find(morteAtiva);
    if (ativa2 && m.status !== "Morta") return { ...m, status: "Morta", dataBaixa: m.dataBaixa || ativa2.data || "", motivoBaixa: m.motivoBaixa || `Morte: ${ativa2.causa || ""}` };
    if (!ativa2 && m.status === "Morta") return { ...m, status: mortes[mortes.length - 1].statusAnterior || "Vazia", dataBaixa: "", motivoBaixa: "" };
    return m;
  });
}
function ultimoPartoDe(matrizId, eventos) {
  const nascs = eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === matrizId && e.data);
  if (!nascs.length) return "";
  return nascs.reduce((max, e) => e.data > max ? e.data : max, nascs[0].data);
}
function numeroCriaUltimoParto(matrizId, eventos) {
  const nascs = eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === matrizId && e.data);
  if (!nascs.length) return "";
  const maisRecente = nascs.reduce((max, e) => e.data > max.data ? e : max, nascs[0]);
  return maisRecente.brincoBezerro || "";
}
function partosPorMatriz(eventos) {
  const mapa = /* @__PURE__ */ new Map();
  (eventos || []).forEach((e) => {
    if (e.tipo !== "nascimento" || !e.matrizId || !e.data) return;
    if (!mapa.has(e.matrizId)) mapa.set(e.matrizId, []);
    mapa.get(e.matrizId).push(e);
  });
  mapa.forEach((l) => l.sort((a, b) => b.data.localeCompare(a.data) || String(a.brincoBezerro || "").localeCompare(String(b.brincoBezerro || ""), "pt-BR", { numeric: true })));
  return mapa;
}
function previsaoPartoInfo(matrizId, eventos) {
  const ultimo = ultimoPartoDe(matrizId, eventos);
  const valida = (d) => d && (!ultimo || d > ultimo);
  const diagsPrenhe = eventos.filter((e) => e.tipo === "diagnostico" && e.matrizId === matrizId && e.resultado === "Prenhe" && valida(e.data)).sort((a, b) => b.data.localeCompare(a.data));
  const comDG = diagsPrenhe.filter((e) => e.dg !== "" && e.dg !== null && e.dg !== void 0 && !isNaN(parseInt(e.dg, 10)));
  if (comDG.length) {
    const dg = parseInt(comDG[0].dg, 10);
    return { data: addDias(addDias(comDG[0].data, -dg), PERIODO_GESTACAO_DIAS), origem: "toque", base: comDG[0].data, dg };
  }
  const iatfs = eventos.filter((e) => e.tipo === "iatf" && e.matrizId === matrizId && valida(e.data)).sort((a, b) => b.data.localeCompare(a.data));
  if (iatfs.length) return { data: addDias(iatfs[0].data, PERIODO_GESTACAO_DIAS), origem: "iatf", base: iatfs[0].data };
  if (diagsPrenhe.length) return { data: "", origem: "toque-sem-dg", base: diagsPrenhe[0].data };
  return null;
}
function sugerirBrincoBezerro(data, sexo, eventos) {
  if (!data || !sexo) return "";
  const ano = parseInt(data.slice(0, 4), 10) % 10;
  const base = sexo === "Macho" ? 500 : 0;
  const usados = /* @__PURE__ */ new Set();
  eventos.filter((e) => e.tipo === "nascimento" && e.brincoBezerro).forEach((e) => {
    const n = parseInt(e.brincoBezerro, 10);
    if (!isNaN(n) && Math.floor(n / 1e3) === ano) {
      const resto = n % 1e3;
      if (resto >= base && resto < base + 500) usados.add(resto - base);
    }
  });
  let max = 0;
  usados.forEach((x) => {
    if (x > max) max = x;
  });
  let seq2 = max + 1;
  if (seq2 >= 500) {
    seq2 = 1;
    while (usados.has(seq2)) seq2++;
  }
  return String(ano * 1e3 + base + seq2);
}
function linhasPrevisao(matrizes, eventos, status, hoje, busca) {
  hoje = hoje || todayISO();
  const q = (busca || "").toLowerCase();
  return matrizes.filter((m) => m.status === status && noPlantel(m)).filter((m) => !q || String(m.brinco).toLowerCase().includes(q)).map((m) => {
    const info = status === "Cheia" ? previsaoPartoInfo(m.id, eventos) : null;
    const previsao = info ? info.data : "";
    const ultimoParto = ultimoPartoDe(m.id, eventos);
    return {
      matriz: m,
      info,
      previsao,
      dias: previsao ? diasEntre(hoje, previsao) : null,
      ultimoParto,
      diasDesdeParto: ultimoParto ? diasEntre(ultimoParto, hoje) : null,
      numeroCria: numeroCriaUltimoParto(m.id, eventos)
    };
  }).sort((a, b) => {
    if (status === "Cheia") {
      if (!a.previsao) return 1;
      if (!b.previsao) return -1;
      return a.previsao.localeCompare(b.previsao);
    }
    if (!a.ultimoParto) return 1;
    if (!b.ultimoParto) return -1;
    return b.ultimoParto.localeCompare(a.ultimoParto);
  });
}
function ultimosToques(eventos) {
  const mapa = /* @__PURE__ */ new Map();
  (eventos || []).forEach((e) => {
    if (e.tipo !== "diagnostico" || !e.matrizId || !e.data) return;
    const a = mapa.get(e.matrizId);
    if (!a || String(e.data) > String(a.data)) mapa.set(e.matrizId, e);
  });
  return mapa;
}
function antesDoParto(toque, ultimoParto) {
  return toque && ultimoParto && String(toque.data) < String(ultimoParto) ? " \xB7 antes do \xFAltimo parto" : "";
}
function resultadoToque(d) {
  if (!d) return "";
  const r = d.resultado === "Prenhe" ? "Cheia" : d.resultado || "";
  const aval = d.apta === "Sim" || d.apta === "N\xE3o";
  if (aval && r !== "Cheia") return d.apta === "Sim" ? "Apta" : "N\xE3o apta";
  return r;
}
function resultadoToqueDg(d) {
  if (!d) return "";
  const dg = d.resultado === "Prenhe" || d.resultado === "Cheia" ? parseInt(d.dg, 10) : 0;
  return `${resultadoToque(d)}${dg > 0 ? ` (${dg} d)` : ""}`;
}
function rotuloToque(d) {
  if (!d) return "";
  return `${formatarDataBR(d.data)} ${resultadoToqueDg(d)}`.trim();
}
function calcularKPIs(todasMatrizes, eventos) {
  const matrizes = todasMatrizes.filter(noPlantel);
  const vendidas = todasMatrizes.filter((m) => m.status === "Vendida").length;
  const mortas = todasMatrizes.filter((m) => m.status === "Morta").length;
  const mortesAtivas = eventos.filter(morteAtiva);
  const cheias = matrizes.filter((m) => m.status === "Cheia").length;
  const vazias = matrizes.filter((m) => m.status === "Vazia").length;
  const descartes = matrizes.filter((m) => m.status === "Descarte").length;
  const diagnosticos = eventos.filter((e) => e.tipo === "diagnostico");
  const taxaPrenhez = diagnosticos.length ? diagnosticos.filter((d) => d.resultado === "Prenhe").length / diagnosticos.length * 100 : 0;
  const nascimentosTodos = eventos.filter((e) => e.tipo === "nascimento");
  const natimortos = nascimentosTodos.filter((n) => n.resultadoParto === "Natimorto").length;
  const nascimentos = nascimentosTodos.filter((n) => n.resultadoParto !== "Natimorto");
  const taxaPerda = nascimentosTodos.length ? natimortos / nascimentosTodos.length * 100 : 0;
  const desmamas = eventos.filter((e) => e.tipo === "desmama");
  const taxaDesmama = nascimentos.length ? desmamas.length / nascimentos.length * 100 : 0;
  const emRecria = todasMatrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta" && m.categoria === "Novilha" && m.status !== "Descarte").length;
  const vendas = eventos.filter((e) => e.tipo === "venda");
  const receitaTotal = vendas.reduce((s2, v) => s2 + (parseFloat(v.valorTotal) || 0), 0);
  const custoFrete = vendas.reduce((s2, v) => s2 + (parseFloat(v.frete) || 0), 0);
  const iatfs = eventos.filter((e) => e.tipo === "iatf");
  const custoIatf = iatfs.reduce((s2, e) => s2 + (parseFloat(e.custo) || 0), 0);
  const custoDiag = diagnosticos.reduce((s2, e) => s2 + (parseFloat(e.custo) || 0), 0);
  const custoInsumo = eventos.filter((e) => e.tipo === "insumo").reduce((s2, e) => s2 + (parseFloat(e.custo) || 0), 0);
  const custoTotal = custoIatf + custoDiag + custoInsumo + custoFrete;
  const custoPorBezerro = nascimentos.length ? custoTotal / nascimentos.length : 0;
  const margem = receitaTotal - custoTotal;
  const machos = nascimentos.filter((n) => n.sexo === "Macho").length;
  const femeas = nascimentos.filter((n) => n.sexo === "F\xEAmea").length;
  const pesoMedioDesmama = desmamas.length ? desmamas.reduce((s2, d) => s2 + (parseFloat(d.pesoDesmama) || 0), 0) / desmamas.length : 0;
  return {
    total: matrizes.length,
    cheias,
    vazias,
    descartes,
    taxaPrenhez,
    nascimentos: nascimentos.length,
    natimortos,
    taxaPerda,
    desmamas: desmamas.length,
    taxaDesmama,
    emRecria,
    receitaTotal,
    custoTotal,
    custoPorBezerro,
    margem,
    machos,
    femeas,
    pesoMedioDesmama,
    iatfs: iatfs.length,
    diagnosticos: diagnosticos.length,
    vendidas,
    mortas,
    mortes: mortesAtivas.length,
    mortesCrias: mortesAtivas.filter((e) => e.tipoAnimal === "Cria").length
  };
}
function buildResumoRows(kpis, ano) {
  return [
    ["Ano de gest\xE3o", ano === "todos" || !ano ? "todos os anos" : String(ano)],
    ["", ""],
    ["Total de matrizes (hoje)", kpis.total],
    ["Cheias (hoje)", kpis.cheias],
    ["Vazias (hoje)", kpis.vazias],
    ["Descarte (hoje)", kpis.descartes],
    ["Matrizes vendidas (baixa)", kpis.vendidas || 0],
    ["Matrizes mortas (baixa)", kpis.mortas || 0],
    ["Novilhas em recria (hoje)", kpis.emRecria],
    ["Taxa de prenhez do ano (%)", kpis.taxaPrenhez.toFixed(1)],
    ["", ""],
    ["Nascimentos", kpis.nascimentos],
    ["Natimortos", kpis.natimortos],
    ["Taxa de perda ao nascer (%)", kpis.taxaPerda.toFixed(1)],
    ["Mortes de animais (ano)", kpis.mortes || 0],
    ["Mortes de crias (ano)", kpis.mortesCrias || 0],
    ["Nascimentos: machos", kpis.machos],
    ["Nascimentos: f\xEAmeas", kpis.femeas],
    ["Desmamas", kpis.desmamas],
    ["Taxa de desmama (%)", kpis.taxaDesmama.toFixed(1)],
    ["Peso m\xE9dio na desmama (kg)", kpis.pesoMedioDesmama.toFixed(1)],
    ["", ""],
    ["Receita total de vendas (R$)", kpis.receitaTotal.toFixed(2)],
    ["Custo total (R$)", kpis.custoTotal.toFixed(2)],
    ["Custo por bezerro (R$)", kpis.custoPorBezerro.toFixed(2)],
    ["Margem (R$)", kpis.margem.toFixed(2)]
  ];
}
function mapaBrincos(matrizes) {
  return Object.fromEntries(matrizes.map((m) => [m.id, m.brinco]));
}
function nomeTouroEvento(e, touros) {
  if (e.touroId === "__outro__") return e.touroOutro || "";
  const t = (touros || []).find((x) => x.id === e.touroId);
  return t && t.nome || e.touroOutro || "";
}
var JANELA_IATF_DIAS = [250, 320];
function origemDaCria(nasc, eventos, touros, protocolos) {
  const informado = nomeTouroEvento(nasc, touros);
  if (informado) return { origem: "Informado", pai: informado, iatfData: "", rotulo: informado };
  if (!nasc.matrizId) return { origem: "Sem m\xE3e", pai: "", iatfData: "", rotulo: "M\xE3e n\xE3o informada" };
  if (!nasc.data) return { origem: "Monta", pai: "Monta natural", iatfData: "", rotulo: "Monta natural" };
  const [min, max] = JANELA_IATF_DIAS;
  const dias = (d) => Math.round((new Date(nasc.data) - new Date(d)) / 864e5);
  const candidatos = (eventos || []).filter((e2) => e2.tipo === "iatf" && e2.matrizId === nasc.matrizId && e2.data && dias(e2.data) >= min && dias(e2.data) <= max);
  if (!candidatos.length) return origemPelaMonta(nasc, touros, protocolos) || { origem: "Monta", pai: "Monta natural", iatfData: "", rotulo: "Monta natural" };
  candidatos.sort((a, b) => Math.abs(dias(a.data) - PERIODO_GESTACAO_DIAS) - Math.abs(dias(b.data) - PERIODO_GESTACAO_DIAS));
  const e = candidatos[0];
  const nome = nomeTouroEvento(e, touros);
  if (/repasse|monta/i.test(e.tipoServico || "")) {
    return { origem: "Monta", pai: nome || "Monta natural", iatfData: e.data, rotulo: nome ? `Monta \xB7 ${nome}` : "Monta natural" };
  }
  return { origem: "IATF", pai: nome, iatfData: e.data, rotulo: nome ? `IATF \xB7 ${nome}` : "IATF \xB7 touro n\xE3o informado" };
}
function origemPelaMonta(nasc, touros, protocolos) {
  if (!protocolos || !protocolos.length) return null;
  const concepcao = addDias(nasc.data, -PERIODO_GESTACAO_DIAS);
  const montas = protocolos.filter((p) => p.tipo === "Monta" && p.dataInicio && (p.animais || []).includes(nasc.matrizId) && concepcao >= addDias(p.dataInicio, -20) && concepcao <= addDias(p.dataFim || addDias(p.dataInicio, 90), 20)).sort((a, b) => (b.dataInicio || "").localeCompare(a.dataInicio || ""));
  if (!montas.length) return null;
  const nomes = (montas[0].touros || []).map((id) => {
    const t = (touros || []).find((x) => x.id === id);
    return t ? t.nome : "";
  }).filter(Boolean);
  const pai = nomes.length ? nomes.join(" ou ") : "Monta natural";
  return { origem: "Monta", pai, iatfData: "", rotulo: nomes.length ? `Monta \xB7 ${pai}` : `Monta (${montas[0].nome})` };
}
var semAcento = (s2) => String(s2 ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "");
var chave = (s2) => semAcento(s2).toLowerCase().trim();
var LOTE_NOVILHAS = "NOVILHAS";
var chaveLote = (t) => String(t ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
function mesmoLote(a, b) {
  return chaveLote(a) === chaveLote(b);
}
function padronizarLote(texto, matrizes) {
  const t = String(texto ?? "").replace(/\s+/g, " ").trim();
  if (!t) return "";
  if (mesmoLote(t, LOTE_NOVILHAS)) return LOTE_NOVILHAS;
  const ex = (matrizes || []).map((m) => String(m.lote ?? "").trim()).find((l) => l && mesmoLote(l, t));
  return ex || t;
}
function lotesExistentes(matrizes) {
  const cont = /* @__PURE__ */ new Map();
  (matrizes || []).filter((m) => m.status !== "Vendida" && m.status !== "Morta").forEach((m) => {
    const l = padronizarLote(m.lote, matrizes);
    if (!l) return;
    cont.set(l, (cont.get(l) || 0) + 1);
  });
  return [...cont.entries()].map(([lote, n]) => ({ lote, n })).sort((a, b) => b.n - a.n || a.lote.localeCompare(b.lote, "pt-BR"));
}
function acharMatrizPorBrinco(matrizes, brinco) {
  const b = String(brinco ?? "").trim();
  if (!b) return { erro: "brinco da matriz em branco" };
  let achadas = matrizes.filter((m) => String(m.brinco).trim() === b);
  if (!achadas.length && /^\d+$/.test(b)) achadas = matrizes.filter((m) => /^\d+$/.test(String(m.brinco)) && Number(m.brinco) === Number(b));
  if (achadas.length === 1) return { matriz: achadas[0] };
  if (achadas.length > 1) return { erro: `brinco ${b} aparece em mais de uma matriz` };
  return { erro: `matriz ${b} n\xE3o encontrada` };
}
function novoId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function camposFaltando(tipo, form) {
  const vazio2 = (c) => !form[c.key] || typeof form[c.key] === "string" && !form[c.key].trim();
  return (CAMPOS[tipo] || []).filter((c) => c.required && (!c.showIf || c.showIf(form)) && vazio2(c));
}
function aplicarLancamento(estado, tipo, form, opcoes2) {
  const op = opcoes2 || {};
  const id = op.id || novoId();
  const now = op.now || (/* @__PURE__ */ new Date()).toISOString();
  const { matrizes, touros, eventos } = estado;
  const out = { eventosNovos: [], matrizesAlteradas: [], tourosNovos: [] };
  let m = matrizes;
  let t = touros;
  let ev = eventos;
  if (tipo === "cadastro") {
    const nova = {
      id,
      brinco: form.brinco,
      categoria: form.categoria || "Novilha",
      raca: form.raca || "",
      lote: padronizarLote(form.lote, matrizes),
      dataNascimento: form.dataNascimento || "",
      partosAnteriores: parseInt(form.partosAnteriores) || 0,
      status: form.statusInicial || "Vazia",
      createdAt: now
    };
    m = [...matrizes, nova];
    out.matrizesAlteradas.push(nova);
  } else if (tipo === "touro") {
    const novo = {
      id,
      nome: form.nome,
      raca: form.raca,
      fornecedor: form.fornecedor || "",
      anoAquisicao: form.anoAquisicao || "",
      doses: parseInt(form.doses) || 0,
      custoDose: parseFloat(form.custoDose) || 0,
      observacoes: form.observacoes || "",
      createdAt: now
    };
    t = [...touros, novo];
    out.tourosNovos.push(novo);
  } else if (tipo === "descarte") {
    m = matrizes.map((x) => x.id === form.matrizId ? { ...x, status: "Descarte" } : x);
    const novoEvento = { id, tipo: "descarte", ...form, createdAt: now };
    ev = [...eventos, novoEvento];
    out.eventosNovos.push(novoEvento);
    const alt = m.find((x) => x.id === form.matrizId);
    if (alt) out.matrizesAlteradas.push(alt);
  } else if (tipo === "diagnostico") {
    const novoStatus = form.resultado === "Prenhe" ? "Cheia" : form.resultado === "Descarte" ? "Descarte" : "Vazia";
    m = matrizes.map((x) => x.id === form.matrizId ? { ...x, status: novoStatus } : x);
    out.eventosNovos.push({ id, tipo: "diagnostico", ...form, createdAt: now });
    if (form.resultado === "Descarte") {
      out.eventosNovos.push({
        id: `${id}-desc`,
        tipo: "descarte",
        matrizId: form.matrizId,
        data: form.data,
        motivo: form.motivo || "Identificado no diagn\xF3stico veterin\xE1rio",
        origemDiagnostico: true,
        createdAt: now
      });
    }
    ev = [...eventos, ...out.eventosNovos];
    const alt = m.find((x) => x.id === form.matrizId);
    if (alt) out.matrizesAlteradas.push(alt);
  } else if (tipo === "nascimento") {
    const novoEvento = { id, tipo: "nascimento", ...form, createdAt: now };
    const eventosNext = [...eventos, novoEvento];
    if (form.matrizId) {
      const partosNaFazenda = eventosNext.filter((e) => e.tipo === "nascimento" && e.matrizId === form.matrizId).length;
      m = matrizes.map((x) => {
        if (x.id !== form.matrizId) return x;
        let categoria = x.categoria;
        if (categoria === "Novilha" && partosNaFazenda >= 1) categoria = "Prim\xEDpara";
        else if (categoria === "Prim\xEDpara" && partosNaFazenda >= 2) categoria = "Mult\xEDpara";
        const atualizada = { ...x, categoria, status: x.status === "Cheia" ? "Vazia" : x.status };
        out.matrizesAlteradas.push(atualizada);
        return atualizada;
      });
    }
    ev = eventosNext;
    out.eventosNovos.push(novoEvento);
  } else if (tipo === "desmama") {
    const nasc = acharCriaPorBrinco(eventos, form.brincoBezerro, form.data);
    const idade = nasc && nasc.data && form.data ? diasEntre(nasc.data, form.data) : "";
    const novoEvento = { id, tipo: "desmama", ...form, idadeDias: form.idadeDias || (idade !== "" && idade >= 0 ? idade : ""), createdAt: now };
    ev = [...eventos, novoEvento];
    out.eventosNovos.push(novoEvento);
    if (nasc && nasc.sexo === "F\xEAmea") {
      const idNov = idNovilha(nasc.id);
      const jaTem = matrizes.some((x) => x.id === idNov || String(x.brinco).trim() === String(nasc.brincoBezerro).trim());
      if (!jaTem) {
        const nova = {
          id: idNov,
          brinco: String(nasc.brincoBezerro).trim(),
          categoria: "Novilha",
          raca: "",
          lote: padronizarLote(LOTE_NOVILHAS, matrizes),
          dataNascimento: nasc.data || "",
          partosAnteriores: 0,
          status: "Vazia",
          destino: "A definir",
          dataBaixa: "",
          motivoBaixa: "",
          createdAt: now
        };
        m = [...matrizes, nova];
        out.matrizesAlteradas.push(nova);
      }
    }
  } else if (tipo === "morte") {
    const info = infoAnimalMorte(estado, form.brinco);
    const novoEvento = {
      id,
      tipo: "morte",
      data: form.data,
      tipoAnimal: info.achado ? info.tipoAnimal : form.tipoAnimal || "Outro",
      criaId: info.criaId || "",
      matrizId: info.matrizId || "",
      brinco: info.achado ? info.brinco : String(form.brinco ?? "").trim(),
      causa: form.causa,
      observacoes: form.observacoes || "",
      statusAnterior: info.matriz ? info.matriz.status : "",
      anulada: "",
      createdAt: now
    };
    ev = [...eventos, novoEvento];
    out.eventosNovos.push(novoEvento);
    if (info.matriz) {
      const morta = { ...info.matriz, status: "Morta", dataBaixa: form.data, motivoBaixa: `Morte: ${form.causa}` };
      m = matrizes.map((x) => x.id === morta.id ? morta : x);
      out.matrizesAlteradas.push(morta);
    }
  } else if (tipo === "pesagem") {
    const a = acharAnimal(estado, form.brinco);
    const matrizId = a && a.matriz && a.matriz.id || form.matrizId || "";
    const criaId = a && a.nasc && a.nasc.id || form.criaId || "";
    const brinco = String(form.brinco || a && a.nasc && a.nasc.brincoBezerro || a && a.matriz && a.matriz.brinco || "").trim();
    const novoEvento = {
      id,
      tipo: "pesagem",
      data: form.data,
      criaId,
      matrizId,
      brinco,
      peso: numPeso(form.peso),
      observacoes: form.observacoes || "",
      createdAt: now
    };
    ev = [...eventos, novoEvento];
    out.eventosNovos.push(novoEvento);
  } else {
    const novoEvento = { id, tipo, ...form, createdAt: now };
    ev = [...eventos, novoEvento];
    out.eventosNovos.push(novoEvento);
  }
  return { estado: { ...estado, matrizes: m, touros: t, eventos: ev }, ...out };
}
function normSexo(v) {
  const s2 = chave(v);
  if (["m", "macho", "boi", "bezerro", "garrote"].includes(s2)) return "Macho";
  if (["f", "femea", "bezerra", "novilha"].includes(s2)) return "F\xEAmea";
  return "";
}
function normResultadoDiag(v) {
  const s2 = chave(v);
  if (["prenhe", "prenha", "p", "+", "positivo", "cheia", "gestante"].includes(s2)) return "Prenhe";
  if (["vazia", "v", "-", "negativo", "falhada", "falhou"].includes(s2)) return "Vazia";
  if (["descarte", "d", "descartar"].includes(s2)) return "Descarte";
  return "";
}
function normResultadoParto(v) {
  const s2 = chave(v);
  if (!s2 || ["vivo", "viva", "v", "nasceu vivo"].includes(s2)) return "Vivo";
  if (["natimorto", "morto", "morta", "n", "nasceu morto"].includes(s2)) return "Natimorto";
  return "";
}
function acharTouro(touros, nome) {
  const k = chave(nome);
  if (!k) return null;
  return touros.find((t) => chave(t.nome) === k) || touros.find((t) => chave(t.nome).includes(k)) || null;
}
function itemParaFormulario(item, estado, hoje) {
  const tipo = item.tipo;
  if (!CAMPOS[tipo]) return { erro: `tipo desconhecido: ${tipo}` };
  const f = {};
  const data = parseDataFlex(item.data, hoje);
  const comData = !["cadastro", "touro", "desmama"].includes(tipo) || tipo === "desmama";
  if (comData) {
    if (!data) return { erro: `data inv\xE1lida ou em branco (${item.data ?? ""})` };
    f.data = data;
  }
  const exigeMatriz = ["iatf", "diagnostico", "descarte", "recria"].includes(tipo);
  if (exigeMatriz || tipo === "nascimento" && item.matriz) {
    const r = acharMatrizPorBrinco(estado.matrizes, item.matriz);
    if (r.erro) return { erro: r.erro };
    f.matrizId = r.matriz.id;
    f._matrizBrinco = r.matriz.brinco;
  }
  if (tipo === "nascimento") {
    f.resultadoParto = normResultadoParto(item.resultado);
    if (!f.resultadoParto) return { erro: `resultado do parto n\xE3o entendido (${item.resultado})` };
    if (item.sexo) {
      f.sexo = normSexo(item.sexo);
      if (!f.sexo) return { erro: `sexo n\xE3o entendido (${item.sexo})` };
    }
    if (item.pelagem) f.pelagem = item.pelagem;
    f.tipoParto = item.tipoParto || "Normal";
    if (item.obs) f.observacoes = item.obs;
    if (item.brincoCria) f.brincoBezerro = String(item.brincoCria).trim();
  } else if (tipo === "diagnostico") {
    f.resultado = normResultadoDiag(item.resultado);
    if (!f.resultado) return { erro: `resultado do toque n\xE3o entendido (${item.resultado})` };
    if (item.dg !== void 0 && item.dg !== "" && item.dg !== null) {
      const dg = parseInt(item.dg, 10);
      if (isNaN(dg) || dg < 0 || dg > 300) return { erro: `DG fora do normal (${item.dg})` };
      f.dg = dg;
    }
    if (item.metodo) f.metodo = item.metodo;
    if (item.veterinario) f.veterinario = item.veterinario;
    if (item.motivo) f.motivo = item.motivo;
    if (item.custo) f.custo = item.custo;
  } else if (tipo === "iatf") {
    f.tipoServico = item.tipoServico || "IATF";
    if (item.tentativa) f.numeroServico = item.tentativa;
    const ini = parseDataFlex(item.inicioProtocolo, hoje);
    if (ini) f.dataInicioProtocolo = ini;
    if (item.touro) {
      const t = acharTouro(estado.touros, item.touro);
      if (t) f.touroId = t.id;
      else {
        f.touroId = "__outro__";
        f.touroOutro = String(item.touro);
      }
    }
    if (item.tecnico) f.tecnico = item.tecnico;
    if (item.custo) f.custo = item.custo;
    if (item.obs) f.observacoes = item.obs;
  } else if (tipo === "desmama") {
    if (!item.brincoCria) return { erro: "brinco da cria em branco" };
    f.brincoBezerro = String(item.brincoCria).trim();
    const imd = infoAnimalMorte(estado, f.brincoBezerro);
    if (imd.jaMorto) return { erro: `cria ${f.brincoBezerro} morreu${imd.mortoEm ? ` em ${formatarDataBR(imd.mortoEm)}` : ""}; n\xE3o d\xE1 para desmamar` };
    if (item.peso) f.pesoDesmama = item.peso;
    if (item.idadeDias) f.idadeDias = item.idadeDias;
  } else if (tipo === "descarte") {
    if (item.motivo) f.motivo = item.motivo;
  } else if (tipo === "recria") {
    if (item.peso) f.pesoAtual = item.peso;
    if (item.apta) f.aptaReproducao = item.apta;
    if (item.obs) f.observacoes = item.obs;
  } else if (tipo === "pesagem") {
    const b = String(item.brincoCria ?? item.brinco ?? "").trim();
    if (!b) return { erro: "brinco do animal em branco" };
    if (!acharAnimal(estado, b)) return { erro: `animal ${b} n\xE3o encontrado (nem cria, nem matriz)` };
    const im = infoAnimalMorte(estado, b);
    if (im.jaMorto) return { erro: `animal ${b} morreu${im.mortoEm ? ` em ${formatarDataBR(im.mortoEm)}` : ""}; n\xE3o d\xE1 para lan\xE7ar peso` };
    const p = numPeso(item.peso);
    if (isNaN(p) || p <= 0) return { erro: `peso inv\xE1lido (${item.peso ?? ""})` };
    f.brinco = b;
    f.peso = p;
    if (item.obs) f.observacoes = item.obs;
  } else if (tipo === "morte") {
    const b = String(item.brincoCria ?? item.brinco ?? "").trim();
    if (b) f.brinco = b;
    f.causa = normCausaMorte(item.causa);
    if (!f.causa) return { erro: `causa da morte n\xE3o entendida (${item.causa ?? ""})` };
    if (item.tipoAnimal) {
      f.tipoAnimal = normTipoAnimalMorte(item.tipoAnimal);
      if (!f.tipoAnimal) return { erro: `tipo de animal n\xE3o entendido (${item.tipoAnimal})` };
    }
    if (item.obs) f.observacoes = item.obs;
  } else if (tipo === "insumo") {
    ["produto", "quantidade", "unidade", "custo", "categoriaAnimal"].forEach((k) => {
      if (item[k] !== void 0 && item[k] !== "") f[k] = item[k];
    });
  } else if (tipo === "venda") {
    ["categoria", "animais", "pesoTotal", "valorArroba", "valorTotal", "frete", "comprador"].forEach((k) => {
      if (item[k] !== void 0 && item[k] !== "") f[k] = item[k];
    });
  } else if (tipo === "cadastro") {
    if (!String(item.brinco ?? "").trim()) return { erro: "brinco em branco" };
    f.brinco = String(item.brinco).trim();
    ["categoria", "raca", "lote", "partosAnteriores"].forEach((k) => {
      if (item[k] !== void 0 && item[k] !== "") f[k] = item[k];
    });
    const dn = parseDataFlex(item.dataNascimento, hoje);
    if (dn) f.dataNascimento = dn;
    if (item.status) f.statusInicial = item.status;
  }
  return { form: f };
}
function jaExiste(tipo, form, estado) {
  const { eventos, matrizes } = estado;
  if (tipo === "cadastro") return matrizes.some((m) => String(m.brinco).trim() === String(form.brinco).trim());
  if (tipo === "desmama") {
    const nasc = acharCriaPorBrinco(eventos, form.brincoBezerro, form.data);
    return eventos.some((e) => e.tipo === "desmama" && String(e.brincoBezerro).trim() === String(form.brincoBezerro).trim() && (e.data === form.data || nasc && nasc.data && e.data >= nasc.data && diasEntre(nasc.data, e.data) < 1100));
  }
  if (tipo === "pesagem") {
    const a = acharAnimal(estado, form.brinco);
    const crId = a && a.nasc && a.nasc.id || form.criaId;
    const mzId = a && a.matriz && a.matriz.id || form.matrizId;
    return eventos.some((e) => e.tipo === "pesagem" && e.data === form.data && (crId && e.criaId === crId || mzId && e.matrizId === mzId || !crId && !mzId && String(e.brinco) === String(form.brinco)));
  }
  if (tipo === "nascimento") {
    return eventos.some((e) => e.tipo === "nascimento" && e.data === form.data && (form.matrizId && e.matrizId === form.matrizId || form.brincoBezerro && e.brincoBezerro === form.brincoBezerro));
  }
  if (tipo === "morte") {
    const info = infoAnimalMorte(estado, form.brinco);
    return info.achado && info.jaMorto;
  }
  if (tipo === "diagnostico") return eventos.some((e) => e.tipo === "diagnostico" && e.matrizId === form.matrizId && e.data === form.data);
  if (["iatf", "descarte", "recria"].includes(tipo)) return eventos.some((e) => e.tipo === tipo && e.matrizId === form.matrizId && e.data === form.data);
  return false;
}
function aplicarLote(estado, itens2, opcoes2) {
  const op = opcoes2 || {};
  const hoje = op.hoje || todayISO();
  const now = op.now || (/* @__PURE__ */ new Date()).toISOString();
  let atual = estado;
  const aplicados = [];
  const rejeitados = [];
  const avisos = [];
  const eventosParaGravar = [];
  const matrizesMap = /* @__PURE__ */ new Map();
  const tourosParaGravar = [];
  itens2.forEach((item, indice) => {
    const conv = itemParaFormulario(item, atual, hoje);
    if (conv.erro) {
      rejeitados.push({ indice, item, motivo: conv.erro });
      return;
    }
    const form = conv.form;
    const brincoMae = form._matrizBrinco;
    delete form._matrizBrinco;
    if (item.tipo === "nascimento" && form.sexo && !form.brincoBezerro) {
      const sug = sugerirBrincoBezerro(form.data, form.sexo, atual.eventos);
      if (sug) {
        form.brincoBezerro = sug;
        avisos.push({ indice, aviso: `brinco da cria sugerido: ${sug}` });
      }
    }
    const faltando = camposFaltando(item.tipo, form);
    if (faltando.length) {
      rejeitados.push({ indice, item, motivo: `faltou: ${faltando.map((c) => c.label).join(", ")}` });
      return;
    }
    if (item.tipo === "morte") {
      const v = validarMorte(atual, form, hoje);
      if (v.erros.length) {
        rejeitados.push({ indice, item, motivo: v.erros.join(" ") });
        return;
      }
      v.avisos.forEach((aviso) => avisos.push({ indice, aviso }));
    } else if (!item.forcar && jaExiste(item.tipo, form, atual)) {
      rejeitados.push({ indice, item, motivo: "esse lan\xE7amento j\xE1 existe (mesma matriz/cria e data)" });
      return;
    }
    if (item.tipo === "nascimento" && form.matrizId) {
      const m0 = atual.matrizes.find((x) => x.id === form.matrizId);
      if (m0 && m0.status !== "Cheia") avisos.push({ indice, aviso: `matriz ${m0.brinco} estava ${m0.status}, n\xE3o Cheia; confira se o toque dela foi lan\xE7ado` });
    }
    const r = aplicarLancamento(atual, item.tipo, form, { id: novoId(), now });
    atual = r.estado;
    r.eventosNovos.forEach((e) => eventosParaGravar.push({ tipo: e.tipo, evento: e }));
    r.matrizesAlteradas.forEach((m) => matrizesMap.set(m.id, m));
    r.tourosNovos.forEach((t) => tourosParaGravar.push(t));
    aplicados.push({ indice, item, mae: brincoMae || "", form, eventos: r.eventosNovos, matrizes: r.matrizesAlteradas });
  });
  return {
    estado: atual,
    aplicados,
    rejeitados,
    avisos,
    eventosParaGravar,
    matrizesParaGravar: [...matrizesMap.values()],
    tourosParaGravar
  };
}
var PESO_MATRIZ_PADRAO = 280;
var KG_POR_ARROBA = 15;
var DESTINOS_NOVILHA = ["A definir", "Matriz", "Venda"];
var noPlantel = (m) => m.status !== "Vendida" && m.status !== "Morta" && !(m.categoria === "Novilha" && (m.destino === "A definir" || m.destino === "Venda"));
var TIPOS_ANIMAL_VENDA = ["Bezerro", "Bezerra", "Garrote", "Novilha", "Vaca de descarte", "Vaca velha", "Vaca", "Boi", "Touro", "Outro"];
var idNovilha = (nascId) => `cria-${nascId}`;
function numPeso(v) {
  if (typeof v === "number") return v;
  if (v === null || v === void 0) return NaN;
  const s2 = String(v).trim().replace(",", ".");
  return s2 === "" ? NaN : Number(s2);
}
var arred = (n, casas) => {
  const f = 10 ** (casas === void 0 ? 1 : casas);
  return Math.round(n * f) / f;
};
function configCompleta(cfg) {
  const c = cfg || {};
  const pos = (v) => {
    const x = numPeso(v);
    return isNaN(x) || x <= 0 ? null : x;
  };
  return { pesoMatriz: pos(c.pesoMatriz) || PESO_MATRIZ_PADRAO, metaPesoMacho: pos(c.metaPesoMacho), metaQtdMacho: pos(c.metaQtdMacho) };
}
var mesmoBrinco = (a, b) => {
  const x = String(a ?? "").trim();
  const y = String(b ?? "").trim();
  if (!x || !y) return false;
  return x === y || /^\d+$/.test(x) && /^\d+$/.test(y) && Number(x) === Number(y);
};
var ehHistorico = (n) => !!n && n.tipo === "nascimento" && /^\s*hist[óo]rico/i.test(String(n.observacoes || ""));
function situacaoHistorica(n) {
  if (!ehHistorico(n)) return null;
  const obs = String(n.observacoes || "");
  const m = /situa[çc][ãa]o:\s*(VENDIDO|MORTO|NA FAZENDA|MATRIZ|A CONFIRMAR)(?:\s+em\s+(\d{2})\/(\d{2})\/(\d{4}))?/i.exec(obs);
  const mae = /m[ãa]e\s+(\S+)\s+\(fora do cadastro/i.exec(obs);
  return {
    sit: m ? m[1].toUpperCase() : "A CONFIRMAR",
    data: m && m[2] ? `${m[4]}-${m[3]}-${m[2]}` : "",
    maeFora: mae ? mae[1] : ""
  };
}
function matrizDaCria(estado, n) {
  if (!n) return null;
  const porId = estado.matrizes.find((m) => m.id === idNovilha(n.id));
  if (porId) return porId;
  const h = situacaoHistorica(n);
  if (h && h.sit === "MATRIZ") return acharMatrizPorBrinco(estado.matrizes, n.brincoBezerro).matriz || null;
  return null;
}
function acharCriaPorBrinco(eventos, brinco, ate) {
  const lista5 = eventos.filter((e) => e.tipo === "nascimento" && e.resultadoParto !== "Natimorto" && mesmoBrinco(e.brincoBezerro, brinco)).sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  if (!lista5.length) return null;
  return ate && lista5.find((e) => !e.data || e.data <= ate) || lista5[0];
}
function acharAnimal(estado, brinco) {
  const b = String(brinco ?? "").trim();
  if (!b) return null;
  const nasc = acharCriaPorBrinco(estado.eventos, b);
  const r = acharMatrizPorBrinco(estado.matrizes, b);
  if (nasc) {
    const matriz = matrizDaCria(estado, nasc);
    if (matriz) return { tipo: "matriz", nasc, matriz };
    if (ehHistorico(nasc) && r.matriz) return { tipo: "matriz", nasc: null, matriz: r.matriz };
    return { tipo: "cria", nasc, matriz: null };
  }
  if (r.matriz) return { tipo: "matriz", nasc: null, matriz: r.matriz };
  return null;
}
function ganhoDiario(pontos) {
  if (!pontos || pontos.length < 2) return null;
  const ult = pontos[pontos.length - 1];
  for (let i = pontos.length - 2; i >= 0; i--) {
    const d = diasEntre(pontos[i].data, ult.data);
    if (d >= 7) return (ult.peso - pontos[i].peso) / d;
  }
  return null;
}
function mapaListas(itens2, chaveFn) {
  const mapa = /* @__PURE__ */ new Map();
  itens2.forEach((e) => {
    const k = chaveFn(e);
    if (k === void 0 || k === null || k === "") return;
    if (!mapa.has(k)) mapa.set(k, []);
    mapa.get(k).push(e);
  });
  return mapa;
}
function indicesDeEventos(eventos) {
  return {
    pesPorCria: mapaListas(eventos.filter((e) => e.tipo === "pesagem"), (e) => e.criaId),
    pesPorMatriz: mapaListas(eventos.filter((e) => e.tipo === "pesagem" || e.tipo === "recria"), (e) => e.matrizId),
    desmamas: mapaListas(eventos.filter((e) => e.tipo === "desmama"), (e) => String(e.brincoBezerro ?? "").trim()),
    vendaPorCria: mapaListas(eventos.filter((e) => e.tipo === "vendaitem"), (e) => e.criaId),
    vendaPorMatriz: mapaListas(eventos.filter((e) => e.tipo === "vendaitem"), (e) => e.matrizId),
    mortePorCria: mapaListas(eventos.filter(morteAtiva), (e) => e.criaId),
    mortePorMatriz: mapaListas(eventos.filter(morteAtiva), (e) => e.matrizId)
  };
}
var indicePesos = (eventos) => indicesDeEventos(eventos);
function ultimoPesoDaMatriz(idx, matriz) {
  const pts = pontosDePeso(idx, { nasc: null, matriz });
  return pts.length ? pts[pts.length - 1] : null;
}
function pontosDePeso(idx, { nasc, matriz }) {
  const vistos = /* @__PURE__ */ new Set();
  const pts = [];
  const add = (id, data, peso, fonte) => {
    const p = numPeso(peso);
    if (!data || isNaN(p) || p <= 0 || vistos.has(id)) return;
    vistos.add(id);
    pts.push({ id, data, peso: p, fonte });
  };
  if (nasc) {
    add(`${nasc.id}-nascer`, nasc.data, nasc.pesoNascer, "Nascimento");
    (idx.pesPorCria.get(nasc.id) || []).forEach((e) => add(e.id, e.data, e.peso, "Pesagem"));
    const brinco = String(nasc.brincoBezerro ?? "").trim();
    const d = (idx.desmamas.get(brinco) || []).filter((x) => x.data >= nasc.data && diasEntre(nasc.data, x.data) < 1100).sort((a, b) => a.data.localeCompare(b.data))[0];
    if (d) add(d.id, d.data, d.pesoDesmama, "Desmama");
  }
  if (matriz) (idx.pesPorMatriz.get(matriz.id) || []).forEach((e) => add(e.id, e.data, e.tipo === "recria" ? e.pesoAtual : e.peso, e.tipo === "recria" ? "Recria" : "Pesagem"));
  pts.sort((a, b) => a.data.localeCompare(b.data) || a.id.localeCompare(b.id));
  const porData = /* @__PURE__ */ new Map();
  pts.filter((x) => x.fonte === "Pesagem").forEach((x) => porData.set(x.data, (porData.get(x.data) || 0) + 1));
  pts.forEach((x) => {
    if (x.fonte === "Pesagem" && porData.get(x.data) > 1) x.vezes = porData.get(x.data);
  });
  return pts;
}
function rotuloSituacao(c) {
  const f = c.sexo === "F\xEAmea";
  return { mamando: "Mamando", desmamado: f ? "Desmamada" : "Desmamado", novilha: "Novilha", matriz: "Virou matriz", vendido: f ? "Vendida" : "Vendido", morto: f ? "Morta" : "Morto", confirmar: "Situa\xE7\xE3o a confirmar", touro: "Virou touro da fazenda", boi: "Virou boi/garrote" }[c.situacao] || c.situacao;
}
var SITUACOES_DONO = { MAMANDO: "mamando", "NA FAZENDA": "desmamado", VENDIDO: "vendido", MORTO: "morto", "A CONFIRMAR": "confirmar", TOURO: "touro", BOI: "boi" };
var RE_DONO = /\[situa[çc][ãa]o definida pelo dono: (MAMANDO|NA FAZENDA|VENDIDO|MORTO|A CONFIRMAR|TOURO|BOI)(?: em (\d{2})\/(\d{2})\/(\d{4}))?[^\]]*\]/i;
function situacaoDono(n) {
  const m = RE_DONO.exec(String(n && n.observacoes || ""));
  return m ? { sit: m[1].toUpperCase(), data: m[2] ? `${m[4]}-${m[3]}-${m[2]}` : "" } : null;
}
function marcarSituacaoDono(obs, sit, dataISO, hoje) {
  const limpo = String(obs || "").replace(/\s*(·\s*)?\[situa[çc][ãa]o definida pelo dono:[^\]]*\]/gi, "").trim();
  const dt = (d) => d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : "";
  const tag = `[situa\xE7\xE3o definida pelo dono: ${sit}${dataISO ? ` em ${dt(dataISO)}` : ""} \xB7 alterada em ${dt(hoje || todayISO())}]`;
  return limpo ? `${limpo} \xB7 ${tag}` : tag;
}
function listarCrias(estado, hoje) {
  hoje = hoje || todayISO();
  const { matrizes, eventos, touros } = estado;
  const idx = indicesDeEventos(eventos);
  const brincos = mapaBrincos(matrizes);
  const matrizPorId = new Map(matrizes.map((m) => [m.id, m]));
  return eventos.filter((e) => e.tipo === "nascimento" && e.resultadoParto !== "Natimorto").map((n) => {
    const hist = situacaoHistorica(n);
    const novilha = matrizPorId.get(idNovilha(n.id)) || (hist && hist.sit === "MATRIZ" ? matrizDaCria(estado, n) : null) || null;
    const pontos = pontosDePeso(idx, { nasc: n, matriz: novilha });
    const ultimo = pontos.length ? pontos[pontos.length - 1] : null;
    const brinco = String(n.brincoBezerro ?? "").trim();
    const desm = (idx.desmamas.get(brinco) || []).filter((x) => x.data >= n.data && diasEntre(n.data, x.data) < 1100).sort((a, b) => a.data.localeCompare(b.data))[0] || null;
    const itensVenda = [...idx.vendaPorCria.get(n.id) || [], ...novilha ? idx.vendaPorMatriz.get(novilha.id) || [] : []];
    const mortes = [...idx.mortePorCria.get(n.id) || [], ...novilha ? idx.mortePorMatriz.get(novilha.id) || [] : []];
    const morte = mortes[0] || null;
    let situacao = "mamando";
    if (morte || novilha && novilha.status === "Morta") situacao = "morto";
    else if (itensVenda.length || novilha && novilha.status === "Vendida") situacao = "vendido";
    else if (novilha) situacao = novilha.destino === "Matriz" ? "matriz" : hist && !novilha.destino ? novilha.categoria === "Novilha" ? "novilha" : "matriz" : "novilha";
    else if (hist && hist.sit === "VENDIDO") situacao = "vendido";
    else if (hist && hist.sit === "MORTO") situacao = "morto";
    else if (hist && hist.sit === "A CONFIRMAR") situacao = "confirmar";
    else if (desm || hist && hist.sit === "NA FAZENDA") situacao = "desmamado";
    const dono = situacaoDono(n);
    if (dono && !novilha) situacao = SITUACOES_DONO[dono.sit] || situacao;
    const baixa = itensVenda[0] || null;
    const mae = n.matrizId ? matrizPorId.get(n.matrizId) || null : null;
    const maeMorta = !!(mae && mae.status === "Morta");
    return {
      id: n.id,
      nasc: n,
      brinco,
      sexo: n.sexo || "",
      nascData: n.data,
      idadeDias: n.data ? diasEntre(n.data, hoje) : null,
      matrizId: n.matrizId || "",
      maeBrinco: n.matrizId ? brincos[n.matrizId] || "?" : hist && hist.maeFora || "",
      maeFora: !n.matrizId && !!(hist && hist.maeFora),
      origem: origemDaCria(n, eventos, touros, estado.protocolos),
      pelagem: n.pelagem || "",
      pontos,
      pesoAtual: ultimo ? ultimo.peso : null,
      pesoData: ultimo ? ultimo.data : "",
      diasDesdePeso: ultimo ? diasEntre(ultimo.data, hoje) : null,
      gmd: ganhoDiario(pontos),
      situacao,
      desmamaData: desm ? desm.data : "",
      novilha,
      vendaData: situacao !== "vendido" ? "" : dono && dono.sit === "VENDIDO" && dono.data || (baixa ? baixa.data : novilha && novilha.dataBaixa || (hist && hist.sit === "VENDIDO" ? hist.data : "") || ""),
      historico: !!hist,
      situacaoDono: dono,
      ativa: situacao !== "vendido" && situacao !== "morto" && situacao !== "touro" && situacao !== "boi",
      mortoData: situacao !== "morto" ? "" : dono && dono.sit === "MORTO" && dono.data || (morte ? morte.data : novilha && novilha.status === "Morta" && novilha.dataBaixa || (hist && hist.sit === "MORTO" ? hist.data : "") || ""),
      causaMorte: morte && situacao === "morto" ? morte.causa : "",
      maeMorta,
      maeMortaData: maeMorta ? mae.dataBaixa || "" : "",
      orfa: maeMorta && situacao === "mamando"
    };
  }).sort((a, b) => (b.nascData || "").localeCompare(a.nascData || "") || String(b.brinco).localeCompare(String(a.brinco), "pt-BR", { numeric: true }));
}
function listarNovilhas(estado, cfg, hoje) {
  hoje = hoje || todayISO();
  const c = configCompleta(cfg);
  const { matrizes, eventos } = estado;
  const idx = indicesDeEventos(eventos);
  const nascPorId = new Map(eventos.filter((e) => e.tipo === "nascimento").map((e) => [idNovilha(e.id), e]));
  const brincoDeMatriz = new Map(matrizes.map((x) => [x.id, x.brinco]));
  return matrizes.filter((m) => m.categoria === "Novilha" && DESTINOS_NOVILHA.includes(m.destino) && m.status !== "Vendida" && m.status !== "Morta" && m.status !== "Descarte").map((m) => {
    const nasc = nascPorId.get(m.id) || null;
    const pontos = pontosDePeso(idx, { nasc, matriz: m });
    const ultimo = pontos.length ? pontos[pontos.length - 1] : null;
    const gmd = ganhoDiario(pontos);
    const peso = ultimo ? ultimo.peso : null;
    const nascData = m.dataNascimento || nasc && nasc.data || "";
    const apta = peso !== null && peso >= c.pesoMatriz;
    const faltam = peso !== null && !apta ? arred(c.pesoMatriz - peso) : null;
    return {
      matriz: m,
      brinco: m.brinco,
      nascData,
      idadeDias: nascData ? diasEntre(nascData, hoje) : null,
      maeBrinco: nasc && nasc.matrizId && brincoDeMatriz.get(nasc.matrizId) || "",
      destino: m.destino,
      pontos,
      pesoAtual: peso,
      pesoData: ultimo ? ultimo.data : "",
      gmd,
      apta,
      faltam,
      diasParaApta: faltam !== null && gmd > 0 ? Math.ceil(faltam / gmd) : null,
      diasDesdePeso: ultimo ? diasEntre(ultimo.data, hoje) : null
    };
  }).sort((a, b) => (b.pesoAtual ?? -1) - (a.pesoAtual ?? -1) || String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true }));
}
function analiseMachos(crias, cfg) {
  const c = configCompleta(cfg);
  const machos = crias.filter((x) => x.sexo === "Macho" && (x.situacao === "mamando" || x.situacao === "desmamado"));
  const comPeso = machos.filter((x) => x.pesoAtual !== null);
  const diasAteAlvo = (x) => {
    if (!c.metaPesoMacho || x.pesoAtual === null) return null;
    if (x.pesoAtual >= c.metaPesoMacho) return 0;
    return x.gmd > 0 ? Math.ceil((c.metaPesoMacho - x.pesoAtual) / x.gmd) : null;
  };
  const linhas = machos.map((x) => ({ cria: x, dias: diasAteAlvo(x), pronto: !!c.metaPesoMacho && x.pesoAtual !== null && x.pesoAtual >= c.metaPesoMacho })).sort((a, b) => (b.cria.pesoAtual ?? -1) - (a.cria.pesoAtual ?? -1) || String(a.cria.brinco).localeCompare(String(b.cria.brinco), "pt-BR", { numeric: true }));
  const prontos = linhas.filter((l) => l.pronto);
  const prox = (n) => linhas.filter((l) => !l.pronto && l.dias !== null && l.dias <= n).length;
  const kgProntos = prontos.reduce((s2, l) => s2 + l.cria.pesoAtual, 0);
  let diasParaMetaQtd = null;
  if (c.metaPesoMacho && c.metaQtdMacho) {
    const ordem = linhas.filter((l) => l.dias !== null).map((l) => l.dias).sort((a, b) => a - b);
    if (ordem.length >= c.metaQtdMacho) diasParaMetaQtd = ordem[c.metaQtdMacho - 1];
  }
  return {
    cfg: c,
    linhas,
    total: machos.length,
    semPeso: machos.length - comPeso.length,
    prontos: prontos.length,
    faltamQtd: c.metaQtdMacho ? Math.max(0, c.metaQtdMacho - prontos.length) : null,
    metaQtdAtingida: c.metaQtdMacho ? prontos.length >= c.metaQtdMacho : null,
    kgProntos: arred(kgProntos),
    pesoMedioProntos: prontos.length ? arred(kgProntos / prontos.length) : null,
    pesoMedio: comPeso.length ? arred(comPeso.reduce((s2, x) => s2 + x.pesoAtual, 0) / comPeso.length) : null,
    prox30: prox(30),
    prox60: prox(60),
    diasParaMetaQtd
  };
}
function avisoDePeso(pontos, peso, data) {
  const p = numPeso(peso);
  if (isNaN(p) || p <= 0) return "Peso inv\xE1lido.";
  if (p < 15 || p > 1200) return `${p} kg parece fora do normal. Confira se o peso est\xE1 certo.`;
  const antes = (pontos || []).filter((x) => x.data <= data && x.fonte !== "Nascimento").pop();
  if (antes) {
    const d = diasEntre(antes.data, data);
    if (d > 0 && p < antes.peso - 5) return `Este peso (${p} kg) \xE9 menor que o anterior (${antes.peso} kg em ${formatarDataBR(antes.data)}). Confira.`;
    if (d >= 1 && p - antes.peso > 15 && (p - antes.peso) / d > 2.5) return `Ganho de ${arred((p - antes.peso) / d, 2)} kg por dia desde ${formatarDataBR(antes.data)}: muito alto. Confira o peso.`;
  }
  return "";
}
function lerListaPesos(texto) {
  const itens2 = [];
  const erros = [];
  String(texto || "").split(/\r?\n/).forEach((linha) => {
    const t = linha.trim();
    if (!t) return;
    const m = t.match(/^(\S+?)(?:\s*[;:=\t]\s*|\s+|\s*,\s+)(\d+(?:[.,]\d+)?)\s*(?:kg)?$/i);
    if (!m) {
      erros.push(t);
      return;
    }
    const peso = numPeso(m[2]);
    if (!(peso > 0)) {
      erros.push(t);
      return;
    }
    itens2.push({ brinco: m[1], peso });
  });
  return { itens: itens2, erros };
}
function infoAnimalVenda(estado, brinco, hoje, crias) {
  const b = String(brinco ?? "").trim();
  if (!b) return { brinco: "", achado: false };
  const lista5 = crias || listarCrias(estado, hoje);
  const a = acharAnimal(estado, b);
  if (!a) return { brinco: b, achado: false };
  const cria = a.nasc ? lista5.find((x) => x.id === a.nasc.id) : null;
  if (a.tipo === "cria" && cria) {
    return {
      brinco: b,
      achado: true,
      origem: "cria",
      criaId: cria.id,
      matrizId: "",
      sexo: cria.sexo,
      tipoSugerido: cria.sexo === "F\xEAmea" ? "Bezerra" : "Bezerro",
      pesoUltimo: cria.pesoAtual,
      pesoData: cria.pesoData,
      jaVendido: cria.situacao === "vendido",
      vendidoEm: cria.vendaData,
      jaMorto: cria.situacao === "morto",
      mortoEm: cria.mortoData,
      descricao: `${cria.sexo || "Cria"} \xB7 ${cria.idadeDias ?? "?"} dias`,
      pontos: cria.pontos
    };
  }
  const m = a.matriz;
  const pts = pontosDePeso(indicesDeEventos(estado.eventos), { nasc: a.nasc, matriz: m });
  const ult = pts.length ? pts[pts.length - 1] : null;
  const nov = m.categoria === "Novilha";
  const itemVendido = estado.eventos.find((e) => e.tipo === "vendaitem" && e.matrizId === m.id) || null;
  return {
    brinco: b,
    achado: true,
    origem: "matriz",
    criaId: a.nasc ? a.nasc.id : "",
    matrizId: m.id,
    sexo: "F\xEAmea",
    tipoSugerido: m.status === "Descarte" ? "Vaca de descarte" : nov ? "Novilha" : "Vaca",
    pesoUltimo: ult ? ult.peso : null,
    pesoData: ult ? ult.data : "",
    jaVendido: m.status === "Vendida" || !!itemVendido,
    vendidoEm: m.dataBaixa || itemVendido && itemVendido.data || "",
    jaMorto: m.status === "Morta",
    mortoEm: m.status === "Morta" ? m.dataBaixa || "" : "",
    descricao: `${m.categoria || "Matriz"}${m.raca ? " \xB7 " + m.raca : ""} \xB7 ${m.status}`,
    pontos: pts
  };
}
function totaisVenda(itens2, valorKg, frete) {
  const validos = (itens2 || []).filter((i) => numPeso(i.peso) > 0);
  const kg2 = validos.reduce((s2, i) => s2 + numPeso(i.peso), 0);
  const vkg = numPeso(valorKg);
  const valor = vkg > 0 ? arred(kg2 * vkg, 2) : 0;
  const fr = numPeso(frete) > 0 ? numPeso(frete) : 0;
  const porTipo = /* @__PURE__ */ new Map();
  validos.forEach((i) => {
    const t = i.tipoAnimal || "Sem tipo";
    const x = porTipo.get(t) || { tipo: t, qtd: 0, kg: 0 };
    x.qtd += 1;
    x.kg = arred(x.kg + numPeso(i.peso));
    porTipo.set(t, x);
  });
  return {
    qtd: validos.length,
    kg: arred(kg2),
    kgMedio: validos.length ? arred(kg2 / validos.length) : 0,
    valor,
    frete: fr,
    liquido: arred(valor - fr, 2),
    porTipo: [...porTipo.values()]
  };
}
function validarVenda(estado, form, hoje) {
  const erros = [];
  const avisos = [];
  const crias = listarCrias(estado, hoje);
  if (!form.data) erros.push("Falta a data da venda.");
  if (!String(form.comprador || "").trim()) erros.push("Falta o comprador.");
  if (!(numPeso(form.valorKg) > 0)) erros.push("Falta o valor do kg.");
  const itens2 = (form.itens || []).filter((i) => String(i.brinco ?? "").trim() || String(i.peso ?? "").trim());
  if (!itens2.length) erros.push("Coloque pelo menos um animal na venda.");
  const vistos = /* @__PURE__ */ new Set();
  const linhas = itens2.map((i, n) => {
    const pos = `Linha ${n + 1}`;
    const info = infoAnimalVenda(estado, i.brinco, hoje, crias);
    const peso = numPeso(i.peso);
    if (!(peso > 0)) erros.push(`${pos}${info.brinco ? ` (${info.brinco})` : ""}: falta o peso.`);
    if (!i.tipoAnimal) erros.push(`${pos}${info.brinco ? ` (${info.brinco})` : ""}: falta o tipo de animal.`);
    if (info.brinco) {
      if (vistos.has(info.brinco)) erros.push(`${pos}: o animal ${info.brinco} aparece duas vezes.`);
      vistos.add(info.brinco);
      if (!info.achado) avisos.push(`${pos}: o n\xFAmero ${info.brinco} n\xE3o est\xE1 no sistema. A venda \xE9 registrada, mas sem dar baixa em ningu\xE9m.`);
      else if (info.jaMorto) erros.push(`${pos}: o animal ${info.brinco} morreu${info.mortoEm ? ` em ${formatarDataBR(info.mortoEm)}` : ""}.`);
      else if (info.jaVendido) erros.push(`${pos}: o animal ${info.brinco} j\xE1 foi vendido${info.vendidoEm ? ` em ${formatarDataBR(info.vendidoEm)}` : ""}.`);
    } else if (peso > 0) {
      avisos.push(`${pos}: sem n\xFAmero do animal. A venda \xE9 registrada, mas sem dar baixa em ningu\xE9m.`);
    }
    return { ...i, info, peso };
  });
  return { erros, avisos, linhas };
}
function aplicarVenda(estado, form, opcoes2) {
  const op = opcoes2 || {};
  const hoje = op.hoje || todayISO();
  const now = op.now || (/* @__PURE__ */ new Date()).toISOString();
  const vendaId = op.id || novoId();
  const v = validarVenda(estado, form, hoje);
  if (v.erros.length) return { erro: v.erros.join(" "), erros: v.erros };
  const vkg = numPeso(form.valorKg);
  const tot = totaisVenda(v.linhas.map((l) => ({ tipoAnimal: l.tipoAnimal, peso: l.peso })), vkg, form.frete);
  const resumoTipos = tot.porTipo.map((t) => `${t.qtd} ${t.tipo}`).join(", ");
  const venda = {
    id: vendaId,
    tipo: "venda",
    data: form.data,
    categoria: "Venda por peso",
    animais: `${tot.qtd} animais: ${resumoTipos}`,
    qtd: tot.qtd,
    pesoTotal: tot.kg,
    valorKg: vkg,
    valorArroba: arred(vkg * KG_POR_ARROBA, 2),
    valorTotal: tot.valor,
    frete: tot.frete || "",
    comprador: String(form.comprador).trim(),
    createdAt: now
  };
  const itens2 = v.linhas.map((l, i) => ({
    id: `${vendaId}-${i + 1}`,
    tipo: "vendaitem",
    vendaId,
    data: form.data,
    brinco: l.info.brinco || "",
    tipoAnimal: l.tipoAnimal,
    peso: l.peso,
    valorKg: vkg,
    valor: arred(l.peso * vkg, 2),
    criaId: l.info.criaId || "",
    matrizId: l.info.matrizId || "",
    comprador: venda.comprador,
    createdAt: now
  }));
  const idsBaixa = new Set(itens2.filter((i) => i.matrizId).map((i) => i.matrizId));
  const alteradas = [];
  const matrizes = estado.matrizes.map((m) => {
    if (!idsBaixa.has(m.id)) return m;
    const nova = { ...m, status: "Vendida", destino: "Venda", dataBaixa: form.data, motivoBaixa: "Venda" };
    alteradas.push(nova);
    return nova;
  });
  return {
    estado: { ...estado, matrizes, eventos: [...estado.eventos, venda, ...itens2] },
    eventosNovos: [venda, ...itens2],
    matrizesAlteradas: alteradas,
    venda,
    itens: itens2,
    totais: tot,
    avisos: v.avisos
  };
}
function listarVendas(estado) {
  const itens2 = mapaListas(estado.eventos.filter((e) => e.tipo === "vendaitem"), (e) => e.vendaId);
  return estado.eventos.filter((e) => e.tipo === "venda").map((v) => ({ venda: v, itens: (itens2.get(v.id) || []).slice().sort((a, b) => String(a.brinco || "~").localeCompare(String(b.brinco || "~"), "pt-BR", { numeric: true })) })).sort((a, b) => (b.venda.data || "").localeCompare(a.venda.data || "") || (b.venda.createdAt || "").localeCompare(a.venda.createdAt || ""));
}
function definirDestinoNovilha(matriz, destino) {
  if (!DESTINOS_NOVILHA.includes(destino)) throw new Error(`destino inv\xE1lido: ${destino}`);
  return { ...matriz, destino };
}
var morteAtiva = (e) => e.tipo === "morte" && String(e.anulada ?? "").trim().toLowerCase() !== "sim";
function normCausaMorte(v) {
  const s2 = chave(v);
  if (!s2) return "";
  const exata = CAUSAS_MORTE.find((c) => chave(c) === s2);
  if (exata) return exata;
  if (/cobra/.test(s2)) return "Picada de cobra";
  if (/raio|trovao/.test(s2)) return "Raio";
  if (/parto/.test(s2)) return "Parto dif\xEDcil";
  if (/^(nao sabe|nao se sabe|desconhecida|ignorada)/.test(s2)) return "N\xE3o sabe";
  if (/^doenc|^doente/.test(s2)) return "Doen\xE7a";
  if (/^acident/.test(s2)) return "Acidente";
  if (/^outr/.test(s2)) return "Outra";
  return "";
}
function normTipoAnimalMorte(v) {
  const s2 = chave(v);
  if (!s2) return "";
  const exata = TIPOS_ANIMAL_MORTE.find((t) => chave(t) === s2);
  if (exata) return exata;
  if (/^(bezerr|cria)/.test(s2)) return "Cria";
  if (/^(vaca|matriz)/.test(s2)) return "Matriz";
  if (/^(garrote|boi)/.test(s2)) return "Boi";
  if (/^novilh/.test(s2)) return "Novilha";
  if (/^(touro|reprodutor)/.test(s2)) return "Touro";
  if (/^outr/.test(s2)) return "Outro";
  return "";
}
function infoAnimalMorte(estado, brinco) {
  const b = String(brinco ?? "").trim();
  if (!b) return { brinco: "", achado: false };
  const a = acharAnimal(estado, b);
  if (!a) return { brinco: b, achado: false };
  const { nasc, matriz } = a;
  const doAnimal = (e) => nasc && e.criaId === nasc.id || matriz && e.matrizId === matriz.id;
  const mortes = estado.eventos.filter((e) => morteAtiva(e) && doAnimal(e));
  const vendas = estado.eventos.filter((e) => e.tipo === "vendaitem" && doAnimal(e));
  const maeBrinco = nasc && nasc.matrizId ? mapaBrincos(estado.matrizes)[nasc.matrizId] || "" : "";
  const tipoAnimal = matriz ? matriz.categoria === "Novilha" ? "Novilha" : "Matriz" : "Cria";
  const descricao = matriz && !nasc ? `${matriz.categoria || "Matriz"} ${b} \xB7 ${matriz.status}` : `${tipoAnimal} ${b} \xB7 ${nasc && nasc.sexo || "sexo ?"}${maeBrinco ? ` \xB7 m\xE3e ${maeBrinco}` : ""}`;
  return {
    brinco: b,
    achado: true,
    tipoAnimal,
    descricao,
    nasc: nasc || null,
    matriz: matriz || null,
    criaId: nasc ? nasc.id : "",
    matrizId: matriz ? matriz.id : "",
    nascData: nasc && nasc.data || matriz && matriz.dataNascimento || "",
    jaMorto: mortes.length > 0 || !!matriz && matriz.status === "Morta",
    mortoEm: mortes[0] && mortes[0].data || matriz && matriz.status === "Morta" && matriz.dataBaixa || "",
    jaVendido: vendas.length > 0 || !!matriz && matriz.status === "Vendida",
    vendidoEm: vendas[0] && vendas[0].data || matriz && matriz.status === "Vendida" && matriz.dataBaixa || ""
  };
}
function validarMorte(estado, form, hoje) {
  const erros = [];
  const avisos = [];
  hoje = hoje || todayISO();
  const brinco = String(form.brinco ?? "").trim();
  const info = infoAnimalMorte(estado, brinco);
  if (!form.data) erros.push("Falta a data da morte.");
  else if (form.data > hoje) erros.push("A data da morte n\xE3o pode ser no futuro.");
  if (!form.causa) erros.push("Falta a causa da morte.");
  else if (!CAUSAS_MORTE.includes(form.causa)) erros.push(`Causa n\xE3o reconhecida (${form.causa}).`);
  if (info.achado) {
    if (info.jaMorto) erros.push(`O animal ${brinco} j\xE1 est\xE1 registrado como morto${info.mortoEm ? ` em ${formatarDataBR(info.mortoEm)}` : ""}.`);
    else if (info.jaVendido) erros.push(`O animal ${brinco} j\xE1 foi vendido${info.vendidoEm ? ` em ${formatarDataBR(info.vendidoEm)}` : ""}.`);
    if (form.data && info.nascData && form.data < info.nascData) erros.push(`A data da morte (${formatarDataBR(form.data)}) \xE9 antes do nascimento do animal (${formatarDataBR(info.nascData)}).`);
  } else {
    if (!form.tipoAnimal) erros.push(brinco ? `O n\xFAmero ${brinco} n\xE3o est\xE1 no sistema. Escolha que animal \xE9 para registrar assim mesmo.` : "Sem n\xFAmero: escolha que animal \xE9.");
    else if (!TIPOS_ANIMAL_MORTE.includes(form.tipoAnimal)) erros.push(`Tipo de animal n\xE3o reconhecido (${form.tipoAnimal}).`);
    else if (brinco) avisos.push(`O n\xFAmero ${brinco} n\xE3o est\xE1 no sistema: a morte \xE9 registrada, mas sem dar baixa em ningu\xE9m.`);
  }
  return { erros, avisos, info };
}
function loteDaMorte(estado, e) {
  const matriz = e.matrizId ? estado.matrizes.find((m) => m.id === e.matrizId) : null;
  if (matriz) return matriz.lote || "Sem lote";
  if (e.criaId) {
    const nasc = estado.eventos.find((x) => x.id === e.criaId);
    const mae = nasc && nasc.matrizId ? estado.matrizes.find((m) => m.id === nasc.matrizId) : null;
    return mae ? mae.lote || "Sem lote" : "Sem lote";
  }
  return "Sem cadastro";
}
var rotuloAnimalMorte = (e) => `${e.tipoAnimal || "Animal"}${e.brinco ? ` ${e.brinco}` : " (sem n\xFAmero)"}`;
function listarMortes(estado) {
  const brincos = mapaBrincos(estado.matrizes);
  return estado.eventos.filter((e) => e.tipo === "morte").map((e) => {
    const nasc = e.criaId ? estado.eventos.find((x) => x.id === e.criaId) : null;
    return {
      e,
      ativa: morteAtiva(e),
      animal: rotuloAnimalMorte(e),
      lote: loteDaMorte(estado, e),
      mae: nasc && nasc.matrizId ? brincos[nasc.matrizId] || "" : ""
    };
  }).sort((a, b) => (b.e.data || "").localeCompare(a.e.data || "") || (b.e.createdAt || "").localeCompare(a.e.createdAt || ""));
}
function postsDeMudancas(mudancas2) {
  const posts = [];
  const porTipo = /* @__PURE__ */ new Map();
  (mudancas2.eventos || []).forEach((m) => {
    if (!porTipo.has(m.tipo)) porTipo.set(m.tipo, []);
    porTipo.get(m.tipo).push({ id: m.id, campos: m.campos });
  });
  porTipo.forEach((itens2, tipo) => posts.push({ action: "atualizarCampos", tipo, itens: itens2 }));
  if ((mudancas2.matrizes || []).length) posts.push({ action: "upsertMatrizes", matrizes: mudancas2.matrizes });
  const apagar = /* @__PURE__ */ new Map();
  (mudancas2.excluir || []).forEach((m) => {
    if (!apagar.has(m.tipo)) apagar.set(m.tipo, []);
    apagar.get(m.tipo).push(m.id);
  });
  apagar.forEach((ids4, tipo) => posts.push({ action: "excluirEventos", tipo, ids: ids4 }));
  const cad = { matriz: [], touro: [] };
  (mudancas2.excluirCadastros || []).forEach((c) => {
    if (cad[c.tipo]) cad[c.tipo].push(c.id);
  });
  if (cad.matriz.length) posts.push({ action: "excluirMatrizes", ids: cad.matriz });
  if (cad.touro.length) posts.push({ action: "excluirTouros", ids: cad.touro });
  return posts;
}
function aplicarMudancasNoEstado(estado, mudancas2) {
  const camposPorId = new Map((mudancas2.eventos || []).map((m) => [m.id, m.campos]));
  const matPorId = new Map((mudancas2.matrizes || []).map((m) => [m.id, m]));
  const apagar = new Set((mudancas2.excluir || []).map((m) => m.id));
  const cadM = new Set((mudancas2.excluirCadastros || []).filter((c) => c.tipo === "matriz").map((c) => c.id));
  const cadT = new Set((mudancas2.excluirCadastros || []).filter((c) => c.tipo === "touro").map((c) => c.id));
  return {
    ...estado,
    eventos: estado.eventos.filter((e) => !apagar.has(e.id)).map((e) => camposPorId.has(e.id) ? { ...e, ...camposPorId.get(e.id) } : e),
    matrizes: estado.matrizes.filter((m) => !cadM.has(m.id)).map((m) => matPorId.get(m.id) || m),
    ...estado.touros && cadT.size ? { touros: estado.touros.filter((t) => !cadT.has(t.id)) } : {}
  };
}
var CAMPOS_EDITAVEIS_NASCIMENTO = ["data", "matrizId", "resultadoParto", "sexo", "brincoBezerro", "pelagem", "tipoParto", "observacoes"];
function editarNascimento(estado, id, campos) {
  const nasc = estado.eventos.find((e) => e.id === id && e.tipo === "nascimento");
  if (!nasc) return { erro: "N\xE3o achei esse nascimento." };
  const novo = { ...nasc };
  CAMPOS_EDITAVEIS_NASCIMENTO.forEach((k) => {
    if (campos[k] !== void 0) novo[k] = typeof campos[k] === "string" ? campos[k].trim() : campos[k];
  });
  const mudou = CAMPOS_EDITAVEIS_NASCIMENTO.filter((k) => String(novo[k] ?? "") !== String(nasc[k] ?? ""));
  if (!mudou.length) return { erro: "Nada foi alterado." };
  const erros = [];
  const avisos = [];
  if (!novo.data) erros.push("Falta a data do nascimento.");
  if (!["Vivo", "Natimorto"].includes(novo.resultadoParto)) erros.push("Falta o resultado do parto (vivo ou natimorto).");
  if (novo.sexo && !["Macho", "F\xEAmea"].includes(novo.sexo)) erros.push("Sexo inv\xE1lido.");
  [["matrizId", "a m\xE3e"], ["sexo", "o sexo"], ["brincoBezerro", "o brinco da cria"]].forEach(([k, rot]) => {
    if (String(nasc[k] ?? "").trim() && !String(novo[k] ?? "").trim()) erros.push(`N\xE3o d\xE1 para apagar ${rot}; troque por outro valor.`);
  });
  if (novo.matrizId && !estado.matrizes.some((m) => m.id === novo.matrizId)) erros.push("A m\xE3e escolhida n\xE3o est\xE1 no cadastro.");
  const antigo = String(nasc.brincoBezerro ?? "").trim();
  const novoB = String(novo.brincoBezerro ?? "").trim();
  if (mudou.includes("brincoBezerro") && novoB) {
    const outro = estado.eventos.find((e) => e.tipo === "nascimento" && e.id !== id && mesmoBrinco(e.brincoBezerro, novoB) && e.data && novo.data && Math.abs(diasEntre(e.data, novo.data)) < 1100);
    if (outro) erros.push(`O brinco ${novoB} j\xE1 \xE9 de outra cria (nascida em ${formatarDataBR(outro.data)}).`);
  }
  const ligadoA = (e) => e.criaId === id;
  const idNov = idNovilha(id);
  const pesagens = estado.eventos.filter((e) => e.tipo === "pesagem" && ligadoA(e));
  const vendas = estado.eventos.filter((e) => e.tipo === "vendaitem" && ligadoA(e));
  const mortes = estado.eventos.filter((e) => e.tipo === "morte" && ligadoA(e));
  const desmama = antigo ? estado.eventos.filter((e) => e.tipo === "desmama" && mesmoBrinco(e.brincoBezerro, antigo) && e.data && nasc.data && e.data >= nasc.data && diasEntre(nasc.data, e.data) < 1100).sort((a, b) => a.data.localeCompare(b.data))[0] || null : null;
  const novilha = estado.matrizes.find((m) => m.id === idNov) || null;
  if (mudou.includes("resultadoParto") && novo.resultadoParto === "Natimorto" && (pesagens.length || vendas.length || mortes.length || desmama || novilha)) {
    erros.push("Esta cria j\xE1 tem pesagem, desmama, venda ou morte lan\xE7ada; n\xE3o d\xE1 para virar natimorto.");
  }
  if (mudou.includes("sexo") && (desmama || novilha)) {
    erros.push("Esta cria j\xE1 foi desmamada; trocar o sexo agora deixaria o rebanho inconsistente (a novilha \xE9 criada na desmama).");
  }
  if (erros.length) return { erro: erros.join(" "), erros };
  const eventosMud = [{ tipo: "nascimento", id, campos: Object.fromEntries(mudou.map((k) => [k, novo[k] ?? ""])) }];
  const matrizesMud = [];
  if (mudou.includes("brincoBezerro") && antigo && novoB) {
    pesagens.forEach((e) => eventosMud.push({ tipo: "pesagem", id: e.id, campos: { brinco: novoB } }));
    vendas.forEach((e) => eventosMud.push({ tipo: "vendaitem", id: e.id, campos: { brinco: novoB } }));
    mortes.forEach((e) => eventosMud.push({ tipo: "morte", id: e.id, campos: { brinco: novoB } }));
    if (desmama) eventosMud.push({ tipo: "desmama", id: desmama.id, campos: { brincoBezerro: novoB } });
    if (novilha) matrizesMud.push({ ...novilha, brinco: novoB });
  }
  if (mudou.includes("matrizId")) avisos.push("A m\xE3e foi trocada, mas a categoria e o status das vacas n\xE3o foram recalculados. Confira em Rebanho se precisar.");
  if (mudou.includes("sexo") && String(nasc.sexo ?? "").trim() && !mudou.includes("brincoBezerro")) avisos.push("O brinco da cria n\xE3o foi mudado junto com o sexo. Confira se a numera\xE7\xE3o continua certa.");
  if (!String(novo.matrizId ?? "").trim()) avisos.push("Ainda falta informar a m\xE3e.");
  if (!String(novo.sexo ?? "").trim()) avisos.push("Ainda falta informar o sexo.");
  if (!novoB) avisos.push("Ainda falta informar o brinco da cria.");
  const mudancas2 = { eventos: eventosMud, matrizes: matrizesMud };
  const novoEstado = aplicarMudancasNoEstado(estado, mudancas2);
  return { estado: novoEstado, evento: novoEstado.eventos.find((e) => e.id === id), mudancas: mudancas2, avisos };
}
function editarMorte(estado, id, campos, hoje) {
  const ev = estado.eventos.find((e) => e.id === id && e.tipo === "morte");
  if (!ev) return { erro: "N\xE3o achei essa morte." };
  if (!morteAtiva(ev)) return { erro: "Esta morte j\xE1 foi anulada." };
  const semCadastro = !ev.criaId && !ev.matrizId;
  const permitidos = ["data", "causa", "observacoes", ...semCadastro ? ["tipoAnimal", "brinco"] : []];
  const novo = { ...ev };
  permitidos.forEach((k) => {
    if (campos[k] !== void 0) novo[k] = typeof campos[k] === "string" ? campos[k].trim() : campos[k];
  });
  const mudou = permitidos.filter((k) => String(novo[k] ?? "") !== String(ev[k] ?? ""));
  if (!mudou.length) return { erro: "Nada foi alterado." };
  const erros = [];
  hoje = hoje || todayISO();
  if (!novo.data) erros.push("Falta a data da morte.");
  else if (novo.data > hoje) erros.push("A data da morte n\xE3o pode ser no futuro.");
  if (!CAUSAS_MORTE.includes(novo.causa)) erros.push("Falta a causa da morte.");
  if (semCadastro) {
    if (novo.tipoAnimal && !TIPOS_ANIMAL_MORTE.includes(novo.tipoAnimal)) erros.push("Tipo de animal inv\xE1lido.");
    if (!novo.tipoAnimal) erros.push("Escolha que animal \xE9.");
    if (mudou.includes("brinco") && String(novo.brinco ?? "").trim() && acharAnimal(estado, novo.brinco)) {
      erros.push(`O n\xFAmero ${novo.brinco} est\xE1 cadastrado. Anule esta morte e lance de novo para o animal certo.`);
    }
  } else {
    const nasc = ev.criaId ? estado.eventos.find((x) => x.id === ev.criaId) : null;
    const nascData = nasc && nasc.data || "";
    if (novo.data && nascData && novo.data < nascData) erros.push(`A data da morte \xE9 antes do nascimento do animal (${formatarDataBR(nascData)}).`);
  }
  if (erros.length) return { erro: erros.join(" "), erros };
  const eventosMud = [{ tipo: "morte", id, campos: Object.fromEntries(mudou.map((k) => [k, novo[k] ?? ""])) }];
  const matrizesMud = [];
  const matriz = ev.matrizId ? estado.matrizes.find((m) => m.id === ev.matrizId) : null;
  if (matriz && matriz.status === "Morta" && (mudou.includes("data") || mudou.includes("causa"))) {
    matrizesMud.push({ ...matriz, dataBaixa: novo.data, motivoBaixa: `Morte: ${novo.causa}` });
  }
  const mudancas2 = { eventos: eventosMud, matrizes: matrizesMud };
  const novoEstado = aplicarMudancasNoEstado(estado, mudancas2);
  return { estado: novoEstado, evento: novoEstado.eventos.find((e) => e.id === id), mudancas: mudancas2, avisos: [] };
}
function anularMorte(estado, id) {
  const ev = estado.eventos.find((e) => e.id === id && e.tipo === "morte");
  if (!ev) return { erro: "N\xE3o achei essa morte." };
  if (!morteAtiva(ev)) return { erro: "Esta morte j\xE1 foi anulada." };
  const matriz = ev.matrizId ? estado.matrizes.find((m) => m.id === ev.matrizId) : null;
  const matrizesMud = [];
  if (matriz && matriz.status === "Morta") matrizesMud.push({ ...matriz, status: ev.statusAnterior || "Vazia", dataBaixa: "", motivoBaixa: "" });
  const mudancas2 = { eventos: [{ tipo: "morte", id, campos: { anulada: "Sim" } }], matrizes: matrizesMud };
  const novoEstado = aplicarMudancasNoEstado(estado, mudancas2);
  return { estado: novoEstado, evento: novoEstado.eventos.find((e) => e.id === id), mudancas: mudancas2, avisos: [] };
}
var listaBrincos = (arr) => arr.slice().sort((a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true })).join(", ");
function relatorioPrevisaoParto(matrizes, eventos, hoje) {
  hoje = hoje || todayISO();
  const cheias = linhasPrevisao(matrizes, eventos, "Cheia", hoje, "");
  const toquesDe = ultimosToques(eventos);
  const atrasadas = cheias.filter((l) => l.dias !== null && l.dias < 0);
  const futuras = cheias.filter((l) => l.dias !== null && l.dias >= 0);
  const semPrev = cheias.filter((l) => l.dias === null);
  const porMes = /* @__PURE__ */ new Map();
  futuras.forEach((l) => {
    const k = l.previsao.slice(0, 7);
    if (!porMes.has(k)) porMes.set(k, []);
    porMes.get(k).push(l.matriz.brinco);
  });
  const linhasMes = [];
  if (atrasadas.length) linhasMes.push({ periodo: "Atrasadas", qtd: atrasadas.length, brincos: listaBrincos(atrasadas.map((l) => l.matriz.brinco)) });
  [...porMes.keys()].sort().forEach((k) => linhasMes.push({ periodo: mesCurto(k), qtd: porMes.get(k).length, brincos: listaBrincos(porMes.get(k)) }));
  if (semPrev.length) linhasMes.push({ periodo: "Sem previs\xE3o", qtd: semPrev.length, brincos: listaBrincos(semPrev.map((l) => l.matriz.brinco)) });
  const prox30 = futuras.filter((l) => l.dias <= 30).length;
  return {
    titulo: "Previs\xE3o de parto",
    resumo: [
      { rotulo: "Cheias", valor: cheias.length },
      { rotulo: "Atrasadas", valor: atrasadas.length },
      { rotulo: "Pr\xF3ximos 30 dias", valor: prox30 },
      { rotulo: "Sem previs\xE3o calculada", valor: semPrev.length }
    ],
    secoes: [
      {
        titulo: "Partos previstos por m\xEAs",
        nota: `C\xE1lculo: toque menos os dias de gesta\xE7\xE3o (DG) mais ${PERIODO_GESTACAO_DIAS} dias; sem DG, a IATF mais recente mais ${PERIODO_GESTACAO_DIAS}. "Atrasadas" s\xE3o as que j\xE1 passaram da data: confira se pariram.`,
        colunas: [{ k: "periodo", label: "Per\xEDodo" }, { k: "qtd", label: "Vacas", align: "right", mono: true }, { k: "brincos", label: "Brincos", mono: true }],
        linhas: linhasMes
      },
      {
        titulo: "Vaca por vaca",
        colunas: [
          { k: "brinco", label: "Brinco", mono: true },
          { k: "categoria", label: "Categoria" },
          { k: "dataToque", label: "Data do toque", mono: true },
          { k: "toque", label: "Resultado do toque" },
          { k: "previsao", label: "Previs\xE3o", mono: true },
          { k: "dias", label: "Dias", align: "right", mono: true }
        ],
        linhas: cheias.map((l) => {
          const t = toquesDe.get(l.matriz.id);
          return {
            brinco: l.matriz.brinco,
            categoria: [l.matriz.categoria, l.matriz.raca].filter(Boolean).join(" \xB7 "),
            dataToque: t ? formatarDataBR(t.data) : "\u2014",
            toque: t ? resultadoToqueDg(t) : "\u2014",
            previsao: l.previsao ? formatarDataBR(l.previsao) : "\u2014",
            dias: l.dias === null ? "\u2014" : l.dias
          };
        })
      }
    ]
  };
}
function relatorioNascimentos(matrizes, eventos, touros, ano) {
  const nascs = filtrarPorAno(eventos, ano).filter((e) => e.tipo === "nascimento");
  const mapa = mapaBrincos(matrizes);
  const vivos = nascs.filter((n) => n.resultadoParto !== "Natimorto");
  const machos = vivos.filter((n) => n.sexo === "Macho").length;
  const femeas = vivos.filter((n) => n.sexo === "F\xEAmea").length;
  const semSexo = vivos.length - machos - femeas;
  const natimortos = nascs.length - vivos.length;
  const contar = (lista5) => {
    const v = lista5.filter((n) => n.resultadoParto !== "Natimorto");
    return {
      machos: v.filter((n) => n.sexo === "Macho").length,
      femeas: v.filter((n) => n.sexo === "F\xEAmea").length,
      semSexo: v.filter((n) => n.sexo !== "Macho" && n.sexo !== "F\xEAmea").length,
      natimortos: lista5.length - v.length,
      total: lista5.length
    };
  };
  const meses3 = /* @__PURE__ */ new Map();
  nascs.forEach((n) => {
    const k = (n.data || "").slice(0, 7) || "sem-data";
    if (!meses3.has(k)) meses3.set(k, []);
    meses3.get(k).push(n);
  });
  const linhasMes = [...meses3.keys()].sort().map((k) => ({ periodo: k === "sem-data" ? "Sem data" : mesCurto(k), ...contar(meses3.get(k)) }));
  if (linhasMes.length) linhasMes.push({ periodo: "Total", ...contar(nascs) });
  const pais = /* @__PURE__ */ new Map();
  nascs.forEach((n) => {
    const nome = origemDaCria(n, eventos, touros).rotulo;
    if (!pais.has(nome)) pais.set(nome, []);
    pais.get(nome).push(n);
  });
  const linhasPai = [...pais.entries()].sort((a, b) => b[1].length - a[1].length).map(([nome, lista5]) => ({ pai: nome, ...contar(lista5) }));
  const colSexo = [
    { k: "machos", label: "Machos", align: "right", mono: true },
    { k: "femeas", label: "F\xEAmeas", align: "right", mono: true },
    { k: "semSexo", label: "Sem sexo", align: "right", mono: true },
    { k: "natimortos", label: "Natim.", align: "right", mono: true },
    { k: "total", label: "Total", align: "right", mono: true }
  ];
  const pct4 = (x, base) => base ? `${Math.round(x / base * 100)}%` : "\u2014";
  return {
    titulo: `Nascimentos por sexo \xB7 ${rotuloAno(ano)}`,
    resumo: [
      { rotulo: "Nascimentos", valor: nascs.length },
      { rotulo: "Machos", valor: `${machos} (${pct4(machos, machos + femeas)})` },
      { rotulo: "F\xEAmeas", valor: `${femeas} (${pct4(femeas, machos + femeas)})` },
      { rotulo: "Natimortos", valor: natimortos },
      { rotulo: "Vivos sem sexo anotado", valor: semSexo }
    ],
    secoes: [
      { titulo: "Por m\xEAs", colunas: [{ k: "periodo", label: "M\xEAs" }, ...colSexo], linhas: linhasMes },
      {
        titulo: "Por origem e pai (IATF ou monta)",
        nota: "O pai sai do cruzamento do parto com o IATF da m\xE3e (de 250 a 320 dias antes). Sem IATF compat\xEDvel, a cria \xE9 de monta natural.",
        colunas: [{ k: "pai", label: "Origem / pai" }, ...colSexo],
        linhas: linhasPai
      },
      {
        titulo: "Lan\xE7amentos",
        colunas: [
          { k: "data", label: "Data", mono: true },
          { k: "mae", label: "M\xE3e", mono: true },
          { k: "cria", label: "Cria", mono: true },
          { k: "sexo", label: "Sexo" },
          { k: "resultado", label: "Resultado" }
        ],
        linhas: [...nascs].sort((a, b) => (b.data || "").localeCompare(a.data || "")).map((n) => ({
          data: formatarDataBR(n.data),
          mae: mapa[n.matrizId] || "\u2014",
          cria: n.brincoBezerro || "\u2014",
          sexo: n.sexo || "\u2014",
          resultado: n.resultadoParto || ""
        }))
      }
    ]
  };
}
function gestacoesDe(matrizId, eventos) {
  const diags = eventos.filter((e) => e.tipo === "diagnostico" && e.matrizId === matrizId && e.resultado === "Prenhe" && e.data).sort((a, b) => a.data.localeCompare(b.data));
  const partos = eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === matrizId && e.data).map((e) => e.data).sort();
  const iatfs = eventos.filter((e) => e.tipo === "iatf" && e.matrizId === matrizId && e.data).map((e) => e.data).sort();
  const grupos = [];
  diags.forEach((d) => {
    const g = grupos[grupos.length - 1];
    const mesmaGestacao = g && diasEntre(g.ultima, d.data) <= 150 && !partos.some((p) => p > g.ultima && p <= d.data);
    if (mesmaGestacao) {
      g.diags.push(d);
      g.ultima = d.data;
    } else grupos.push({ diags: [d], primeira: d.data, ultima: d.data });
  });
  return grupos.map((g) => {
    const comDG = [...g.diags].reverse().find((d) => d.dg !== "" && d.dg !== null && d.dg !== void 0 && !isNaN(parseInt(d.dg, 10)));
    let concepcao = null;
    if (comDG) concepcao = addDias(comDG.data, -parseInt(comDG.dg, 10));
    else {
      const candidatas = iatfs.filter((i) => i <= g.primeira && diasEntre(i, g.primeira) <= 90);
      if (candidatas.length) concepcao = candidatas[candidatas.length - 1];
    }
    const partoAnterior = concepcao ? [...partos].reverse().find((p) => p < concepcao) : null;
    const diasAbertos = concepcao && partoAnterior ? diasEntre(partoAnterior, concepcao) : null;
    return { primeira: g.primeira, concepcao, partoAnterior: partoAnterior || null, diasAbertos: diasAbertos !== null && diasAbertos > 0 && diasAbertos < 700 ? diasAbertos : null };
  });
}
function mediaOuNull(nums) {
  const v = nums.filter((n) => n !== null && n !== void 0 && !isNaN(n));
  return v.length ? Math.round(v.reduce((s2, n) => s2 + n, 0) / v.length) : null;
}
function relatorioMelhoresVacas(matrizes, eventos, ano) {
  const noPeriodo = (d) => ano === "todos" || anoDe(d) === ano;
  const linhas = matrizes.map((m) => {
    const servicos = eventos.filter((e) => e.tipo === "iatf" && e.matrizId === m.id && noPeriodo(e.data)).length;
    const gest = gestacoesDe(m.id, eventos).filter((g) => noPeriodo(g.primeira));
    const partos = eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === m.id && noPeriodo(e.data)).length;
    const datasPartos = eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === m.id && e.data).map((e) => e.data).sort();
    const intervalos = [];
    for (let i = 1; i < datasPartos.length; i++) {
      const d = diasEntre(datasPartos[i - 1], datasPartos[i]);
      if (d > 200 && d < 900) intervalos.push(d);
    }
    const prenhezes = gest.length;
    return {
      m,
      servicos,
      prenhezes,
      partos,
      taxa: servicos ? Math.min(100, Math.round(prenhezes / servicos * 100)) : null,
      diasAbertos: mediaOuNull(gest.map((g) => g.diasAbertos)),
      ipp: mediaOuNull(intervalos)
    };
  }).filter((l) => l.servicos > 0 || l.prenhezes > 0);
  linhas.sort((a, b) => b.prenhezes - a.prenhezes || (b.taxa ?? -1) - (a.taxa ?? -1) || (a.diasAbertos ?? 9999) - (b.diasAbertos ?? 9999) || String(a.m.brinco).localeCompare(String(b.m.brinco), "pt-BR", { numeric: true }));
  const colunas2 = [
    { k: "pos", label: "Posi\xE7\xE3o", align: "right", mono: true },
    { k: "brinco", label: "Brinco", mono: true },
    { k: "servicos", label: "IATF", align: "right", mono: true },
    { k: "prenhezes", label: "Prenhez", align: "right", mono: true },
    { k: "taxa", label: "Taxa", align: "right", mono: true },
    { k: "diasAbertos", label: "Dias abertos", align: "right", mono: true },
    { k: "ipp", label: "Interv. partos", align: "right", mono: true },
    { k: "partos", label: "Partos", align: "right", mono: true }
  ];
  const fmt = (l, i) => ({
    pos: i + 1,
    brinco: l.m.brinco,
    servicos: l.servicos,
    prenhezes: l.prenhezes,
    taxa: l.taxa === null ? "\u2014" : `${l.taxa}%`,
    diasAbertos: l.diasAbertos === null ? "\u2014" : l.diasAbertos,
    ipp: l.ipp === null ? "\u2014" : l.ipp,
    partos: l.partos
  });
  const comPrenhez = linhas.filter((l) => l.prenhezes > 0);
  const observar = linhas.filter((l) => l.servicos >= 2 && l.prenhezes === 0);
  return {
    titulo: `Melhores vacas em prenhez \xB7 ${rotuloAno(ano)}`,
    resumo: [
      { rotulo: "Vacas com IATF ou toque no per\xEDodo", valor: linhas.length },
      { rotulo: "Com prenhez confirmada", valor: comPrenhez.length },
      { rotulo: "Para observar (2+ IATF, sem prenhez)", valor: observar.length }
    ],
    secoes: [
      {
        titulo: "Ranking",
        nota: 'Ordem: mais prenhezes, depois melhor taxa (prenhez por IATF), depois menos dias abertos (do parto at\xE9 a concep\xE7\xE3o). "Interv. partos" usa todo o hist\xF3rico lan\xE7ado. Tra\xE7o (\u2014) = faltou informa\xE7\xE3o para calcular.',
        colunas: colunas2,
        linhas: comPrenhez.slice(0, 25).map(fmt)
      },
      {
        titulo: "Para observar",
        nota: "Duas ou mais IATF no per\xEDodo e nenhuma prenhez confirmada. Vale rever com o veterin\xE1rio.",
        colunas: colunas2.filter((c) => ["pos", "brinco", "servicos", "prenhezes", "partos"].includes(c.k)),
        linhas: observar.map(fmt)
      }
    ]
  };
}
function relatorioIATF(matrizes, eventos, touros, ano) {
  const todas = eventos.filter((e) => e.tipo === "iatf" && e.data);
  const doAno = filtrarPorAno(todas, ano);
  const resultadoDe = (iatf) => {
    const proximas = todas.filter((x) => x.matrizId === iatf.matrizId && x.data > iatf.data).map((x) => x.data).sort();
    const limite = proximas.length ? proximas[0] : addDias(iatf.data, 150);
    const diags = eventos.filter((e) => e.tipo === "diagnostico" && e.matrizId === iatf.matrizId && e.data > iatf.data && e.data <= limite).sort((a, b) => a.data.localeCompare(b.data));
    if (diags.some((d) => d.resultado === "Prenhe")) return "Prenhe";
    if (diags.length) return "Vazia";
    return "Sem diagn\xF3stico";
  };
  const itens2 = doAno.map((e) => ({ e, r: resultadoDe(e) }));
  const contar = (lista5) => {
    const prenhes = lista5.filter((x) => x.r === "Prenhe").length;
    const vazias = lista5.filter((x) => x.r === "Vazia").length;
    const sem = lista5.length - prenhes - vazias;
    return { total: lista5.length, prenhes, vazias, sem, taxa: prenhes + vazias ? `${Math.round(prenhes / (prenhes + vazias) * 100)}%` : "\u2014" };
  };
  const agrupar = (chaveFn) => {
    const mapa = /* @__PURE__ */ new Map();
    itens2.forEach((x) => {
      const k = chaveFn(x.e);
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(x);
    });
    return mapa;
  };
  const cols = [
    { k: "total", label: "IATF", align: "right", mono: true },
    { k: "prenhes", label: "Prenhes", align: "right", mono: true },
    { k: "vazias", label: "Vazias", align: "right", mono: true },
    { k: "sem", label: "Sem diag.", align: "right", mono: true },
    { k: "taxa", label: "Taxa", align: "right", mono: true }
  ];
  const porData = agrupar((e) => e.data);
  const porTent = agrupar((e) => e.numeroServico || "N\xE3o informada");
  const porTouro = agrupar((e) => nomeTouroEvento(e, touros) || "Touro/s\xEAmen n\xE3o informado");
  const porTipo = agrupar((e) => e.tipoServico || "IATF");
  const total = contar(itens2);
  const custo = doAno.reduce((s2, e) => s2 + (parseFloat(e.custo) || 0), 0);
  return {
    titulo: `IATF \xB7 ${rotuloAno(ano)}`,
    resumo: [
      { rotulo: "IATF / coberturas", valor: total.total },
      { rotulo: "Prenhes", valor: total.prenhes },
      { rotulo: "Vazias", valor: total.vazias },
      { rotulo: "Sem diagn\xF3stico ainda", valor: total.sem },
      { rotulo: "Taxa de prenhez (diagnosticadas)", valor: total.taxa },
      ...custo > 0 ? [{ rotulo: "Custo lan\xE7ado (R$)", valor: custo.toFixed(2) }] : []
    ],
    secoes: [
      {
        titulo: "Por data (lote de IATF)",
        nota: "Resultado = o que o toque seguinte registrou para aquela vaca (at\xE9 a pr\xF3xima IATF dela, no m\xE1ximo 150 dias).",
        colunas: [{ k: "chave", label: "Data", mono: true }, ...cols],
        linhas: [...porData.keys()].sort().map((k) => ({ chave: formatarDataBR(k), ...contar(porData.get(k)) }))
      },
      { titulo: "Por tentativa", colunas: [{ k: "chave", label: "Tentativa" }, ...cols], linhas: [...porTent.keys()].sort().map((k) => ({ chave: k, ...contar(porTent.get(k)) })) },
      { titulo: "Por touro / s\xEAmen", colunas: [{ k: "chave", label: "Touro / s\xEAmen" }, ...cols], linhas: [...porTouro.keys()].sort().map((k) => ({ chave: k, ...contar(porTouro.get(k)) })) },
      { titulo: "Por tipo de servi\xE7o", colunas: [{ k: "chave", label: "Tipo" }, ...cols], linhas: [...porTipo.keys()].sort().map((k) => ({ chave: k, ...contar(porTipo.get(k)) })) }
    ]
  };
}
function relatorioSituacaoVacas(todasMatrizes, eventos, hoje) {
  hoje = hoje || todayISO();
  const matrizes = todasMatrizes.filter(noPlantel);
  const brincosDe = (arr) => listaBrincos(arr.map((m) => m.brinco));
  const contarPor = (campo2, vazioRotulo) => {
    const mapa = /* @__PURE__ */ new Map();
    matrizes.forEach((m) => {
      const k = m[campo2] || vazioRotulo;
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(m);
    });
    return [...mapa.entries()].sort((a, b) => b[1].length - a[1].length).map(([k, lista5]) => ({
      chave: k,
      total: lista5.length,
      cheias: lista5.filter((m) => m.status === "Cheia").length,
      vazias: lista5.filter((m) => m.status === "Vazia").length,
      descarte: lista5.filter((m) => m.status === "Descarte").length
    }));
  };
  const cols = [
    { k: "total", label: "Total", align: "right", mono: true },
    { k: "cheias", label: "Cheias", align: "right", mono: true },
    { k: "vazias", label: "Vazias", align: "right", mono: true },
    { k: "descarte", label: "Descarte", align: "right", mono: true }
  ];
  const cheias = matrizes.filter((m) => m.status === "Cheia");
  const vazias = matrizes.filter((m) => m.status === "Vazia");
  const descarte = matrizes.filter((m) => m.status === "Descarte");
  const prev = (m) => previsaoPartoInfo(m.id, eventos);
  const cheiasEmDia = cheias.filter((m) => {
    const p = prev(m);
    return p && p.data && diasEntre(hoje, p.data) >= 0;
  });
  const cheiasAtrasadas = cheias.filter((m) => {
    const p = prev(m);
    return p && p.data && diasEntre(hoje, p.data) < 0;
  });
  const cheiasSemPrev = cheias.filter((m) => {
    const p = prev(m);
    return !p || !p.data;
  });
  const diasDesdeParto = (m) => {
    const u = ultimoPartoDe(m.id, eventos);
    return u ? diasEntre(u, hoje) : null;
  };
  const vaziasRecentes = vazias.filter((m) => {
    const d = diasDesdeParto(m);
    return d !== null && d <= 60;
  });
  const vaziasACobrir = vazias.filter((m) => {
    const d = diasDesdeParto(m);
    return d !== null && d > 60;
  });
  const vaziasSemParto = vazias.filter((m) => diasDesdeParto(m) === null);
  const semHistorico = matrizes.filter((m) => m.status !== "Descarte" && !eventos.some((e) => (e.tipo === "iatf" || e.tipo === "diagnostico") && e.matrizId === m.id));
  const bucket = (rotulo, arr) => ({ situacao: rotulo, qtd: arr.length, brincos: brincosDe(arr) });
  return {
    titulo: "Situa\xE7\xE3o das vacas \xB7 hoje",
    resumo: [
      { rotulo: "Matrizes", valor: matrizes.length },
      { rotulo: "Cheias", valor: cheias.length },
      { rotulo: "Vazias", valor: vazias.length },
      { rotulo: "Descarte", valor: descarte.length },
      { rotulo: "Sem IATF nem toque lan\xE7ados", valor: semHistorico.length }
    ],
    secoes: [
      {
        titulo: "Situa\xE7\xE3o reprodutiva",
        nota: 'Vazia "a cobrir" = mais de 60 dias desde o \xFAltimo parto lan\xE7ado. Vazia sem parto lan\xE7ado = a vaca n\xE3o tem nascimento registrado no sistema.',
        colunas: [{ k: "situacao", label: "Situa\xE7\xE3o" }, { k: "qtd", label: "Vacas", align: "right", mono: true }, { k: "brincos", label: "Brincos", mono: true }],
        linhas: [
          bucket("Cheia, parto no prazo", cheiasEmDia),
          bucket("Cheia, parto atrasado (conferir)", cheiasAtrasadas),
          bucket("Cheia, sem previs\xE3o calculada", cheiasSemPrev),
          bucket("Vazia, parto recente (at\xE9 60 dias)", vaziasRecentes),
          bucket("Vazia, a cobrir (mais de 60 dias do parto)", vaziasACobrir),
          bucket("Vazia, sem parto lan\xE7ado", vaziasSemParto),
          bucket("Descarte", descarte)
        ]
      },
      { titulo: "Por categoria", colunas: [{ k: "chave", label: "Categoria" }, ...cols], linhas: contarPor("categoria", "Sem categoria") },
      { titulo: "Por ra\xE7a", colunas: [{ k: "chave", label: "Ra\xE7a" }, ...cols], linhas: contarPor("raca", "Ra\xE7a n\xE3o informada") },
      { titulo: "Por lote", colunas: [{ k: "chave", label: "Lote" }, ...cols], linhas: contarPor("lote", "Sem lote") }
    ]
  };
}
var idadeTxt = (dias) => dias === null || dias === void 0 ? "\u2014" : dias < 60 ? `${dias} d` : `${arred(dias / 30.4, 1)} m`;
var kg1 = (n) => n === null || n === void 0 ? "\u2014" : String(arred(n, 1));
var gmdTxt = (g) => g === null || g === void 0 ? "\u2014" : `${arred(g, 2)}`;
function relatorioCrias(estado, cfg, ano, hoje) {
  hoje = hoje || todayISO();
  const crias = listarCrias(estado, hoje).filter((c) => ano === "todos" || anoDe(c.nascData) === ano);
  const sit = ["mamando", "desmamado", "novilha", "matriz", "vendido", "morto"];
  const linhasSit = ["Macho", "F\xEAmea", ""].map((sx) => {
    const l = crias.filter((c) => (c.sexo || "") === sx);
    const o = { sexo: sx || "Sem sexo", total: l.length };
    sit.forEach((k) => {
      o[k] = l.filter((c) => c.situacao === k).length;
    });
    return o;
  }).filter((o) => o.total > 0);
  if (linhasSit.length) {
    const t = { sexo: "Total", total: crias.length };
    sit.forEach((k) => {
      t[k] = crias.filter((c) => c.situacao === k).length;
    });
    linhasSit.push(t);
  }
  const faixas = [["0 a 90 dias", 0, 90], ["91 a 180 dias", 91, 180], ["181 a 270 dias", 181, 270], ["271 a 365 dias", 271, 365], ["mais de 365 dias", 366, 99999]];
  const ativas = crias.filter((c) => c.ativa && c.pesoAtual !== null && c.idadeDias !== null);
  const linhasFaixa = faixas.map(([rot, a, b]) => {
    const l = ativas.filter((c) => c.idadeDias >= a && c.idadeDias <= b);
    const med = (sx) => {
      const x = l.filter((c) => c.sexo === sx);
      return x.length ? `${kg1(x.reduce((s2, c) => s2 + c.pesoAtual, 0) / x.length)} (${x.length})` : "\u2014";
    };
    return { faixa: rot, machos: med("Macho"), femeas: med("F\xEAmea") };
  });
  const an = analiseMachos(listarCrias(estado, hoje), cfg);
  const nov = listarNovilhas(estado, cfg, hoje);
  const comPeso = crias.filter((c) => c.ativa && c.pesoAtual !== null).length;
  return {
    titulo: `Crias e pesos \xB7 ${rotuloAno(ano)}`,
    resumo: [
      { rotulo: "Crias vivas (nascimentos)", valor: crias.length },
      { rotulo: "Ainda no rebanho", valor: crias.filter((c) => c.ativa).length },
      { rotulo: "Com pelo menos uma pesagem", valor: comPeso },
      { rotulo: an.cfg.metaPesoMacho ? `Machos a partir de ${an.cfg.metaPesoMacho} kg` : "Machos no peso alvo", valor: an.cfg.metaPesoMacho ? an.prontos : "meta n\xE3o definida" },
      { rotulo: `Novilhas a partir de ${an.cfg.pesoMatriz} kg`, valor: nov.filter((n) => n.apta).length }
    ],
    secoes: [
      {
        titulo: "Situa\xE7\xE3o das crias",
        colunas: [
          { k: "sexo", label: "Sexo" },
          { k: "mamando", label: "Mamando", align: "right", mono: true },
          { k: "desmamado", label: "Desmam.", align: "right", mono: true },
          { k: "novilha", label: "Novilhas", align: "right", mono: true },
          { k: "matriz", label: "Matriz", align: "right", mono: true },
          { k: "vendido", label: "Vendidas", align: "right", mono: true },
          { k: "morto", label: "Mortas", align: "right", mono: true },
          { k: "total", label: "Total", align: "right", mono: true }
        ],
        linhas: linhasSit
      },
      {
        titulo: "Peso m\xE9dio por idade (\xFAltimo peso de cada cria no rebanho)",
        nota: "Em cada c\xE9lula: peso m\xE9dio em kg e, entre par\xEAnteses, quantos animais pesados entram na m\xE9dia.",
        colunas: [{ k: "faixa", label: "Idade" }, { k: "machos", label: "Machos", align: "right", mono: true }, { k: "femeas", label: "F\xEAmeas", align: "right", mono: true }],
        linhas: linhasFaixa
      },
      {
        titulo: "Machos para venda",
        nota: an.cfg.metaPesoMacho ? `Peso alvo ${an.cfg.metaPesoMacho} kg${an.cfg.metaQtdMacho ? ` \xB7 quantidade alvo ${an.cfg.metaQtdMacho}` : ""}. "Dias" \xE9 uma proje\xE7\xE3o pelo ganho di\xE1rio recente.` : "Defina o peso alvo em Crias > Para vender.",
        colunas: [
          { k: "brinco", label: "Brinco", mono: true },
          { k: "idade", label: "Idade", align: "right", mono: true },
          { k: "peso", label: "Peso (kg)", align: "right", mono: true },
          { k: "gmd", label: "kg/dia", align: "right", mono: true },
          { k: "dias", label: "Dias p/ alvo", align: "right", mono: true },
          { k: "mae", label: "M\xE3e", mono: true }
        ],
        linhas: an.linhas.map((l) => ({
          brinco: l.cria.brinco || "\u2014",
          idade: idadeTxt(l.cria.idadeDias),
          peso: kg1(l.cria.pesoAtual),
          gmd: gmdTxt(l.cria.gmd),
          dias: l.pronto ? "pronto" : l.dias === null ? "\u2014" : l.dias,
          mae: l.cria.maeBrinco || "\u2014"
        }))
      },
      {
        titulo: "Novilhas em recria",
        nota: `A partir de ${an.cfg.pesoMatriz} kg a novilha est\xE1 apta a virar matriz.`,
        colunas: [
          { k: "brinco", label: "Brinco", mono: true },
          { k: "idade", label: "Idade", align: "right", mono: true },
          { k: "peso", label: "Peso (kg)", align: "right", mono: true },
          { k: "gmd", label: "kg/dia", align: "right", mono: true },
          { k: "apta", label: "Situa\xE7\xE3o" },
          { k: "destino", label: "Destino" }
        ],
        linhas: nov.map((n) => ({
          brinco: n.brinco,
          idade: idadeTxt(n.idadeDias),
          peso: kg1(n.pesoAtual),
          gmd: gmdTxt(n.gmd),
          apta: n.pesoAtual === null ? "sem peso" : n.apta ? "apta" : `faltam ${n.faltam} kg`,
          destino: n.destino
        }))
      }
    ]
  };
}
function relatorioVendas(estado, ano) {
  const vendas = listarVendas(estado).filter((v) => ano === "todos" || anoDe(v.venda.data) === ano);
  const todosItens = vendas.flatMap((v) => v.itens);
  const kgItens = todosItens.reduce((s2, i) => s2 + (numPeso(i.peso) || 0), 0);
  const receita = vendas.reduce((s2, v) => s2 + (parseFloat(v.venda.valorTotal) || 0), 0);
  const kgVendas = vendas.reduce((s2, v) => s2 + (parseFloat(v.venda.pesoTotal) || 0), 0);
  const agrupar = (chaveFn) => {
    const mapa = /* @__PURE__ */ new Map();
    todosItens.forEach((i) => {
      const k = chaveFn(i) || "N\xE3o informado";
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(i);
    });
    return [...mapa.entries()].map(([k, l]) => ({
      chave: k,
      qtd: l.length,
      kg: kg1(l.reduce((s2, i) => s2 + (numPeso(i.peso) || 0), 0)),
      valor: arred(l.reduce((s2, i) => s2 + (parseFloat(i.valor) || 0), 0), 2).toFixed(2)
    }));
  };
  const colAgr = [{ k: "qtd", label: "Animais", align: "right", mono: true }, { k: "kg", label: "Kg", align: "right", mono: true }, { k: "valor", label: "Valor (R$)", align: "right", mono: true }];
  return {
    titulo: `Vendas por peso \xB7 ${rotuloAno(ano)}`,
    resumo: [
      { rotulo: "Vendas", valor: vendas.length },
      { rotulo: "Animais vendidos (com n\xFAmero)", valor: todosItens.length },
      { rotulo: "Peso vendido (kg)", valor: kg1(kgVendas || kgItens) },
      { rotulo: "Receita (R$)", valor: receita.toFixed(2) },
      { rotulo: "Valor m\xE9dio do kg (R$)", valor: kgVendas ? (receita / kgVendas).toFixed(2) : "\u2014" }
    ],
    secoes: [
      { titulo: "Por tipo de animal", colunas: [{ k: "chave", label: "Tipo" }, ...colAgr], linhas: agrupar((i) => i.tipoAnimal).sort((a, b) => b.qtd - a.qtd) },
      { titulo: "Por comprador", colunas: [{ k: "chave", label: "Comprador" }, ...colAgr], linhas: agrupar((i) => i.comprador).sort((a, b) => b.qtd - a.qtd) },
      {
        titulo: "Vendas",
        colunas: [
          { k: "data", label: "Data", mono: true },
          { k: "comprador", label: "Comprador" },
          { k: "qtd", label: "Animais", align: "right", mono: true },
          { k: "kg", label: "Kg", align: "right", mono: true },
          { k: "vkg", label: "R$/kg", align: "right", mono: true },
          { k: "total", label: "Total (R$)", align: "right", mono: true }
        ],
        linhas: vendas.map(({ venda: v, itens: itens2 }) => ({
          data: formatarDataBR(v.data),
          comprador: v.comprador || "\u2014",
          qtd: v.qtd || itens2.length || "\u2014",
          kg: v.pesoTotal ? kg1(parseFloat(v.pesoTotal)) : "\u2014",
          vkg: v.valorKg ? Number(v.valorKg).toFixed(2) : "\u2014",
          total: v.valorTotal ? Number(v.valorTotal).toFixed(2) : "\u2014"
        }))
      }
    ]
  };
}
function relatorioMortes(estado, ano) {
  const { eventos } = estado;
  const noAno = (d) => ano === "todos" || anoDe(d) === ano;
  const mortes = listarMortes(estado).filter((x) => x.ativa && noAno(x.e.data));
  const grupo = (e) => ["Cria", "Novilha", "Matriz"].includes(e.tipoAnimal) ? e.tipoAnimal : "Outros";
  const nascs = eventos.filter((e) => e.tipo === "nascimento" && noAno(e.data));
  const vivos = nascs.filter((e) => e.resultadoParto !== "Natimorto").length;
  const criasMortas = mortes.filter((x) => grupo(x.e) === "Cria").length;
  const contar = (lista5) => ({
    total: lista5.length,
    crias: lista5.filter((x) => grupo(x.e) === "Cria").length,
    novilhas: lista5.filter((x) => grupo(x.e) === "Novilha").length,
    matrizes: lista5.filter((x) => grupo(x.e) === "Matriz").length,
    outros: lista5.filter((x) => grupo(x.e) === "Outros").length
  });
  const colGrupo = [
    { k: "total", label: "Total", align: "right", mono: true },
    { k: "crias", label: "Crias", align: "right", mono: true },
    { k: "novilhas", label: "Novilhas", align: "right", mono: true },
    { k: "matrizes", label: "Matrizes", align: "right", mono: true },
    { k: "outros", label: "Outros", align: "right", mono: true }
  ];
  const agrupar = (chaveFn) => {
    const mapa = /* @__PURE__ */ new Map();
    mortes.forEach((x) => {
      const k = chaveFn(x) || "N\xE3o informado";
      if (!mapa.has(k)) mapa.set(k, []);
      mapa.get(k).push(x);
    });
    return mapa;
  };
  const comTotal = (mapa, ordenar) => {
    const linhas = [...mapa.entries()].map(([k, l]) => ({ chave: k, ...contar(l) }));
    linhas.sort(ordenar || ((a, b) => b.total - a.total || String(a.chave).localeCompare(String(b.chave), "pt-BR")));
    if (linhas.length) linhas.push({ chave: "Total", ...contar(mortes) });
    return linhas;
  };
  const porCausa = agrupar((x) => x.e.causa);
  const topCausa = [...porCausa.entries()].sort((a, b) => b[1].length - a[1].length)[0];
  const pct4 = criasMortas && vivos ? `${Math.round(criasMortas / vivos * 100)}% (${criasMortas} de ${vivos})` : vivos ? `0% (0 de ${vivos})` : "\u2014";
  return {
    titulo: `Mortalidade \xB7 ${rotuloAno(ano)}`,
    resumo: [
      { rotulo: "Mortes lan\xE7adas", valor: mortes.length },
      { rotulo: "Crias", valor: criasMortas },
      { rotulo: "Novilhas e matrizes", valor: mortes.filter((x) => ["Novilha", "Matriz"].includes(grupo(x.e))).length },
      { rotulo: "Outros animais", valor: mortes.filter((x) => grupo(x.e) === "Outros").length },
      { rotulo: "Crias mortas / nascidas vivas", valor: pct4 },
      { rotulo: "Natimortos (lan\xE7ados no nascimento)", valor: nascs.length - vivos },
      { rotulo: "Causa mais frequente", valor: topCausa ? `${topCausa[0]} (${topCausa[1].length})` : "\u2014" }
    ],
    secoes: [
      {
        titulo: "Por causa",
        nota: "Conta s\xF3 as mortes lan\xE7adas na aba Morte (anuladas n\xE3o entram). Natimortos ficam no lan\xE7amento de nascimento.",
        colunas: [{ k: "chave", label: "Causa" }, ...colGrupo],
        linhas: comTotal(porCausa)
      },
      {
        titulo: "Por tipo de animal",
        colunas: [{ k: "chave", label: "Animal" }, { k: "total", label: "Mortes", align: "right", mono: true }],
        linhas: [...agrupar((x) => x.e.tipoAnimal).entries()].map(([k, l]) => ({ chave: k, total: l.length })).sort((a, b) => b.total - a.total)
      },
      {
        titulo: "Por m\xEAs",
        colunas: [{ k: "chave", label: "M\xEAs" }, ...colGrupo],
        linhas: (() => {
          const mapa = agrupar((x) => (x.e.data || "").slice(0, 7) || "sem-data");
          const linhas = [...mapa.keys()].sort().map((k) => ({ chave: k === "sem-data" ? "Sem data" : mesCurto(k), ...contar(mapa.get(k)) }));
          if (linhas.length) linhas.push({ chave: "Total", ...contar(mortes) });
          return linhas;
        })()
      },
      {
        titulo: "Por lote",
        nota: 'Para cria, vale o lote da m\xE3e. Animal sem cadastro aparece como "Sem cadastro".',
        colunas: [{ k: "chave", label: "Lote" }, ...colGrupo],
        linhas: comTotal(agrupar((x) => x.lote))
      },
      {
        titulo: "Lan\xE7amentos",
        colunas: [
          { k: "data", label: "Data", mono: true },
          { k: "animal", label: "Animal" },
          { k: "causa", label: "Causa" },
          { k: "lote", label: "Lote" },
          { k: "mae", label: "M\xE3e", mono: true },
          { k: "obs", label: "Observa\xE7\xE3o" }
        ],
        linhas: mortes.map((x) => ({
          data: formatarDataBR(x.e.data),
          animal: x.animal,
          causa: x.e.causa || "\u2014",
          lote: x.lote,
          mae: x.mae || "\u2014",
          obs: x.e.observacoes || ""
        }))
      }
    ]
  };
}
function montarRelatorio(id, { matrizes, touros, eventos, config }, ano, hoje) {
  if (id === "crias") return relatorioCrias({ matrizes, touros, eventos }, config, ano, hoje);
  if (id === "vendas") return relatorioVendas({ matrizes, touros, eventos }, ano);
  if (id === "mortes") return relatorioMortes({ matrizes, touros, eventos }, ano);
  if (id === "previsao") return relatorioPrevisaoParto(matrizes, eventos, hoje);
  if (id === "nascimentos") return relatorioNascimentos(matrizes, eventos, touros, ano);
  if (id === "melhores") return relatorioMelhoresVacas(matrizes, eventos, ano);
  if (id === "iatf") return relatorioIATF(matrizes, eventos, touros, ano);
  return relatorioSituacaoVacas(matrizes, eventos, hoje);
}
function linhasPlanilha(tipo, { matrizes, touros, eventos, config, todosEventos }) {
  const brincoMap = mapaBrincos(matrizes);
  const nomeTouro2 = (e) => nomeTouroEvento(e, touros);
  if (tipo === "crias") {
    return listarCrias({ matrizes, touros, eventos: todosEventos || eventos }).map((c) => ({
      "Brinco": c.brinco,
      "Sexo": c.sexo,
      "Nascimento": formatarDataBR(c.nascData),
      "Idade (dias)": c.idadeDias ?? "",
      "M\xE3e": c.maeBrinco,
      "Origem / pai": c.origem.rotulo,
      "Situa\xE7\xE3o": rotuloSituacao(c),
      "\xDAltimo peso (kg)": c.pesoAtual ?? "",
      "Data do peso": formatarDataBR(c.pesoData),
      "Ganho (kg/dia)": c.gmd === null ? "" : arred(c.gmd, 2),
      "Desmama": formatarDataBR(c.desmamaData),
      "Baixa (venda)": formatarDataBR(c.vendaData),
      "Morte em": formatarDataBR(c.mortoData),
      "Causa da morte": c.causaMorte || "",
      "\xD3rf\xE3 (m\xE3e morreu)": c.orfa ? "Sim" : ""
    }));
  }
  if (tipo === "pesagem") {
    return eventos.filter((e) => e.tipo === "pesagem").map((e) => ({
      "Data": formatarDataBR(e.data),
      "Brinco": e.brinco || "",
      "Peso (kg)": e.peso,
      "Observa\xE7\xF5es": e.observacoes || ""
    }));
  }
  if (tipo === "vendaitem") {
    return eventos.filter((e) => e.tipo === "vendaitem").map((e) => ({
      "Data": formatarDataBR(e.data),
      "N\xFAmero": e.brinco || "",
      "Tipo de animal": e.tipoAnimal || "",
      "Peso (kg)": e.peso,
      "R$/kg": e.valorKg,
      "Valor (R$)": e.valor,
      "Comprador": e.comprador || ""
    }));
  }
  if (tipo === "matrizes") {
    return matrizes.map((m) => ({
      "Brinco": m.brinco,
      "Categoria": m.categoria,
      "Ra\xE7a": m.raca || "",
      "Lote": m.lote || "",
      "Data Nasc.": formatarDataBR(m.dataNascimento) || "",
      "Status": m.status,
      "Destino": m.destino || "",
      "Baixa em": formatarDataBR(m.dataBaixa) || "",
      "Partos (Fazenda)": eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === m.id).length,
      "Partos Ant.": m.partosAnteriores || 0,
      "\xDAltimo Parto": formatarDataBR(ultimoPartoDe(m.id, eventos)) || "",
      "N\xBA Cria": numeroCriaUltimoParto(m.id, eventos)
    }));
  }
  if (tipo === "touros") {
    return touros.map((t) => {
      const usadas = eventos.filter((e) => e.tipo === "iatf" && e.touroId === t.id).length;
      const adquiridas = parseInt(t.doses) || 0;
      return {
        "Nome": t.nome,
        "Ra\xE7a": t.raca,
        "Fornecedor": t.fornecedor || "",
        "Ano": t.anoAquisicao || "",
        "Doses Adq.": adquiridas,
        "Doses Usadas": usadas,
        "Doses Rest.": adquiridas ? adquiridas - usadas : "",
        "Custo/Dose (R$)": t.custoDose || "",
        "Observa\xE7\xF5es": t.observacoes || ""
      };
    });
  }
  const evs2 = eventos.filter((e) => e.tipo === tipo);
  if (tipo === "nascimento") {
    return evs2.map((e) => ({
      "Data": formatarDataBR(e.data),
      "Matriz": brincoMap[e.matrizId] || "",
      "Resultado": e.resultadoParto || "",
      "Sexo": e.sexo || "",
      "Peso (kg)": e.pesoNascer || "",
      "Brinco Bezerro": e.brincoBezerro || "",
      "Pelagem": e.pelagem || "",
      "Pai": nomeTouro2(e),
      "Tipo Parto": e.tipoParto || "",
      "Observa\xE7\xF5es": e.observacoes || ""
    }));
  }
  if (tipo === "desmama") {
    return evs2.map((e) => ({ "Data": formatarDataBR(e.data), "Brinco Bezerro": e.brincoBezerro || "", "Peso (kg)": e.pesoDesmama || "", "Idade (dias)": e.idadeDias || "" }));
  }
  if (tipo === "recria") {
    return evs2.map((e) => ({ "Data": formatarDataBR(e.data), "Novilha": brincoMap[e.matrizId] || "", "Peso Atual (kg)": e.pesoAtual || "", "Apta Reprodu\xE7\xE3o": e.aptaReproducao || "", "Observa\xE7\xF5es": e.observacoes || "" }));
  }
  if (tipo === "iatf") {
    return evs2.map((e) => ({
      "Data": formatarDataBR(e.data),
      "Matriz": brincoMap[e.matrizId] || "",
      "Tipo": e.tipoServico || "",
      "N\xBA Tent.": e.numeroServico || "",
      "In\xEDcio Protocolo": formatarDataBR(e.dataInicioProtocolo) || "",
      "Touro/S\xEAmen": nomeTouro2(e),
      "T\xE9cnico": e.tecnico || "",
      "Custo (R$)": e.custo || "",
      "Observa\xE7\xF5es": e.observacoes || ""
    }));
  }
  if (tipo === "diagnostico") {
    return evs2.map((e) => ({
      "Data": formatarDataBR(e.data),
      "Matriz": brincoMap[e.matrizId] || "",
      "Resultado": e.resultado || "",
      "M\xE9todo": e.metodo || "",
      "DG (dias)": e.dg || "",
      "Veterin\xE1rio": e.veterinario || "",
      "Custo (R$)": e.custo || "",
      "Motivo (se descarte)": e.motivo || ""
    }));
  }
  if (tipo === "venda") {
    return evs2.map((e) => ({
      "Data": formatarDataBR(e.data),
      "Categoria": e.categoria || "",
      "Animais": e.animais || "",
      "Qtd": e.qtd || "",
      "Peso Total (kg)": e.pesoTotal || "",
      "Valor kg (R$)": e.valorKg || "",
      "Valor Arroba (R$)": e.valorArroba || "",
      "Valor Total (R$)": e.valorTotal || "",
      "Frete/Comiss\xE3o (R$)": e.frete || "",
      "Comprador": e.comprador || ""
    }));
  }
  if (tipo === "insumo") {
    return evs2.map((e) => ({ "Data": formatarDataBR(e.data), "Produto": e.produto || "", "Quantidade": e.quantidade || "", "Unidade": e.unidade || "", "Custo (R$)": e.custo || "", "Categoria Animal": e.categoriaAnimal || "" }));
  }
  if (tipo === "morte") {
    return evs2.map((e) => ({
      "Data": formatarDataBR(e.data),
      "Animal": e.tipoAnimal || "",
      "Brinco": e.brinco || "",
      "Causa": e.causa || "",
      "Observa\xE7\xE3o": e.observacoes || "",
      "Status anterior": e.statusAnterior || "",
      "Anulada": e.anulada || ""
    }));
  }
  if (tipo === "descarte") {
    return evs2.map((e) => ({
      "Data": formatarDataBR(e.data),
      "Matriz": brincoMap[e.matrizId] || "",
      "Motivo": e.motivo || "",
      "Origem": e.origemDiagnostico ? "Diagn\xF3stico veterin\xE1rio" : "Lan\xE7amento manual"
    }));
  }
  return [];
}
var ABAS_EXCEL = [
  ["Matrizes", "matrizes"],
  ["Crias", "crias"],
  ["Nascimentos", "nascimento"],
  ["Pesagens", "pesagem"],
  ["Desmama", "desmama"],
  ["Recria", "recria"],
  ["IATF", "iatf"],
  ["Diagn\xF3sticos", "diagnostico"],
  ["Vendas", "venda"],
  ["Animais vendidos", "vendaitem"],
  ["Insumos", "insumo"],
  ["Descartes", "descarte"],
  ["Mortes", "morte"],
  ["Touros", "touros"]
];
function idadeMesesDias(nascISO, refISO) {
  if (!nascISO || !refISO || refISO < nascISO) return null;
  const [y1, m1, d1] = nascISO.split("-").map(Number);
  const [y2, m2, d2] = refISO.split("-").map(Number);
  let meses3 = (y2 - y1) * 12 + (m2 - m1);
  if (d2 < d1) meses3 -= 1;
  const base = addMeses(nascISO, meses3);
  const dias = diasEntre(base, refISO);
  return { meses: meses3, dias, totalDias: diasEntre(nascISO, refISO), texto: textoMesesDias(meses3, dias) };
}
function textoMesesDias(meses3, dias) {
  const m = meses3 === 1 ? "1 m\xEAs" : `${meses3} meses`;
  const d = dias === 1 ? "1 dia" : `${dias} dias`;
  if (!meses3) return d;
  if (!dias) return m;
  return `${m} e ${d}`;
}
function addMeses(iso, meses3) {
  const [y, m, d] = iso.split("-").map(Number);
  const alvo = new Date(Date.UTC(y, m - 1 + meses3, 1));
  const ultimo = new Date(Date.UTC(alvo.getUTCFullYear(), alvo.getUTCMonth() + 1, 0)).getUTCDate();
  alvo.setUTCDate(Math.min(d, ultimo));
  return alvo.toISOString().slice(0, 10);
}
function diasDeMesesDias(nascISO, meses3, dias) {
  const m = parseInt(meses3, 10) || 0;
  const d = parseInt(dias, 10) || 0;
  if (nascISO) return diasEntre(nascISO, addDias(addMeses(nascISO, m), d));
  return m * 30 + d;
}
function fichaAnimal(estado, brinco, ref, crias) {
  const info = infoAnimalVenda(estado, brinco, ref, crias);
  if (!info.achado) return { ...info, mesmaData: [] };
  const a = acharAnimal(estado, brinco);
  const nasc = a && a.nasc;
  const m = a && a.matriz;
  const nascData = nasc && nasc.data || m && m.dataNascimento || "";
  const maeId = nasc && nasc.matrizId;
  const mae = maeId ? estado.matrizes.find((x) => x.id === maeId) : null;
  const pesagens = (info.pontos || []).filter((p) => p.fonte === "Pesagem");
  const anteriores = (info.pontos || []).filter((p) => p.data < ref && p.fonte !== "Nascimento");
  const desm = nasc ? estado.eventos.find((e) => e.tipo === "desmama" && mesmoBrinco(e.brincoBezerro, nasc.brincoBezerro) && e.data >= nasc.data) : null;
  return {
    ...info,
    sexo: info.sexo || nasc && nasc.sexo || "",
    categoria: m ? m.categoria : "Cria",
    nascData,
    idade: nascData ? idadeMesesDias(nascData, ref) : null,
    maeBrinco: mae ? String(mae.brinco) : maeId ? "?" : "",
    jaPesado: (info.pontos || []).some((p) => p.fonte !== "Nascimento"),
    ultimoPeso: (() => {
      const l = (info.pontos || []).filter((p) => p.fonte !== "Nascimento");
      return l.length ? l[l.length - 1] : null;
    })(),
    pesoAnterior: anteriores.length ? anteriores[anteriores.length - 1] : null,
    mesmaData: pesagens.filter((p) => p.data === ref),
    desmamaData: desm ? desm.data : ""
  };
}
var MARCA_SEM_BRINCO = "SEM BRINCO";
var ehSemBrinco = (e) => !!e && e.tipo === "pesagem" && !e.criaId && !e.matrizId && /^\s*sem brinco/i.test(String(e.observacoes || ""));
var sinalSemBrinco = (e) => String(e && e.observacoes || "").replace(/^\s*sem brinco\s*:?\s*/i, "").trim();
var chavePesagem = (e) => ehSemBrinco(e) ? `sb:${e.id}` : e.criaId || e.matrizId || String(e.brinco ?? "").trim();
function relatorioPesagemDia(estado, data, hoje) {
  const crias = listarCrias(estado, hoje);
  const evs2 = estado.eventos.filter((e) => (e.tipo === "pesagem" || e.tipo === "desmama" && numPeso(e.pesoDesmama) > 0) && e.data === data);
  const porAnimal = /* @__PURE__ */ new Map();
  evs2.forEach((e) => {
    const sb = ehSemBrinco(e);
    const brinco = sb ? "" : String(e.tipo === "desmama" ? e.brincoBezerro : e.brinco || "").trim();
    const k = e.tipo === "desmama" ? `d:${brinco}` : chavePesagem(e);
    if (!porAnimal.has(k)) porAnimal.set(k, { brinco, sb, lista: [] });
    porAnimal.get(k).lista.push(e);
  });
  const linhas = [];
  porAnimal.forEach(({ brinco, sb, lista: lista5 }) => {
    const f = sb ? { mesmaData: [] } : fichaAnimal(estado, brinco, data, crias);
    const vezes = lista5.length;
    lista5.sort((a, b) => (a.createdAt || "").localeCompare(b.createdAt || "")).forEach((e) => {
      const peso = numPeso(e.tipo === "desmama" ? e.pesoDesmama : e.peso);
      const ant = f.pesoAnterior;
      const dias = ant ? diasEntre(ant.data, data) : null;
      linhas.push({
        brinco: sb ? "SB" : brinco || "\u2014",
        sexo: f.sexo || "\u2014",
        idade: f.idade ? f.idade.texto : "\u2014",
        nasc: f.nascData ? formatarDataBR(f.nascData) : "\u2014",
        mae: f.maeBrinco || "\u2014",
        peso,
        pesoTxt: `${String(peso).replace(".", ",")} kg`,
        anterior: ant ? `${String(ant.peso).replace(".", ",")} kg em ${formatarDataBR(ant.data)}` : "primeira pesagem",
        ganho: ant && dias > 0 ? `${((peso - ant.peso) / dias).toFixed(2).replace(".", ",")} kg/dia` : "\u2014",
        obs: sb ? `Sem brinco${sinalSemBrinco(e) ? `: ${sinalSemBrinco(e)}` : ""}` : [e.tipo === "desmama" ? "Desmama" : "", vezes > 1 ? `PESADO ${vezes}x NESTA DATA` : ""].filter(Boolean).join(" \xB7 "),
        vezes,
        sb
      });
    });
  });
  linhas.sort((a, b) => String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true }));
  const pesos = linhas.map((l) => l.peso).filter((p) => p > 0);
  const media = (arr) => arr.length ? arr.reduce((s2, x) => s2 + x, 0) / arr.length : null;
  const fmtMedia = (arr) => {
    const v = media(arr);
    return v === null ? "\u2014" : `${v.toFixed(1).replace(".", ",")} kg`;
  };
  const dup = [...new Set(linhas.filter((l) => l.vezes > 1).map((l) => l.brinco))];
  return {
    titulo: `Pesagem de ${formatarDataBR(data)}`,
    resumo: [
      { rotulo: "Pesagens", valor: linhas.length },
      { rotulo: "Animais", valor: porAnimal.size },
      { rotulo: "Peso total", valor: `${pesos.reduce((s2, x) => s2 + x, 0).toLocaleString("pt-BR")} kg` },
      { rotulo: "Peso m\xE9dio", valor: fmtMedia(pesos) },
      { rotulo: "M\xE9dia dos machos", valor: fmtMedia(linhas.filter((l) => l.sexo === "Macho").map((l) => l.peso)) },
      { rotulo: "M\xE9dia das f\xEAmeas", valor: fmtMedia(linhas.filter((l) => l.sexo === "F\xEAmea").map((l) => l.peso)) },
      { rotulo: "Pesados 2x nesta data", valor: dup.length ? dup.join(", ") : "nenhum" },
      { rotulo: "Sem brinco", valor: linhas.filter((l) => l.sb).length }
    ],
    secoes: [{
      titulo: "Animais pesados",
      nota: dup.length ? `Aten\xE7\xE3o: ${dup.join(", ")} aparece(m) mais de uma vez nesta data. Verifique a duplicidade.` : "",
      colunas: [
        { k: "brinco", label: "Brinco", mono: true },
        { k: "sexo", label: "Sexo" },
        { k: "idade", label: "Idade" },
        { k: "nasc", label: "Nascimento", mono: true },
        { k: "mae", label: "M\xE3e", mono: true },
        { k: "pesoTxt", label: "Peso", align: "right", mono: true },
        { k: "anterior", label: "Peso anterior" },
        { k: "ganho", label: "Ganho", align: "right", mono: true },
        { k: "obs", label: "Obs." }
      ],
      linhas
    }]
  };
}
function aplicarPendentes(dados, itensFila) {
  let { matrizes, touros, eventos, config, protocolos } = dados;
  const idsEv = new Set(eventos.map((e) => e.id));
  const addEv = (tipo, ev) => {
    if (!ev || !ev.id || idsEv.has(ev.id)) return;
    idsEv.add(ev.id);
    eventos = [...eventos, { ...ev, tipo: ev.tipo || tipo }];
  };
  const upM = (m) => {
    if (!m || !m.id) return;
    matrizes = matrizes.some((x) => x.id === m.id) ? matrizes.map((x) => x.id === m.id ? { ...x, ...m } : x) : [...matrizes, m];
  };
  (itensFila || []).forEach(({ payload: p }) => {
    if (!p) return;
    if (p.action === "appendEvento") addEv(p.tipo, p.evento);
    else if (p.action === "appendEventos") (p.itens || []).forEach((it) => addEv(it.tipo, it.evento));
    else if (p.action === "upsertMatriz") upM(p.matriz);
    else if (p.action === "upsertMatrizes") (p.matrizes || []).forEach(upM);
    else if (p.action === "appendTouro") {
      if (p.touro && !touros.some((t) => t.id === p.touro.id)) touros = [...touros, p.touro];
    } else if (p.action === "upsertTouros") (p.touros || []).forEach((t) => {
      touros = touros.some((x) => x.id === t.id) ? touros.map((x) => x.id === t.id ? { ...x, ...t } : x) : [...touros, t];
    });
    else if (p.action === "upsertProtocolos") {
      (p.protocolos || []).forEach((pr) => {
        const lista5 = protocolos || [];
        protocolos = lista5.some((x) => x.id === pr.id) ? lista5.map((x) => x.id === pr.id ? { ...x, ...pr } : x) : [...lista5, pr];
      });
    } else if (p.action === "setConfig") config = { ...config || {}, ...p.config || {} };
    else if (p.action === "atualizarCampos") {
      const mapa = new Map((p.itens || []).map((it) => [it.id, it.campos]));
      eventos = eventos.map((e) => mapa.has(e.id) && e.tipo === p.tipo ? { ...e, ...mapa.get(e.id) } : e);
    }
  });
  return { ...dados, matrizes, touros, eventos, config, protocolos };
}

// src/manejoGeral.js
var ETAPA_GERAL = "Geral";
var MANEJOS_RAPIDOS = [
  { rotulo: "Pour-on no lombo", aplicacao: "Pour-on" },
  { rotulo: "Brinco mosquicida", aplicacao: "Brinco mosquicida" },
  { rotulo: "Verm\xEDfugo", aplicacao: "Verm\xEDfugo" },
  { rotulo: "Carrapaticida", aplicacao: "Carrapaticida" },
  { rotulo: "Vacina", aplicacao: "" },
  { rotulo: "Confer\xEAncia", aplicacao: "" }
];
var json = (v, padrao) => {
  if (Array.isArray(v)) return v;
  try {
    const x = JSON.parse(v || "");
    return x ?? padrao;
  } catch (e) {
    return padrao;
  }
};
var lista = (v) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
var ordemBrinco = (a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true });
var ativa = (m) => m.status !== "Vendida" && m.status !== "Morta";
var ehManejoGeral = (e) => e && e.tipo === "manejo" && e.etapa === ETAPA_GERAL;
var foraDoLoteDe = (e) => json(e && e.foraDoLote, []);
var chaveNota = (x) => x && x.animal || `b:${String((x && x.brinco) ?? "").trim()}`;
var lotesParaManejo = (estado) => lotesExistentes(estado.matrizes);
function criasAoPe(estado, lote, hoje) {
  const maes = new Map(estado.matrizes.filter((m) => ativa(m) && mesmoLote(m.lote, lote)).map((m) => [m.id, m]));
  return listarCrias(estado, hoje).filter((c) => c.ativa && c.situacao === "mamando" && maes.has(c.matrizId));
}
var temCriasAoPe = (estado, lote, hoje) => !!lote && criasAoPe(estado, lote, hoje).length > 0;
var OBS_SEM_CADASTRO = "N\xE3o est\xE1 no banco de dados nem em nenhum lote";
var nDias = (n) => `${n} ${Math.abs(n) === 1 ? "dia" : "dias"}`;
var maiusc1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
var normBrinco = (x) => String(x ?? "").trim().toLowerCase();
var mesmoNumeroBrinco = (a, b) => {
  const x = normBrinco(a);
  const y = normBrinco(b);
  if (!x || !y) return false;
  return x === y || /^\d+$/.test(x) && /^\d+$/.test(y) && Number(x) === Number(y);
};
var chaveBrinco = (b) => {
  const x = normBrinco(b);
  return /^\d+$/.test(x) ? String(Number(x)) : x;
};
function brincosRepetidos(estado, indice, hoje) {
  const ix = indice || indiceBusca(estado, hoje || todayISO());
  const cont = /* @__PURE__ */ new Map();
  const soma = (b) => {
    const k = chaveBrinco(b);
    if (!k) return;
    cont.set(k, (cont.get(k) || 0) + 1);
  };
  estado.matrizes.filter(ativa).forEach((m) => soma(m.brinco));
  ix.crias.filter((c) => c.brinco && c.ativa && !c.novilha && c.situacao !== "touro" && c.situacao !== "boi").forEach((c) => soma(c.brinco));
  (estado.touros || []).filter((t) => t.tipo === "Touro vivo" && t.situacao !== "Inativo" && String(t.brinco || "").trim()).forEach((t) => soma(t.brinco));
  return new Set([...cont].filter(([, n]) => n > 1).map(([k]) => k));
}
function tipoDaFicha(f) {
  if (!f) return "";
  if (f.tipo === "touro") return "TOURO";
  if (f.tipo === "cria") return f.titulo && /novilha/i.test(f.titulo) ? "NOVILHA/CRIA" : /desmam/i.test(f.titulo || "") ? "DESMAMADO(A)" : "CRIA";
  return String(f.titulo || "Animal").toUpperCase();
}
function indiceBusca(estado, hoje) {
  const crias = listarCrias(estado, hoje || todayISO());
  const mamandoPorMae = /* @__PURE__ */ new Map();
  crias.filter((c) => c.situacao === "mamando" && c.matrizId).forEach((c) => {
    if (!mamandoPorMae.has(c.matrizId)) mamandoPorMae.set(c.matrizId, []);
    mamandoPorMae.get(c.matrizId).push(c);
  });
  return { crias, mamandoPorMae };
}
function situacaoMatriz(estado, m, hoje, indice) {
  hoje = hoje || todayISO();
  const st = String(m.status || "");
  const ult = ultimoPartoDe(m.id, estado.eventos);
  const base = { status: st, previsao: "", dias: null, ultimoParto: ult, diasDesdeParto: ult ? diasEntre(ult, hoje) : null };
  const cria = indice && (indice.mamandoPorMae.get(m.id) || [])[0];
  const comCria = cria ? ` \xB7 cria ${cria.brinco || "s/ n\xBA"}` : "";
  const recria = m.destino && m.status !== "Vendida" && m.status !== "Morta" ? ` (recria: ${m.destino === "Matriz" ? "virar matriz" : m.destino.toLowerCase()})` : "";
  if (st === "Vendida" || st === "Morta") {
    const t = st === "Morta" ? "MORTA" : "VENDIDA";
    return { ...base, texto: `${t} (consta assim no cadastro)`, curto: t.toLowerCase(), nivel: "late" };
  }
  if (st === "Cheia") {
    const info = previsaoPartoInfo(m.id, estado.eventos);
    if (info && info.data) {
      const dias = diasEntre(hoje, info.data);
      const dt = formatarDataBR(info.data);
      const r = { ...base, previsao: info.data, dias };
      if (dias < 0) return { ...r, texto: `Cheia${recria}, parto previsto para ${dt}: j\xE1 passou h\xE1 ${nDias(-dias)}`, curto: `cheia \xB7 parto atrasado ${-dias} d (${dt})${comCria}`, nivel: "late" };
      if (dias === 0) return { ...r, texto: `Cheia${recria}, parto previsto para HOJE (${dt})`, curto: `cheia \xB7 parto previsto hoje${comCria}`, nivel: "late" };
      return { ...r, texto: `Cheia${recria}, parto previsto para ${dt} (em ${nDias(dias)})`, curto: `cheia \xB7 parto ${dt} (em ${dias} d)${comCria}`, nivel: dias <= 15 ? "soon" : "good" };
    }
    if (info && info.origem === "toque-sem-dg") return { ...base, texto: `Cheia${recria}: toque de ${formatarDataBR(info.base)} sem os dias de gesta\xE7\xE3o, ent\xE3o n\xE3o tem data de parto`, curto: `cheia \xB7 sem data de parto${comCria}`, nivel: "soon" };
    return { ...base, texto: `Cheia${recria}, sem previs\xE3o de parto (nenhum toque nem IATF depois do \xFAltimo parto)`, curto: `cheia \xB7 sem previs\xE3o de parto${comCria}`, nivel: "soon" };
  }
  if (st === "Vazia") {
    if (ult) return { ...base, texto: `Vazia${recria}, \xFAltimo parto em ${formatarDataBR(ult)} (h\xE1 ${nDias(base.diasDesdeParto)})`, curto: `vazia \xB7 \xFAlt. parto ${formatarDataBR(ult)}${comCria}`, nivel: "mut" };
    return { ...base, texto: `Vazia${recria}, sem parto lan\xE7ado`, curto: `vazia \xB7 sem parto lan\xE7ado${comCria}`, nivel: "mut" };
  }
  if (st === "Descarte") return { ...base, texto: "Descarte", curto: "descarte", nivel: "late" };
  return { ...base, texto: maiusc1(st || "Sem situa\xE7\xE3o no cadastro") + recria, curto: (st || "sem situa\xE7\xE3o").toLowerCase(), nivel: "mut" };
}
function animaisDoLote(estado, lote, opcoes2) {
  const op = opcoes2 || {};
  if (!lote) return [];
  const hoje = op.hoje || todayISO();
  const indice = op.indice || indiceBusca(estado, hoje);
  const matrizes = estado.matrizes.filter((m) => ativa(m) && mesmoLote(m.lote, lote)).map((m) => {
    const s2 = situacaoMatriz(estado, m, hoje, indice);
    return { id: m.id, brinco: String(m.brinco), tipo: "matriz", linha1: m.categoria || "Matriz", linha2: [s2.curto, m.raca].filter(Boolean).join(" \xB7 "), nivel: s2.nivel };
  });
  const touros = (estado.touros || []).filter((t) => t.tipo === "Touro vivo" && t.situacao !== "Inativo" && String(t.brinco || "").trim() && mesmoLote(t.lote, lote)).map((t) => ({
    id: `t:${t.id}`,
    brinco: String(t.brinco).trim(),
    tipo: "touro",
    linha1: "Touro",
    linha2: [t.nome, t.raca].filter(Boolean).join(" \xB7 "),
    nivel: "mut"
  }));
  const crias = op.incluirCrias ? criasAoPe(estado, lote, hoje).map((c) => ({
    id: `c:${c.id}`,
    brinco: c.brinco || "s/ n\xBA",
    tipo: "cria",
    linha1: c.sexo === "F\xEAmea" ? "Bezerra ao p\xE9" : "Bezerro ao p\xE9",
    linha2: `m\xE3e ${c.maeBrinco || "?"}`,
    nivel: "mut"
  })) : [];
  const todos = [...matrizes, ...touros, ...crias];
  if (op.extras && op.extras.length) {
    const tem = new Set(todos.map((x) => x.id));
    const nomes = nomesDosAnimais(estado);
    op.extras.filter((id) => !tem.has(id)).forEach((id) => {
      const n = nomes.get(id);
      if (!n) return;
      todos.push({ id, brinco: n.brinco, tipo: id.startsWith("c:") ? "cria" : id.startsWith("t:") ? "touro" : "matriz", linha1: n.tipo, linha2: "anotado neste manejo (hoje n\xE3o est\xE1 na lista do lote)", nivel: "mut" });
    });
  }
  return todos.sort((a, b) => ordemBrinco(a.brinco, b.brinco));
}
function buscarAnimais(estado, lote, brinco, hoje, op) {
  const b = String(brinco ?? "").trim();
  if (!b) return [];
  hoje = hoje || todayISO();
  const o = op || {};
  const indice = o.indice || indiceBusca(estado, hoje);
  const naRel = (id) => !!(o.esperados && o.esperados.has(id));
  const acha = (porBrinco) => {
    const exatos = porBrinco((x) => normBrinco(x) === normBrinco(b));
    return exatos.length || !/^\d+$/.test(b) ? exatos : porBrinco((x) => mesmoNumeroBrinco(x, b));
  };
  const loteDe = (l) => padronizarLote(l, estado.matrizes);
  const fichas = [];
  acha((ok) => estado.matrizes.filter((m) => ok(m.brinco))).forEach((m) => {
    const sit = situacaoMatriz(estado, m, hoje, indice);
    const atual = loteDe(m.lote);
    const ult = sit.ultimoParto ? `\xDAltimo parto: ${formatarDataBR(sit.ultimoParto)}${numeroCriaUltimoParto(m.id, estado.eventos) ? ` (cria ${numeroCriaUltimoParto(m.id, estado.eventos)})` : ""}` : "";
    const cria = (indice.mamandoPorMae.get(m.id) || [])[0];
    const linhas = [
      ult && m.status === "Cheia" ? ult : "",
      cria ? `Cria ao p\xE9: ${cria.brinco || "s/ n\xBA"} (${cria.sexo === "F\xEAmea" ? "f\xEAmea" : "macho"}, nasceu em ${formatarDataBR(cria.nascData)})` : "",
      m.raca ? `Ra\xE7a ${m.raca}` : "",
      m.dataNascimento ? `Nascida em ${formatarDataBR(m.dataNascimento)}` : ""
    ].filter(Boolean);
    const f = { chave: `m:${m.id}`, animal: m.id, brinco: String(m.brinco), tipo: "matriz", titulo: m.categoria || "Matriz", ativo: ativa(m), situacao: sit, loteAtual: atual, linhas, naLista: naRel(m.id), obs: "", mudar: "" };
    if (!ativa(m)) f.obs = `Consta como ${m.status === "Morta" ? "MORTA" : "VENDIDA"} no cadastro`;
    else if (!f.naLista) {
      if (mesmoLote(m.lote, lote)) {
        f.naLista = true;
      } else {
        f.obs = `N\xE3o \xE9 do lote ${lote} (${atual ? `est\xE1 em ${atual}` : "sem lote no cadastro"})`;
        f.mudar = "pendente";
      }
    }
    fichas.push(f);
  });
  acha((ok) => indice.crias.filter((c) => c.brinco && ok(c.brinco) && !c.novilha)).forEach((c) => {
    const mae = estado.matrizes.find((m) => m.id === c.matrizId);
    const loteMae = mae ? loteDe(mae.lote) : "";
    const rot = rotuloSituacao(c);
    const sit = { texto: `${rot}${c.nascData ? `, nasceu em ${formatarDataBR(c.nascData)}` : ""}`, curto: rot.toLowerCase(), nivel: c.ativa ? "good" : "late", status: rot };
    const linhas = [
      `M\xE3e: ${c.maeBrinco || "?"}${loteMae ? ` (lote ${loteMae})` : ""}${c.orfa ? " \xB7 \xF3rf\xE3 (a m\xE3e morreu)" : ""}`,
      c.pesoAtual ? `\xDAltimo peso: ${String(c.pesoAtual).replace(".", ",")} kg em ${formatarDataBR(c.pesoData)}` : ""
    ].filter(Boolean);
    const tit = c.situacao === "mamando" ? c.sexo === "F\xEAmea" ? "Bezerra" : "Bezerro" : c.situacao === "desmamado" ? c.sexo === "F\xEAmea" ? "Desmamada" : "Desmamado" : c.sexo === "F\xEAmea" ? "Novilha/cria" : "Cria";
    const f = { chave: `c:${c.id}`, animal: `c:${c.id}`, brinco: c.brinco, tipo: "cria", titulo: tit, ativo: c.ativa, situacao: sit, loteAtual: loteMae, linhas, naLista: naRel(`c:${c.id}`), obs: "", mudar: "" };
    if (!c.ativa) f.obs = `Consta como ${c.situacao === "morto" ? c.sexo === "F\xEAmea" ? "MORTA" : "MORTO" : c.sexo === "F\xEAmea" ? "VENDIDA" : "VENDIDO"} no cadastro`;
    else if (!f.naLista) {
      if (c.situacao === "mamando" && mae && mesmoLote(mae.lote, lote)) f.obs = `Cria ao p\xE9 deste lote (m\xE3e ${c.maeBrinco || "?"})`;
      else if (c.situacao === "mamando") f.obs = `Cria de outro lote (m\xE3e ${c.maeBrinco || "?"}${loteMae ? ` em ${loteMae}` : ""})`;
      else f.obs = `${rot} (cria da m\xE3e ${c.maeBrinco || "?"}), sem lote no cadastro`;
    }
    fichas.push(f);
  });
  acha((ok) => (estado.touros || []).filter((t) => t.tipo === "Touro vivo" && ok(t.brinco))).forEach((t) => {
    const inativo = t.situacao === "Inativo";
    const atual = loteDe(t.lote);
    const sit = { texto: inativo ? "Touro inativo" : "Touro vivo", curto: "touro", nivel: inativo ? "late" : "mut", status: "Touro" };
    const f = { chave: `t:${t.id}`, animal: `t:${t.id}`, brinco: String(t.brinco).trim(), tipo: "touro", titulo: `Touro ${t.nome || ""}`.trim(), ativo: !inativo, situacao: sit, loteAtual: atual, linhas: [t.raca ? `Ra\xE7a ${t.raca}` : ""].filter(Boolean), naLista: naRel(`t:${t.id}`), obs: "", mudar: "" };
    if (inativo) f.obs = "Touro marcado como inativo no cadastro";
    else if (!f.naLista) f.obs = mesmoLote(t.lote, lote) ? `Touro do lote ${lote}` : `Touro de outro lote (${atual ? `est\xE1 em ${atual}` : "sem lote no cadastro"})`;
    fichas.push(f);
  });
  return fichas.sort((a, z) => Number(z.ativo) - Number(a.ativo));
}
function fichaSemCadastro(brinco) {
  const b = String(brinco ?? "").trim();
  return { chave: `x:${b}`, animal: "", brinco: b, tipo: "", titulo: "Sem cadastro", ativo: true, situacao: { texto: "Sem cadastro", curto: "sem cadastro", nivel: "late", status: "Sem cadastro" }, loteAtual: "", linhas: [], naLista: false, obs: OBS_SEM_CADASTRO, mudar: "", semCadastro: true };
}
function itemFora(ficha) {
  const x = { animal: ficha.animal || "", brinco: ficha.brinco, tipo: ficha.tipo || "", loteAtual: ficha.loteAtual || "", obs: ficha.obs || "", mudar: ficha.mudar || "" };
  if (ficha.semCadastro) x.semCadastro = true;
  else if (ficha.situacao && ficha.situacao.texto) x.sit = ficha.situacao.texto;
  return x;
}
function resolverInclusoes(estado, lote, incluidos, hoje, op) {
  const o = op || {};
  const indice = o.indice || indiceBusca(estado, hoje);
  const fora = [];
  const marcadosExtra = [];
  const fichas = [];
  (incluidos || []).forEach((inc) => {
    const b = String(inc.brinco ?? "").trim();
    if (!b) return;
    if (inc.fixo) {
      fora.push({ ...inc.fixo, manter: true });
      if (inc.fixo.animal && o.esperados && o.esperados.has(inc.fixo.animal)) marcadosExtra.push(inc.fixo.animal);
      return;
    }
    const f = inc.animal ? buscarAnimais(estado, lote, b, hoje, { indice, esperados: o.esperados }).find((x) => x.animal === inc.animal) : null;
    const ficha = f || fichaSemCadastro(b);
    fichas.push(ficha);
    if (ficha.naLista && ficha.animal) {
      marcadosExtra.push(ficha.animal);
      return;
    }
    fora.push(itemFora(ficha));
  });
  return { fora, marcadosExtra, fichas };
}
function aplicarManejoGeral(estado, form, opcoes2) {
  const op = opcoes2 || {};
  const now = op.now || (/* @__PURE__ */ new Date()).toISOString();
  const lote = padronizarLote(form.lote, estado.matrizes);
  const erros = [];
  if (!form.data) erros.push("Falta a data.");
  if (!lote) erros.push("Escolha ou digite o lote.");
  if (!String(form.descricao || "").trim()) erros.push("Escreva o manejo (o que est\xE1 sendo feito).");
  const esperados = [...new Set(form.esperados || [])];
  const marcados = [...new Set(form.marcados || [])].filter((id2) => esperados.includes(id2));
  const fora = (form.fora || []).filter((f) => f && f.brinco);
  if (!marcados.length && !fora.length) erros.push("Marque pelo menos um animal que passou no curral.");
  if (erros.length) return { erros };
  const aprovar = new Set(form.dono ? form.aprovar || [] : []);
  const notas = form.notas || {};
  const anterior = form.anterior || [];
  const efetivadaAntes = (chave2, nota) => {
    const p = anterior.find((a) => a.nota && a.notaOk && chaveNota(a) === chave2);
    return p && p.nota === nota ? p.notaOk : "";
  };
  const aprovadasAgora = /* @__PURE__ */ new Set();
  const foraFinal = fora.map((f) => {
    let x;
    if (f.manter) {
      const { manter, nota: _n, notaOk: _o, ...resto } = f;
      x = resto;
    } else {
      x = { animal: f.animal || "", brinco: String(f.brinco), tipo: f.tipo || "", loteAtual: f.loteAtual || "", obs: f.obs || "", mudar: f.mudar || "" };
      if (f.sit) x.sit = String(f.sit);
      if (f.semCadastro || !f.animal) {
        x.semCadastro = true;
        if (!x.obs) x.obs = OBS_SEM_CADASTRO;
      }
    }
    const chave2 = chaveNota(x);
    const nota = String(notas[chave2] || "").trim();
    if (nota) {
      x.nota = nota;
      const ok = efetivadaAntes(chave2, nota);
      if (ok) x.notaOk = ok;
    }
    if (x.mudar === "pendente" && form.dono) {
      if (f.manter && !aprovar.has(x.animal)) return x;
      x.mudar = aprovar.has(x.animal) ? "aprovada" : "recusada";
      x.decididoEm = now.slice(0, 10);
      if (x.mudar === "aprovada") aprovadasAgora.add(x.animal);
    }
    return x;
  });
  const nomes = nomesDosAnimais(estado);
  const hojeRef = op.hoje || todayISO();
  const jaNaLista = new Set(foraFinal.map((f) => f.animal).filter(Boolean));
  const comNota = esperados.filter((id2) => !jaNaLista.has(id2) && String(notas[id2] || "").trim()).map((id2) => {
    const n = nomes.get(id2) || { brinco: "?" };
    const m = estado.matrizes.find((x2) => x2.id === id2);
    const x = { animal: id2, brinco: String(n.brinco), tipo: id2.startsWith("c:") ? "cria" : id2.startsWith("t:") ? "touro" : "matriz", loteAtual: lote, obs: "", mudar: "", doLote: true };
    if (m) x.sit = situacaoMatriz(estado, m, hojeRef).texto;
    x.nota = String(notas[id2]).trim();
    const ok = efetivadaAntes(id2, x.nota);
    if (ok) x.notaOk = ok;
    return x;
  });
  const presentes = [.../* @__PURE__ */ new Set([...marcados, ...foraFinal.map((f) => f.animal).filter(Boolean)])];
  const ausentes = esperados.filter((id2) => !marcados.includes(id2));
  const id = op.id || novoId();
  const manejo = {
    id,
    tipo: "manejo",
    data: form.data,
    protocoloId: "",
    etapa: ETAPA_GERAL,
    manejoRef: form.incluirCrias ? "com crias ao p\xE9" : "",
    responsavel: String(form.responsavel || "").trim(),
    descricao: String(form.descricao).trim(),
    aplicacoes: JSON.stringify((form.aplicacoes || []).filter((a) => a && a.tipo)),
    presentes: presentes.join(","),
    ausentes: ausentes.join(","),
    observacoes: String(form.observacoes || "").trim(),
    createdAt: now,
    lote,
    foraDoLote: JSON.stringify([...foraFinal, ...comNota])
  };
  const matrizesAlteradas = foraFinal.filter((f) => f.mudar === "aprovada" && aprovadasAgora.has(f.animal)).map((f) => estado.matrizes.find((m) => m.id === f.animal)).filter(Boolean).map((m) => ({ ...m, lote }));
  const porId = new Map(matrizesAlteradas.map((m) => [m.id, m]));
  return {
    estado: { ...estado, eventos: [...estado.eventos, manejo], matrizes: estado.matrizes.map((m) => porId.get(m.id) || m) },
    eventosNovos: [manejo],
    matrizesAlteradas,
    erros: []
  };
}
function formDoManejo(estado, e) {
  const anterior = foraDoLoteDe(e);
  const notas = {};
  anterior.forEach((f) => {
    if (f.nota) notas[chaveNota(f)] = f.nota;
  });
  return {
    editId: e.id,
    data: String(e.data || "").slice(0, 10),
    lote: e.lote || "",
    descricao: e.descricao || "",
    responsavel: e.responsavel || "",
    aplicacoes: json(e.aplicacoes, []),
    incluirCrias: String(e.manejoRef || "").includes("crias ao p\xE9"),
    marcados: lista(e.presentes),
    incluidos: anterior.filter((f) => !f.doLote).map((f) => ({ brinco: String(f.brinco), animal: f.animal || "", fixo: f })),
    aprovar: [],
    notas,
    obs: e.observacoes || ""
  };
}
var idsDoManejo = (e) => {
  const deFora = new Set(foraDoLoteDe(e).filter((f) => !f.doLote && f.animal).map((f) => f.animal));
  return [.../* @__PURE__ */ new Set([...lista(e && e.presentes), ...lista(e && e.ausentes)])].filter((id) => !deFora.has(id));
};
var canon = (v) => Array.isArray(v) ? `[${v.map(canon).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => `${k}:${canon(v[k])}`).join(",")}}` : JSON.stringify(v ?? "");
var CAMPOS_MANEJO = ["data", "lote", "descricao", "responsavel", "aplicacoes", "presentes", "ausentes", "observacoes", "manejoRef", "foraDoLote"];
var mesmoCampo = (k, a, b) => {
  if (k === "presentes" || k === "ausentes") return lista(a).sort().join(",") === lista(b).sort().join(",");
  if (k === "aplicacoes" || k === "foraDoLote") return canon(json(a, [])) === canon(json(b, []));
  if (k === "data") return String(a || "").slice(0, 10) === String(b || "").slice(0, 10);
  return String(a ?? "") === String(b ?? "");
};
function editarManejoGeral(estado, id, form, opcoes2) {
  const e = estado.eventos.find((x) => x.id === id && ehManejoGeral(x));
  if (!e) return { erros: ["N\xE3o achei esse manejo."] };
  const dono = !!(opcoes2 && opcoes2.dono);
  const sem = { ...estado, eventos: estado.eventos.filter((x) => x.id !== id) };
  const gravados = foraDoLoteDe(e);
  let f2 = { ...form, dono, anterior: gravados };
  if (!dono) {
    const mesmo2 = (a, b) => String(a.brinco) === String(b.brinco) && (a.animal || "") === (b.animal || "");
    const esperados = new Set(form.esperados || []);
    const forasGravados = gravados.filter((f) => !f.doLote).map((f) => ({ ...f, manter: true }));
    f2 = {
      ...f2,
      data: e.data,
      lote: e.lote,
      descricao: e.descricao,
      responsavel: e.responsavel,
      aplicacoes: json(e.aplicacoes, []),
      observacoes: e.observacoes || "",
      incluirCrias: String(e.manejoRef || "").includes("crias ao p\xE9"),
      aprovar: [],
      marcados: [.../* @__PURE__ */ new Set([...form.marcados || [], ...lista(e.presentes).filter((x) => esperados.has(x))])],
      fora: [...forasGravados, ...(form.fora || []).filter((x) => !x.manter && !forasGravados.some((g) => mesmo2(g, x)))]
    };
  }
  const r = aplicarManejoGeral(sem, f2, { ...opcoes2 || {}, id });
  if (r.erros && r.erros.length) return { erros: r.erros };
  const novo = { ...e, ...r.eventosNovos[0], id: e.id, createdAt: e.createdAt, tipo: "manejo", etapa: ETAPA_GERAL, protocoloId: e.protocoloId || "" };
  if (!dono) novo.lote = e.lote;
  const mudou = CAMPOS_MANEJO.filter((k) => !mesmoCampo(k, novo[k], e[k]));
  if (!mudou.length && !r.matrizesAlteradas.length) return { erros: ["Nada foi alterado."] };
  const campos = {};
  mudou.forEach((k) => {
    campos[k] = novo[k];
  });
  const porId = new Map(r.matrizesAlteradas.map((m) => [m.id, m]));
  return {
    erros: [],
    evento: novo,
    mudou,
    estado: { ...estado, eventos: estado.eventos.map((x) => x.id === id ? novo : x), matrizes: estado.matrizes.map((m) => porId.get(m.id) || m) },
    mudancas: { eventos: mudou.length ? [{ tipo: "manejo", id, campos }] : [], matrizes: r.matrizesAlteradas, excluir: [] }
  };
}
function resumoExclusao(estado, id) {
  const e = estado.eventos.find((x) => x.id === id && ehManejoGeral(x));
  if (!e) return null;
  const itens2 = foraDoLoteDe(e);
  return {
    data: e.data,
    lote: e.lote || "",
    descricao: e.descricao || "",
    responsavel: e.responsavel || "",
    animais: idsDoManejo(e).length + itens2.filter((f) => !f.doLote && !f.animal).length,
    aprovadas: itens2.filter((f) => f.mudar === "aprovada").length,
    pendentes: itens2.filter((f) => f.mudar === "pendente").length,
    notasPendentes: itens2.filter((f) => f.nota && !f.notaOk).length
  };
}
function excluirManejoGeral(estado, id) {
  const resumo = resumoExclusao(estado, id);
  if (!resumo) return { erro: "N\xE3o achei esse manejo." };
  return {
    resumo,
    estado: { ...estado, eventos: estado.eventos.filter((x) => x.id !== id) },
    mudancas: { eventos: [], matrizes: [], excluir: [{ tipo: "manejo", id }] }
  };
}
function pendenciasLote(estado) {
  const out = [];
  estado.eventos.filter(ehManejoGeral).forEach((e) => {
    foraDoLoteDe(e).forEach((f, i) => {
      if (f.mudar !== "pendente") return;
      const m = estado.matrizes.find((x) => x.id === f.animal);
      if (!m || !ativa(m)) return;
      out.push({ manejoId: e.id, data: e.data, descricao: e.descricao, responsavel: e.responsavel, para: e.lote, idx: i, animal: f.animal, brinco: f.brinco, de: padronizarLote(m.lote, estado.matrizes), jaEsta: mesmoLote(m.lote, e.lote) });
    });
  });
  return out.sort((a, b) => (b.data || "").localeCompare(a.data || "") || ordemBrinco(a.brinco, b.brinco));
}
function decidirLote(estado, decisoes, opcoes2) {
  const hoje = (opcoes2 && opcoes2.now || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 10);
  const porManejo = /* @__PURE__ */ new Map();
  (decisoes || []).forEach((d) => {
    if (!porManejo.has(d.manejoId)) porManejo.set(d.manejoId, /* @__PURE__ */ new Map());
    porManejo.get(d.manejoId).set(d.animal, !!d.aprovar);
  });
  const eventos = [];
  const matrizes = /* @__PURE__ */ new Map();
  let aprovadas = 0;
  let recusadas = 0;
  porManejo.forEach((dec, manejoId) => {
    const e = estado.eventos.find((x) => x.id === manejoId);
    if (!e) return;
    const fora = foraDoLoteDe(e).map((f) => {
      if (f.mudar !== "pendente" || !dec.has(f.animal)) return f;
      const ok = dec.get(f.animal);
      if (ok) {
        const m = matrizes.get(f.animal) || estado.matrizes.find((x) => x.id === f.animal);
        if (m) matrizes.set(m.id, { ...m, lote: e.lote });
        aprovadas++;
      } else recusadas++;
      return { ...f, mudar: ok ? "aprovada" : "recusada", decididoEm: hoje };
    });
    eventos.push({ tipo: "manejo", id: e.id, campos: { foraDoLote: JSON.stringify(fora) } });
  });
  return { mudancas: { eventos, matrizes: [...matrizes.values()] }, aprovadas, recusadas };
}
function listarManejosGerais(estado, ano) {
  return estado.eventos.filter(ehManejoGeral).filter((e) => !ano || String(e.data || "").slice(0, 4) === String(ano)).map((e) => conferencia(estado, e)).sort((a, b) => (b.data || "").localeCompare(a.data || "") || (b.manejo.createdAt || "").localeCompare(a.manejo.createdAt || ""));
}
function conferencia(estado, e) {
  const todos = foraDoLoteDe(e);
  const fora = todos.filter((f) => !f.doLote);
  const idsFora = new Set(fora.map((f) => f.animal).filter(Boolean));
  const presentes = lista(e.presentes);
  const conferidos = presentes.filter((id) => !idsFora.has(id));
  const ausentes = lista(e.ausentes);
  const nomes = nomesDosAnimais(estado);
  const nome = (id) => nomes.get(id) || { brinco: "?", tipo: "" };
  return {
    id: e.id,
    data: e.data,
    lote: e.lote || "",
    descricao: e.descricao || "",
    responsavel: e.responsavel || "",
    manejo: e,
    aplicacoes: json(e.aplicacoes, []),
    observacoes: e.observacoes || "",
    esperados: conferidos.length + ausentes.length,
    conferidos: conferidos.map((id) => ({ id, ...nome(id) })).sort((a, b) => ordemBrinco(a.brinco, b.brinco)),
    faltando: ausentes.map((id) => ({ id, ...nome(id) })).sort((a, b) => ordemBrinco(a.brinco, b.brinco)),
    fora: fora.slice().sort((a, b) => ordemBrinco(a.brinco, b.brinco)),
    semCadastro: fora.filter(semCad).sort((a, b) => ordemBrinco(a.brinco, b.brinco)),
    notas: todos.map((f, idx) => ({ ...f, idx })).filter((f) => f.nota).sort((a, b) => ordemBrinco(a.brinco, b.brinco))
  };
}
function pendenciasNotas(estado) {
  const out = [];
  estado.eventos.filter(ehManejoGeral).forEach((e) => {
    foraDoLoteDe(e).forEach((f, idx) => {
      if (!f.nota || f.notaOk) return;
      out.push({ manejoId: e.id, idx, data: e.data, lote: e.lote || "", descricao: e.descricao || "", responsavel: e.responsavel || "", animal: f.animal || "", brinco: f.brinco, tipo: f.tipo || "", sit: f.sit || "", obs: f.obs || "", semCadastro: !f.doLote && semCad(f), nota: f.nota });
    });
  });
  return out.sort((a, b) => (b.data || "").localeCompare(a.data || "") || ordemBrinco(a.brinco, b.brinco));
}
function efetivarNotas(estado, decisoes, opcoes2) {
  const hoje = (opcoes2 && opcoes2.now || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 10);
  const porManejo = /* @__PURE__ */ new Map();
  (decisoes || []).forEach((d) => {
    if (!porManejo.has(d.manejoId)) porManejo.set(d.manejoId, /* @__PURE__ */ new Map());
    porManejo.get(d.manejoId).set(d.idx, !!d.feito);
  });
  const eventos = [];
  let n = 0;
  porManejo.forEach((dec, manejoId) => {
    const e = estado.eventos.find((x) => x.id === manejoId && ehManejoGeral(x));
    if (!e) return;
    const lista5 = foraDoLoteDe(e).map((f, idx) => {
      if (!f.nota || !dec.has(idx)) return f;
      n++;
      const { notaOk, ...resto } = f;
      return dec.get(idx) ? { ...resto, notaOk: hoje } : resto;
    });
    eventos.push({ tipo: "manejo", id: e.id, campos: { foraDoLote: JSON.stringify(lista5) } });
  });
  return { mudancas: { eventos, matrizes: [] }, n };
}
function nomesDosAnimais(estado) {
  const mapa = new Map(estado.matrizes.map((m) => [m.id, { brinco: String(m.brinco), tipo: m.categoria || "Matriz" }]));
  estado.eventos.filter((e) => e.tipo === "nascimento").forEach((n) => {
    mapa.set(`c:${n.id}`, { brinco: String(n.brincoBezerro ?? "").trim() || "s/ n\xBA", tipo: n.sexo === "F\xEAmea" ? "Bezerra" : "Bezerro" });
  });
  (estado.touros || []).forEach((t) => {
    mapa.set(`t:${t.id}`, { brinco: String(t.brinco ?? "").trim() || "?", tipo: "Touro" });
  });
  return mapa;
}
var semCad = (f) => !!f.semCadastro || !f.animal;
var NOME_TIPO = { matriz: "Matriz", cria: "Cria", touro: "Touro", "": "Sem cadastro" };
var textoMudar = (f) => f.mudar === "pendente" ? "mudar de lote: esperando o propriet\xE1rio" : f.mudar === "aprovada" ? "lote trocado (confirmado)" : f.mudar === "recusada" ? "continua no lote dela" : "";
function relatorioConferencia(estado, manejoId) {
  const e = estado.eventos.find((x) => x.id === manejoId);
  if (!e) return { titulo: "Manejo", resumo: [], secoes: [] };
  const c = conferencia(estado, e);
  const aps = c.aplicacoes.map((a) => [a.tipo, a.produto].filter(Boolean).join(" ")).join(", ");
  return {
    titulo: `Manejo ${formatarDataBR(c.data)} \xB7 lote ${c.lote}`,
    subtitulo: [c.descricao, aps ? `Produtos: ${aps}` : "", c.responsavel ? `Respons\xE1vel: ${c.responsavel}` : "", c.manejo.manejoRef, c.observacoes ? `Obs.: ${c.observacoes}` : ""].filter(Boolean).join(" \xB7 "),
    resumo: [
      { rotulo: "Esperados no lote", valor: c.esperados },
      { rotulo: "Conferidos", valor: c.conferidos.length },
      { rotulo: "Faltando", valor: c.faltando.length },
      { rotulo: "De outro lote", valor: c.fora.length - c.semCadastro.length },
      { rotulo: "Sem cadastro", valor: c.semCadastro.length },
      ...c.notas.length ? [{ rotulo: "Observa\xE7\xF5es", valor: c.notas.length }] : []
    ],
    secoes: [
      { titulo: "Faltando (n\xE3o passaram no curral)", colunas: [{ k: "brinco", label: "Brinco", mono: true }, { k: "tipo", label: "Animal" }], linhas: c.faltando },
      {
        titulo: "De outro lote (passaram no curral)",
        colunas: [{ k: "brinco", label: "Brinco", mono: true }, { k: "animalSit", label: "Animal e situa\xE7\xE3o" }, { k: "obs", label: "Observa\xE7\xE3o" }, { k: "sit", label: "Lote" }],
        linhas: c.fora.filter((f) => !semCad(f)).map((f) => ({ ...f, animalSit: [NOME_TIPO[f.tipo] || "", f.sit].filter(Boolean).join(" \xB7 "), sit: textoMudar(f) }))
      },
      { titulo: "Sem cadastro (n\xE3o est\xE3o no banco de dados nem em nenhum lote)", colunas: [{ k: "brinco", label: "Brinco", mono: true }, { k: "obs", label: "Observa\xE7\xE3o" }], linhas: c.semCadastro },
      {
        titulo: "Observa\xE7\xF5es por brinco",
        colunas: [{ k: "brinco", label: "Brinco", mono: true }, { k: "nota", label: "Observa\xE7\xE3o", quebra: true }, { k: "animalSit", label: "Animal e situa\xE7\xE3o", quebra: true }, { k: "efet", label: "Efetivada" }],
        linhas: c.notas.map((f) => ({ ...f, animalSit: f.semCadastro || !f.animal ? "Sem cadastro" : [NOME_TIPO[f.tipo] || "", f.sit].filter(Boolean).join(" \xB7 "), efet: f.notaOk ? `sim, ${formatarDataBR(f.notaOk)}` : "pendente" }))
      },
      { titulo: "Conferidos", colunas: [{ k: "brinco", label: "Brinco", mono: true }, { k: "tipo", label: "Animal" }], linhas: c.conferidos }
    ]
  };
}
function relatorioManejosGerais(estado, ano) {
  const l = listarManejosGerais(estado, ano);
  return {
    titulo: `Manejos gerais ${ano || ""}`.trim(),
    resumo: [
      { rotulo: "Manejos", valor: l.length },
      { rotulo: "Animais conferidos", valor: l.reduce((s2, c) => s2 + c.conferidos.length, 0) },
      { rotulo: "Faltas", valor: l.reduce((s2, c) => s2 + c.faltando.length, 0) },
      { rotulo: "De outro lote", valor: l.reduce((s2, c) => s2 + c.fora.length, 0) }
    ],
    secoes: [{
      titulo: "Manejos",
      colunas: [
        { k: "data", label: "Data", mono: true },
        { k: "lote", label: "Lote" },
        { k: "descricao", label: "Manejo" },
        { k: "esp", label: "Esperados", align: "right", mono: true },
        { k: "conf", label: "Conferidos", align: "right", mono: true },
        { k: "falt", label: "Faltando", align: "right", mono: true },
        { k: "faltam", label: "Quem faltou" },
        { k: "fora", label: "De fora", align: "right", mono: true }
      ],
      linhas: l.map((c) => ({
        data: formatarDataBR(c.data),
        lote: c.lote,
        descricao: c.descricao,
        esp: c.esperados,
        conf: c.conferidos.length,
        falt: c.faltando.length,
        faltam: c.faltando.map((x) => x.brinco).join(", "),
        fora: c.fora.length
      }))
    }]
  };
}
function faltasRepetidas(estado, lote) {
  const l = listarManejosGerais(estado).filter((c) => mesmoLote(c.lote, lote)).slice(0, 3);
  if (l.length < 2) return [];
  const [a, b] = l;
  const emB = new Set(b.faltando.map((x) => x.id));
  return a.faltando.filter((x) => emB.has(x.id));
}

// src/manejo.js
var TIPOS_APLICACAO = ["Vacina reprodutiva", "Refor\xE7o Lepto", "Verm\xEDfugo", "Fortificante", "Estimulante", "Brucelose", "Horm\xF4nio", "Pour-on", "Brinco mosquicida", "Carrapaticida", "Outra"];
var MOTIVOS_DESCARTE = ["Vazia repetida", "Idade", "Problema de \xFAbere", "Problema de casco", "Baixa produ\xE7\xE3o", "Doen\xE7a", "Outro"];
var TIPOS_TOURO = ["S\xEAmen", "Touro vivo"];
var TIPOS_SEMEN = ["Convencional", "Sexado f\xEAmea", "Sexado macho"];
var ORIGENS_TOURO = ["Comprado", "Nascido na fazenda", "Emprestado"];
var DIAS_MIN_POS_PARTO_PADRAO = 35;
var DIAS_REPASSE_DEPOIS_IA = 17;
var DIAS_MONTA_PADRAO = 90;
var MODELOS_IATF = {
  "3 manejos": [
    { id: "D0", dias: 0, descricao: "Colocar o implante de progesterona e aplicar o estradiol", medicamentos: "Implante, benzoato de estradiol" },
    { id: "D8", dias: 8, descricao: "Retirar o implante e aplicar os horm\xF4nios", medicamentos: "eCG, prostaglandina, cipionato de estradiol" },
    { id: "D10", dias: 10, descricao: "Insemina\xE7\xE3o", medicamentos: "", ia: true }
  ],
  "4 manejos": [
    { id: "D0", dias: 0, descricao: "Colocar o implante de progesterona e aplicar o estradiol", medicamentos: "Implante, benzoato de estradiol" },
    { id: "D7", dias: 7, descricao: "Aplicar prostaglandina", medicamentos: "Prostaglandina" },
    { id: "D9", dias: 9, descricao: "Retirar o implante e aplicar os horm\xF4nios", medicamentos: "eCG, cipionato de estradiol" },
    { id: "D11", dias: 11, descricao: "Insemina\xE7\xE3o", medicamentos: "", ia: true }
  ]
};
var MANEJO_ENTRADA_MONTA = { id: "ENTRADA", dias: 0, descricao: "Entrada no lote dos touros", medicamentos: "Vacina reprodutiva, estimulante" };
var CALENDARIO_PADRAO = [
  { id: "reprodutiva", nome: "Vacina reprodutiva", tipo: "ciclo", publico: "matrizes", ativo: true },
  { id: "lepto", nome: "Refor\xE7o Lepto", tipo: "prenhez", meses: 6, publico: "cheias", ativo: true },
  { id: "brucelose", nome: "Brucelose", tipo: "idade", publico: "bezerras", idadeMin: 3, idadeMax: 8, unica: true, ativo: true }
];
var lista2 = (v) => Array.isArray(v) ? v.map(String) : String(v ?? "").split(",").map((x) => x.trim()).filter(Boolean);
var json2 = (v, padrao) => {
  if (Array.isArray(v) || v && typeof v === "object") return v;
  try {
    const r = JSON.parse(v);
    return r ?? padrao;
  } catch (e) {
    return padrao;
  }
};
var num = (v) => {
  const n = parseFloat(String(v ?? "").replace(",", "."));
  return isNaN(n) ? null : n;
};
var ordemBrinco2 = (a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true });
function normalizarTouro(t) {
  const tipo = t.tipo || (t.doses || t.custoDose || t.partida ? "S\xEAmen" : "");
  return { ...t, tipo, situacao: t.situacao || "Ativo" };
}
function estoqueSemen(t, eventos) {
  const usadas = eventos.filter((e) => e.tipo === "iatf" && e.touroId === t.id).length;
  const compradas = parseInt(t.doses, 10) || 0;
  const ajuste = parseInt(t.ajusteDoses, 10) || 0;
  return { compradas, usadas, ajuste, restantes: compradas + ajuste - usadas };
}
function andrologicoVencido(t, hoje) {
  if (t.tipo !== "Touro vivo") return false;
  if (!t.andrologicoData) return true;
  return diasEntre(t.andrologicoData, hoje || todayISO()) > 365;
}
var semensDisponiveis = (estado) => estado.touros.filter((t) => t.tipo !== "Touro vivo" && t.situacao !== "Inativo");
var tourosVivos = (estado) => estado.touros.filter((t) => t.tipo === "Touro vivo" && t.situacao !== "Inativo");
var nomeTouro = (estado, id) => {
  const t = estado.touros.find((x) => x.id === id);
  return t ? t.nome : "";
};
function validarTouro(t) {
  const erros = [];
  if (!String(t.nome || "").trim()) erros.push("Falta o nome.");
  if (!t.tipo) erros.push("Escolha se \xE9 s\xEAmen ou touro vivo.");
  return erros;
}
var CAMPOS_NUMERO_TOURO = ["doses", "ajusteDoses", "custoDose", "valorCompra", "pesoAtual", "circEscrotal"];
function prepararTouro(t, existente) {
  const agora = (/* @__PURE__ */ new Date()).toISOString();
  const out = { ...existente || {}, ...t, id: existente && existente.id || t.id || novoId(), createdAt: existente && existente.createdAt || agora, atualizadoEm: agora };
  CAMPOS_NUMERO_TOURO.forEach((k) => {
    if (out[k] !== void 0 && out[k] !== "") {
      const n = num(out[k]);
      out[k] = n === null ? "" : n;
    }
  });
  out.nome = String(out.nome || "").trim();
  return out;
}
function normalizarProtocolo(p) {
  return {
    ...p,
    tipo: p.tipo || "IATF",
    status: p.status || "Ativo",
    dataInicio: String(p.dataInicio || "").slice(0, 10),
    dataFim: String(p.dataFim || "").slice(0, 10),
    manejos: json2(p.manejos, []),
    animais: lista2(p.animais),
    touros: lista2(p.touros)
  };
}
function protocoloParaPlanilha(p) {
  return { ...p, manejos: JSON.stringify(p.manejos || []), animais: (p.animais || []).join(","), touros: (p.touros || []).join(",") };
}
var manejoIA = (p) => (p.manejos || []).find((m) => m.ia) || null;
var dataDoManejo = (p, m) => p.dataInicio ? addDias(p.dataInicio, parseInt(m.dias, 10) || 0) : "";
var dataIA = (p) => {
  const m = manejoIA(p);
  return m ? dataDoManejo(p, m) : "";
};
function fimDaMonta(p) {
  return p.dataFim || (p.dataInicio ? addDias(p.dataInicio, DIAS_MONTA_PADRAO) : "");
}
function manejosFeitos(estado, protocoloId) {
  return estado.eventos.filter((e) => e.tipo === "manejo" && e.protocoloId === protocoloId);
}
function agendaProtocolo(estado, p, hoje) {
  hoje = hoje || todayISO();
  const feitos = manejosFeitos(estado, p.id);
  return (p.manejos || []).map((m) => {
    const data = dataDoManejo(p, m);
    const feitosDele = feitos.filter((f) => f.manejoRef === m.id);
    const presentes = new Set(feitosDele.flatMap((f) => lista2(f.presentes)));
    return { ...m, data, feito: feitosDele.length > 0, feitos: feitosDele, presentes: presentes.size, atrasado: !feitosDele.length && data && data < hoje, hoje: data === hoje };
  });
}
function proximoManejo(estado, p, hoje) {
  return agendaProtocolo(estado, p, hoje).find((m) => !m.feito) || null;
}
function validarProtocolo(estado, p) {
  const erros = [];
  const avisos = [];
  if (!String(p.nome || "").trim()) erros.push("D\xEA um nome ao protocolo.");
  if (!p.dataInicio) erros.push(p.tipo === "Monta" ? "Falta a data de entrada na monta." : "Falta a data do D0.");
  if (!(p.animais || []).length) erros.push("Coloque pelo menos um animal.");
  if (p.tipo === "IATF" && !manejoIA(p)) erros.push("Marque qual manejo \xE9 a insemina\xE7\xE3o.");
  if (p.tipo === "Monta" && !(p.touros || []).length) avisos.push("Nenhum touro escolhido para o lote.");
  const dias = (p.manejos || []).map((m) => parseInt(m.dias, 10));
  if (dias.some((d) => isNaN(d) || d < 0)) erros.push("Os dias dos manejos precisam ser n\xFAmeros (0, 7, 9...).");
  if (new Set((p.manejos || []).map((m) => m.id)).size !== (p.manejos || []).length) erros.push("Dois manejos com o mesmo nome (ex.: D0).");
  return { erros, avisos };
}
function prepararProtocolo(p, existente) {
  const agora = (/* @__PURE__ */ new Date()).toISOString();
  return {
    ...existente || {},
    ...p,
    id: existente && existente.id || p.id || novoId(),
    dataFim: p.tipo === "Monta" ? p.dataFim || (p.dataInicio ? addDias(p.dataInicio, DIAS_MONTA_PADRAO) : "") : p.dataFim || "",
    custoTotal: p.custoTotal === "" || p.custoTotal === void 0 ? "" : num(p.custoTotal) ?? "",
    createdAt: existente && existente.createdAt || agora,
    atualizadoEm: agora
  };
}
function montaDeRepasse(estado, p, opcoes2) {
  const op = opcoes2 || {};
  const ia = dataIA(p) || p.dataInicio;
  const entrada = op.dataEntrada || addDias(ia, DIAS_REPASSE_DEPOIS_IA);
  const vivas = new Set(estado.matrizes.filter((m) => m.status !== "Morta" && m.status !== "Vendida" && m.status !== "Descarte").map((m) => m.id));
  return {
    tipo: "Monta",
    nome: `Repasse de ${p.nome}`,
    dataInicio: entrada,
    dataFim: addDias(entrada, op.dias || DIAS_MONTA_PADRAO),
    status: "Ativo",
    touros: op.touros || [],
    animais: (p.animais || []).filter((id) => vivas.has(id)),
    origemId: p.id,
    manejos: [{ ...MANEJO_ENTRADA_MONTA, medicamentos: "", descricao: "Entrada no lote dos touros (repasse)" }],
    semenPadrao: "",
    tecnico: "",
    custoTotal: "",
    custoObs: "",
    observacoes: ""
  };
}
function protocolosDoAnimal(estado, matrizId) {
  return (estado.protocolos || []).filter((p) => (p.animais || []).includes(matrizId)).sort((a, b) => (b.dataInicio || "").localeCompare(a.dataInicio || ""));
}
function partosDe(m, eventos) {
  return eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === m.id).length + (parseInt(m.partosAnteriores, 10) || 0);
}
function ultimoServico(estado, matrizId, ate) {
  const iatfs = estado.eventos.filter((e) => e.tipo === "iatf" && e.matrizId === matrizId && e.data && (!ate || e.data <= ate)).sort((a, b) => b.data.localeCompare(a.data));
  const montas = protocolosDoAnimal(estado, matrizId).filter((p) => p.tipo === "Monta" && p.dataInicio && (!ate || p.dataInicio <= ate));
  const iatf = iatfs[0] || null;
  const monta = montas[0] || null;
  const descIatf = iatf ? `IATF ${formatarDataBR(iatf.data)}${nomeTouroEvento(iatf, estado.touros) ? ` \xB7 ${nomeTouroEvento(iatf, estado.touros)}` : ""}` : "";
  const touros = monta ? (monta.touros || []).map((id) => nomeTouro(estado, id)).filter(Boolean) : [];
  const descMonta = monta ? `Monta ${formatarDataBR(monta.dataInicio)} a ${formatarDataBR(fimDaMonta(monta))}${touros.length ? ` \xB7 ${touros.join(" ou ")}` : ""}` : "";
  let texto = "";
  if (iatf && monta) texto = monta.dataInicio > iatf.data ? `${descIatf}; depois ${descMonta}` : descIatf;
  else texto = descIatf || descMonta;
  return { iatf, monta, texto };
}
function infoVaca(estado, m, hoje) {
  hoje = hoje || todayISO();
  const ev = estado.eventos;
  const parto = ultimoPartoDe(m.id, ev);
  const diags = ev.filter((e) => e.tipo === "diagnostico" && e.matrizId === m.id && e.data).sort((a, b) => b.data.localeCompare(a.data));
  const serv = ultimoServico(estado, m.id);
  return {
    matriz: m,
    brinco: m.brinco,
    categoria: m.categoria || "",
    lote: m.lote || "",
    status: m.status,
    crias: partosDe(m, ev),
    ultimoParto: parto,
    diasParida: parto ? diasEntre(parto, hoje) : null,
    ultimoServico: serv,
    ultimoToque: diags[0] || null,
    vacina: situacaoVacinaVaca(estado, m, hoje),
    idade: m.dataNascimento ? idadeMesesDias(m.dataNascimento, hoje) : null
  };
}
function avisosParaProtocolo(estado, info, cfg, outroProtocoloAtivo) {
  const min = parseInt((cfg || {}).diasMinPosParto, 10) || DIAS_MIN_POS_PARTO_PADRAO;
  const a = [];
  if (info.status === "Cheia") a.push("Est\xE1 CHEIA");
  if (info.status === "Descarte") a.push("Marcada para descarte");
  if (info.diasParida !== null && info.diasParida < min) a.push(`Parida h\xE1 s\xF3 ${info.diasParida} dias`);
  if (outroProtocoloAtivo) a.push(`J\xE1 est\xE1 em ${outroProtocoloAtivo.nome}`);
  return a;
}
function aplicarManejo(estado, form, opcoes2) {
  const op = opcoes2 || {};
  const now = op.now || (/* @__PURE__ */ new Date()).toISOString();
  const p = form.protocolo || null;
  const m = form.manejo || null;
  const presentes = [...new Set(form.presentes || [])];
  const erros = [];
  if (!form.data) erros.push("Falta a data.");
  if (!presentes.length) erros.push("Marque pelo menos um animal presente.");
  if (m && m.ia && form.responsavel === void 0) {
  }
  if (erros.length) return { erros };
  const ausentes = p ? (p.animais || []).filter((id) => !presentes.includes(id)) : [];
  const idManejo = op.id || novoId();
  const manejo = {
    id: idManejo,
    tipo: "manejo",
    data: form.data,
    protocoloId: p ? p.id : form.protocoloId || "",
    etapa: form.etapa || (m ? m.id : "Vacina\xE7\xE3o"),
    manejoRef: m ? m.id : form.manejoRef || "",
    responsavel: form.responsavel || "",
    descricao: form.descricao || (m ? m.descricao : ""),
    aplicacoes: JSON.stringify((form.aplicacoes || []).filter((x) => x && x.tipo)),
    presentes: presentes.join(","),
    ausentes: ausentes.join(","),
    observacoes: form.observacoes || "",
    createdAt: now
  };
  const eventosNovos = [manejo];
  if (p && m && m.ia) {
    presentes.forEach((matrizId, i) => {
      const parto = ultimoPartoDe(matrizId, estado.eventos);
      const anteriores = estado.eventos.filter((e) => e.tipo === "iatf" && e.matrizId === matrizId && (!parto || e.data > parto) && e.data < form.data).length;
      eventosNovos.push({
        id: `${idManejo}-ia${i}`,
        tipo: "iatf",
        data: form.data,
        matrizId,
        tipoServico: "IATF",
        numeroServico: anteriores === 0 ? "1\xAA" : anteriores === 1 ? "2\xAA" : "3\xAA ou mais",
        dataInicioProtocolo: p.dataInicio,
        touroId: form.semen && form.semen[matrizId] || form.semenPadrao || p.semenPadrao || "",
        touroOutro: "",
        tecnico: form.responsavel || p.tecnico || "",
        custo: "",
        observacoes: "",
        protocoloId: p.id,
        manejoRef: m.id,
        createdAt: now
      });
    });
  }
  return { estado: { ...estado, eventos: [...estado.eventos, ...eventosNovos] }, eventosNovos, erros: [] };
}
function acharNoProtocolo(estado, p, brinco) {
  const r = acharMatrizPorBrinco(estado.matrizes, brinco);
  if (!r.matriz) return { erro: `N\xE3o achei a vaca ${String(brinco).trim()}. Confira o n\xFAmero.` };
  if (p && !(p.animais || []).includes(r.matriz.id)) return { matriz: r.matriz, fora: true, erro: `A vaca ${r.matriz.brinco} n\xE3o est\xE1 no protocolo ${p.nome}. Verifique.` };
  return { matriz: r.matriz };
}
function elegiveisToque(estado) {
  return estado.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta" && (noPlantel(m) || m.categoria === "Novilha")).sort((a, b) => ordemBrinco2(a.brinco, b.brinco));
}
function concepcaoPeloToque(data, dg) {
  const n = parseInt(dg, 10);
  if (!data || isNaN(n)) return "";
  return addDias(data, -n);
}
function origemDaPrenhez(estado, matrizId, concepcao) {
  if (!concepcao) return null;
  const iatfs = estado.eventos.filter((e) => e.tipo === "iatf" && e.matrizId === matrizId && e.data && Math.abs(diasEntre(e.data, concepcao)) <= 12);
  if (iatfs.length) {
    iatfs.sort((a, b) => Math.abs(diasEntre(a.data, concepcao)) - Math.abs(diasEntre(b.data, concepcao)));
    const e = iatfs[0];
    const nome = nomeTouroEvento(e, estado.touros);
    if (!/repasse|monta/i.test(e.tipoServico || "")) return { origem: "IATF", data: e.data, iatf: e, pai: nome, rotulo: `IATF de ${formatarDataBR(e.data)}${nome ? ` \xB7 ${nome}` : ""}` };
  }
  const montas = protocolosDoAnimal(estado, matrizId).filter((p) => p.tipo === "Monta" && p.dataInicio && concepcao >= addDias(p.dataInicio, -5) && concepcao <= addDias(fimDaMonta(p), 5));
  if (montas.length) {
    const p = montas[0];
    const touros = (p.touros || []).map((id) => nomeTouro(estado, id)).filter(Boolean);
    return { origem: "Monta", protocolo: p, pai: touros.length ? `Monta: ${touros.join(" ou ")}` : "Monta natural", rotulo: `Monta (${p.nome})${touros.length ? ` \xB7 ${touros.join(" ou ")}` : ""}` };
  }
  return null;
}
function previsaoPeloToque(data, dg) {
  const c = concepcaoPeloToque(data, dg);
  return c ? addDias(c, PERIODO_GESTACAO_DIAS) : "";
}
function avisosToque(estado, m, marca, data, cfg) {
  const a = [];
  const parto = ultimoPartoDe(m.id, estado.eventos);
  const min = parseInt((cfg || {}).diasMinPosParto, 10) || DIAS_MIN_POS_PARTO_PADRAO;
  if (marca && marca.resultado === "Cheia") {
    const c = concepcaoPeloToque(data, marca.dg);
    if (marca.dg === "" || marca.dg === void 0 || marca.dg === null) a.push("Falta o n\xFAmero de dias de prenhez.");
    else if (parseInt(marca.dg, 10) > 290) a.push("Mais de 290 dias de prenhez: confira.");
    else if (c && parto && c <= parto) a.push(`Os dias de prenhez n\xE3o batem com o parto de ${formatarDataBR(parto)}. Confira.`);
    else if (c && !origemDaPrenhez(estado, m.id, c)) a.push("A prenhez n\xE3o bate com nenhuma IATF nem monta registrada.");
  }
  if (marca && marca.resultado === "Vazia" && m.status === "Cheia") a.push("Estava CHEIA e agora deu vazia: perda?");
  if (parto && diasEntre(parto, data) < min && (!marca || marca.resultado !== "Cheia")) a.push(`Parida h\xE1 s\xF3 ${diasEntre(parto, data)} dias.`);
  return a;
}
function aplicarToque(estado, sessao, marcas, opcoes2) {
  const op = opcoes2 || {};
  const now = op.now || (/* @__PURE__ */ new Date()).toISOString();
  let atual = estado;
  const eventosParaGravar = [];
  const matrizesMap = /* @__PURE__ */ new Map();
  const aplicados = [];
  const rejeitados = [];
  marcas.forEach((mk, i) => {
    const m = atual.matrizes.find((x) => x.id === mk.matrizId);
    if (!m) {
      rejeitados.push({ marca: mk, motivo: "vaca n\xE3o encontrada" });
      return;
    }
    const resultado = mk.resultado === "Cheia" ? "Prenhe" : mk.resultado;
    const form = {
      matrizId: m.id,
      data: sessao.data,
      resultado,
      metodo: sessao.metodo || "Toque retal",
      dg: mk.resultado === "Cheia" ? mk.dg ?? "" : "",
      veterinario: sessao.veterinario || "",
      motivo: mk.resultado === "Descarte" ? mk.motivo || "Descarte no toque" : "",
      toqueId: sessao.id,
      apta: mk.apta || "",
      observacoes: mk.observacoes || ""
    };
    if (jaExiste("diagnostico", form, atual)) {
      rejeitados.push({ marca: mk, motivo: `a vaca ${m.brinco} j\xE1 tem toque em ${formatarDataBR(sessao.data)}` });
      return;
    }
    const r = aplicarLancamento(atual, "diagnostico", form, { id: `${sessao.id}-${m.id}`, now });
    atual = r.estado;
    r.eventosNovos.forEach((e) => eventosParaGravar.push({ tipo: e.tipo, evento: e }));
    r.matrizesAlteradas.forEach((x) => matrizesMap.set(x.id, x));
    if (mk.apta === "Sim" && m.categoria === "Novilha" && m.destino && m.destino !== "Matriz") {
      const nova = { ...matrizesMap.get(m.id) || atual.matrizes.find((x) => x.id === m.id), destino: "Matriz" };
      atual = { ...atual, matrizes: atual.matrizes.map((x) => x.id === m.id ? nova : x) };
      matrizesMap.set(m.id, nova);
    }
    aplicados.push({ marca: mk, matriz: m, indice: i });
  });
  if (aplicados.length) {
    const manejo = {
      id: `${sessao.id}-mj-${now.replace(/\D/g, "").slice(-9)}`,
      tipo: "manejo",
      data: sessao.data,
      protocoloId: "",
      etapa: "Toque",
      manejoRef: sessao.id,
      responsavel: sessao.veterinario || "",
      descricao: `Toque (${sessao.metodo || "Toque retal"})`,
      aplicacoes: JSON.stringify((sessao.aplicacoes || []).filter((x) => x && x.tipo)),
      presentes: aplicados.map((x) => x.matriz.id).join(","),
      ausentes: "",
      observacoes: sessao.observacoes || "",
      createdAt: now
    };
    atual = { ...atual, eventos: [...atual.eventos, manejo] };
    eventosParaGravar.push({ tipo: "manejo", evento: manejo });
  }
  return { estado: atual, eventosParaGravar, matrizesParaGravar: [...matrizesMap.values()], tourosParaGravar: [], aplicados, rejeitados };
}
function listarToques(estado) {
  const mapa = /* @__PURE__ */ new Map();
  estado.eventos.filter((e) => e.tipo === "diagnostico" && e.toqueId).forEach((e) => {
    if (!mapa.has(e.toqueId)) mapa.set(e.toqueId, { id: e.toqueId, data: e.data, veterinario: e.veterinario || "", diags: [] });
    mapa.get(e.toqueId).diags.push(e);
  });
  return [...mapa.values()].sort((a, b) => (b.data || "").localeCompare(a.data || ""));
}
function resumoToque(estado, toqueId) {
  const diags = estado.eventos.filter((e) => e.tipo === "diagnostico" && e.toqueId === toqueId);
  const data = diags[0] ? diags[0].data : "";
  const brincos = mapaBrincos(estado.matrizes);
  const matPorId = new Map(estado.matrizes.map((m) => [m.id, m]));
  const linhas = diags.map((d) => {
    const m = matPorId.get(d.matrizId) || {};
    const novilhaAval = d.apta === "Sim" || d.apta === "N\xE3o";
    const c = d.resultado === "Prenhe" ? concepcaoPeloToque(d.data, d.dg) : "";
    const ori = c ? origemDaPrenhez(estado, d.matrizId, c) : null;
    const serv = ultimoServico(estado, d.matrizId, d.data);
    let grupoProt = "Sem protocolo";
    if (ori && ori.origem === "IATF") {
      const p = (estado.protocolos || []).find((x) => x.id === ori.iatf.protocoloId);
      grupoProt = p ? p.nome : `IATF de ${formatarDataBR(ori.iatf.data)}`;
    } else if (ori && ori.origem === "Monta") grupoProt = ori.protocolo.nome;
    else if (serv.iatf && serv.iatf.protocoloId) {
      const p = (estado.protocolos || []).find((x) => x.id === serv.iatf.protocoloId);
      grupoProt = p ? p.nome : grupoProt;
    } else if (serv.monta) grupoProt = serv.monta.nome;
    else if (serv.iatf) grupoProt = `IATF de ${formatarDataBR(serv.iatf.data)}`;
    return {
      d,
      m,
      brinco: brincos[d.matrizId] || "?",
      categoria: m.categoria || "",
      lote: m.lote || "",
      novilhaAval,
      resultado: d.resultado === "Prenhe" ? "Cheia" : d.resultado,
      dg: d.dg,
      previsao: d.resultado === "Prenhe" ? previsaoPeloToque(d.data, d.dg) : "",
      origem: ori ? ori.rotulo : "",
      grupoProt,
      semen: ori && ori.origem === "IATF" ? ori.pai || "sem nome" : "",
      monta: ori && ori.origem === "Monta" ? ori.pai : ""
    };
  });
  const avaliadasPrenhez = linhas.filter((l) => !(l.novilhaAval && l.resultado !== "Cheia"));
  const taxa = (ls) => {
    const ch = ls.filter((l) => l.resultado === "Cheia").length;
    const tot = ls.filter((l) => l.resultado === "Cheia" || l.resultado === "Vazia").length;
    return { cheias: ch, total: tot, pct: tot ? Math.round(ch / tot * 100) : null };
  };
  const agrupar = (chaveFn, ls) => {
    const mp = /* @__PURE__ */ new Map();
    ls.forEach((l) => {
      const k = chaveFn(l) || "N\xE3o informado";
      if (!mp.has(k)) mp.set(k, []);
      mp.get(k).push(l);
    });
    return [...mp.entries()].map(([k, v]) => ({ chave: k, ...taxa(v) })).sort((a, b) => b.total - a.total);
  };
  const elegiveis = elegiveisToque(estado).filter((m) => !(m.dataBaixa && m.dataBaixa < data));
  const avaliados = new Set(diags.map((d) => d.matrizId));
  return {
    data,
    total: linhas.length,
    linhas,
    cheias: linhas.filter((l) => l.resultado === "Cheia").length,
    vazias: linhas.filter((l) => l.resultado === "Vazia" && !l.novilhaAval).length,
    descartes: linhas.filter((l) => l.resultado === "Descarte").length,
    aptas: linhas.filter((l) => l.d.apta === "Sim").length,
    naoAptas: linhas.filter((l) => l.d.apta === "N\xE3o").length,
    geral: taxa(avaliadasPrenhez),
    porProtocolo: agrupar((l) => l.grupoProt, avaliadasPrenhez),
    porSemen: agrupar((l) => l.semen, avaliadasPrenhez.filter((l) => l.semen)),
    porMonta: agrupar((l) => l.monta, avaliadasPrenhez.filter((l) => l.monta)),
    porLote: agrupar((l) => l.lote, avaliadasPrenhez),
    porCategoria: agrupar((l) => l.categoria, avaliadasPrenhez),
    ausentes: elegiveis.filter((m) => !avaliados.has(m.id)),
    vaziasIds: linhas.filter((l) => l.resultado === "Vazia" && !l.novilhaAval).map((l) => l.d.matrizId),
    aptasIds: linhas.filter((l) => l.d.apta === "Sim").map((l) => l.d.matrizId)
  };
}
function calendarioVacinas(cfg) {
  const salvo = json2((cfg || {}).calendarioVacinas, null);
  if (!Array.isArray(salvo) || !salvo.length) return CALENDARIO_PADRAO.map((r) => ({ ...r }));
  const ids4 = new Set(salvo.map((r) => r.id));
  return [...salvo, ...CALENDARIO_PADRAO.filter((r) => !ids4.has(r.id))];
}
function aplicacoesPorAnimal(estado) {
  const mapa = /* @__PURE__ */ new Map();
  estado.eventos.filter((e) => e.tipo === "manejo").forEach((e) => {
    const aps = json2(e.aplicacoes, []);
    if (!aps.length) return;
    lista2(e.presentes).forEach((id) => {
      if (!mapa.has(id)) mapa.set(id, []);
      aps.forEach((a) => mapa.get(id).push({ data: e.data, tipo: a.tipo, produto: a.produto || "", manejoId: e.id, etapa: e.etapa }));
    });
  });
  mapa.forEach((l) => l.sort((a, b) => (a.data || "").localeCompare(b.data || "")));
  return mapa;
}
function concepcaoAtual(estado, m) {
  if (m.status !== "Cheia") return "";
  const prev = previsaoPartoInfo(m.id, estado.eventos);
  if (!prev || !prev.data) return "";
  return addDias(prev.data, -PERIODO_GESTACAO_DIAS);
}
function situacaoVacinaVaca(estado, m, hoje, cache) {
  hoje = hoje || todayISO();
  const aps = (cache || aplicacoesPorAnimal(estado)).get(m.id) || [];
  const parto = ultimoPartoDe(m.id, estado.eventos);
  const desde = parto || addDias(hoje, -365);
  const reprod = aps.filter((a) => a.tipo === "Vacina reprodutiva" && a.data >= desde);
  const out = { inicial: reprod.length ? reprod[reprod.length - 1].data : "", reforco: null, pendente: false, texto: "" };
  if (m.status === "Cheia") {
    const c = concepcaoAtual(estado, m);
    if (c) {
      const prazo = addMeses(c, 6);
      const feito = aps.filter((a) => a.tipo === "Refor\xE7o Lepto" && a.data >= c).pop();
      const dias = diasEntre(hoje, prazo);
      out.reforco = { concepcao: c, prazo, feito: feito ? feito.data : "", atrasoDias: !feito && dias < 0 ? -dias : 0, faltam: !feito && dias >= 0 ? dias : null };
    }
  }
  const partes = [];
  if (!out.inicial && m.status !== "Descarte") {
    partes.push("Sem vacina reprodutiva registrada");
    out.pendente = true;
  }
  if (out.reforco) {
    if (out.reforco.feito) partes.push(`Lepto em dia (refor\xE7o ${formatarDataBR(out.reforco.feito)})`);
    else if (out.reforco.atrasoDias) {
      partes.push(`Refor\xE7o Lepto ATRASADO h\xE1 ${out.reforco.atrasoDias} dias`);
      out.pendente = true;
    } else {
      partes.push(`Refor\xE7o Lepto em ${formatarDataBR(out.reforco.prazo)}`);
      if (out.reforco.faltam <= 30) out.pendente = true;
    }
  } else if (out.inicial) partes.push(`Vacina reprodutiva em ${formatarDataBR(out.inicial)}`);
  out.texto = partes.join(" \xB7 ");
  out.nivel = out.reforco && out.reforco.atrasoDias ? "atrasada" : out.pendente ? "pendente" : "ok";
  return out;
}
function pendenciasVacinas(estado, cfg, hoje) {
  hoje = hoje || todayISO();
  const cal = calendarioVacinas(cfg).filter((r) => r.ativo !== false);
  const cache = aplicacoesPorAnimal(estado);
  const out = [];
  const matrizes = estado.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta");
  const plantel = matrizes.filter(noPlantel);
  cal.forEach((r) => {
    if (r.id === "reprodutiva") {
      plantel.forEach((m) => {
        const s2 = situacaoVacinaVaca(estado, m, hoje, cache);
        if (!s2.inicial && m.status !== "Descarte") out.push({ regra: r, animalId: m.id, brinco: m.brinco, tipo: m.categoria, situacao: "Sem registro neste ciclo", nivel: "pendente", confirmar: true, status: m.status });
      });
    } else if (r.id === "lepto") {
      plantel.filter((m) => m.status === "Cheia").forEach((m) => {
        const s2 = situacaoVacinaVaca(estado, m, hoje, cache);
        if (!s2.reforco || s2.reforco.feito) return;
        const faltam = s2.reforco.faltam;
        if (s2.reforco.atrasoDias) out.push({ regra: r, animalId: m.id, brinco: m.brinco, tipo: m.categoria, prazo: s2.reforco.prazo, situacao: `Atrasado h\xE1 ${s2.reforco.atrasoDias} dias`, nivel: "atrasada", status: m.status });
        else out.push({ regra: r, animalId: m.id, brinco: m.brinco, tipo: m.categoria, prazo: s2.reforco.prazo, situacao: faltam <= 30 ? `Vence em ${faltam} dias` : `Em ${formatarDataBR(s2.reforco.prazo)}`, nivel: faltam <= 30 ? "pendente" : "futura", status: m.status });
      });
    } else if (r.tipo === "idade") {
      const min = num(r.idadeMin) ?? 3;
      const max = num(r.idadeMax) ?? 8;
      listarCrias(estado, hoje).filter((c) => c.ativa && !c.historico && (r.publico !== "bezerras" || c.sexo === "F\xEAmea") && c.nascData).forEach((c) => {
        const id = c.novilha ? c.novilha.id : `c:${c.id}`;
        const feitas = [...cache.get(id) || [], ...cache.get(`c:${c.id}`) || []].filter((a) => a.tipo === r.nome || r.id === "brucelose" && a.tipo === "Brucelose");
        if (feitas.length && r.unica !== false) return;
        const ini = addMeses(c.nascData, min);
        const fim = addMeses(c.nascData, max);
        if (hoje < addDias(ini, -15)) return;
        const situacao = hoje > fim ? `Passou dos ${max} meses sem vacinar${r.id === "brucelose" ? " (usar RB51)" : ""}` : hoje < ini ? `Faz ${min} meses em ${formatarDataBR(ini)}` : `Vacinar at\xE9 ${formatarDataBR(fim)}`;
        out.push({ regra: r, animalId: id, brinco: c.brinco, tipo: c.sexo === "F\xEAmea" ? "Bezerra" : "Bezerro", prazo: fim, situacao, nivel: hoje > fim ? "atrasada" : hoje < ini ? "futura" : "pendente", mae: c.maeBrinco });
      });
    } else if (r.tipo === "periodo") {
      const meses3 = num(r.intervaloMeses) || 12;
      const alvo = r.publico === "cheias" ? plantel.filter((m) => m.status === "Cheia") : r.publico === "matrizes" ? plantel : matrizes;
      alvo.forEach((m) => {
        const ult = (cache.get(m.id) || []).filter((a) => a.tipo === r.nome).pop();
        const prazo = ult ? addMeses(ult.data, meses3) : "";
        if (ult && diasEntre(hoje, prazo) > 30) return;
        out.push({ regra: r, animalId: m.id, brinco: m.brinco, tipo: m.categoria, prazo, situacao: !ult ? "Nunca registrada" : prazo < hoje ? `Venceu em ${formatarDataBR(prazo)}` : `Vence em ${formatarDataBR(prazo)}`, nivel: !ult || prazo < hoje ? "atrasada" : "pendente", status: m.status });
      });
    }
  });
  const peso = { atrasada: 0, pendente: 1, futura: 2 };
  return out.sort((a, b) => peso[a.nivel] - peso[b.nivel] || ordemBrinco2(a.brinco, b.brinco));
}
function manejoConfirmacaoVacina(matrizIds, data, tipo, opcoes2) {
  const now = opcoes2 && opcoes2.now || (/* @__PURE__ */ new Date()).toISOString();
  return {
    id: `vac-${novoId()}`,
    tipo: "manejo",
    data,
    protocoloId: "",
    etapa: "Confirma\xE7\xE3o de vacina",
    manejoRef: "",
    responsavel: "",
    descricao: "Vacina j\xE1 aplicada, confirmada no app",
    aplicacoes: JSON.stringify([{ tipo: tipo || "Vacina reprodutiva" }]),
    presentes: matrizIds.join(","),
    ausentes: "",
    observacoes: "",
    createdAt: now
  };
}
function paiProvavel(estado, nasc) {
  if (!nasc || !nasc.matrizId || !nasc.data) return null;
  const c = addDias(nasc.data, -PERIODO_GESTACAO_DIAS);
  const iatfs = estado.eventos.filter((e) => e.tipo === "iatf" && e.matrizId === nasc.matrizId && e.data && !/repasse|monta/i.test(e.tipoServico || "")).filter((e) => {
    const d = diasEntre(e.data, nasc.data);
    return d >= 250 && d <= 320;
  });
  if (iatfs.length) return null;
  const montas = protocolosDoAnimal(estado, nasc.matrizId).filter((p3) => p3.tipo === "Monta" && p3.dataInicio && c >= addDias(p3.dataInicio, -20) && c <= addDias(fimDaMonta(p3), 20));
  if (!montas.length) return null;
  const p = montas[0];
  const touros = (p.touros || []).map((id) => nomeTouro(estado, id)).filter(Boolean);
  return { origem: "Monta", pai: touros.length ? touros.join(" ou ") : "Monta natural", rotulo: touros.length ? `Monta \xB7 ${touros.join(" ou ")}` : `Monta (${p.nome})`, protocolo: p };
}
var colsRel = (pares) => pares.map(([k, label, extra]) => ({ k, label, ...extra || {} }));
function relatorioVacasPorStatus(estado, status, hoje) {
  hoje = hoje || todayISO();
  const cache = aplicacoesPorAnimal(estado);
  const vacas = estado.matrizes.filter(noPlantel).filter((m) => !status || m.status === status).sort((a, b) => ordemBrinco2(a.brinco, b.brinco));
  const linhas = vacas.map((m) => {
    const i = infoVaca(estado, m, hoje);
    const prev = m.status === "Cheia" ? previsaoPartoInfo(m.id, estado.eventos) : null;
    const vac = situacaoVacinaVaca(estado, m, hoje, cache);
    return {
      brinco: m.brinco,
      categoria: m.categoria || "",
      lote: m.lote || "",
      status: m.status,
      crias: i.crias,
      ultimoParto: i.ultimoParto ? formatarDataBR(i.ultimoParto) : "\u2014",
      diasParida: i.diasParida ?? "\u2014",
      servico: i.ultimoServico.texto || "\u2014",
      dataToque: i.ultimoToque ? formatarDataBR(i.ultimoToque.data) : "\u2014",
      toque: i.ultimoToque ? `${resultadoToqueDg(i.ultimoToque)}${antesDoParto(i.ultimoToque, i.ultimoParto)}` : "\u2014",
      previsao: prev && prev.data ? formatarDataBR(prev.data) : "\u2014",
      vacina: vac.texto || "\u2014"
    };
  });
  const titulo = status === "Cheia" ? "Matrizes prenhas (cheias)" : status === "Vazia" ? "Matrizes vazias" : "Situa\xE7\xE3o das matrizes";
  const base = [["brinco", "Brinco", { mono: true }], ["categoria", "Categoria"], ["lote", "Lote"], ["crias", "Crias", { align: "right", mono: true }], ["ultimoParto", "\xDAltimo parto", { mono: true }]];
  const colunas2 = status === "Cheia" ? colsRel([...base, ["dataToque", "Data do toque", { mono: true }], ["toque", "Resultado do toque"], ["previsao", "Previs\xE3o de parto", { mono: true }], ["servico", "Servi\xE7o"], ["vacina", "Vacina"]]) : status === "Vazia" ? colsRel([...base, ["diasParida", "Dias parida", { align: "right", mono: true }], ["servico", "\xDAltimo servi\xE7o"], ["dataToque", "Data do toque", { mono: true }], ["toque", "Resultado do toque"], ["vacina", "Vacina"]]) : colsRel([...base.slice(0, 3), ["status", "Situa\xE7\xE3o"], ...base.slice(3), ["dataToque", "Data do toque", { mono: true }], ["toque", "Resultado do toque"], ["previsao", "Previs\xE3o", { mono: true }]]);
  return {
    titulo,
    resumo: [
      { rotulo: "Matrizes", valor: linhas.length },
      ...status ? [] : [{ rotulo: "Cheias", valor: vacas.filter((m) => m.status === "Cheia").length }, { rotulo: "Vazias", valor: vacas.filter((m) => m.status === "Vazia").length }, { rotulo: "Descarte", valor: vacas.filter((m) => m.status === "Descarte").length }],
      { rotulo: "Vacina pendente", valor: vacas.filter((m) => situacaoVacinaVaca(estado, m, hoje, cache).pendente).length }
    ],
    secoes: [{ titulo: "Vaca por vaca (ordem de brinco)", colunas: colunas2, linhas }]
  };
}
function relatorioCriasPorSexo(estado, ano, hoje) {
  hoje = hoje || todayISO();
  const crias = listarCrias(estado, hoje).filter((c) => ano === "todos" || anoDe(c.nascData) === ano);
  const linhaDe2 = (c) => ({
    brinco: c.brinco || "\u2014",
    nasc: c.nascData ? formatarDataBR(c.nascData) : "\u2014",
    mes: c.nascData ? c.nascData.slice(5, 7) + "/" + c.nascData.slice(2, 4) : "\u2014",
    idade: c.nascData ? (idadeMesesDias(c.nascData, hoje) || {}).texto || "\u2014" : "\u2014",
    mae: c.maeBrinco || "\u2014",
    pai: (paiProvavel(estado, c.nasc) || {}).rotulo || c.origem.rotulo || "\u2014",
    peso: c.pesoAtual ? `${c.pesoAtual} kg` : "\u2014",
    pesoData: c.pesoData ? formatarDataBR(c.pesoData) : "\u2014",
    situacao: c.situacao
  });
  const cols = colsRel([["brinco", "Brinco", { mono: true }], ["nasc", "Nascimento", { mono: true }], ["idade", "Idade"], ["mae", "M\xE3e", { mono: true }], ["pai", "Origem / pai"], ["peso", "\xDAltimo peso", { align: "right", mono: true }], ["pesoData", "Pesado em", { mono: true }], ["situacao", "Situa\xE7\xE3o"]]);
  const por = (sx) => crias.filter((c) => c.sexo === sx).sort((a, b) => ordemBrinco2(a.brinco, b.brinco)).map(linhaDe2);
  const f = por("F\xEAmea");
  const m = por("Macho");
  return {
    titulo: `Crias por sexo \xB7 ${ano === "todos" ? "todos os anos" : ano}`,
    resumo: [{ rotulo: "Crias", valor: crias.length }, { rotulo: "F\xEAmeas", valor: f.length }, { rotulo: "Machos", valor: m.length }, { rotulo: "Ainda no rebanho", valor: crias.filter((c) => c.ativa).length }],
    secoes: [{ titulo: "F\xEAmeas (ordem num\xE9rica)", colunas: cols, linhas: f }, { titulo: "Machos (ordem num\xE9rica)", colunas: cols, linhas: m }]
  };
}
function relatorioDescartes(estado, ano) {
  const brincos = mapaBrincos(estado.matrizes);
  const toques = ultimosToques(estado.eventos);
  const desc = estado.eventos.filter((e) => e.tipo === "descarte" && (ano === "todos" || anoDe(e.data) === ano)).sort((a, b) => (a.data || "").localeCompare(b.data || ""));
  const marcadas = estado.matrizes.filter((m) => m.status === "Descarte").sort((a, b) => ordemBrinco2(a.brinco, b.brinco));
  return {
    titulo: `Descartes \xB7 ${ano === "todos" ? "todos os anos" : ano}`,
    resumo: [{ rotulo: "Descartes lan\xE7ados", valor: desc.length }, { rotulo: "Vacas marcadas para descarte hoje", valor: marcadas.length }],
    secoes: [
      {
        titulo: "Vacas marcadas para descarte (ainda na fazenda)",
        colunas: colsRel([["brinco", "Brinco", { mono: true }], ["categoria", "Categoria"], ["lote", "Lote"], ["crias", "Crias", { align: "right" }], ["dataToque", "Data do toque", { mono: true }], ["toque", "Resultado do toque"], ["motivo", "Motivo do descarte"]]),
        linhas: marcadas.map((m) => {
          const t = toques.get(m.id);
          const lanc = estado.eventos.filter((e) => e.tipo === "descarte" && e.matrizId === m.id).sort((a, b) => (b.data || "").localeCompare(a.data || ""))[0];
          return { brinco: m.brinco, categoria: m.categoria || "", lote: m.lote || "", crias: partosDe(m, estado.eventos), dataToque: t ? formatarDataBR(t.data) : "\u2014", toque: t ? resultadoToque(t) : "\u2014", motivo: t && t.motivo || lanc && lanc.motivo || "\u2014" };
        })
      },
      {
        titulo: "Lan\xE7amentos de descarte",
        colunas: colsRel([["data", "Data do descarte", { mono: true }], ["brinco", "Vaca", { mono: true }], ["motivo", "Motivo"], ["toque", "\xDAltimo toque (data e resultado)"]]),
        linhas: desc.map((e) => ({ data: formatarDataBR(e.data), brinco: brincos[e.matrizId] || "?", motivo: e.motivo || "\u2014", toque: rotuloToque(toques.get(e.matrizId)) || "\u2014" }))
      }
    ]
  };
}
function relatorioPesagens(estado, ano, hoje) {
  const pes = estado.eventos.filter((e) => e.tipo === "pesagem" && (ano === "todos" || anoDe(e.data) === ano));
  const porData = /* @__PURE__ */ new Map();
  pes.forEach((e) => {
    if (!porData.has(e.data)) porData.set(e.data, []);
    porData.get(e.data).push(e);
  });
  const linhas = [...porData.entries()].sort((a, b) => b[0].localeCompare(a[0])).map(([d, l]) => {
    const pesos = l.map((e) => parseFloat(e.peso)).filter((x) => x > 0);
    const chaves = l.map(chavePesagem);
    const sb = l.filter(ehSemBrinco).length;
    const dup = chaves.filter((k, i) => chaves.indexOf(k) !== i).length;
    return { data: formatarDataBR(d), qtd: l.length, total: `${pesos.reduce((s2, x) => s2 + x, 0)} kg`, media: pesos.length ? `${(pesos.reduce((s2, x) => s2 + x, 0) / pesos.length).toFixed(1).replace(".", ",")} kg` : "\u2014", dup: [dup ? `${dup} pesado(s) 2x` : "", sb ? `${sb} sem brinco` : ""].filter(Boolean).join(" \xB7 ") };
  });
  return {
    titulo: `Pesagens \xB7 ${ano === "todos" ? "todos os anos" : ano}`,
    resumo: [{ rotulo: "Dias de pesagem", valor: linhas.length }, { rotulo: "Pesagens", valor: pes.length }],
    secoes: [{ titulo: "Por dia (para o PDF de um dia, use a tela Pesar)", colunas: colsRel([["data", "Data", { mono: true }], ["qtd", "Animais", { align: "right" }], ["total", "Peso total", { align: "right", mono: true }], ["media", "M\xE9dia", { align: "right", mono: true }], ["dup", "Aten\xE7\xE3o"]]), linhas }]
  };
}
function relatorioVacinas(estado, cfg, hoje) {
  const pend = pendenciasVacinas(estado, cfg, hoje).filter((p) => p.nivel !== "futura");
  const futuras = pendenciasVacinas(estado, cfg, hoje).filter((p) => p.nivel === "futura");
  const cols = colsRel([["vacina", "Vacina"], ["brinco", "Animal", { mono: true }], ["tipo", "Tipo"], ["situacao", "Situa\xE7\xE3o"], ["prazo", "Prazo", { mono: true }]]);
  const lin = (p) => ({ vacina: p.regra.nome, brinco: p.brinco, tipo: p.tipo || "", situacao: p.situacao, prazo: p.prazo ? formatarDataBR(p.prazo) : "\u2014" });
  return {
    titulo: "Vacinas pendentes",
    resumo: [{ rotulo: "Pendentes agora", valor: pend.length }, { rotulo: "Atrasadas", valor: pend.filter((p) => p.nivel === "atrasada").length }, { rotulo: "Pr\xF3ximas (mais de 30 dias)", valor: futuras.length }],
    secoes: [{ titulo: "Para vacinar agora", colunas: cols, linhas: pend.map(lin) }, { titulo: "Pr\xF3ximas", colunas: cols, linhas: futuras.map(lin) }]
  };
}
function ultimosToquesAntes(eventos, matrizId, antesDe) {
  return eventos.filter((e) => e.tipo === "diagnostico" && e.matrizId === matrizId && e.data && (!antesDe || e.data < antesDe)).sort((a, b) => b.data.localeCompare(a.data))[0] || null;
}
function relatorioToque(estado, toqueId) {
  const r = resumoToque(estado, toqueId);
  const tx = (t) => t.pct === null ? "\u2014" : `${t.pct}% (${t.cheias} de ${t.total})`;
  const grupo = (titulo, ls) => ({ titulo, colunas: colsRel([["chave", "Grupo"], ["cheias", "Cheias", { align: "right" }], ["total", "Avaliadas", { align: "right" }], ["taxa", "Prenhez", { align: "right" }]]), linhas: ls.map((g) => ({ ...g, taxa: tx(g) })) });
  return {
    titulo: `Toque de ${formatarDataBR(r.data)}`,
    resumo: [
      { rotulo: "Avaliadas", valor: r.total },
      { rotulo: "Taxa de prenhez", valor: tx(r.geral) },
      { rotulo: "Cheias", valor: r.cheias },
      { rotulo: "Vazias", valor: r.vazias },
      { rotulo: "Descarte", valor: r.descartes },
      { rotulo: "Novilhas aptas", valor: r.aptas },
      { rotulo: "Novilhas n\xE3o aptas", valor: r.naoAptas },
      { rotulo: "N\xE3o passaram no toque", valor: r.ausentes.length }
    ],
    secoes: [
      grupo("Por protocolo (IATF ou monta)", r.porProtocolo),
      grupo("Por s\xEAmen", r.porSemen),
      grupo("Por touro da monta", r.porMonta),
      grupo("Por lote", r.porLote),
      grupo("Por categoria", r.porCategoria),
      {
        titulo: "Vaca por vaca",
        colunas: colsRel([["brinco", "Brinco", { mono: true }], ["categoria", "Categoria"], ["lote", "Lote"], ["dataToque", "Data do toque", { mono: true }], ["resultado", "Resultado"], ["dg", "Dias", { align: "right" }], ["previsao", "Previs\xE3o", { mono: true }], ["origem", "Origem"], ["obs", "Obs."]]),
        linhas: r.linhas.slice().sort((a, b) => ordemBrinco2(a.brinco, b.brinco)).map((l) => ({ brinco: l.brinco, categoria: l.categoria, lote: l.lote, dataToque: formatarDataBR(l.d.data), resultado: l.novilhaAval && l.resultado !== "Cheia" ? l.d.apta === "Sim" ? "Apta" : "N\xE3o apta" : l.resultado, dg: l.dg || "", previsao: l.previsao ? formatarDataBR(l.previsao) : "", origem: l.origem, obs: [l.d.motivo, l.d.observacoes].filter(Boolean).join(" \xB7 ") }))
      },
      {
        titulo: "N\xE3o passaram no toque",
        nota: "Mostra o toque anterior de cada vaca (data e resultado), para voc\xEA saber h\xE1 quanto tempo ela n\xE3o \xE9 tocada.",
        colunas: colsRel([["brinco", "Brinco", { mono: true }], ["categoria", "Categoria"], ["lote", "Lote"], ["status", "Situa\xE7\xE3o"], ["dataToque", "Toque anterior", { mono: true }], ["toque", "Resultado anterior"], ["parto", "\xDAltimo parto", { mono: true }]]),
        linhas: r.ausentes.map((m) => {
          const t = ultimosToquesAntes(estado.eventos, m.id, r.data);
          const up = ultimoPartoDe(m.id, estado.eventos);
          return { brinco: m.brinco, categoria: m.categoria || "", lote: m.lote || "", status: m.status, dataToque: t ? formatarDataBR(t.data) : "nunca", toque: t ? resultadoToqueDg(t) : "\u2014", parto: up ? formatarDataBR(up) : "\u2014" };
        })
      }
    ]
  };
}
function relatorioProtocolo(estado, p, hoje) {
  const ag = agendaProtocolo(estado, p, hoje);
  const brincos = mapaBrincos(estado.matrizes);
  const presentesPor = /* @__PURE__ */ new Map();
  ag.forEach((m) => m.feitos.forEach((f) => lista2(f.presentes).forEach((id) => {
    if (!presentesPor.has(id)) presentesPor.set(id, /* @__PURE__ */ new Set());
    presentesPor.get(id).add(m.id);
  })));
  const iaPor = new Map(estado.eventos.filter((e) => e.tipo === "iatf" && e.protocoloId === p.id).map((e) => [e.matrizId, e]));
  const touros = (p.touros || []).map((id) => nomeTouro(estado, id)).filter(Boolean);
  return {
    titulo: `${p.tipo === "Monta" ? "Monta" : "Protocolo IATF"}: ${p.nome}`,
    subtitulo: p.tipo === "Monta" ? `De ${formatarDataBR(p.dataInicio)} a ${formatarDataBR(fimDaMonta(p))}${touros.length ? ` \xB7 touros: ${touros.join(", ")}` : ""}` : `D0 em ${formatarDataBR(p.dataInicio)} \xB7 IA em ${formatarDataBR(dataIA(p))}${p.semenPadrao ? ` \xB7 s\xEAmen: ${nomeTouro(estado, p.semenPadrao)}` : ""}`,
    resumo: [{ rotulo: "Animais", valor: (p.animais || []).length }, { rotulo: "Manejos feitos", valor: `${ag.filter((m) => m.feito).length} de ${ag.length}` }, { rotulo: "Inseminadas", valor: iaPor.size }],
    secoes: [
      { titulo: "Manejos", colunas: colsRel([["id", "Dia"], ["data", "Data", { mono: true }], ["descricao", "O que fazer"], ["medicamentos", "Medicamentos"], ["feito", "Feito"]]), linhas: ag.map((m) => ({ id: m.id, data: formatarDataBR(m.data), descricao: m.descricao, medicamentos: m.medicamentos || "", feito: m.feito ? `sim (${m.presentes} animais)` : m.atrasado ? "ATRASADO" : "n\xE3o" })) },
      { titulo: "Animais", colunas: colsRel([["brinco", "Brinco", { mono: true }], ["manejos", "Passou em"], ["semen", "S\xEAmen"]]), linhas: (p.animais || []).map((id) => ({ brinco: brincos[id] || "?", manejos: [...presentesPor.get(id) || []].join(", ") || "\u2014", semen: iaPor.has(id) ? nomeTouroEvento(iaPor.get(id), estado.touros) || "\u2014" : "\u2014" })).sort((a, b) => ordemBrinco2(a.brinco, b.brinco)) }
    ]
  };
}
function relatorioTouros(estado, hoje, comValores) {
  const ts = estado.touros.slice().sort((a, b) => String(a.nome).localeCompare(String(b.nome), "pt-BR"));
  const sem = ts.filter((t) => t.tipo !== "Touro vivo").map((t) => {
    const e = estoqueSemen(t, estado.eventos);
    return { nome: t.nome, raca: t.raca || "", central: t.fornecedor || "", partida: t.partida || "", tipoSemen: t.tipoSemen || "", doses: e.compradas, usadas: e.usadas, restantes: e.restantes, custo: comValores && t.custoDose ? `R$ ${t.custoDose}` : "" };
  });
  const vivos = ts.filter((t) => t.tipo === "Touro vivo").map((t) => ({ nome: t.nome, brinco: t.brinco || "", raca: t.raca || "", idade: t.dataNascimento ? (idadeMesesDias(t.dataNascimento, hoje) || {}).texto : "\u2014", origem: t.origem || "", andro: t.andrologicoData ? `${formatarDataBR(t.andrologicoData)} ${t.andrologicoResultado || ""}${andrologicoVencido(t, hoje) ? " (vencido)" : ""}` : "sem exame", lote: t.lote || "", situacao: t.situacao || "Ativo" }));
  const colsS = [["nome", "S\xEAmen"], ["raca", "Ra\xE7a"], ["central", "Central"], ["partida", "Partida"], ["tipoSemen", "Tipo"], ["doses", "Doses", { align: "right" }], ["usadas", "Usadas", { align: "right" }], ["restantes", "Restam", { align: "right" }]];
  if (comValores) colsS.push(["custo", "Custo/dose", { align: "right" }]);
  return {
    titulo: "Touros e s\xEAmen",
    resumo: [{ rotulo: "S\xEAmens", valor: sem.length }, { rotulo: "Touros vivos", valor: vivos.length }, { rotulo: "Exame androl\xF3gico vencido", valor: ts.filter((t) => andrologicoVencido(t, hoje)).length }],
    secoes: [{ titulo: "S\xEAmen", colunas: colsRel(colsS), linhas: sem }, { titulo: "Touros vivos", colunas: colsRel([["nome", "Touro"], ["brinco", "Brinco", { mono: true }], ["raca", "Ra\xE7a"], ["idade", "Idade"], ["origem", "Origem"], ["andro", "Androl\xF3gico"], ["lote", "Lote"], ["situacao", "Situa\xE7\xE3o"]]), linhas: vivos }]
  };
}
function normalizarTudo(data) {
  const d = normalizarDados(data);
  return { ...d, touros: (d.touros || []).map(normalizarTouro), protocolos: (data.protocolos || []).map(normalizarProtocolo) };
}
function aplicarPendentesTudo(dados, itens2) {
  const r = aplicarPendentes(dados, itens2);
  return { ...r, touros: (r.touros || []).map(normalizarTouro), protocolos: (r.protocolos || []).map(normalizarProtocolo) };
}
var RELATORIOS_APP = [
  { id: "crias-sexo", titulo: "Crias por sexo", curto: "Crias", porAno: true, todos: true },
  { id: "vazias", titulo: "Matrizes vazias", curto: "Vazias", porAno: false, todos: true },
  { id: "prenhas", titulo: "Matrizes prenhas", curto: "Prenhas", porAno: false, todos: true },
  { id: "situacao2", titulo: "Situa\xE7\xE3o das matrizes", curto: "Situa\xE7\xE3o", porAno: false, todos: true },
  { id: "previsao", titulo: "Previs\xE3o de parto", curto: "Parto", porAno: false, todos: true },
  { id: "toque", titulo: "\xDAltimo toque", curto: "Toque", porAno: false, todos: true },
  { id: "curral", titulo: "Animais que n\xE3o passaram no curral", curto: "Curral", porAno: false, todos: true },
  // montado em Relatorios.jsx (precisa do índice do rebanho)
  { id: "iatf", titulo: "IATF", curto: "IATF", porAno: true, todos: true },
  { id: "vacinas", titulo: "Vacinas pendentes", curto: "Vacinas", porAno: false, todos: true },
  { id: "pesagens", titulo: "Pesagens", curto: "Pesagens", porAno: true, todos: true },
  { id: "crias", titulo: "Crias e pesos", curto: "Pesos", porAno: true, todos: true },
  { id: "descartes", titulo: "Descartes", curto: "Descartes", porAno: true, todos: true },
  { id: "mortes", titulo: "Mortalidade", curto: "Mortes", porAno: true, todos: true },
  { id: "vendas", titulo: "Vendas por peso", curto: "Vendas", porAno: true, todos: true },
  { id: "touros", titulo: "Touros e s\xEAmen", curto: "Touros", porAno: false, todos: true },
  { id: "manejos", titulo: "Manejos gerais", curto: "Manejos", porAno: true, todos: true },
  { id: "nascimentos", titulo: "Nascimentos por sexo", curto: "Nascimentos", porAno: true, todos: false },
  { id: "melhores", titulo: "Melhores vacas em prenhez", curto: "Melhores vacas", porAno: true, todos: false }
];
var ehValor = (txt2) => /R\$|valor|receita|custo|pre[cç]o|r\$\/kg/i.test(String(txt2 || ""));
function semValores(rel) {
  return {
    ...rel,
    resumo: (rel.resumo || []).filter((r) => !ehValor(r.rotulo)),
    secoes: (rel.secoes || []).map((s2) => ({ ...s2, colunas: s2.colunas.filter((c) => !ehValor(c.label) && c.k !== "vkg" && c.k !== "total" && c.k !== "valor") }))
  };
}
function montarRelatorioApp(id, dados, ano, hoje, opcoes2) {
  const dono = !!(opcoes2 && opcoes2.dono);
  let rel;
  if (id === "crias-sexo") rel = relatorioCriasPorSexo(dados, ano, hoje);
  else if (id === "vazias") rel = relatorioVacasPorStatus(dados, "Vazia", hoje);
  else if (id === "prenhas") rel = relatorioVacasPorStatus(dados, "Cheia", hoje);
  else if (id === "situacao2") rel = relatorioVacasPorStatus(dados, "", hoje);
  else if (id === "toque") {
    const t = listarToques(dados)[0];
    rel = t ? relatorioToque(dados, t.id) : { titulo: "\xDAltimo toque", resumo: [{ rotulo: "Toques feitos no app", valor: 0 }], secoes: [] };
  } else if (id === "vacinas") rel = relatorioVacinas(dados, dados.config, hoje);
  else if (id === "pesagens") rel = relatorioPesagens(dados, ano, hoje);
  else if (id === "descartes") rel = relatorioDescartes(dados, ano);
  else if (id === "touros") rel = relatorioTouros(dados, hoje, dono);
  else if (id === "manejos") rel = relatorioManejosGerais(dados, ano);
  else if (id === "mortes") rel = relatorioMortes(dados, ano);
  else if (id === "vendas") rel = relatorioVendas(dados, ano);
  else if (id === "crias") rel = relatorioCrias(dados, dados.config, ano, hoje);
  else rel = montarRelatorio(id, dados, ano, hoje);
  return dono ? rel : semValores(rel);
}

// src/ficha.js
var mesmoNum = (a, b) => {
  const x = String(a ?? "").trim();
  const y = String(b ?? "").trim();
  return !!x && !!y && (x === y || /^\d+$/.test(x) && /^\d+$/.test(y) && Number(x) === Number(y));
};
var lista3 = (v) => {
  try {
    const x = typeof v === "string" ? JSON.parse(v) : v;
    return Array.isArray(x) ? x : [];
  } catch (e) {
    return [];
  }
};
var ids = (v) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
var TIPO_BOI = "Boi";
var ehBoi = (t) => !!t && String(t.tipo || "").toLowerCase() === "boi";
var boisDe = (dados) => (dados.touros || []).filter(ehBoi);
var boiAtivo = (t) => !t.dataSaida && !/vendid|mort/i.test(String(t.situacao || ""));
var CATEGORIAS_BOI = ["Boi", "Garrote", "Rufi\xE3o", "Outro"];
var ETAPAS_INDUCAO = ["D0 \xB7 Implante", "D12 \xB7 Retirada", "Avalia\xE7\xE3o"];
var ehInducao = (e) => !!e && e.tipo === "manejo" && /^\s*indu[çc][ãa]o/i.test(String(e.etapa || ""));
var etapaDaInducao = (e) => String(e.etapa || "").replace(/^\s*indu[çc][ãa]o\s*[·:-]?\s*/i, "") || "Indu\xE7\xE3o";
function inducoesDe(dados, matrizId) {
  return (dados.eventos || []).filter((e) => ehInducao(e) && (ids(e.presentes).includes(matrizId) || ids(e.ausentes).includes(matrizId))).map((e) => {
    const etapa = etapaDaInducao(e);
    const aval = /avalia/i.test(etapa);
    const res = aval ? ids(e.presentes).includes(matrizId) ? "Ciclando" : "N\xE3o ciclou" : "";
    return { id: e.id, data: e.data, etapa, produtos: lista3(e.aplicacoes).map((a) => a.produto || a.tipo).filter(Boolean), res, responsavel: e.responsavel || "" };
  }).sort((a, b) => b.data.localeCompare(a.data));
}
function indiceRebanho(dados, hoje) {
  const crias = listarCrias(dados, hoje);
  const criaPorId = new Map(crias.map((c) => [c.id, c]));
  const partos = partosPorMatriz(dados.eventos);
  const matPorId = new Map(dados.matrizes.map((m) => [m.id, m]));
  const criaDaMatriz = /* @__PURE__ */ new Map();
  crias.forEach((c) => {
    if (c.novilha) criaDaMatriz.set(c.novilha.id, c);
  });
  const pesos = /* @__PURE__ */ new Map();
  const ultimoPeso = (brinco) => {
    const k = String(brinco);
    if (!pesos.has(k)) {
      const pts = (infoAnimalVenda(dados, brinco, hoje, crias).pontos || []).filter((p) => p.peso > 0 && p.fonte !== "Nascimento");
      pesos.set(k, pts.length ? pts[pts.length - 1] : null);
    }
    return pesos.get(k);
  };
  let idxPesos = null;
  const pesosMatriz = /* @__PURE__ */ new Map();
  const ultimoPesoMatriz = (m) => {
    if (!pesosMatriz.has(m.id)) {
      if (!idxPesos) idxPesos = indicePesos(dados.eventos);
      pesosMatriz.set(m.id, ultimoPesoDaMatriz(idxPesos, m));
    }
    return pesosMatriz.get(m.id);
  };
  return { dados, hoje, crias, criaPorId, partos, matPorId, criaDaMatriz, ultimoPeso, ultimoPesoMatriz };
}
var chaveDaCria = (c) => c.novilha ? `m:${c.novilha.id}` : `c:${c.id}`;
function categoriaCria(c) {
  const f = c.sexo === "F\xEAmea";
  if (c.situacao === "mamando") return f ? "Bezerra" : "Bezerro";
  if ((c.idadeDias ?? 0) < 365) return f ? "Bezerra desmamada" : "Bezerro desmamado";
  return f ? "Novilha" : "Garrote";
}
var racaDoHistorico = (n) => {
  const m = /ra[çc]a\s+([A-Za-zÀ-ú]+)/i.exec(n && n.observacoes || "");
  return m ? m[1] : "";
};
var MIN_DIGITOS_BUSCA = 2;
function buscarAnimais2(ix, q, limite = 40) {
  q = String(q || "").trim();
  if (!q) return [];
  const ql = q.toLowerCase();
  const numerica = /^\d+$/.test(q);
  const itens2 = [];
  ix.dados.matrizes.forEach((m) => itens2.push({ k: `m:${m.id}`, brinco: String(m.brinco ?? ""), ord: 0 }));
  ix.crias.forEach((c) => {
    if (!c.novilha && c.brinco) itens2.push({ k: `c:${c.id}`, brinco: String(c.brinco), ord: 1 });
  });
  const nomeT = /* @__PURE__ */ new Map();
  (ix.dados.touros || []).forEach((t) => {
    itens2.push({ k: `t:${t.id}`, brinco: String(t.brinco ?? ""), ord: 2 });
    nomeT.set(`t:${t.id}`, String(t.nome || "").toLowerCase());
  });
  const grupo = (x) => {
    if (mesmoNum(x.brinco, q)) return "exato";
    const nome = nomeT.get(x.k);
    if (nome && !numerica && nome.includes(ql)) return nome.startsWith(ql) ? "comeca" : "contem";
    if (q.length < MIN_DIGITOS_BUSCA || !x.brinco) return "";
    if (x.brinco.startsWith(q)) return "comeca";
    if (x.brinco.includes(q)) return "contem";
    return "";
  };
  const peso = { exato: 0, comeca: 1, contem: 2 };
  const out = itens2.map((x) => ({ ...x, g: grupo(x) })).filter((x) => x.g).sort((a, b) => peso[a.g] - peso[b.g] || String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true }) || a.ord - b.ord);
  const total = out.length;
  const lim = out.slice(0, limite).map((x) => ({ k: x.k, exato: x.g === "exato", grupo: x.g }));
  lim.total = total;
  return lim;
}
var anosTxt = (d, hoje) => {
  const x = d && idadeMesesDias(d, hoje);
  return x ? x.meses >= 24 ? `${Math.floor(x.meses / 12)} anos` : x.texto : "";
};
var idadeTexto = (d, hoje) => {
  const x = d && idadeMesesDias(d, hoje);
  return x ? x.texto : "";
};
var idadeCurta = anosTxt;
var PLURAL_CATEGORIA = { Bezerro: "Bezerros", Bezerra: "Bezerras", "Bezerro desmamado": "Bezerros desmamados", "Bezerra desmamada": "Bezerras desmamadas", Garrote: "Garrotes", Novilha: "Novilhas" };
function resumoAnimal(ix, k, fmt) {
  const t = k[0];
  const id = k.slice(2);
  const br7 = fmt;
  if (t === "m") {
    const m = ix.matPorId.get(id);
    if (!m) return null;
    const p = ix.partos.get(id) || [];
    if (m.categoria === "Novilha") {
      const inds = inducoesDe(ix.dados, m.id);
      const ind = inds[inds.length - 1];
      const u = ix.ultimoPeso(m.brinco);
      const cria = ix.criaDaMatriz.get(m.id);
      const nasc = m.dataNascimento || cria && cria.nascData;
      return {
        brinco: m.brinco,
        rot: "Novilha",
        cat: "Novilhas",
        peso: u ? u.peso : null,
        pesoData: u ? u.data : "",
        titulo: ind ? `Induzida em ${br7(ind.data)}` : "N\xE3o induzida",
        cor: ind ? "green" : "amber",
        linha: [u ? `${u.peso} kg em ${br7(u.data)}` : "sem peso", nasc ? anosTxt(nasc, ix.hoje) : "", m.lote].filter(Boolean).join(" \xB7 "),
        pill: { t: m.status, cor: corStatus(m.status) },
        lote: m.lote || ""
      };
    }
    const prev = m.status === "Cheia" ? previsaoPartoInfo(m.id, ix.dados.eventos) : null;
    const ult = p[0] ? `\xDAlt. cria ${p[0].brincoBezerro || "s/ n\xBA"} \xB7 ${br7(p[0].data)}` : "Sem parto registrado";
    const atras = prev && prev.data && prev.data < ix.hoje;
    const up = ix.ultimoPesoMatriz(m);
    return {
      brinco: m.brinco,
      rot: m.categoria || "Matriz",
      cat: "Vacas",
      peso: up ? up.peso : null,
      pesoData: up ? up.data : "",
      titulo: prev && prev.data ? `Previs\xE3o ${br7(prev.data)}` : ult,
      cor: prev && prev.data ? atras ? "late" : "green" : "",
      linha: [prev && prev.data ? ult : "", `${p.length} parto${p.length === 1 ? "" : "s"}`, m.lote].filter(Boolean).join(" \xB7 "),
      pill: { t: m.status, cor: corStatus(m.status) },
      lote: m.lote || ""
    };
  }
  if (t === "c") {
    const c = ix.criaPorId.get(id);
    if (!c) return null;
    const pesoOk = c.pesoAtual && c.pesoData && c.pesoData !== c.nascData;
    return {
      brinco: c.brinco || "s/ n\xBA",
      rot: categoriaCria(c),
      cat: PLURAL_CATEGORIA[categoriaCria(c)] || categoriaCria(c),
      peso: pesoOk ? c.pesoAtual : null,
      pesoData: pesoOk ? c.pesoData : "",
      titulo: pesoOk ? `${c.pesoAtual} kg em ${br7(c.pesoData)}` : "Ainda n\xE3o pesado",
      cor: pesoOk ? "green" : "",
      linha: `${idadeTexto(c.nascData, ix.hoje) || `nasc. ${br7(c.nascData)}`} \xB7 m\xE3e ${c.maeBrinco || "?"}`,
      pill: { t: rotuloSit(c), cor: corSituacao(c.situacao) },
      lote: loteDaCria(ix, c)
    };
  }
  const tt = (ix.dados.touros || []).find((x) => x.id === id);
  if (!tt) return null;
  if (ehBoi(tt)) {
    const u = ultimoPesoBoi(ix.dados, tt);
    return {
      brinco: tt.brinco || "\u2014",
      rot: "Boi",
      cat: "Bois",
      peso: u ? u.peso : Number(tt.pesoAtual) > 0 ? Number(tt.pesoAtual) : null,
      pesoData: u ? u.data : "",
      titulo: u ? `${u.peso} kg em ${br7(u.data)}` : tt.pesoAtual ? `${tt.pesoAtual} kg (entrada)` : "Sem peso",
      cor: u ? "green" : "",
      linha: [tt.nome && tt.nome !== tt.brinco ? tt.nome : "", tt.raca, tt.origem, tt.lote].filter(Boolean).join(" \xB7 ") || "Boi",
      pill: { t: boiAtivo(tt) ? "Na fazenda" : "Saiu", cor: boiAtivo(tt) ? "green" : "gray" },
      lote: tt.lote || ""
    };
  }
  return {
    brinco: tt.brinco || "\u2642",
    rot: "Touro",
    cat: "Touros",
    peso: null,
    pesoData: "",
    titulo: tt.nome,
    cor: "",
    linha: [tt.tipo || "Touro / s\xEAmen", tt.raca].filter(Boolean).join(" \xB7 "),
    pill: { t: tt.tipo === "Touro vivo" ? "Touro vivo" : "S\xEAmen", cor: "blue" },
    lote: tt.lote || ""
  };
}
function loteDaCria(ix, c) {
  const mae = c.situacao === "mamando" ? ix.matPorId.get(c.matrizId) : null;
  return mae && mae.lote ? `${mae.lote} (ao p\xE9)` : "";
}
var corStatus = (s2) => ({ Cheia: "green", Vazia: "amber", Descarte: "late", Vendida: "gray", Morta: "gray" })[s2] || "gray";
var corSituacao = (s2) => ({ mamando: "blue", desmamado: "green", novilha: "green", matriz: "green", vendido: "gray", morto: "late", confirmar: "amber", touro: "blue", boi: "blue" })[s2] || "gray";
function rotuloSit(c) {
  const f = c.sexo === "F\xEAmea";
  return { mamando: "Mamando", desmamado: f ? "Desmamada" : "Desmamado", novilha: "Novilha", matriz: "Virou matriz", vendido: f ? "Vendida" : "Vendido", morto: f ? "Morta" : "Morto", confirmar: "A confirmar", touro: "Virou touro", boi: "Virou boi" }[c.situacao] || c.situacao;
}
function pesagensBoi(dados, t) {
  if (!t.brinco) return [];
  return (dados.eventos || []).filter((e) => e.tipo === "pesagem" && !e.criaId && !e.matrizId && mesmoNum(e.brinco, t.brinco) && Number(e.peso) > 0).map((e) => ({ data: e.data, peso: Number(e.peso), fonte: "Pesagem" })).sort((a, b) => a.data.localeCompare(b.data));
}
function ultimoPesoBoi(dados, t) {
  const p = pesagensBoi(dados, t);
  return p.length ? p[p.length - 1] : null;
}
function eventosDoAnimal(dados, idsAnimal, brinco) {
  const set = new Set(idsAnimal.filter(Boolean));
  return (dados.eventos || []).filter((e) => set.has(e.matrizId) || set.has(e.criaId) || e.tipo === "manejo" && (ids(e.presentes).some((x) => set.has(x)) || ids(e.ausentes).some((x) => set.has(x)) || lista3(e.foraDoLote).some((f) => set.has(f.animal) || brinco && mesmoNum(f.brinco, brinco))));
}
function manejosDoAnimal(dados, idsAnimal, brinco) {
  const set = new Set(idsAnimal);
  return eventosDoAnimal(dados, idsAnimal, brinco).filter((e) => e.tipo === "manejo").sort((a, b) => b.data.localeCompare(a.data)).map((e) => {
    const nota = lista3(e.foraDoLote).find((f) => set.has(f.animal) || brinco && mesmoNum(f.brinco, brinco));
    return {
      id: e.id,
      data: e.data,
      titulo: ehInducao(e) ? `Indu\xE7\xE3o \xB7 ${etapaDaInducao(e)}` : e.descricao || e.etapa || "Manejo",
      aplic: lista3(e.aplicacoes).map((a) => [a.tipo, a.produto].filter(Boolean).join(": ")).join(" \xB7 "),
      lote: e.lote || "",
      nota: nota && nota.nota || ""
    };
  });
}
function reproducaoDaMatriz(ix, m) {
  const ps = ix.partos.get(m.id) || [];
  const evs2 = (ix.dados.eventos || []).filter((e) => e.matrizId === m.id);
  const diags = evs2.filter((e) => e.tipo === "diagnostico").sort((a, b) => b.data.localeCompare(a.data));
  const iatfs = evs2.filter((e) => e.tipo === "iatf").sort((a, b) => b.data.localeCompare(a.data));
  const prev = m.status === "Cheia" ? previsaoPartoInfo(m.id, ix.dados.eventos) : null;
  const inter = [];
  for (let i = 0; i < ps.length - 1; i++) inter.push(diasEntre(ps[i + 1].data, ps[i].data));
  const ipp = inter.length ? Math.round(inter.reduce((a, b) => a + b, 0) / inter.length) : null;
  const cria = ix.criaDaMatriz.get(m.id);
  const nasc = m.dataNascimento || cria && cria.nascData || "";
  const alertas = [];
  const vivo = m.status !== "Vendida" && m.status !== "Morta";
  if (vivo && m.status === "Vazia" && ps[0]) {
    const d = diasEntre(ps[0].data, ix.hoje);
    if (d > 6 * 30.44) alertas.push({ t: `Mais de 6 meses sem emprenhar: vazia h\xE1 ${Math.round(d / 30.44)} meses (${d} dias) desde o \xFAltimo parto`, ruim: true });
    else if (d > 120) alertas.push({ t: `Vazia h\xE1 ${d} dias desde o \xFAltimo parto` });
  }
  if (vivo && prev && prev.data) {
    const d = diasEntre(ix.hoje, prev.data);
    if (d >= 0 && d <= 30) alertas.push({ t: `Parto previsto em ${d} dia(s)` });
    if (d < 0) alertas.push({ t: `Previs\xE3o de parto passou h\xE1 ${-d} dias: conferir se pariu`, ruim: true });
  }
  const inds = inducoesDe(ix.dados, m.id);
  if (vivo && m.categoria === "Novilha" && !inds.length) {
    const u = ix.ultimoPeso(m.brinco);
    const corte = configCompleta(ix.dados.config).pesoMatriz;
    alertas.push({ t: u && u.peso >= corte ? `N\xE3o induzida e j\xE1 com ${u.peso} kg: pronta para indu\xE7\xE3o` : "Novilha ainda n\xE3o induzida" });
  }
  if (!nasc) alertas.push({ t: "Data de nascimento n\xE3o informada" });
  return { ps, diags, iatfs, prev, ipp, cria, nasc, alertas, inds, touroIatf: iatfs[0] ? nomeTouroEvento(iatfs[0], ix.dados.touros) : "" };
}
var LISTAS_CADASTRO = [
  { id: "unidades", titulo: "Unidades", desc: "Usadas no Insumo.", padrao: ["kg", "L", "un", "dose"] },
  { id: "produtos", titulo: "Produtos", desc: "Insumo, aplica\xE7\xF5es do manejo e indu\xE7\xE3o.", padrao: ["Sal Mineral", "Medicamento", "Vacina", "Implante de progesterona", "Cipionato de estradiol", "Benzoato de estradiol", "eCG", "Outro"] },
  { id: "aplicacoes", titulo: "Vacinas e aplica\xE7\xF5es", desc: "Tipos de aplica\xE7\xE3o no manejo (protocolo, geral, vacinas).", padrao: ["Vacina reprodutiva", "Refor\xE7o Lepto", "Verm\xEDfugo", "Fortificante", "Estimulante", "Brucelose", "Horm\xF4nio", "Pour-on", "Brinco mosquicida", "Carrapaticida", "Outra"] },
  { id: "causasMorte", titulo: "Causas de morte", desc: "Lista da aba Morte.", padrao: CAUSAS_MORTE },
  { id: "motivosDescarte", titulo: "Motivos de descarte", desc: "Toque e descarte.", padrao: ["Vazia repetida", "Idade", "Problema de \xFAbere", "Problema de casco", "Baixa produ\xE7\xE3o", "Doen\xE7a", "Outro"] },
  { id: "lotes", titulo: "Lotes e pastos", desc: "Sugest\xF5es de lote (cadastro, manejo, bois).", padrao: [] },
  { id: "racas", titulo: "Ra\xE7as", desc: "Matrizes, nascimentos e bois.", padrao: ["Nelore", "Sindi", "Aberdeen", "Gir", "Cruzado"] },
  { id: "pelagens", titulo: "Pelagens", desc: "Nascimento.", padrao: ["Branca", "Vermelha", "Preta", "Malhada", "Chumbada"] },
  { id: "pessoas", titulo: "Pessoas", desc: "Veterin\xE1rios, t\xE9cnicos de IA e funcion\xE1rios (respons\xE1vel).", padrao: [] },
  { id: "compradores", titulo: "Compradores", desc: "Vendas.", padrao: [] },
  { id: "tiposVenda", titulo: "Tipos de animal na venda", desc: "Venda por peso.", padrao: TIPOS_ANIMAL_VENDA }
];
function lerCadastros(config) {
  const v = config && config.cadastros;
  if (!v) return {};
  try {
    const o = typeof v === "string" ? JSON.parse(v) : v;
    return o && typeof o === "object" ? o : {};
  } catch (e) {
    return {};
  }
}
var norm = (s2) => String(s2 || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
function itensCadastro(dados, id, usados) {
  const def = LISTAS_CADASTRO.find((l) => l.id === id) || { padrao: [] };
  const salvo = lerCadastros(dados.config)[id] || [];
  const out = [];
  const add = (v, extra) => {
    const t = String(v || "").trim();
    if (!t) return;
    const i = out.findIndex((x) => norm(x.v) === norm(t));
    if (i < 0) out.push({ v: t, ativo: true, ...extra });
    else Object.assign(out[i], extra, { v: out[i].v });
  };
  def.padrao.forEach((v) => add(v, { padrao: true }));
  (usados || []).forEach((v) => add(v, { usado: true }));
  salvo.forEach((x) => add(x.v, { ativo: x.ativo !== false, salvo: true }));
  return out;
}
function opcoesCadastro(dados, id, atual) {
  const l = itensCadastro(dados, id, valoresUsados(dados, id)).filter((x) => x.ativo).map((x) => x.v);
  if (atual && !l.some((x) => norm(x) === norm(atual))) l.push(atual);
  return l;
}
function valoresUsados(dados, id) {
  const s2 = /* @__PURE__ */ new Set();
  const ev = dados.eventos || [];
  if (id === "produtos") {
    ev.forEach((e) => {
      if (e.tipo === "insumo" && e.produto) s2.add(e.produto);
      if (e.tipo === "manejo") lista3(e.aplicacoes).forEach((a) => a.produto && s2.add(a.produto));
    });
  }
  if (id === "aplicacoes") ev.forEach((e) => {
    if (e.tipo === "manejo") lista3(e.aplicacoes).forEach((a) => a.tipo && s2.add(a.tipo));
  });
  if (id === "unidades") ev.forEach((e) => {
    if (e.tipo === "insumo" && e.unidade) s2.add(e.unidade);
  });
  if (id === "causasMorte") ev.forEach((e) => {
    if (e.tipo === "morte" && e.causa) s2.add(e.causa);
  });
  if (id === "lotes") lotesExistentes(dados.matrizes).forEach((x) => s2.add(x.lote));
  if (id === "racas") {
    dados.matrizes.forEach((m) => m.raca && s2.add(m.raca));
  }
  if (id === "pelagens") ev.forEach((e) => {
    if (e.tipo === "nascimento" && e.pelagem) s2.add(e.pelagem);
  });
  if (id === "pessoas") ev.forEach((e) => ["veterinario", "tecnico", "responsavel"].forEach((k) => {
    if (e[k]) s2.add(String(e[k]).trim());
  }));
  if (id === "compradores") ev.forEach((e) => {
    if (e.tipo === "venda" && e.comprador) s2.add(e.comprador);
  });
  return [...s2];
}
function cadastrosParaSalvar(dados, id, itens2) {
  const atual = lerCadastros(dados.config);
  const novo = { ...atual, [id]: itens2.filter((x) => !x.padrao || x.ativo === false).map((x) => ({ v: x.v, ativo: x.ativo !== false })) };
  return JSON.stringify(novo);
}
var DADOS_CADASTRO = null;
function definirDadosCadastro(dados) {
  DADOS_CADASTRO = dados;
}
function opcoesAtuais(id, atual, padrao) {
  if (!DADOS_CADASTRO) {
    const l = [...padrao || (LISTAS_CADASTRO.find((x) => x.id === id) || { padrao: [] }).padrao];
    if (atual && !l.includes(atual)) l.push(atual);
    return l;
  }
  return opcoesCadastro(DADOS_CADASTRO, id, atual);
}
function categoriaBoi(t) {
  const w = String(t && t.nome || "").split(" ")[0];
  return CATEGORIAS_BOI.includes(w) ? w : "Boi";
}
var naFazenda = (c) => !c.novilha && (c.situacao === "mamando" || c.situacao === "desmamado");

// src/exclusao.js
var PREFIXO_NOVILHA = "cria-";
var mesmoNum2 = (a, b) => {
  const x = String(a ?? "").trim();
  const y = String(b ?? "").trim();
  return !!x && !!y && (x === y || /^\d+$/.test(x) && /^\d+$/.test(y) && Number(x) === Number(y));
};
var listaIds = (v) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
var plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
var ROTULO_MATRIZ = {
  nascimento: ["parto em que \xE9 a m\xE3e", "partos em que \xE9 a m\xE3e"],
  iatf: ["IATF/monta", "IATFs/montas"],
  diagnostico: ["toque/diagn\xF3stico", "toques/diagn\xF3sticos"],
  recria: ["registro de recria", "registros de recria"],
  descarte: ["descarte", "descartes"],
  morte: ["morte", "mortes"],
  vendaitem: ["venda", "vendas"],
  sociedadeitem: ["animal em sociedade", "animais em sociedade"]
};
function ligadosDaMatriz(estado, m, ignorarNascimentoId) {
  const ev = estado.eventos || [];
  const meus = ev.filter((e) => e.matrizId === m.id && !(e.tipo === "nascimento" && e.id === ignorarNascimentoId));
  const pesagens = meus.filter((e) => e.tipo === "pesagem").map((e) => e.id);
  const bloqueios = [];
  Object.keys(ROTULO_MATRIZ).forEach((t) => {
    const n = meus.filter((e) => e.tipo === t).length;
    if (n) bloqueios.push(plural(n, ROTULO_MATRIZ[t][0], ROTULO_MATRIZ[t][1]));
  });
  const manejos = eventosDoAnimal(estado, [m.id], m.brinco).filter((e) => e.tipo === "manejo").length;
  if (manejos) bloqueios.push(plural(manejos, "manejo em que ela passou", "manejos em que ela passou"));
  return { pesagens, bloqueios };
}
function planoExcluirAnimal(estado, k) {
  const tipo = String(k || "")[0];
  let id = String(k || "").slice(2);
  if (tipo === "m" && id.startsWith(PREFIXO_NOVILHA) && (estado.eventos || []).some((e) => e.tipo === "nascimento" && e.id === id.slice(PREFIXO_NOVILHA.length))) return planoExcluirAnimal(estado, `c:${id.slice(PREFIXO_NOVILHA.length)}`);
  if (tipo === "m") {
    const m = (estado.matrizes || []).find((x) => x.id === id);
    if (!m) return { ok: false, erro: "N\xE3o achei esse animal." };
    const { pesagens, bloqueios } = ligadosDaMatriz(estado, m);
    const b = { ok: !bloqueios.length, tipo: "matriz", titulo: `${m.categoria || "Matriz"} ${m.brinco}`, brinco: m.brinco, bloqueios, avisos: [], pesagens: pesagens.length };
    b.mudancas = { eventos: [], matrizes: [], excluir: pesagens.map((p) => ({ tipo: "pesagem", id: p })), excluirCadastros: [{ tipo: "matriz", id: m.id }] };
    return b;
  }
  if (tipo === "c") {
    const n = (estado.eventos || []).find((e) => e.tipo === "nascimento" && e.id === id);
    if (!n) return { ok: false, erro: "N\xE3o achei essa cria." };
    const ev = estado.eventos || [];
    const nov = (estado.matrizes || []).find((x) => x.id === `${PREFIXO_NOVILHA}${id}`) || null;
    const bloqueios = [];
    const avisos = [];
    const pesDaCria = ev.filter((e) => e.tipo === "pesagem" && e.criaId === id).map((e) => e.id);
    const conta = (lista5, um, varios) => {
      if (lista5.length) bloqueios.push(plural(lista5.length, um, varios));
    };
    conta(ev.filter((e) => e.tipo === "vendaitem" && (e.criaId === id || nov && e.matrizId === nov.id)), "venda", "vendas");
    conta(ev.filter((e) => e.tipo === "morte" && (e.criaId === id || nov && e.matrizId === nov.id)), "morte", "mortes");
    conta(ev.filter((e) => e.tipo === "sociedadeitem" && (e.criaId === id || nov && e.matrizId === nov.id)), "animal em sociedade", "animais em sociedade");
    const desm = ev.filter((e) => e.tipo === "desmama" && mesmoNum2(e.brincoBezerro, n.brincoBezerro) && String(e.data) >= String(n.data));
    if (desm.length) bloqueios.push(plural(desm.length, "desmama", "desmamas"));
    const manejos = eventosDoAnimal(estado, [id, `c:${id}`, nov ? nov.id : ""], n.brincoBezerro).filter((e) => e.tipo === "manejo").length;
    if (manejos) bloqueios.push(plural(manejos, "manejo em que passou", "manejos em que passou"));
    let pesNov = [];
    if (nov) {
      const l = ligadosDaMatriz(estado, nov, id);
      pesNov = l.pesagens;
      l.bloqueios.forEach((x) => bloqueios.push(`(novilha) ${x}`));
    }
    if (n.matrizId) avisos.push("O status e a contagem de partos da m\xE3e n\xE3o voltam sozinhos: confira a ficha dela depois.");
    const pesagens = [...pesDaCria, ...pesNov];
    const excluir = [...pesagens.map((p) => ({ tipo: "pesagem", id: p })), { tipo: "nascimento", id }];
    return {
      ok: !bloqueios.length,
      tipo: "cria",
      titulo: `Cria ${n.brincoBezerro || "sem n\xFAmero"} (nascida em ${String(n.data).slice(0, 10).split("-").reverse().join("/")})${nov ? " e a novilha dela" : ""}`,
      brinco: n.brincoBezerro,
      bloqueios,
      avisos,
      pesagens: pesagens.length,
      mudancas: { eventos: [], matrizes: [], excluir, excluirCadastros: nov ? [{ tipo: "matriz", id: nov.id }] : [] }
    };
  }
  if (tipo === "t") {
    const t = (estado.touros || []).find((x) => x.id === id);
    if (!t) return { ok: false, erro: "N\xE3o achei esse touro ou boi." };
    const ev = estado.eventos || [];
    const bloqueios = [];
    const partos = ev.filter((e) => (e.tipo === "nascimento" || e.tipo === "iatf") && e.touroId === id).length;
    if (partos) bloqueios.push(plural(partos, "parto ou IATF com este touro", "partos ou IATFs com este touro"));
    const prot = (estado.protocolos || []).filter((p) => listaIds(Array.isArray(p.touros) ? p.touros.join(",") : p.touros).includes(id) || String(p.touros || "").includes(id)).length;
    if (prot) bloqueios.push(plural(prot, "protocolo que usa este touro", "protocolos que usam este touro"));
    let pesagens = [];
    if (ehBoi(t)) {
      pesagens = ev.filter((e) => e.tipo === "pesagem" && !e.criaId && !e.matrizId && mesmoNum2(e.brinco, t.brinco)).map((e) => e.id);
      const vend = ev.filter((e) => e.tipo === "vendaitem" && !e.criaId && !e.matrizId && mesmoNum2(e.brinco, t.brinco)).length;
      if (vend) bloqueios.push(plural(vend, "venda", "vendas"));
    }
    return {
      ok: !bloqueios.length,
      tipo: "touro",
      titulo: `${ehBoi(t) ? "Boi" : "Touro"} ${t.brinco || t.nome}`,
      brinco: t.brinco,
      bloqueios,
      avisos: [],
      pesagens: pesagens.length,
      mudancas: { eventos: [], matrizes: [], excluir: pesagens.map((p) => ({ tipo: "pesagem", id: p })), excluirCadastros: [{ tipo: "touro", id: t.id }] }
    };
  }
  return { ok: false, erro: "Animal desconhecido." };
}
var resumoExclusaoAnimal = (plano) => `${plano.titulo}${plano.pesagens ? ` e ${plural(plano.pesagens, "pesagem", "pesagens")}` : ""}`;

// src/telas/Manejo.jsx
import React12, { useState as useState11 } from "react";

// src/ui.jsx
import React, { useState, useMemo, useEffect, useRef } from "react";
import { X, AlertCircle, Info, Check } from "lucide-react";

// src/numeracao.js
var CHAVE_N = "_n";
var ROTULO_N = "N\xBA";
function larguraN(qtd) {
  return qtd >= 1e3 ? 12 : qtd >= 100 ? 9.5 : 8;
}
function ehLinhaTotal(secao, linha) {
  const c = (secao.colunas || [])[0];
  return !!c && String(linha[c.k] ?? "").trim() === "Total";
}
function numerarSecao(secao) {
  if (!secao || secao.numerada) return secao;
  const linhas = secao.linhas || [];
  let n = 0;
  return {
    ...secao,
    numerada: true,
    colunas: [{ k: CHAVE_N, label: ROTULO_N, align: "right", mono: true, num: true, largura: larguraN(linhas.length) }, ...secao.colunas || []],
    linhas: linhas.map((l) => ({ [CHAVE_N]: ehLinhaTotal(secao, l) ? "" : ++n, ...l }))
  };
}

// src/ui.jsx
var corStatus2 = (s2) => s2 === "Cheia" ? "var(--green)" : s2 === "Vazia" ? "var(--amber)" : s2 === "Vendida" || s2 === "Morta" ? "var(--mut)" : "var(--late)";
function Tag({ status }) {
  return /* @__PURE__ */ React.createElement("span", { className: "tag", style: { color: corStatus2(status) } }, status);
}
function IndexTabs({ tabs, value, onChange, rotulo }) {
  return /* @__PURE__ */ React.createElement("div", { className: "itabs", role: "tablist", "aria-label": rotulo }, tabs.map((t) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: t.id,
      role: "tab",
      "aria-selected": value === t.id,
      className: "itab",
      onClick: () => onChange(t.id)
    },
    t.label,
    t.count !== void 0 ? ` \xB7 ${t.count}` : ""
  )));
}
function Aviso({ tipo, children, onClose }) {
  const Icon = tipo === "ok" ? Check : tipo === "info" ? Info : AlertCircle;
  const cor = tipo === "ok" ? "var(--green)" : tipo === "info" ? "var(--amber)" : "var(--late)";
  return /* @__PURE__ */ React.createElement("div", { className: `aviso ${tipo || ""}`, role: tipo === "ok" || tipo === "info" ? "status" : "alert" }, /* @__PURE__ */ React.createElement(Icon, { size: 18, color: cor, style: { flex: "none", marginTop: 1 } }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, children), onClose && /* @__PURE__ */ React.createElement("button", { className: "x", onClick: onClose, "aria-label": "Fechar aviso" }, /* @__PURE__ */ React.createElement(X, { size: 16 })));
}
function Kpis({ itens: itens2 }) {
  return /* @__PURE__ */ React.createElement("div", { className: "kpis" }, itens2.map((k) => /* @__PURE__ */ React.createElement("div", { className: "kpi", key: k.rotulo }, /* @__PURE__ */ React.createElement("small", null, k.rotulo), /* @__PURE__ */ React.createElement("b", { style: { ...k.cor ? { color: k.cor } : null, ...k.pequeno ? { fontSize: 22 } : null } }, k.valor), k.sub ? /* @__PURE__ */ React.createElement("span", null, k.sub) : null)));
}
function Lead({ rotulo, valor, onClick, big, cor }) {
  return /* @__PURE__ */ React.createElement("div", { className: `lead${big ? " big" : ""}` }, onClick ? /* @__PURE__ */ React.createElement("button", { onClick }, rotulo) : /* @__PURE__ */ React.createElement("span", null, rotulo), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("b", { style: cor ? { color: cor } : void 0 }, valor));
}
function Modal({ titulo, onClose, children, rotulo }) {
  const ref = useRef(null);
  const fechar = useRef(onClose);
  fechar.current = onClose;
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") fechar.current();
    };
    window.addEventListener("keydown", onKey);
    const caixa = ref.current;
    if (caixa && !caixa.contains(document.activeElement)) caixa.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return /* @__PURE__ */ React.createElement("div", { className: "ov", onMouseDown: (e) => {
    if (e.target === e.currentTarget) onClose();
  } }, /* @__PURE__ */ React.createElement("div", { className: "box", role: "dialog", "aria-modal": "true", "aria-label": rotulo || titulo, ref, tabIndex: -1 }, /* @__PURE__ */ React.createElement("div", { className: "top" }, /* @__PURE__ */ React.createElement("h2", null, titulo), /* @__PURE__ */ React.createElement("button", { className: "x", onClick: onClose, "aria-label": "Fechar" }, /* @__PURE__ */ React.createElement(X, { size: 20 }))), children));
}
function MatrizPicker({ value, onChange, matrizes, filtro, rotulo }) {
  const [q, setQ] = useState("");
  const [aberto, setAberto] = useState(false);
  const sel = matrizes.find((m) => m.id === value);
  const lista5 = useMemo(() => {
    const base = matrizes.filter((m) => m.status !== "Descarte" && m.status !== "Vendida" && m.status !== "Morta" && (!filtro || filtro(m)));
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const comeca = base.filter((m) => String(m.brinco).toLowerCase().startsWith(t));
    const contem = base.filter((m) => !String(m.brinco).toLowerCase().startsWith(t) && String(m.brinco).toLowerCase().includes(t));
    return [...comeca, ...contem].slice(0, 8);
  }, [matrizes, filtro, q]);
  if (sel) {
    return /* @__PURE__ */ React.createElement("div", { className: "picker" }, /* @__PURE__ */ React.createElement("div", { className: "sel", "data-testid": "matriz-escolhida" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("b", null, sel.brinco), /* @__PURE__ */ React.createElement("span", { className: "mut", style: { fontSize: 13.5 } }, [sel.categoria, sel.raca, sel.lote].filter(Boolean).join(" \xB7 ")), /* @__PURE__ */ React.createElement(Tag, { status: sel.status })), /* @__PURE__ */ React.createElement("button", { className: "btn quiet sm", onClick: () => {
      onChange("");
      setQ("");
    } }, "Trocar")));
  }
  return /* @__PURE__ */ React.createElement("div", { className: "picker" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      autoComplete: "off",
      autoCapitalize: "off",
      "aria-label": rotulo || "Brinco da matriz",
      placeholder: "Digite o brinco da vaca",
      value: q,
      onChange: (e) => {
        setQ(e.target.value);
        setAberto(true);
      },
      onFocus: () => setAberto(true),
      onKeyDown: (e) => {
        if (e.key === "Enter" && lista5.length) {
          onChange(lista5[0].id);
          setQ("");
        }
      }
    }
  ), aberto && q.trim() && /* @__PURE__ */ React.createElement("div", { className: "sug", role: "listbox" }, lista5.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "empty", style: { padding: 14 } }, "Nenhuma matriz com esse brinco."), lista5.map((m) => /* @__PURE__ */ React.createElement("button", { key: m.id, role: "option", onClick: () => {
    onChange(m.id);
    setQ("");
    setAberto(false);
  } }, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "baseline", gap: 10, minWidth: 0 } }, /* @__PURE__ */ React.createElement("b", { className: "num", style: { fontSize: 18 } }, m.brinco), /* @__PURE__ */ React.createElement("span", { className: "mut", style: { fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, [m.categoria, m.raca].filter(Boolean).join(" \xB7 "))), /* @__PURE__ */ React.createElement(Tag, { status: m.status })))));
}
function Campo({ campo: campoOrig, value, onChange, matrizes, touros: tourosOrig }) {
  const campo2 = campoOrig.cadastro && campoOrig.type === "select" ? { ...campoOrig, options: opcoesAtuais(campoOrig.cadastro, value, campoOrig.options) } : campoOrig;
  const sugestoes = campoOrig.cadastro && campoOrig.type === "text" ? opcoesAtuais(campoOrig.cadastro, "") : null;
  const touros = (tourosOrig || []).filter((t) => !ehBoi(t));
  const id = `f-${campo2.key}`;
  const rotulo = /* @__PURE__ */ React.createElement(React.Fragment, null, campo2.label, campo2.required ? /* @__PURE__ */ React.createElement("span", { className: "req" }, " *") : null);
  if (campo2.type === "select" && campo2.options.length <= 3) {
    return /* @__PURE__ */ React.createElement("div", { className: "fld", role: "group", "aria-label": campo2.label }, /* @__PURE__ */ React.createElement("span", { className: "lbl", style: { display: "block", font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 6 } }, rotulo), /* @__PURE__ */ React.createElement("div", { className: "seg" }, campo2.options.map((o) => /* @__PURE__ */ React.createElement("button", { key: o, type: "button", "aria-pressed": value === o, onClick: () => onChange(campo2.key, value === o && !campo2.required ? "" : o) }, o))));
  }
  return /* @__PURE__ */ React.createElement("div", { className: "fld" }, /* @__PURE__ */ React.createElement("label", { htmlFor: id }, rotulo), campo2.type === "select" && /* @__PURE__ */ React.createElement("select", { id, value: value || "", onChange: (e) => onChange(campo2.key, e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "Selecione"), campo2.options.map((o) => /* @__PURE__ */ React.createElement("option", { key: o, value: o }, o))), campo2.type === "matriz" && /* @__PURE__ */ React.createElement(MatrizPicker, { value, onChange: (v) => onChange(campo2.key, v), matrizes, rotulo: campo2.label }), campo2.type === "touro" && /* @__PURE__ */ React.createElement("select", { id, value: value || "", onChange: (e) => onChange(campo2.key, e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "Selecione"), touros.map((t) => /* @__PURE__ */ React.createElement("option", { key: t.id, value: t.id }, t.nome, t.raca ? ` \u2014 ${t.raca}` : "")), /* @__PURE__ */ React.createElement("option", { value: "__outro__" }, "Outro / n\xE3o cadastrado")), (campo2.type === "text" || campo2.type === "number" || campo2.type === "date") && /* @__PURE__ */ React.createElement(
    "input",
    {
      id,
      type: campo2.type,
      inputMode: campo2.type === "number" ? "decimal" : void 0,
      value: value || "",
      onChange: (e) => onChange(campo2.key, e.target.value),
      list: sugestoes && sugestoes.length ? `${id}-lista` : void 0
    }
  ), sugestoes && sugestoes.length > 0 && /* @__PURE__ */ React.createElement("datalist", { id: `${id}-lista` }, sugestoes.map((o) => /* @__PURE__ */ React.createElement("option", { key: o, value: o }))));
}
var vazioTxt = (v) => v === "" || v === null || v === void 0 ? "\u2014" : String(v);
function SecaoRelatorio({ secao: secaoOriginal }) {
  const secao = useMemo(() => numerarSecao(secaoOriginal), [secaoOriginal]);
  return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", { className: "h2" }, secao.titulo, /* @__PURE__ */ React.createElement("small", null, secao.linhas.length, " linha(s)")), secao.nota ? /* @__PURE__ */ React.createElement("p", { className: "nota" }, secao.nota) : null, secao.linhas.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "tbwrap" }, /* @__PURE__ */ React.createElement("div", { className: "empty" }, "Nada para mostrar neste per\xEDodo.")) : /* @__PURE__ */ React.createElement("div", { className: "tbwrap" }, /* @__PURE__ */ React.createElement("table", { className: "tb" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, secao.colunas.map((c) => /* @__PURE__ */ React.createElement("th", { key: c.k, className: c.k === CHAVE_N ? "nn" : c.align === "right" ? "r" : "" }, c.label)))), /* @__PURE__ */ React.createElement("tbody", null, secao.linhas.map((l, i) => {
    const total = ehLinhaTotal({ colunas: secao.colunas.slice(1) }, l);
    return /* @__PURE__ */ React.createElement("tr", { key: i }, secao.colunas.map((c) => /* @__PURE__ */ React.createElement(
      "td",
      {
        key: c.k,
        className: c.k === CHAVE_N ? "nn" : `${c.align === "right" ? "r " : ""}${c.mono ? "mono " : ""}${c.k === "brincos" || c.quebra ? "wrapt" : ""}`,
        style: total ? { fontWeight: 700, color: "var(--amber)" } : void 0
      },
      c.k === CHAVE_N ? l[c.k] : vazioTxt(l[c.k])
    )));
  })))));
}
function TabelaLinhas({ rows }) {
  if (!rows || rows.length === 0) {
    return /* @__PURE__ */ React.createElement("div", { className: "tbwrap" }, /* @__PURE__ */ React.createElement("div", { className: "empty" }, "Nenhum registro neste per\xEDodo."));
  }
  const headers = Object.keys(rows[0]);
  return /* @__PURE__ */ React.createElement("div", { className: "tbwrap" }, /* @__PURE__ */ React.createElement("table", { className: "tb" }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { className: "nn" }, "N\xBA"), headers.map((h) => /* @__PURE__ */ React.createElement("th", { key: h }, h)))), /* @__PURE__ */ React.createElement("tbody", null, rows.map((r, i) => /* @__PURE__ */ React.createElement("tr", { key: i }, /* @__PURE__ */ React.createElement("td", { className: "nn" }, i + 1), headers.map((h) => /* @__PURE__ */ React.createElement("td", { key: h }, String(r[h] ?? ""))))))));
}

// src/telas/Protocolos.jsx
import React4, { useMemo as useMemo4, useState as useState4 } from "react";
import { Plus as Plus2, Trash2 as Trash22, Save as Save2, ArrowLeft as ArrowLeft2, FileDown, Loader2 as Loader22, Pencil } from "lucide-react";

// src/buscaBrinco.js
var MIN_DIGITOS = 2;
var igualNum = (a, b) => a === b || /^\d+$/.test(a) && /^\d+$/.test(b) && Number(a) === Number(b);
function rankBrinco(brinco, q) {
  const b = String(brinco ?? "").trim();
  const t = String(q ?? "").trim();
  if (!b || !t) return -1;
  if (igualNum(b, t)) return 0;
  if (b.startsWith(t)) return 1;
  if (t.length >= MIN_DIGITOS && b.includes(t)) return 2;
  return -1;
}
var temBrinco = (brinco, q) => rankBrinco(brinco, q) >= 0;
function porRelevancia(lista5, q, pegar) {
  const t = String(q ?? "").trim();
  if (t.length < MIN_DIGITOS) return lista5;
  const melhor = (x) => {
    const v = pegar(x);
    const arr = Array.isArray(v) ? v : [v];
    const r = arr.map((b) => rankBrinco(b, t)).filter((n) => n >= 0);
    return r.length ? Math.min(...r) : 9;
  };
  return lista5.map((x, i) => ({ x, i, r: melhor(x) })).sort((a, b) => a.r - b.r || a.i - b.i).map((o) => o.x);
}

// src/pdfloader.js
var VERSAO_ARQ = VERSAO_APP.split(" ")[0];
async function baixarPDF(rel, opcoes2) {
  const url = new URL(`./pdf.js?v=${VERSAO_ARQ}`, import.meta.url).href;
  const mod = await import(
    /* @vite-ignore */
    url
  );
  return mod.gerarPDF(rel, opcoes2);
}

// src/telas/ManejoComum.jsx
import React2, { useMemo as useMemo2, useRef as useRef2, useState as useState2 } from "react";
import { Plus, Trash2, Search, Check as Check2 } from "lucide-react";
var ROTULO = { display: "block", font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 6 };
var Rotulo = ({ children }) => /* @__PURE__ */ React2.createElement("span", { className: "lbl", style: ROTULO }, children);
function AplicacoesEditor({ valor, onChange, extras }) {
  const itens2 = valor || [];
  const TIPOS_APLICACAO2 = opcoesAtuais("aplicacoes", "", TIPOS_APLICACAO);
  const produtos = opcoesAtuais("produtos", "");
  const tipos = [...TIPOS_APLICACAO2.filter((t) => t !== "Outra"), ...(extras || []).filter((t) => !TIPOS_APLICACAO2.includes(t)), "Outra"];
  const mudar = (i, campo2, v) => onChange(itens2.map((x, j) => j === i ? { ...x, [campo2]: v } : x));
  return /* @__PURE__ */ React2.createElement("div", { className: "fld", "data-testid": "aplicacoes" }, /* @__PURE__ */ React2.createElement(Rotulo, null, "Vacinas e medicamentos aplicados"), itens2.length === 0 && /* @__PURE__ */ React2.createElement("p", { className: "sub", style: { margin: "0 0 8px" } }, "Nenhum. Se vai aplicar vacina, verm\xEDfugo ou outro produto em todos, coloque aqui."), itens2.map((a, i) => /* @__PURE__ */ React2.createElement("div", { key: i, className: "apl-lin" }, /* @__PURE__ */ React2.createElement("select", { "aria-label": "Tipo de aplica\xE7\xE3o", value: a.tipo || "", onChange: (e) => mudar(i, "tipo", e.target.value) }, /* @__PURE__ */ React2.createElement("option", { value: "" }, "Escolha"), tipos.map((t) => /* @__PURE__ */ React2.createElement("option", { key: t, value: t }, t))), /* @__PURE__ */ React2.createElement("input", { "aria-label": "Produto", placeholder: "Produto (opcional)", list: "lista-produtos", value: a.produto || "", onChange: (e) => mudar(i, "produto", e.target.value) }), /* @__PURE__ */ React2.createElement("button", { type: "button", className: "x-peq", "aria-label": "Tirar esta aplica\xE7\xE3o", onClick: () => onChange(itens2.filter((_, j) => j !== i)) }, /* @__PURE__ */ React2.createElement(Trash2, { size: 16 })))), /* @__PURE__ */ React2.createElement("datalist", { id: "lista-produtos" }, produtos.map((o) => /* @__PURE__ */ React2.createElement("option", { key: o, value: o }))), /* @__PURE__ */ React2.createElement("button", { type: "button", className: "btn quiet sm", onClick: () => onChange([...itens2, { tipo: "", produto: "" }]) }, /* @__PURE__ */ React2.createElement(Plus, { size: 15 }), " Aplica\xE7\xE3o"));
}
function ListaMarcar({ itens: itens2, marcados, onToggle, onDigitarFora, extraDaLinha, rotuloContador }) {
  const [q, setQ] = useState2("");
  const [msg, setMsg] = useState2("");
  const refs = useRef2({});
  const total = itens2.length;
  const n = itens2.filter((x) => marcados.has(x.id)).length;
  const filtrados = useMemo2(() => {
    const t = q.trim();
    if (!t) return itens2;
    return porRelevancia(itens2.filter((x) => temBrinco(x.brinco, t)), t, (x) => x.brinco);
  }, [itens2, q]);
  function marcarDigitado() {
    const t = q.trim();
    if (!t) return;
    const achado = itens2.find((x) => String(x.brinco) === t || /^\d+$/.test(t) && /^\d+$/.test(String(x.brinco)) && Number(x.brinco) === Number(t));
    if (achado) {
      if (!marcados.has(achado.id)) onToggle(achado.id);
      setMsg(`${achado.brinco} marcada.`);
      setQ("");
      return;
    }
    setMsg(onDigitarFora ? onDigitarFora(t) : `O brinco ${t} n\xE3o est\xE1 nesta lista. Verifique.`);
  }
  return /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("div", { className: "contador", "data-testid": "contador" }, n, " de ", total, " ", rotuloContador || "presentes"), /* @__PURE__ */ React2.createElement("label", { className: "search", style: { marginTop: 8 } }, /* @__PURE__ */ React2.createElement(Search, null), /* @__PURE__ */ React2.createElement(
    "input",
    {
      inputMode: "numeric",
      placeholder: "Digite o brinco e tecle Enter para marcar",
      "aria-label": "Brinco para marcar",
      value: q,
      onChange: (e) => {
        setQ(e.target.value);
        setMsg("");
      },
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          marcarDigitado();
        }
      }
    }
  )), msg && /* @__PURE__ */ React2.createElement("div", { className: `hint ${/não está|Não achei|Verifique|Atenção|Escolha o lote|já está/.test(msg) ? "late" : "good"}`, role: "status", "data-testid": "msg-marcar", style: { margin: "6px 2px", fontSize: 13.5 } }, msg), /* @__PURE__ */ React2.createElement("div", { className: "marcar", "data-testid": "lista-marcar" }, filtrados.map((x) => {
    const on = marcados.has(x.id);
    return /* @__PURE__ */ React2.createElement("div", { key: x.id, className: `marca-lin${on ? " on" : ""}`, ref: (el) => {
      refs.current[x.id] = el;
    } }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "marca-bt", "aria-pressed": on, "aria-label": `${on ? "Desmarcar" : "Marcar"} ${x.brinco}`, onClick: () => onToggle(x.id) }, /* @__PURE__ */ React2.createElement("span", { className: "caixa" }, on ? /* @__PURE__ */ React2.createElement(Check2, { size: 18 }) : null), /* @__PURE__ */ React2.createElement("span", { className: "b" }, x.brinco), /* @__PURE__ */ React2.createElement("span", { className: "two" }, /* @__PURE__ */ React2.createElement("b", null, x.linha1), /* @__PURE__ */ React2.createElement("span", null, x.linha2), x.avisos && x.avisos.length ? /* @__PURE__ */ React2.createElement("span", { className: "late" }, x.avisos.join(" \xB7 ")) : null)), on && extraDaLinha ? /* @__PURE__ */ React2.createElement("div", { className: "marca-extra" }, extraDaLinha(x)) : null);
  }), filtrados.length === 0 && /* @__PURE__ */ React2.createElement("div", { className: "empty" }, "Nenhum animal com esse n\xFAmero nesta lista.")));
}

// src/telas/ManejoCurral.jsx
import React3, { useEffect as useEffect2, useMemo as useMemo3, useState as useState3 } from "react";
import { Save, ArrowLeft, Loader2 } from "lucide-react";

// src/api.js
var SHEETS_API_URL = "https://script.google.com/macros/s/AKfycbyDBTMVGJGeBj92qtiIRfrzZciWyzgP8mvDx8inCjdvVBb2Erm5laJyuuiwx8YjJQlI/exec";
var MODO_TESTE = typeof window !== "undefined" && window.MODO_TESTE === true;
var URL_API = typeof window !== "undefined" && window.__URL_PLANILHA__ || SHEETS_API_URL;
if (typeof window !== "undefined") window.__gravacoesSimuladas = window.__gravacoesSimuladas || [];
function erroDeRede(msg) {
  const e = new Error(msg);
  e.rede = true;
  return e;
}
async function buscar(url, opcoes2, limiteMs) {
  const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const t = ctl ? setTimeout(() => ctl.abort(), limiteMs) : null;
  try {
    return await fetch(url, { ...opcoes2 || {}, ...ctl ? { signal: ctl.signal } : {} });
  } catch (e) {
    throw erroDeRede(e && e.name === "AbortError" ? "a internet est\xE1 lenta demais (sem resposta)" : "sem internet");
  } finally {
    if (t) clearTimeout(t);
  }
}
async function lerTudo() {
  const res = await buscar(`${URL_API}?action=getAll`, void 0, 3e4);
  let data;
  try {
    data = await res.json();
  } catch (e) {
    throw erroDeRede("a planilha n\xE3o respondeu direito");
  }
  if (data && data.error) throw new Error(data.error);
  return data;
}
async function postar(payload) {
  if (MODO_TESTE) {
    if (typeof navigator !== "undefined" && navigator.onLine === false) throw erroDeRede("sem internet");
    window.__gravacoesSimuladas.push(payload);
    await new Promise((r) => setTimeout(r, 150));
    return { ok: true, simulado: true };
  }
  const res = await buscar(URL_API, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  }, 45e3);
  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    throw erroDeRede("a planilha n\xE3o respondeu direito");
  }
  if (data && data.error) throw new Error(data.error);
  return data;
}

// src/fila.js
var PREFIXO = MODO_TESTE ? "gp-teste-" : "gp-";
var CHAVE_FILA = `${PREFIXO}fila-v1`;
var CHAVE_DADOS = `${PREFIXO}dados-v1`;
var CHAVE_RASCUNHO_PESAR = `${PREFIXO}rascunho-pesar-v1`;
function ler(chave2, padrao) {
  try {
    const t = localStorage.getItem(chave2);
    return t ? JSON.parse(t) : padrao;
  } catch (e) {
    return padrao;
  }
}
function gravarLocal(chave2, valor) {
  try {
    localStorage.setItem(chave2, JSON.stringify(valor));
    return true;
  } catch (e) {
    console.error("N\xE3o consegui guardar no celular", e);
    return false;
  }
}
var lerLocal = ler;
var gravarNoCelular = gravarLocal;
function apagarLocal(chave2) {
  try {
    localStorage.removeItem(chave2);
  } catch (e) {
  }
}
var itens = ler(CHAVE_FILA, []);
var enviando = false;
var timer = null;
var ouvintes = /* @__PURE__ */ new Set();
var enviadosRecentes = [];
function enviadosDesde(ms) {
  return enviadosRecentes.filter((x) => x.quando >= ms).map((x) => ({ payload: x.payload }));
}
function salvar() {
  gravarLocal(CHAVE_FILA, itens);
}
function avisar() {
  const est = estadoFila();
  ouvintes.forEach((fn) => fn(est));
}
function estadoFila() {
  const comErro = itens.find((i) => i.erro);
  return {
    itens: itens.slice(),
    pendentes: itens.length,
    enviando,
    semInternet: !!(comErro && comErro.rede) || typeof navigator !== "undefined" && navigator.onLine === false && itens.length > 0,
    erroPlanilha: comErro && !comErro.rede ? comErro.erro : ""
  };
}
function assinarFila(fn) {
  ouvintes.add(fn);
  fn(estadoFila());
  return () => ouvintes.delete(fn);
}
var seq = 0;
function enfileirar(payloads, rotulo) {
  const agora = (/* @__PURE__ */ new Date()).toISOString();
  (payloads || []).forEach((p) => {
    seq += 1;
    itens.push({ uid: `${Date.now()}-${seq}-${Math.random().toString(36).slice(2, 6)}`, payload: p, rotulo: rotulo || "", criadoEm: agora, tentativas: 0, erro: "", rede: false });
  });
  salvar();
  avisar();
  enviar();
}
function agendar(ms) {
  clearTimeout(timer);
  timer = setTimeout(() => enviar(), ms);
}
async function enviar() {
  if (enviando || itens.length === 0) return estadoFila();
  enviando = true;
  avisar();
  try {
    while (itens.length) {
      const it = itens[0];
      try {
        await postar(it.payload);
        itens = itens.filter((x) => x.uid !== it.uid);
        enviadosRecentes.push({ quando: Date.now(), payload: it.payload });
        if (enviadosRecentes.length > 200) enviadosRecentes.splice(0, enviadosRecentes.length - 200);
        salvar();
        avisar();
      } catch (e) {
        it.tentativas += 1;
        it.erro = e.message || "erro";
        it.rede = !!e.rede;
        it.ultimaTentativa = (/* @__PURE__ */ new Date()).toISOString();
        salvar();
        agendar(it.rede ? 2e4 : 6e4);
        break;
      }
    }
  } finally {
    enviando = false;
    avisar();
  }
  return estadoFila();
}
function descartar(uid) {
  itens = itens.filter((x) => x.uid !== uid);
  salvar();
  avisar();
  enviar();
}
if (typeof window !== "undefined") {
  window.addEventListener("online", () => enviar());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") enviar();
  });
  window.__fila = { estadoFila, enviar };
}

// src/telas/ManejoCurral.jsx
function aplicacoesDoTexto(txt2) {
  const t = String(txt2 || "").toLowerCase();
  const out = [];
  if (/vacina reprod|reprodutiva/.test(t)) out.push({ tipo: "Vacina reprodutiva", produto: "" });
  if (/lepto/.test(t) && !/reprodutiva/.test(t)) out.push({ tipo: "Refor\xE7o Lepto", produto: "" });
  if (/verm/.test(t)) out.push({ tipo: "Verm\xEDfugo", produto: "" });
  if (/estimulante/.test(t)) out.push({ tipo: "Estimulante", produto: "" });
  if (/fortificante|vitamina|modificador/.test(t)) out.push({ tipo: "Fortificante", produto: "" });
  return out;
}
function ManejoCurral({
  dados,
  hoje,
  protocolo,
  manejo,
  itensAvulsos,
  etapa,
  titulo,
  aplicacoesIniciais,
  modoTeste,
  onGravarLote,
  onVoltar
}) {
  const p = protocolo || null;
  const ehIA = !!(manejo && manejo.ia);
  const chave2 = `rascunho-manejo-${p ? p.id : "avulso"}-${manejo ? manejo.id : etapa || "vac"}`;
  const rasc = useMemo3(() => lerLocal(chave2, null), [chave2]);
  const dataPlanejada = p && manejo ? manejo.data : "";
  const [data, setData] = useState3(rasc && rasc.data || (dataPlanejada && dataPlanejada <= hoje ? dataPlanejada : hoje));
  const [responsavel, setResponsavel] = useState3(rasc && rasc.responsavel || p && p.tecnico || "");
  const [descricao, setDescricao] = useState3(rasc && rasc.descricao || (manejo ? manejo.descricao : "") || "");
  const [aplicacoes, setAplicacoes] = useState3(rasc && rasc.aplicacoes || aplicacoesIniciais || (manejo ? aplicacoesDoTexto(manejo.medicamentos) : []));
  const [semenPadrao, setSemenPadrao] = useState3(rasc && rasc.semenPadrao || p && p.semenPadrao || "");
  const [semen, setSemen] = useState3(rasc && rasc.semen || {});
  const [marcados, setMarcados] = useState3(() => new Set(rasc && rasc.marcados || []));
  const [obs, setObs] = useState3(rasc && rasc.obs || "");
  const [erro, setErro] = useState3("");
  const [ok, setOk] = useState3("");
  const [gravando, setGravando] = useState3(false);
  useEffect2(() => {
    if (ok) return;
    gravarNoCelular(chave2, { data, responsavel, descricao, aplicacoes, semenPadrao, semen, marcados: [...marcados], obs });
  }, [chave2, data, responsavel, descricao, aplicacoes, semenPadrao, semen, marcados, obs, ok]);
  const jaInseminadas = useMemo3(() => new Set(p ? dados.eventos.filter((e) => e.tipo === "iatf" && e.protocoloId === p.id).map((e) => e.matrizId) : []), [dados.eventos, p]);
  const semens = semensDisponiveis(dados);
  const itens2 = useMemo3(() => {
    if (itensAvulsos) return itensAvulsos;
    const porId = new Map(dados.matrizes.map((m) => [m.id, m]));
    return (p ? p.animais : []).map((id) => {
      const m = porId.get(id);
      if (!m) return { id, brinco: "?", linha1: "animal n\xE3o encontrado", linha2: "" };
      const parto = ultimoPartoDe(m.id, dados.eventos);
      const av = [];
      if (m.status === "Morta" || m.status === "Vendida") av.push(m.status === "Morta" ? "MORREU" : "VENDIDA");
      if (ehIA && jaInseminadas.has(m.id)) av.push("j\xE1 inseminada neste protocolo");
      return {
        id,
        brinco: m.brinco,
        linha1: [m.categoria, m.lote].filter(Boolean).join(" \xB7 ") || "\u2014",
        linha2: `${partosDe(m, dados.eventos)} cria(s)${parto ? ` \xB7 parto ${formatarDataBR(parto)} (${diasEntre(parto, data || hoje)} d)` : ""}`,
        avisos: av
      };
    }).sort((a, b) => String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true }));
  }, [itensAvulsos, p, dados, ehIA, jaInseminadas, data, hoje]);
  function toggle(id) {
    setOk("");
    setErro("");
    setMarcados((s2) => {
      const n = new Set(s2);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }
  function fora(brinco) {
    if (!p) return `O brinco ${brinco} n\xE3o est\xE1 nesta lista. Verifique.`;
    const r = acharNoProtocolo(dados, p, brinco);
    return r.erro || `O brinco ${brinco} n\xE3o est\xE1 nesta lista. Verifique.`;
  }
  async function gravar() {
    if (gravando) return;
    const presentes = [...marcados].filter((id) => !(ehIA && jaInseminadas.has(id)));
    if (ehIA && !semenPadrao && presentes.some((id) => !semen[id])) {
      setErro("Escolha o s\xEAmen no alto (ou em cada vaca marcada).");
      return;
    }
    const r = aplicarManejo(dados, {
      protocolo: p,
      manejo,
      data,
      responsavel,
      descricao,
      aplicacoes: aplicacoes.filter((a) => a.tipo),
      presentes,
      semen,
      semenPadrao,
      observacoes: obs,
      etapa: etapa || (manejo ? manejo.id : "Vacina\xE7\xE3o")
    });
    if (r.erros && r.erros.length) {
      setErro(r.erros.join(" "));
      return;
    }
    setGravando(true);
    const res = await onGravarLote({
      estado: r.estado,
      eventosParaGravar: r.eventosNovos.map((e) => ({ tipo: e.tipo, evento: e })),
      matrizesParaGravar: [],
      tourosParaGravar: []
    }, `${titulo || (manejo ? `manejo ${manejo.id}` : "vacina\xE7\xE3o")}: ${presentes.length} animal(is)`);
    setGravando(false);
    if (!res.ok) {
      setErro(res.msg);
      return;
    }
    apagarLocal(chave2);
    const ias = r.eventosNovos.filter((e) => e.tipo === "iatf").length;
    setOk(`Gravado: ${presentes.length} animal(is) presentes${ias ? `, ${ias} insemina\xE7\xE3o(\xF5es) lan\xE7ada(s)` : ""}.${res.offline ? " Sem internet: ficou no celular e vai para a planilha quando a internet voltar." : ""}${modoTeste ? " (modo teste: s\xF3 na tela)" : ""}`);
    setMarcados(/* @__PURE__ */ new Set());
  }
  const semenOpcoes = /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("option", { value: "" }, "Escolha o s\xEAmen"), semens.map((t) => {
    const e = estoqueSemen(t, dados.eventos);
    return /* @__PURE__ */ React3.createElement("option", { key: t.id, value: t.id }, t.nome, t.raca ? ` \xB7 ${t.raca}` : "", e.compradas ? ` (${e.restantes} doses)` : "");
  }));
  return /* @__PURE__ */ React3.createElement("section", { className: "sheet pad", "data-testid": "manejo-curral" }, /* @__PURE__ */ React3.createElement("button", { className: "btn quiet sm", onClick: onVoltar, style: { marginBottom: 10 } }, /* @__PURE__ */ React3.createElement(ArrowLeft, { size: 15 }), " Voltar"), /* @__PURE__ */ React3.createElement("h2", { className: "h2", style: { marginTop: 0 } }, titulo || (manejo ? `${manejo.id} \xB7 ${p ? p.nome : ""}` : "Vacina\xE7\xE3o")), manejo && p && /* @__PURE__ */ React3.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Planejado para ", formatarDataBR(manejo.data), manejo.medicamentos ? ` \xB7 ${manejo.medicamentos}` : ""), manejo && manejo.feito && /* @__PURE__ */ React3.createElement(Aviso, { tipo: "info" }, "Este manejo j\xE1 foi feito (", manejo.feitos.map((f) => `${formatarDataBR(f.data)}, ${String(f.presentes || "").split(",").filter(Boolean).length} animais`).join("; "), "). Gravar de novo cria outro registro: use s\xF3 para as que faltaram."), /* @__PURE__ */ React3.createElement("div", { className: "grid2" }, /* @__PURE__ */ React3.createElement("div", { className: "fld" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "mj-data" }, "Data"), /* @__PURE__ */ React3.createElement("input", { id: "mj-data", type: "date", value: data, onChange: (e) => setData(e.target.value) })), /* @__PURE__ */ React3.createElement("div", { className: "fld" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "mj-resp" }, ehIA ? "T\xE9cnico (inseminador)" : "Respons\xE1vel"), /* @__PURE__ */ React3.createElement("input", { id: "mj-resp", value: responsavel, onChange: (e) => setResponsavel(e.target.value) }))), ehIA && /* @__PURE__ */ React3.createElement("div", { className: "fld" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "mj-semen" }, "S\xEAmen (vale para todas; d\xE1 para trocar em cada vaca)"), /* @__PURE__ */ React3.createElement("select", { id: "mj-semen", value: semenPadrao, onChange: (e) => setSemenPadrao(e.target.value) }, semenOpcoes)), /* @__PURE__ */ React3.createElement("div", { className: "fld" }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "mj-desc" }, "Descri\xE7\xE3o do manejo"), /* @__PURE__ */ React3.createElement("input", { id: "mj-desc", value: descricao, onChange: (e) => setDescricao(e.target.value) })), /* @__PURE__ */ React3.createElement(AplicacoesEditor, { valor: aplicacoes, onChange: setAplicacoes }), /* @__PURE__ */ React3.createElement(Rotulo, null, "Animais: toque em quem passou"), /* @__PURE__ */ React3.createElement(
    ListaMarcar,
    {
      itens: itens2,
      marcados,
      onToggle: toggle,
      onDigitarFora: fora,
      extraDaLinha: ehIA ? (x) => /* @__PURE__ */ React3.createElement("select", { "aria-label": `S\xEAmen da vaca ${x.brinco}`, value: semen[x.id] || "", onChange: (e) => setSemen((s2) => ({ ...s2, [x.id]: e.target.value })) }, /* @__PURE__ */ React3.createElement("option", { value: "" }, semenPadrao ? `Mesmo do alto` : "Escolha o s\xEAmen"), semens.map((t) => /* @__PURE__ */ React3.createElement("option", { key: t.id, value: t.id }, t.nome))) : null
    }
  ), /* @__PURE__ */ React3.createElement("div", { className: "fld", style: { marginTop: 12 } }, /* @__PURE__ */ React3.createElement("label", { htmlFor: "mj-obs" }, "Observa\xE7\xE3o"), /* @__PURE__ */ React3.createElement("input", { id: "mj-obs", value: obs, onChange: (e) => setObs(e.target.value) })), erro && /* @__PURE__ */ React3.createElement(Aviso, null, erro), ok && /* @__PURE__ */ React3.createElement(Aviso, { tipo: "ok" }, ok), /* @__PURE__ */ React3.createElement("button", { className: "btn wide", style: { marginTop: 8 }, onClick: gravar, disabled: gravando || marcados.size === 0 }, gravando ? /* @__PURE__ */ React3.createElement(Loader2, { size: 18, className: "spin" }) : /* @__PURE__ */ React3.createElement(Save, { size: 18 }), " Gravar ", marcados.size, " presente(s)"));
}

// src/telas/Protocolos.jsx
var ativos = (dados) => (dados.protocolos || []).filter((p) => p.status !== "Encerrado");
function Lista({ dados, hoje, ownerMode, onAbrir, onNovo }) {
  const [verEncerrados, setVerEncerrados] = useState4(false);
  const lista5 = (dados.protocolos || []).filter((p) => verEncerrados || p.status !== "Encerrado").sort((a, b) => (b.dataInicio || "").localeCompare(a.dataInicio || ""));
  return /* @__PURE__ */ React4.createElement("section", null, ownerMode && /* @__PURE__ */ React4.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 } }, /* @__PURE__ */ React4.createElement("button", { className: "btn sm", onClick: () => onNovo("IATF") }, /* @__PURE__ */ React4.createElement(Plus2, { size: 15 }), " Novo protocolo de IATF"), /* @__PURE__ */ React4.createElement("button", { className: "btn ghost sm", onClick: () => onNovo("Monta") }, /* @__PURE__ */ React4.createElement(Plus2, { size: 15 }), " Novo lote de monta")), lista5.length === 0 && /* @__PURE__ */ React4.createElement("div", { className: "sheet" }, /* @__PURE__ */ React4.createElement("div", { className: "empty" }, "Nenhum protocolo ", verEncerrados ? "" : "ativo ", "ainda.", ownerMode ? " Crie um nos bot\xF5es acima." : " O propriet\xE1rio cria os protocolos.")), lista5.map((p) => {
    const prox = proximoManejo(dados, p, hoje);
    const touros = (p.touros || []).map((id) => nomeTouro(dados, id)).filter(Boolean);
    return /* @__PURE__ */ React4.createElement("button", { key: p.id, className: "card-prot", onClick: () => onAbrir(p.id), "data-testid": `prot-${p.nome}` }, /* @__PURE__ */ React4.createElement("b", null, p.nome), " ", /* @__PURE__ */ React4.createElement("span", { className: "mut", style: { fontSize: 12.5 } }, "\xB7 ", p.tipo === "Monta" ? "Monta" : "IATF", p.status === "Encerrado" ? " \xB7 encerrado" : ""), /* @__PURE__ */ React4.createElement("div", { className: "l2" }, p.tipo === "Monta" ? `De ${formatarDataBR(p.dataInicio)} a ${formatarDataBR(fimDaMonta(p))}${touros.length ? ` \xB7 ${touros.join(", ")}` : ""}` : `D0 ${formatarDataBR(p.dataInicio)} \xB7 IA ${formatarDataBR(dataIA(p))}${p.semenPadrao ? ` \xB7 ${nomeTouro(dados, p.semenPadrao)}` : ""}`, ` \xB7 ${(p.animais || []).length} animais`), prox ? /* @__PURE__ */ React4.createElement("div", { className: "prox", style: { color: prox.atrasado ? "var(--late)" : prox.hoje ? "var(--green)" : void 0 } }, "Pr\xF3ximo: ", prox.id, " em ", formatarDataBR(prox.data), prox.hoje ? " (hoje)" : prox.atrasado ? " (atrasado)" : "") : /* @__PURE__ */ React4.createElement("div", { className: "prox", style: { color: "var(--green)" } }, "Todos os manejos feitos"));
  }), /* @__PURE__ */ React4.createElement("button", { className: "btn quiet sm", onClick: () => setVerEncerrados((v) => !v) }, verEncerrados ? "Esconder encerrados" : "Ver tamb\xE9m os encerrados"));
}
function Detalhe({ dados, hoje, p, ownerMode, onVoltar, onFazer, onEditar, onSalvarProtocolo, onNovoRepasse }) {
  const ag = agendaProtocolo(dados, p, hoje);
  const [pdf, setPdf] = useState4(false);
  const [confEncerrar, setConfEncerrar] = useState4(false);
  const rel = relatorioProtocolo(dados, p, hoje);
  const touros = (p.touros || []).map((id) => nomeTouro(dados, id)).filter(Boolean);
  async function baixar() {
    setPdf(true);
    try {
      await baixarPDF(rel);
    } catch (e) {
      console.error(e);
    }
    setPdf(false);
  }
  return /* @__PURE__ */ React4.createElement("section", { className: "sheet pad", "data-testid": "detalhe-protocolo" }, /* @__PURE__ */ React4.createElement("button", { className: "btn quiet sm", onClick: onVoltar, style: { marginBottom: 10 } }, /* @__PURE__ */ React4.createElement(ArrowLeft2, { size: 15 }), " Protocolos"), /* @__PURE__ */ React4.createElement("h2", { className: "h2", style: { marginTop: 0 } }, p.nome, /* @__PURE__ */ React4.createElement("small", null, p.tipo === "Monta" ? "monta" : "IATF", p.status === "Encerrado" ? " \xB7 encerrado" : "")), p.tipo === "Monta" ? /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement(Lead, { rotulo: "Per\xEDodo", valor: `${formatarDataBR(p.dataInicio)} a ${formatarDataBR(fimDaMonta(p))}` }), /* @__PURE__ */ React4.createElement(Lead, { rotulo: "Touros do lote", valor: touros.join(", ") || "nenhum escolhido" })) : /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement(Lead, { rotulo: "D0", valor: formatarDataBR(p.dataInicio) }), /* @__PURE__ */ React4.createElement(Lead, { rotulo: "Insemina\xE7\xE3o", valor: formatarDataBR(dataIA(p)) }), /* @__PURE__ */ React4.createElement(Lead, { rotulo: "S\xEAmen", valor: p.semenPadrao ? nomeTouro(dados, p.semenPadrao) : "escolher no dia" }), p.tecnico && /* @__PURE__ */ React4.createElement(Lead, { rotulo: "T\xE9cnico", valor: p.tecnico })), /* @__PURE__ */ React4.createElement(Lead, { rotulo: "Animais", valor: (p.animais || []).length }), ownerMode && p.custoTotal ? /* @__PURE__ */ React4.createElement(Lead, { rotulo: "Custo", valor: `R$ ${p.custoTotal}${p.custoObs ? ` (${p.custoObs})` : ""}` }) : null, /* @__PURE__ */ React4.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Manejos"), ag.map((m) => /* @__PURE__ */ React4.createElement("div", { className: "manejo-lin", key: m.id }, /* @__PURE__ */ React4.createElement("span", { className: "d" }, m.id), /* @__PURE__ */ React4.createElement("span", { className: "m mut", style: { font: "500 13.5px var(--mono)" } }, formatarDataBR(m.data)), /* @__PURE__ */ React4.createElement("span", { style: { lineHeight: 1.35 } }, m.descricao, m.medicamentos ? /* @__PURE__ */ React4.createElement("span", { className: "mut", style: { display: "block", fontSize: 12.5 } }, m.medicamentos) : null, /* @__PURE__ */ React4.createElement("span", { style: { display: "block", fontSize: 12.5, color: m.feito ? "var(--green)" : m.atrasado ? "var(--late)" : "var(--mut)" } }, m.feito ? `feito \xB7 ${m.presentes} animais` : m.atrasado ? "atrasado" : m.hoje ? "\xE9 hoje" : "a fazer")), p.status !== "Encerrado" && /* @__PURE__ */ React4.createElement("button", { className: `btn sm${m.feito ? " quiet" : ""}`, onClick: () => onFazer(m) }, m.feito ? "De novo" : "Fazer"))), /* @__PURE__ */ React4.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 } }, /* @__PURE__ */ React4.createElement("button", { className: "btn ghost sm", onClick: baixar, disabled: pdf }, pdf ? /* @__PURE__ */ React4.createElement(Loader22, { size: 15, className: "spin" }) : /* @__PURE__ */ React4.createElement(FileDown, { size: 15 }), " PDF do protocolo"), ownerMode && /* @__PURE__ */ React4.createElement("button", { className: "btn quiet sm", onClick: onEditar }, /* @__PURE__ */ React4.createElement(Pencil, { size: 15 }), " Editar"), ownerMode && p.tipo === "IATF" && p.status !== "Encerrado" && /* @__PURE__ */ React4.createElement("button", { className: "btn quiet sm", onClick: onNovoRepasse }, "Mandar para o repasse (monta)"), ownerMode && p.status !== "Encerrado" && (confEncerrar ? /* @__PURE__ */ React4.createElement("button", { className: "btn sm", style: { background: "var(--late)", borderColor: "var(--late)" }, onClick: () => {
    onSalvarProtocolo({ ...p, status: "Encerrado" });
    setConfEncerrar(false);
  } }, "Confirmar encerrar") : /* @__PURE__ */ React4.createElement("button", { className: "btn quiet sm", onClick: () => setConfEncerrar(true) }, "Encerrar"))), /* @__PURE__ */ React4.createElement(SecaoRelatorio, { secao: rel.secoes[1] }));
}
function FormProtocolo({ dados, hoje, inicial: inicial2, onSalvar, onCancelar }) {
  const [f, setF] = useState4(() => ({
    tipo: "IATF",
    nome: "",
    dataInicio: "",
    status: "Ativo",
    manejos: MODELOS_IATF["3 manejos"].map((m) => ({ ...m })),
    animais: [],
    touros: [],
    semenPadrao: "",
    tecnico: "",
    custoTotal: "",
    custoObs: "",
    observacoes: "",
    diasMonta: DIAS_MONTA_PADRAO,
    ...inicial2 || {}
  }));
  const [erro, setErro] = useState4("");
  const [aviso, setAviso] = useState4("");
  const [busca, setBusca] = useState4("");
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const monta = f.tipo === "Monta";
  const outros = ativos(dados).filter((p) => p.id !== f.id);
  const outroDe = (id) => outros.find((p) => (p.animais || []).includes(id));
  const infos = useMemo4(() => {
    const porId = new Map(dados.matrizes.map((m) => [m.id, m]));
    return f.animais.map((id) => {
      const m = porId.get(id);
      return m ? { id, m, i: infoVaca(dados, m, hoje) } : { id, m: null };
    }).sort((a, b) => String(a.m ? a.m.brinco : "").localeCompare(String(b.m ? b.m.brinco : ""), "pt-BR", { numeric: true }));
  }, [f.animais, dados, hoje]);
  const sugestoes = useMemo4(() => {
    const t = busca.trim();
    if (!t) return [];
    return porRelevancia(dados.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta" && temBrinco(m.brinco, t) && !f.animais.includes(m.id)), t, (m) => m.brinco).slice(0, 6).map((m) => ({ m, i: infoVaca(dados, m, hoje) }));
  }, [busca, dados, hoje, f.animais]);
  const add = (ids4) => setF((x) => ({ ...x, animais: [.../* @__PURE__ */ new Set([...x.animais, ...ids4])] }));
  const vazias = dados.matrizes.filter((m) => noPlantel(m) && m.status === "Vazia").map((m) => m.id);
  const ultToque = listarToques(dados)[0];
  const doToque = ultToque ? resumoToque(dados, ultToque.id) : null;
  function trocarModelo(nome) {
    set("manejos", MODELOS_IATF[nome].map((m) => ({ ...m })));
  }
  function trocarTipo(t) {
    setF((x) => ({ ...x, tipo: t, manejos: t === "Monta" ? [{ ...MANEJO_ENTRADA_MONTA }] : MODELOS_IATF["3 manejos"].map((m) => ({ ...m })) }));
  }
  const mudaManejo = (i, k, v) => set("manejos", f.manejos.map((m, j) => j === i ? { ...m, [k]: v } : k === "ia" && v ? { ...m, ia: false } : m));
  function salvar2() {
    const p = { ...f, dataFim: monta ? addDias(f.dataInicio || hoje, parseInt(f.diasMonta, 10) || DIAS_MONTA_PADRAO) : "" };
    delete p.diasMonta;
    p.manejos = p.manejos.map((m) => ({ ...m, dias: parseInt(m.dias, 10), id: String(m.id || "").trim() || `D${m.dias}` }));
    const v = validarProtocolo(dados, p);
    if (v.erros.length) {
      setErro(v.erros.join(" "));
      return;
    }
    setErro("");
    setAviso(v.avisos.join(" "));
    onSalvar(prepararProtocolo(p, inicial2 && inicial2.id ? inicial2 : null));
  }
  return /* @__PURE__ */ React4.createElement("section", { className: "sheet pad", "data-testid": "form-protocolo" }, /* @__PURE__ */ React4.createElement("button", { className: "btn quiet sm", onClick: onCancelar, style: { marginBottom: 10 } }, /* @__PURE__ */ React4.createElement(ArrowLeft2, { size: 15 }), " Cancelar"), /* @__PURE__ */ React4.createElement("h2", { className: "h2", style: { marginTop: 0 } }, inicial2 && inicial2.id ? "Editar" : "Novo", " ", monta ? "lote de monta" : "protocolo de IATF"), !(inicial2 && inicial2.id) && /* @__PURE__ */ React4.createElement("div", { className: "seg", style: { marginBottom: 12 } }, /* @__PURE__ */ React4.createElement("button", { type: "button", "aria-pressed": !monta, onClick: () => trocarTipo("IATF") }, "IATF"), /* @__PURE__ */ React4.createElement("button", { type: "button", "aria-pressed": monta, onClick: () => trocarTipo("Monta") }, "Monta (touro)")), /* @__PURE__ */ React4.createElement("div", { className: "grid2" }, /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-nome" }, "Nome"), /* @__PURE__ */ React4.createElement("input", { id: "pr-nome", value: f.nome, placeholder: monta ? "Ex.: Monta Dez/26 lote 2" : "Ex.: IATF Nov/26", onChange: (e) => set("nome", e.target.value) })), /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-data" }, monta ? "Entrada no lote" : "Data do D0"), /* @__PURE__ */ React4.createElement("input", { id: "pr-data", type: "date", value: f.dataInicio, onChange: (e) => set("dataInicio", e.target.value) }))), monta ? /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-dias" }, "Dias com os touros"), /* @__PURE__ */ React4.createElement("input", { id: "pr-dias", type: "number", value: f.diasMonta, onChange: (e) => set("diasMonta", e.target.value) }), f.dataInicio && /* @__PURE__ */ React4.createElement("div", { className: "hint" }, "Sai do lote em ", formatarDataBR(addDias(f.dataInicio, parseInt(f.diasMonta, 10) || DIAS_MONTA_PADRAO)))), /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement(Rotulo, null, "Touros do lote (pode ser mais de um)"), tourosVivos(dados).length === 0 && /* @__PURE__ */ React4.createElement("p", { className: "sub", style: { margin: 0 } }, "Nenhum touro vivo cadastrado. Cadastre em Rebanho > Touros."), /* @__PURE__ */ React4.createElement("div", { className: "pills" }, tourosVivos(dados).map((t) => {
    const on = f.touros.includes(t.id);
    return /* @__PURE__ */ React4.createElement("button", { key: t.id, type: "button", "aria-pressed": on, onClick: () => set("touros", on ? f.touros.filter((x) => x !== t.id) : [...f.touros, t.id]) }, t.nome);
  })))) : /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement("div", { className: "grid2" }, /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-semen" }, "S\xEAmen (padr\xE3o)"), /* @__PURE__ */ React4.createElement("select", { id: "pr-semen", value: f.semenPadrao, onChange: (e) => set("semenPadrao", e.target.value) }, /* @__PURE__ */ React4.createElement("option", { value: "" }, "Escolher no dia da IA"), semensDisponiveis(dados).map((t) => {
    const e = estoqueSemen(t, dados.eventos);
    return /* @__PURE__ */ React4.createElement("option", { key: t.id, value: t.id }, t.nome, e.compradas ? ` (${e.restantes} doses)` : "");
  }))), /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-tec" }, "T\xE9cnico"), /* @__PURE__ */ React4.createElement("input", { id: "pr-tec", value: f.tecnico, onChange: (e) => set("tecnico", e.target.value) }))), /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement(Rotulo, null, "Modelo"), /* @__PURE__ */ React4.createElement("div", { className: "seg" }, Object.keys(MODELOS_IATF).map((n) => /* @__PURE__ */ React4.createElement("button", { key: n, type: "button", onClick: () => trocarModelo(n) }, n))))), /* @__PURE__ */ React4.createElement(Rotulo, null, "Manejos (dia, nome, o que fazer e medicamentos)"), f.manejos.map((m, i) => /* @__PURE__ */ React4.createElement("div", { key: i, className: "manejo-ed" }, /* @__PURE__ */ React4.createElement("input", { "aria-label": "Dia (n\xFAmero)", placeholder: "Dia", type: "number", value: m.dias, onChange: (e) => mudaManejo(i, "dias", e.target.value) }), /* @__PURE__ */ React4.createElement("input", { "aria-label": "Nome do manejo", value: m.id, onChange: (e) => mudaManejo(i, "id", e.target.value) }), /* @__PURE__ */ React4.createElement("div", { style: { display: "grid", gap: 6 } }, /* @__PURE__ */ React4.createElement("input", { "aria-label": "O que fazer", value: m.descricao, onChange: (e) => mudaManejo(i, "descricao", e.target.value) }), /* @__PURE__ */ React4.createElement("input", { "aria-label": "Medicamentos", placeholder: "Medicamentos", value: m.medicamentos || "", onChange: (e) => mudaManejo(i, "medicamentos", e.target.value) }), !monta && /* @__PURE__ */ React4.createElement("label", { style: { fontSize: 13, display: "flex", gap: 6, alignItems: "center" } }, /* @__PURE__ */ React4.createElement("input", { type: "radio", name: "ia", checked: !!m.ia, onChange: () => mudaManejo(i, "ia", true), style: { width: 18, minHeight: 18 } }), " Este \xE9 o dia da insemina\xE7\xE3o")), /* @__PURE__ */ React4.createElement("button", { type: "button", className: "x-peq", "aria-label": "Tirar este manejo", onClick: () => set("manejos", f.manejos.filter((_, j) => j !== i)) }, /* @__PURE__ */ React4.createElement(Trash22, { size: 16 })))), /* @__PURE__ */ React4.createElement("button", { type: "button", className: "btn quiet sm", onClick: () => set("manejos", [...f.manejos, { id: "", dias: "", descricao: "", medicamentos: "" }]) }, /* @__PURE__ */ React4.createElement(Plus2, { size: 15 }), " Manejo"), /* @__PURE__ */ React4.createElement("p", { className: "sub" }, "Os manejos v\xEAm de um modelo: ajuste os dias e os produtos conforme o veterin\xE1rio. O refor\xE7o da Lepto das que ficarem cheias \xE9 avisado sozinho (tela Vacinas)."), /* @__PURE__ */ React4.createElement("div", { className: "grid2" }, /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-custo" }, "Custo total (opcional, R$)"), /* @__PURE__ */ React4.createElement("input", { id: "pr-custo", inputMode: "decimal", value: f.custoTotal, onChange: (e) => set("custoTotal", e.target.value) })), /* @__PURE__ */ React4.createElement("div", { className: "fld" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-custo-obs" }, "Do que \xE9 o custo (opcional)"), /* @__PURE__ */ React4.createElement("input", { id: "pr-custo-obs", value: f.custoObs, onChange: (e) => set("custoObs", e.target.value) }))), /* @__PURE__ */ React4.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Animais", /* @__PURE__ */ React4.createElement("small", null, f.animais.length)), /* @__PURE__ */ React4.createElement("div", { className: "pills" }, /* @__PURE__ */ React4.createElement("button", { type: "button", onClick: () => add(vazias.filter((id) => !outroDe(id))) }, "+ Todas as vazias (", vazias.filter((id) => !outroDe(id)).length, ")"), doToque && /* @__PURE__ */ React4.createElement("button", { type: "button", onClick: () => add([...doToque.vaziasIds, ...doToque.aptasIds].filter((id) => !outroDe(id))) }, "+ Vazias e novilhas aptas do toque de ", formatarDataBR(doToque.data), " (", doToque.vaziasIds.length + doToque.aptasIds.length, ")"), f.animais.length > 0 && /* @__PURE__ */ React4.createElement("button", { type: "button", onClick: () => set("animais", []) }, "Limpar lista")), /* @__PURE__ */ React4.createElement("div", { className: "fld", style: { position: "relative" } }, /* @__PURE__ */ React4.createElement("label", { htmlFor: "pr-busca" }, "Colocar vaca pelo brinco"), /* @__PURE__ */ React4.createElement(
    "input",
    {
      id: "pr-busca",
      inputMode: "numeric",
      autoComplete: "off",
      value: busca,
      onChange: (e) => setBusca(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const r = acharMatrizPorBrinco(dados.matrizes, busca);
          if (r.matriz) {
            add([r.matriz.id]);
            setBusca("");
          }
        }
      }
    }
  ), sugestoes.length > 0 && /* @__PURE__ */ React4.createElement("div", { className: "marcar", "data-testid": "sugestoes-protocolo" }, sugestoes.map(({ m, i }) => /* @__PURE__ */ React4.createElement("div", { key: m.id, className: "marca-lin" }, /* @__PURE__ */ React4.createElement("button", { type: "button", className: "marca-bt", onClick: () => {
    add([m.id]);
    setBusca("");
  } }, /* @__PURE__ */ React4.createElement("span", { className: "caixa" }, /* @__PURE__ */ React4.createElement(Plus2, { size: 16 })), /* @__PURE__ */ React4.createElement("span", { className: "b" }, m.brinco), /* @__PURE__ */ React4.createElement("span", { className: "two" }, /* @__PURE__ */ React4.createElement("b", null, m.categoria, " \xB7 ", m.status), /* @__PURE__ */ React4.createElement("span", null, "\xDAltimo parto: ", i.ultimoParto ? `${formatarDataBR(i.ultimoParto)} (${i.diasParida} d)` : "nenhum", " \xB7 \xDAltima IATF: ", i.ultimoServico.iatf ? formatarDataBR(i.ultimoServico.iatf.data) : "nenhuma"))))))), /* @__PURE__ */ React4.createElement("div", { className: "marcar", "data-testid": "animais-protocolo" }, infos.length === 0 && /* @__PURE__ */ React4.createElement("div", { className: "empty" }, "Nenhum animal ainda."), infos.map(({ id, m, i }) => {
    const av = m ? avisosParaProtocolo(dados, i, dados.config, outroDe(id)) : ["n\xE3o encontrado"];
    return /* @__PURE__ */ React4.createElement("div", { key: id, className: "marca-lin" }, /* @__PURE__ */ React4.createElement("div", { className: "marca-bt", style: { gridTemplateColumns: "80px minmax(0,1fr) 40px" } }, /* @__PURE__ */ React4.createElement("span", { className: "b" }, m ? m.brinco : "?"), /* @__PURE__ */ React4.createElement("span", { className: "two" }, /* @__PURE__ */ React4.createElement("b", null, m ? `${m.categoria || ""} \xB7 ${i.crias} cria(s)` : ""), m && /* @__PURE__ */ React4.createElement("span", null, "\xDAltimo parto: ", i.ultimoParto ? `${formatarDataBR(i.ultimoParto)} (${i.diasParida} d)` : "nenhum", " \xB7 \xDAltima IATF: ", i.ultimoServico.iatf ? formatarDataBR(i.ultimoServico.iatf.data) : "nenhuma"), m && i.ultimoToque && /* @__PURE__ */ React4.createElement("span", null, "\xDAltimo toque: ", formatarDataBR(i.ultimoToque.data), " ", i.ultimoToque.resultado), av.length > 0 && /* @__PURE__ */ React4.createElement("span", { className: "late" }, av.join(" \xB7 "))), /* @__PURE__ */ React4.createElement("button", { type: "button", className: "x-peq", "aria-label": `Tirar ${m ? m.brinco : id}`, onClick: () => set("animais", f.animais.filter((x) => x !== id)) }, /* @__PURE__ */ React4.createElement(Trash22, { size: 16 }))));
  })), erro && /* @__PURE__ */ React4.createElement(Aviso, null, erro), aviso && /* @__PURE__ */ React4.createElement(Aviso, { tipo: "info" }, aviso), /* @__PURE__ */ React4.createElement("button", { className: "btn wide", style: { marginTop: 12 }, onClick: salvar2 }, /* @__PURE__ */ React4.createElement(Save2, { size: 18 }), " Salvar ", monta ? "lote de monta" : "protocolo"));
}
function Protocolos({ dados, hoje, ownerMode, modoTeste, onSalvarProtocolo, onGravarLote, abrirNovo, onNovoConsumido }) {
  const [view, setView] = useState4({ tela: "lista" });
  const [msg, setMsg] = useState4("");
  React4.useEffect(() => {
    if (abrirNovo && ownerMode) {
      setView({ tela: "form", inicial: abrirNovo });
      if (onNovoConsumido) onNovoConsumido();
    }
  }, [abrirNovo]);
  const p = view.id ? (dados.protocolos || []).find((x) => x.id === view.id) : null;
  function salvar2(prot) {
    const r = onSalvarProtocolo(prot);
    setMsg(r || `Protocolo "${prot.nome}" salvo.`);
    setView({ tela: "detalhe", id: prot.id });
  }
  if (view.tela === "form" && ownerMode) {
    return /* @__PURE__ */ React4.createElement(FormProtocolo, { dados, hoje, inicial: view.inicial, onSalvar: salvar2, onCancelar: () => setView(view.inicial && view.inicial.id ? { tela: "detalhe", id: view.inicial.id } : { tela: "lista" }) });
  }
  if (view.tela === "fazer" && p) {
    const m = agendaProtocolo(dados, p, hoje).find((x) => x.id === view.manejoId);
    return /* @__PURE__ */ React4.createElement(ManejoCurral, { key: `${p.id}-${view.manejoId}`, dados, hoje, protocolo: p, manejo: m, modoTeste, onGravarLote, onVoltar: () => setView({ tela: "detalhe", id: p.id }), titulo: `${m.id} \xB7 ${p.nome}` });
  }
  if (view.tela === "detalhe" && p) {
    return /* @__PURE__ */ React4.createElement(React4.Fragment, null, msg && /* @__PURE__ */ React4.createElement(Aviso, { tipo: "ok", onClose: () => setMsg("") }, msg), /* @__PURE__ */ React4.createElement(
      Detalhe,
      {
        dados,
        hoje,
        p,
        ownerMode,
        onVoltar: () => {
          setMsg("");
          setView({ tela: "lista" });
        },
        onFazer: (m) => {
          setMsg("");
          setView({ tela: "fazer", id: p.id, manejoId: m.id });
        },
        onEditar: () => setView({ tela: "form", inicial: { ...p, diasMonta: p.tipo === "Monta" && p.dataFim && p.dataInicio ? Math.round((new Date(p.dataFim) - new Date(p.dataInicio)) / 864e5) : DIAS_MONTA_PADRAO } }),
        onSalvarProtocolo: (x) => {
          onSalvarProtocolo(prepararProtocolo(x, p));
          setMsg("Protocolo encerrado.");
        },
        onNovoRepasse: () => setView({ tela: "form", inicial: { ...montaDeRepasse(dados, p, {}), diasMonta: DIAS_MONTA_PADRAO } })
      }
    ));
  }
  return /* @__PURE__ */ React4.createElement(Lista, { dados, hoje, ownerMode, onAbrir: (id) => setView({ tela: "detalhe", id }), onNovo: (tipo) => setView({ tela: "form", inicial: tipo === "Monta" ? { tipo: "Monta", manejos: [{ ...MANEJO_ENTRADA_MONTA }] } : void 0 }) });
}

// src/telas/Inducao.jsx
import React7, { useMemo as useMemo7, useState as useState7 } from "react";
import { Plus as Plus3, Save as Save4, Loader2 as Loader24, Search as Search3 } from "lucide-react";

// src/telas/Ficha.jsx
import React6, { createContext, useContext, useEffect as useEffect3, useMemo as useMemo6, useRef as useRef3, useState as useState6 } from "react";
import { Search as Search2, X as X2, ChevronLeft, Lock, FileDown as FileDown2, Loader2 as Loader23, Pencil as Pencil2, Trash2 as Trash23 } from "lucide-react";

// src/produtividade.js
var MESES_SEM_EMPRENHAR = 6;
var DIAS_EM_DIA = 395;
var DIAS_2_ANOS = 730;
var IDADE_NOVILHA_COBRADA = 30;
var GRUPOS_PROD = [
  { id: "nunca", nome: "Vaca que nunca pariu", cor: "bad" },
  { id: "improdutiva", nome: "Vazia h\xE1 mais de 2 anos", cor: "bad" },
  { id: "atrasada", nome: "Vazia h\xE1 13 a 24 meses", cor: "warn" },
  { id: "prenhe", nome: "Prenhe, mas atrasada", cor: "warn" },
  { id: "novilhaVelha", nome: "Novilha passada da idade", cor: "warn" },
  { id: "emdia", nome: "Em dia", cor: "ok" },
  { id: "novilha", nome: "Novilha jovem", cor: "mut" },
  { id: "descarte", nome: "Marcada para descarte", cor: "mut" }
];
var meses = (d) => d === null || d === void 0 ? null : Math.round(d / 30.44);
function analisarMatrizes(dados, hoje, criaDaMatriz) {
  const P = partosPorMatriz(dados.eventos);
  const diagsPor = /* @__PURE__ */ new Map();
  dados.eventos.forEach((e) => {
    if (e.tipo === "diagnostico" && e.matrizId) {
      if (!diagsPor.has(e.matrizId)) diagsPor.set(e.matrizId, []);
      diagsPor.get(e.matrizId).push(e);
    }
  });
  return dados.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta").map((m) => {
    const ps = (P.get(m.id) || []).slice().sort((a, b) => b.data.localeCompare(a.data));
    const cria = criaDaMatriz ? criaDaMatriz.get(m.id) : null;
    const nasc = m.dataNascimento || cria && cria.nascData || "";
    const idade = nasc ? idadeMesesDias(nasc, hoje) : null;
    const idadeMeses = idade ? idade.meses : null;
    const ult = ps[0] ? ps[0].data : "";
    const desde = ult ? diasEntre(ult, hoje) : null;
    const inter = [];
    for (let i = 0; i < ps.length - 1; i++) inter.push(diasEntre(ps[i + 1].data, ps[i].data));
    const iep = inter.length ? inter.reduce((a, b) => a + b, 0) / inter.length : null;
    const p12 = ps.filter((e) => diasEntre(e.data, hoje) <= 365).length;
    const prevInfo = m.status === "Cheia" ? previsaoPartoInfo(m.id, dados.eventos) : null;
    const prev = prevInfo && prevInfo.data ? prevInfo.data : "";
    const vencida = prev && prev < hoje ? diasEntre(prev, hoje) : 0;
    const toque = (diagsPor.get(m.id) || []).sort((a, b) => b.data.localeCompare(a.data))[0] || null;
    const nov = m.categoria === "Novilha";
    let g;
    let acao;
    if (m.status === "Descarte") {
      g = "descarte";
      acao = "J\xE1 marcada para descarte";
    } else if (nov && !ps.length) {
      if (idadeMeses !== null && idadeMeses >= IDADE_NOVILHA_COBRADA) {
        g = "novilhaVelha";
        acao = "Mais de 30 meses sem parir: avaliar no toque, induzir ou vender";
      } else {
        g = "novilha";
        acao = "Ainda n\xE3o \xE9 cobrada: acompanhar peso e indu\xE7\xE3o";
      }
    } else if (desde !== null && desde <= DIAS_EM_DIA) {
      g = "emdia";
      acao = m.status === "Cheia" ? "Prenhe e em dia" : "Pariu no \xFAltimo ano: confirmar prenhez no pr\xF3ximo toque";
    } else if (m.status === "Cheia") {
      g = "prenhe";
      acao = prev ? vencida ? `Previs\xE3o passou h\xE1 ${vencida} dias: pariu sem lan\xE7ar ou perdeu a cria?` : "Vai parir, mas com intervalo longo" : "Cheia sem previs\xE3o: conferir no toque";
    } else if (desde !== null && desde <= DIAS_2_ANOS) {
      g = "atrasada";
      acao = "Prioridade no toque: se continuar vazia, entra para descarte";
    } else if (desde !== null) {
      g = "improdutiva";
      acao = "Candidata a descarte: confirmar no toque";
    } else {
      g = "nunca";
      acao = "Candidata a descarte: nenhum parto registrado";
    }
    const semEmprenhar = m.status === "Vazia" && desde !== null && desde > MESES_SEM_EMPRENHAR * 30.44;
    return {
      m,
      id: m.id,
      brinco: String(m.brinco),
      grupo: g,
      ordem: GRUPOS_PROD.findIndex((x) => x.id === g),
      categoria: m.categoria,
      status: m.status,
      lote: m.lote || "",
      idadeMeses,
      partos: ps,
      nPartos: ps.length,
      antes: parseInt(m.partosAnteriores, 10) || 0,
      ultimoParto: ult,
      diasSemParir: desde,
      mesesSemParir: meses(desde),
      iepMeses: iep ? Math.round(iep / 30.44 * 10) / 10 : null,
      partos12m: p12,
      previsao: prev,
      previsaoVencida: vencida,
      toque: toque ? { data: toque.data, resultado: toque.resultado, dg: toque.dg, apta: toque.apta } : null,
      semEmprenhar,
      acao
    };
  });
}
function resumoProdutividade(linhas) {
  const vacas = linhas.filter((l) => l.grupo !== "novilha" && l.grupo !== "novilhaVelha");
  const pariram = vacas.filter((l) => l.partos12m > 0).length;
  const ieps = linhas.map((l) => l.iepMeses).filter((x) => x > 0);
  const por = (ids4) => linhas.filter((l) => ids4.includes(l.grupo)).length;
  return {
    vacas: vacas.length,
    pariram12m: pariram,
    pct12m: vacas.length ? pariram / vacas.length : 0,
    iepMedio: ieps.length ? Math.round(ieps.reduce((a, b) => a + b, 0) / ieps.length * 10) / 10 : null,
    iepAcima15: ieps.filter((x) => x > 15).length,
    comIep: ieps.length,
    descarte: por(["nunca", "improdutiva"]),
    prioridade: por(["atrasada", "novilhaVelha"]),
    previsaoVencida: linhas.filter((l) => l.previsaoVencida > 0).length,
    semEmprenhar: linhas.filter((l) => l.semEmprenhar).length,
    porGrupo: GRUPOS_PROD.map((g) => ({ ...g, n: linhas.filter((l) => l.grupo === g.id).length }))
  };
}

// src/situacao.js
var ESCOLHAS_SITUACAO = [
  { id: "mamando", nome: "Na fazenda, mamando", sit: "MAMANDO" },
  { id: "desmamado", nome: "Na fazenda, desmamado(a)", sit: "NA FAZENDA" },
  { id: "novilha", nome: "Virou novilha (entra nas matrizes)", soFemea: true },
  { id: "touro", nome: "Virou touro da fazenda", sit: "TOURO", soMacho: true },
  { id: "boi", nome: "Virou boi / garrote / rufi\xE3o", sit: "BOI", soMacho: true },
  { id: "vendido", nome: "Vendido(a)", sit: "VENDIDO", data: true },
  { id: "morto", nome: "Morto(a)", sit: "MORTO", data: true },
  { id: "confirmar", nome: "A confirmar", sit: "A CONFIRMAR" }
];
function planoSituacaoCria(ix, nascId, escolha, op) {
  const o = op || {};
  const c = ix.criaPorId.get(nascId);
  if (!c) return { erro: "Cria n\xE3o encontrada." };
  const e = ESCOLHAS_SITUACAO.find((x) => x.id === escolha);
  if (!e) return { erro: "Escolha a nova situa\xE7\xE3o." };
  if (e.soFemea && c.sexo !== "F\xEAmea") return { erro: "S\xF3 f\xEAmea vira novilha." };
  if (e.soMacho && c.sexo === "F\xEAmea") return { erro: "F\xEAmea n\xE3o vira touro ou boi." };
  if (e.data && !o.data) return { erro: "Informe a data." };
  if (c.novilha && escolha !== "novilha") return { erro: `Esta cria j\xE1 est\xE1 no cadastro de matrizes (brinco ${c.novilha.brinco}). Altere pelo cadastro da matriz.` };
  const d = ix.dados;
  const hoje = o.hoje || ix.hoje;
  const now = o.agora || (/* @__PURE__ */ new Date()).toISOString();
  const brinco = String(c.brinco || "").trim();
  const out = { mudancas: { eventos: [], matrizes: [] }, touros: [], resumo: "" };
  const lote = String(o.lote || "").trim();
  if (escolha === "novilha") {
    if (c.novilha) return { erro: "J\xE1 \xE9 novilha no cadastro." };
    if (!brinco) return { erro: "A cria n\xE3o tem brinco." };
    if (d.matrizes.some((m) => String(m.brinco).trim() === brinco && m.status !== "Vendida" && m.status !== "Morta")) return { erro: `J\xE1 existe matriz ativa com o brinco ${brinco}.` };
    out.mudancas.matrizes.push({
      id: idNovilha(nascId),
      brinco: /^\d+$/.test(brinco) ? Number(brinco) : brinco,
      categoria: "Novilha",
      raca: racaDoHistorico(c.nasc) || "",
      lote: padronizarLote(lote || "NOVILHAS", d.matrizes),
      dataNascimento: c.nascData || "",
      partosAnteriores: 0,
      status: "Vazia",
      destino: "",
      dataBaixa: "",
      motivoBaixa: "",
      createdAt: now
    });
    if (c.situacaoDono) out.mudancas.eventos.push({ tipo: "nascimento", id: nascId, campos: { observacoes: String(c.nasc.observacoes || "").replace(/\s*(·\s*)?\[situa[çc][ãa]o definida pelo dono:[^\]]*\]/gi, "").trim() } });
    out.resumo = `${brinco} virou novilha no lote ${out.mudancas.matrizes[0].lote}.`;
    return out;
  }
  out.mudancas.eventos.push({ tipo: "nascimento", id: nascId, campos: { observacoes: marcarSituacaoDono(c.nasc.observacoes, e.sit, e.data ? o.data : "", hoje) } });
  if (escolha === "touro" || escolha === "boi") {
    const ja = (d.touros || []).find((t) => String(t.brinco || "").trim() === brinco && brinco);
    if (!ja) {
      const cat = escolha === "boi" ? CATEGORIAS_BOI.includes(o.categoria) ? o.categoria : "Boi" : "";
      out.touros.push({
        id: `${escolha === "touro" ? "tou" : "boi"}-cria-${nascId}`,
        tipo: escolha === "touro" ? "Touro vivo" : "Boi",
        nome: escolha === "touro" ? `Touro ${brinco || "s/ n\xBA"}` : `${cat} ${brinco || "s/ n\xBA"}`,
        brinco,
        raca: racaDoHistorico(c.nasc) || "",
        dataNascimento: c.nascData || "",
        lote,
        origem: "Nascido na fazenda",
        situacao: "",
        mae: c.maeBrinco || "",
        observacoes: `Cria ${brinco} nascida em ${c.nascData}${c.maeBrinco ? `, m\xE3e ${c.maeBrinco}` : ""}`,
        createdAt: now
      });
    }
    out.resumo = `${brinco} ${escolha === "touro" ? "virou touro da fazenda" : "virou boi"}${ja ? " (j\xE1 estava no cadastro de touros e bois)" : ", cadastrado em Rebanho"}.`;
  } else {
    out.resumo = `${brinco || "Cria"}: situa\xE7\xE3o alterada para "${e.nome}".`;
  }
  return out;
}
var STATUS_REATIVAR = ["Vazia", "Cheia", "Descarte"];
function planoReativar(ix, tipo, id, op) {
  const o = op || {};
  const d = ix.dados;
  const hoje = o.hoje || ix.hoje;
  const ativa2 = (m) => m.status !== "Vendida" && m.status !== "Morta";
  const out = { mudancas: { eventos: [], matrizes: [] }, vendas: [], resumo: "" };
  const itensDe = (pred) => d.eventos.filter((e) => e.tipo === "vendaitem" && pred(e));
  const soltar = (itens2) => itens2.forEach((e) => {
    out.mudancas.eventos.push({ tipo: "vendaitem", id: e.id, campos: { criaId: "", matrizId: "" } });
    const v = d.eventos.find((x) => x.tipo === "venda" && x.id === e.vendaId);
    out.vendas.push({ vendaId: e.vendaId, data: e.data || v && v.data || "", comprador: e.comprador || v && v.comprador || "" });
  });
  const quando = () => out.vendas.length ? ` A venda de ${out.vendas.map((v) => formatarDataBR(v.data)).join(" e ")} continua nas vendas, com o peso e o valor, s\xF3 sem liga\xE7\xE3o com este brinco.` : "";
  if (tipo === "m") {
    const m = ix.matPorId.get(id);
    if (!m) return { erro: "Animal n\xE3o encontrado." };
    if (m.status === "Morta") return { erro: "Este animal consta como morto. Para voltar, anule a morte em Lan\xE7ar > Morte." };
    if (m.status !== "Vendida") return { erro: "Este animal j\xE1 est\xE1 ativo no rebanho." };
    const brinco = String(m.brinco).trim();
    const outra = d.matrizes.find((x) => x.id !== m.id && String(x.brinco).trim() === brinco && ativa2(x));
    if (outra && !o.permitirRepetido) return { erro: `J\xE1 existe ${outra.categoria === "Novilha" ? "novilha" : "matriz"} ativa com o brinco ${brinco}. Reative s\xF3 se os dois forem mesmo animais diferentes com o mesmo n\xFAmero.`, repetido: true };
    const status = STATUS_REATIVAR.includes(o.status) ? o.status : "Vazia";
    out.mudancas.matrizes.push({ ...m, status, destino: m.destino === "Venda" ? "" : m.destino, dataBaixa: "", motivoBaixa: "" });
    const nascId = String(m.id).startsWith("cria-") ? String(m.id).slice(5) : "";
    soltar(itensDe((e) => e.matrizId === m.id || nascId && e.criaId === nascId));
    out.resumo = `${brinco} voltou para o rebanho (${status.toLowerCase()}).${quando()}`;
    return out;
  }
  const c = ix.criaPorId.get(id);
  if (!c) return { erro: "Cria n\xE3o encontrada." };
  if (c.novilha) return { erro: `Esta cria j\xE1 est\xE1 no cadastro de matrizes (brinco ${c.novilha.brinco}). Reative pelo cadastro da matriz.` };
  if (c.situacao !== "vendido") return { erro: "Esta cria n\xE3o consta como vendida." };
  soltar(itensDe((e) => e.criaId === c.id));
  const depois = aplicarMudancasNoEstado(d, out.mudancas);
  const nova = listarCrias(depois, hoje).find((x) => x.id === c.id);
  if (!nova || nova.situacao === "vendido") {
    const e = ESCOLHAS_SITUACAO.find((x) => x.id === (o.sit || "desmamado")) || ESCOLHAS_SITUACAO[1];
    out.mudancas.eventos.push({ tipo: "nascimento", id: c.id, campos: { observacoes: marcarSituacaoDono(c.nasc.observacoes, e.sit, "", hoje) } });
  }
  out.resumo = `${c.brinco || "Cria"} voltou para o rebanho.${quando()}`;
  return out;
}

// src/sociedade.js
var SIT_COM_SOCIO = "Com o s\xF3cio";
var SITUACOES_ITEM = ["Com o s\xF3cio", "Voltou", "Vendido", "Morto"];
var PERC_SOCIO_PADRAO = 70;
var num2 = (v) => {
  if (v === null || v === void 0) return null;
  let t = String(v).trim();
  if (!t) return null;
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
};
var arred2 = (n, c = 2) => {
  const f = 10 ** c;
  return Math.round((n + Number.EPSILON) * f) / f;
};
var norm2 = (b) => {
  const s2 = String(b ?? "").trim();
  return /^\d+$/.test(s2) ? String(Number(s2)) : s2.toLowerCase();
};
var dia = (d) => String(d || "").slice(0, 10);
var ordemBrinco3 = (a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true });
var evs = (dados, tipo) => (dados.eventos || []).filter((e) => e.tipo === tipo);
function calcularItem(i, perc) {
  const p = num2(perc) ?? PERC_SOCIO_PADRAO;
  const pesoSaida = num2(i.pesoSaida);
  const pesoFinal = num2(i.pesoFinal);
  const situacao = i.situacao || SIT_COM_SOCIO;
  const valorKg = num2(i.valorKg);
  const ganho = pesoSaida !== null && pesoFinal !== null ? arred2(pesoFinal - pesoSaida, 2) : null;
  let valor = num2(i.valor);
  if (valor === null && situacao === "Vendido" && valorKg !== null && pesoFinal !== null) valor = arred2(pesoFinal * valorKg, 2);
  const socioKg = ganho !== null ? arred2(ganho * p / 100, 2) : null;
  const fazendaKg = ganho !== null ? arred2(ganho - socioKg, 2) : null;
  const socioValor = socioKg !== null && valorKg !== null ? arred2(socioKg * valorKg, 2) : null;
  const fazendaValor = situacao === "Vendido" && valor !== null && socioValor !== null ? arred2(valor - socioValor, 2) : null;
  return {
    id: i.id,
    sociedadeId: i.sociedadeId,
    brinco: String(i.brinco ?? "").trim(),
    tipoAnimal: i.tipoAnimal || "",
    situacao,
    dataSaida: dia(i.data),
    dataFim: dia(i.dataFim),
    pesoSaida,
    pesoFinal,
    ganho,
    ganhoArrobas: ganho !== null ? arred2(ganho / KG_POR_ARROBA, 2) : null,
    socioKg,
    fazendaKg,
    valorKg,
    valor,
    socioValor,
    fazendaValor,
    comprador: i.comprador || "",
    criaId: i.criaId || "",
    matrizId: i.matrizId || "",
    ligado: !!(i.criaId || i.matrizId),
    obs: i.observacoes || "",
    perdeu: ganho !== null && ganho < 0
  };
}
function totaisSociedade(itens2, perc) {
  const soma = (ls, f) => arred2(ls.reduce((a, x) => a + (f(x) || 0), 0), 2);
  const fin = itens2.filter((x) => x.ganho !== null);
  const vend = itens2.filter((x) => x.situacao === "Vendido");
  const porSituacao = {};
  SITUACOES_ITEM.forEach((s2) => {
    porSituacao[s2] = itens2.filter((x) => x.situacao === s2).length;
  });
  const ganho = soma(fin, (x) => x.ganho);
  const socioKg = arred2(ganho * (num2(perc) ?? PERC_SOCIO_PADRAO) / 100, 2);
  return {
    qtd: itens2.length,
    ligados: itens2.filter((x) => x.ligado).length,
    semLigacao: itens2.filter((x) => !x.ligado).length,
    porSituacao,
    comSocio: porSituacao[SIT_COM_SOCIO] || 0,
    pesoSaida: soma(itens2, (x) => x.pesoSaida),
    comPesoFinal: fin.length,
    pesoSaidaFin: soma(fin, (x) => x.pesoSaida),
    pesoFinal: soma(fin, (x) => x.pesoFinal),
    ganho,
    ganhoArrobas: arred2(ganho / KG_POR_ARROBA, 2),
    socioKg,
    fazendaKg: arred2(ganho - socioKg, 2),
    vendidos: vend.length,
    valorVendido: soma(vend, (x) => x.valor),
    socioValor: soma(vend, (x) => x.socioValor),
    fazendaValor: soma(vend, (x) => x.fazendaValor)
  };
}
function listarSociedades(dados) {
  const itens2 = evs(dados, "sociedadeitem");
  return evs(dados, "sociedade").filter((s2) => s2.status !== "Cancelada").map((s2) => {
    const perc = num2(s2.percSocio) ?? PERC_SOCIO_PADRAO;
    const meus = itens2.filter((i) => i.sociedadeId === s2.id && i.situacao !== "Cancelado").map((i) => calcularItem(i, perc)).sort((a, b) => ordemBrinco3(a.brinco, b.brinco));
    return {
      id: s2.id,
      socio: s2.socio || "",
      data: dia(s2.data),
      dataFim: dia(s2.dataFim),
      percSocio: perc,
      percFazenda: arred2(100 - perc, 2),
      status: s2.status || (dia(s2.dataFim) ? "Encerrada" : "Em andamento"),
      regra: s2.regra || "",
      obs: s2.observacoes || "",
      itens: meus,
      totais: totaisSociedade(meus, perc)
    };
  }).sort((a, b) => b.data.localeCompare(a.data));
}
var textoDivisao = (s2) => `${arred2(s2.percSocio, 1).toLocaleString("pt-BR")}% ${s2.socio || "s\xF3cio"} / ${arred2(s2.percFazenda, 1).toLocaleString("pt-BR")}% fazenda`;
function animaisComSocio(dados) {
  const out = /* @__PURE__ */ new Map();
  const socs = new Map(evs(dados, "sociedade").filter((s2) => s2.status !== "Cancelada").map((s2) => [s2.id, s2]));
  if (!socs.size) return out;
  evs(dados, "sociedadeitem").forEach((i) => {
    const s2 = socs.get(i.sociedadeId);
    if (!s2 || (i.situacao || SIT_COM_SOCIO) !== SIT_COM_SOCIO) return;
    const info = { sociedadeId: s2.id, socio: s2.socio || "", item: i };
    if (i.matrizId) out.set(`m:${i.matrizId}`, info);
    if (i.criaId) out.set(`c:${i.criaId}`, info);
  });
  return out;
}
function sociedadesDoAnimal(dados, ids4) {
  const socs = new Map(evs(dados, "sociedade").map((s2) => [s2.id, s2]));
  return evs(dados, "sociedadeitem").filter((i) => i.situacao !== "Cancelado" && (ids4.matrizId && i.matrizId === ids4.matrizId || ids4.criaId && i.criaId === ids4.criaId)).map((i) => {
    const s2 = socs.get(i.sociedadeId) || {};
    return { ...calcularItem(i, s2.percSocio), socio: s2.socio || "", percSocio: num2(s2.percSocio) ?? PERC_SOCIO_PADRAO };
  }).sort((a, b) => b.dataSaida.localeCompare(a.dataSaida));
}
function candidatosPorBrinco(ix, brinco, vistos, inicio) {
  const n = norm2(brinco);
  if (!n) return [];
  const passou = (k) => {
    const v = vistos && vistos.get(k);
    const x = v && v.find((a) => a.data >= (inicio || "") && a.fonte !== "Pariu" && a.fonte !== "Nasceu");
    return x ? x.data : "";
  };
  const out = [];
  ix.dados.matrizes.forEach((m) => {
    if (norm2(m.brinco) !== n || m.status === "Vendida" || m.status === "Morta") return;
    const cr = ix.criaDaMatriz.get(m.id);
    out.push({ k: `m:${m.id}`, tipo: "matriz", matrizId: m.id, criaId: cr ? cr.id : "", rot: m.categoria || "Matriz", situacao: m.status || "", lote: m.lote || "", nasc: m.dataNascimento || cr && cr.nascData || "", sexo: "F\xEAmea", passou: passou(`m:${m.id}`) });
  });
  ix.crias.forEach((c) => {
    if (c.novilha || norm2(c.brinco) !== n || !c.ativa) return;
    out.push({ k: `c:${c.id}`, tipo: "cria", matrizId: "", criaId: c.id, rot: categoriaCria(c), situacao: c.situacao === "confirmar" ? "a confirmar" : c.situacao, lote: "", nasc: c.nascData || "", sexo: c.sexo || "", mae: c.maeBrinco || "", passou: passou(`c:${c.id}`) });
  });
  return out;
}
function ligacaoAutomatica(cands) {
  if (cands.length !== 1) return null;
  const c = cands[0];
  if (c.passou || c.rot === "Vaca" || c.rot === "Matriz") return null;
  return c;
}
function motivoSemLigacao(cands) {
  if (!cands.length) return "n\xE3o existe no sistema";
  if (cands.length > 1) return "mais de um animal com este n\xFAmero";
  const c = cands[0];
  if (c.passou) return `${c.rot} do sistema passou no curral em ${formatarDataBR(c.passou)}: provavelmente \xE9 outro animal`;
  if (c.rot === "Vaca" || c.rot === "Matriz") return `s\xF3 existe a vaca ${c.situacao ? `(${c.situacao})` : ""} com este n\xFAmero: provavelmente \xE9 outro animal`;
  return "";
}
var campo = (v) => v === void 0 || v === null ? "" : v;
function planoNovaSociedade(form, op) {
  const o = op || {};
  const socio = String(form.socio || "").trim();
  const data = dia(form.data);
  const perc = num2(form.percSocio);
  if (!socio) return { erro: "Informe o s\xF3cio." };
  if (!data) return { erro: "Informe a data de in\xEDcio." };
  if (perc === null) return { erro: "Digite a % do s\xF3cio (as porcentagens variam de uma sociedade para outra, por isso n\xE3o h\xE1 valor pronto)." };
  if (perc < 0 || perc > 100) return { erro: "O % do s\xF3cio precisa estar entre 0 e 100." };
  const e = {
    id: o.id || novoId(),
    tipo: "sociedade",
    data,
    socio,
    percSocio: perc,
    dataFim: "",
    status: "Em andamento",
    regra: String(form.regra || `Rendimento = peso final menos peso de sa\xEDda, dividido ${arred2(perc, 1)}% ${socio} e ${arred2(100 - perc, 1)}% fazenda. Sem data final: fecha quando combinar a venda e o peso.`).trim(),
    observacoes: String(form.observacoes || "").trim(),
    createdAt: o.agora || (/* @__PURE__ */ new Date()).toISOString()
  };
  return { eventosNovos: [e], mudancas: { eventos: [], matrizes: [] }, resumo: `Sociedade com ${socio} criada (in\xEDcio em ${formatarDataBR(data)}).`, avisos: [] };
}
function planoAdicionarAnimais(dados, sociedadeId, linhas, op) {
  const o = op || {};
  const s2 = evs(dados, "sociedade").find((x) => x.id === sociedadeId);
  if (!s2) return { erro: "Sociedade n\xE3o encontrada." };
  const lista5 = (linhas || []).filter((l) => String(l.brinco ?? "").trim() || num2(l.peso) !== null);
  if (!lista5.length) return { erro: "Nenhum animal para incluir." };
  const ja = evs(dados, "sociedadeitem").filter((i) => i.sociedadeId === sociedadeId && i.situacao !== "Cancelado");
  const jaBrinco = new Set(ja.map((i) => norm2(i.brinco)));
  const jaLigado = new Set(ja.flatMap((i) => [i.matrizId && `m:${i.matrizId}`, i.criaId && `c:${i.criaId}`]).filter(Boolean));
  const erros = [];
  const vistos = /* @__PURE__ */ new Set();
  const vistosLig = /* @__PURE__ */ new Set();
  lista5.forEach((l, n) => {
    const b = norm2(l.brinco);
    const rot = `Linha ${n + 1}`;
    if (!b) {
      erros.push(`${rot}: falta o brinco.`);
      return;
    }
    if (!(num2(l.peso) > 0)) erros.push(`${rot} (${l.brinco}): peso de sa\xEDda inv\xE1lido.`);
    if (vistos.has(b) || jaBrinco.has(b)) erros.push(`${rot}: o brinco ${l.brinco} aparece duas vezes nesta sociedade.`);
    vistos.add(b);
    const ks = l.cand ? [l.cand.matrizId && `m:${l.cand.matrizId}`, l.cand.criaId && `c:${l.cand.criaId}`].filter(Boolean) : [];
    if (ks.some((k) => jaLigado.has(k) || vistosLig.has(k))) erros.push(`${rot}: o animal do cadastro ligado ao ${l.brinco} j\xE1 est\xE1 nesta sociedade.`);
    ks.forEach((k) => vistosLig.add(k));
  });
  if (erros.length) return { erro: erros.join(" ") };
  const seq0 = ja.reduce((m, i) => {
    const x = /-(\d+)$/.exec(String(i.id));
    return x ? Math.max(m, Number(x[1])) : m;
  }, 0);
  const agora = o.agora || (/* @__PURE__ */ new Date()).toISOString();
  const eventosNovos = lista5.map((l, n) => ({
    id: `${sociedadeId}-${seq0 + n + 1}`,
    tipo: "sociedadeitem",
    sociedadeId,
    data: dia(o.data || s2.data),
    brinco: String(l.brinco).trim(),
    tipoAnimal: l.tipo || o.tipoPadrao || "Novilha",
    pesoSaida: num2(l.peso),
    criaId: campo(l.cand && l.cand.criaId),
    matrizId: campo(l.cand && l.cand.matrizId),
    situacao: SIT_COM_SOCIO,
    dataFim: "",
    pesoFinal: "",
    comprador: "",
    valorKg: "",
    valor: "",
    observacoes: String(l.obs || "").trim(),
    createdAt: agora
  }));
  const kg2 = eventosNovos.reduce((a, e) => a + e.pesoSaida, 0);
  const lig = eventosNovos.filter((e) => e.criaId || e.matrizId).length;
  return {
    eventosNovos,
    mudancas: { eventos: [], matrizes: [] },
    avisos: [],
    resumo: `${eventosNovos.length} animal(is) na sociedade com ${s2.socio} (${arred2(kg2, 1).toLocaleString("pt-BR")} kg de sa\xEDda), ${lig} ligado(s) ao cadastro e ${eventosNovos.length - lig} sem liga\xE7\xE3o.`
  };
}
var CAMPOS_ITEM = ["brinco", "tipoAnimal", "pesoSaida", "criaId", "matrizId", "situacao", "dataFim", "pesoFinal", "comprador", "valorKg", "valor", "observacoes", "data"];
function planoAtualizarItem(dados, itemId, campos) {
  const i = evs(dados, "sociedadeitem").find((x) => x.id === itemId);
  if (!i) return { erro: "Animal da sociedade n\xE3o encontrado." };
  const c = {};
  Object.keys(campos || {}).forEach((k) => {
    if (CAMPOS_ITEM.includes(k)) c[k] = campos[k];
  });
  if ("pesoSaida" in c) {
    const n = num2(c.pesoSaida);
    if (!(n > 0)) return { erro: "Peso de sa\xEDda inv\xE1lido." };
    c.pesoSaida = n;
  }
  ["pesoFinal", "valorKg", "valor"].forEach((k) => {
    if (k in c) {
      const n = num2(c[k]);
      c[k] = n === null ? "" : n;
    }
  });
  if (c.situacao && !SITUACOES_ITEM.includes(c.situacao) && c.situacao !== "Cancelado") return { erro: "Situa\xE7\xE3o desconhecida." };
  if (!Object.keys(c).length) return { erro: "Nada para alterar." };
  return { eventosNovos: [], mudancas: { eventos: [{ tipo: "sociedadeitem", id: itemId, campos: c }], matrizes: [] }, resumo: `Animal ${i.brinco} atualizado.`, avisos: [] };
}
function planoAtualizarSociedade(dados, sociedadeId, campos) {
  const s2 = evs(dados, "sociedade").find((x) => x.id === sociedadeId);
  if (!s2) return { erro: "Sociedade n\xE3o encontrada." };
  const c = {};
  ["socio", "data", "percSocio", "dataFim", "status", "regra", "observacoes"].forEach((k) => {
    if (k in (campos || {})) c[k] = campos[k];
  });
  if ("percSocio" in c) {
    const n = num2(c.percSocio);
    if (n === null || n < 0 || n > 100) return { erro: "O % do s\xF3cio precisa estar entre 0 e 100." };
    c.percSocio = n;
  }
  if ("socio" in c && !String(c.socio).trim()) return { erro: "Informe o s\xF3cio." };
  if (!Object.keys(c).length) return { erro: "Nada para alterar." };
  return { eventosNovos: [], mudancas: { eventos: [{ tipo: "sociedade", id: sociedadeId, campos: c }], matrizes: [] }, resumo: "Sociedade atualizada.", avisos: [] };
}
function planoDarSaida(ix, sociedadeId, form, linhas) {
  const dados = ix.dados;
  const s2 = evs(dados, "sociedade").find((x) => x.id === sociedadeId);
  if (!s2) return { erro: "Sociedade n\xE3o encontrada." };
  const sit = form.situacao;
  if (!["Voltou", "Vendido", "Morto"].includes(sit)) return { erro: "Escolha: voltou para a fazenda, vendido ou morto." };
  const data = dia(form.data);
  if (!data) return { erro: "Informe a data." };
  const vkg = num2(form.valorKg);
  if (sit === "Vendido" && !(vkg > 0)) return { erro: "Informe o valor por kg da venda." };
  const lista5 = (linhas || []).filter((l) => String(l.brinco ?? "").trim());
  if (!lista5.length) return { erro: "Nenhum animal informado." };
  const abertos = evs(dados, "sociedadeitem").filter((i) => i.sociedadeId === sociedadeId && (i.situacao || SIT_COM_SOCIO) === SIT_COM_SOCIO);
  const erros = [];
  const feitos = /* @__PURE__ */ new Set();
  const out = { eventosNovos: [], mudancas: { eventos: [], matrizes: [] }, avisos: [], resumo: "" };
  let kgTot = 0;
  let valTot = 0;
  lista5.forEach((l, n) => {
    const rot = `Linha ${n + 1} (${l.brinco})`;
    const achados = abertos.filter((i2) => norm2(i2.brinco) === norm2(l.brinco));
    if (!achados.length) {
      erros.push(`${rot}: n\xE3o est\xE1 com o s\xF3cio nesta sociedade.`);
      return;
    }
    if (achados.length > 1) {
      erros.push(`${rot}: aparece mais de uma vez na sociedade.`);
      return;
    }
    const i = achados[0];
    if (feitos.has(i.id)) {
      erros.push(`${rot}: informado duas vezes.`);
      return;
    }
    feitos.add(i.id);
    const pf = num2(l.pesoFinal);
    if (sit !== "Morto" && !(pf > 0)) {
      erros.push(`${rot}: informe o peso final.`);
      return;
    }
    const campos = { situacao: sit, dataFim: data, pesoFinal: pf === null ? "" : pf, comprador: String(form.comprador || "").trim(), valorKg: vkg === null ? "" : vkg, valor: sit === "Vendido" ? arred2(pf * vkg, 2) : "" };
    out.mudancas.eventos.push({ tipo: "sociedadeitem", id: i.id, campos });
    if (pf > 0) kgTot += pf;
    if (sit === "Vendido") valTot += pf * vkg;
    if (sit === "Vendido" && i.matrizId) {
      const m = dados.matrizes.find((x) => x.id === i.matrizId);
      if (m && m.status !== "Vendida") out.mudancas.matrizes.push({ ...m, status: "Vendida", destino: "Venda", dataBaixa: data, motivoBaixa: "Venda" });
    } else if (sit === "Vendido" && i.criaId) {
      const p = planoSituacaoCria(ix, i.criaId, "vendido", { data, hoje: form.hoje });
      if (p.erro) out.avisos.push(`${i.brinco}: a baixa da cria n\xE3o foi feita (${p.erro})`);
      else {
        out.mudancas.eventos.push(...p.mudancas.eventos);
        out.mudancas.matrizes.push(...p.mudancas.matrizes);
      }
    } else if (sit === "Morto" && (i.matrizId || i.criaId)) out.avisos.push(`${i.brinco}: lance tamb\xE9m a morte em Lan\xE7ar > Morte para dar baixa no cadastro.`);
  });
  if (erros.length) return { erro: erros.join(" ") };
  const nome = sit === "Voltou" ? "voltaram para a fazenda" : sit === "Vendido" ? "vendidos" : "mortos";
  out.resumo = `${feitos.size} animal(is) ${nome} em ${formatarDataBR(data)}${kgTot ? `, ${arred2(kgTot, 1).toLocaleString("pt-BR")} kg` : ""}${sit === "Vendido" ? `, ${arred2(valTot, 2).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}` : ""}.`;
  return out;
}
function planoEncerrar(dados, sociedadeId, dataFim) {
  const s2 = evs(dados, "sociedade").find((x) => x.id === sociedadeId);
  if (!s2) return { erro: "Sociedade n\xE3o encontrada." };
  const d = dia(dataFim);
  if (!d) return { erro: "Informe a data de encerramento." };
  const abertos = evs(dados, "sociedadeitem").filter((i) => i.sociedadeId === sociedadeId && (i.situacao || SIT_COM_SOCIO) === SIT_COM_SOCIO).length;
  return {
    eventosNovos: [],
    mudancas: { eventos: [{ tipo: "sociedade", id: sociedadeId, campos: { dataFim: d, status: "Encerrada" } }], matrizes: [] },
    resumo: `Sociedade com ${s2.socio} encerrada em ${formatarDataBR(d)}.`,
    avisos: abertos ? [`Ainda h\xE1 ${abertos} animal(is) marcado(s) como "Com o s\xF3cio". D\xEA sa\xEDda neles (voltou, vendido ou morto).`] : []
  };
}
function lerListaAnimais(texto) {
  return String(texto || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    let partes = l.split(/\s+[-–:;]\s+|\t|;/).map((x) => x.trim()).filter(Boolean);
    if (partes.length < 2) partes = l.split(/\s+/);
    const [b, p, ...resto] = partes;
    const brinco = /^[\d\s-]+$/.test(b || "") ? b.replace(/\D/g, "") : b || "";
    const peso = p ? String(p).replace(/kg$/i, "") : "";
    return { brinco, peso, obs: resto.join(" "), erro: !brinco || num2(peso) === null };
  });
}

// src/conferencia.js
var INICIO_CONFERENCIA = "2026-10-01";
var MIN_TOQUE_GERAL = 10;
var DIAS_MIN_RODADA = 30;
var lista4 = (v) => {
  try {
    const x = typeof v === "string" ? JSON.parse(v) : v;
    return Array.isArray(x) ? x : [];
  } catch (e) {
    return [];
  }
};
var ids2 = (v) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
var dia2 = (d) => String(d || "").slice(0, 10);
var num3 = (b) => {
  const s2 = String(b ?? "").trim();
  return /^\d+$/.test(s2) ? String(Number(s2)) : s2.toLowerCase();
};
var diasEntre2 = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
var ordemBrinco4 = (a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true });
var GRUPOS_SUSPEITOS = { nunca: "nunca pariu", improdutiva: "vazia h\xE1 mais de 2 anos", atrasada: "vazia h\xE1 13 a 24 meses", novilhaVelha: "novilha com 30 meses ou mais sem parir" };
function rodadasConferencia(dados, inicio = INICIO_CONFERENCIA) {
  const toques = /* @__PURE__ */ new Map();
  (dados.eventos || []).forEach((e) => {
    if (e.tipo !== "diagnostico" || e.anulada || dia2(e.data) <= inicio) return;
    const k = e.toqueId || `d:${dia2(e.data)}`;
    const t = toques.get(k) || { data: dia2(e.data), n: 0 };
    t.n++;
    if (dia2(e.data) < t.data) t.data = dia2(e.data);
    toques.set(k, t);
  });
  const inicios = [{ data: inicio, origem: "in\xEDcio da confer\xEAncia" }];
  [...toques.values()].filter((t) => t.n >= MIN_TOQUE_GERAL).sort((a, b) => a.data.localeCompare(b.data)).forEach((t) => {
    if (diasEntre2(inicios[inicios.length - 1].data, t.data) >= DIAS_MIN_RODADA) inicios.push({ data: t.data, origem: `toque geral (${t.n} matrizes)` });
  });
  return inicios.map((r, i) => ({ n: i + 1, nome: `Rodada ${i + 1}`, inicio: r.data, fim: inicios[i + 1] ? inicios[i + 1].data : "", origem: r.origem }));
}
var naRodada = (d, r) => d >= r.inicio && (!r.fim || d < r.fim);
function rebanhoAtivo(ix) {
  const d = ix.dados;
  const soc = animaisComSocio(d);
  const out = [];
  d.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta" && !soc.has(`m:${m.id}`)).forEach((m) => out.push({
    k: `m:${m.id}`,
    brinco: String(m.brinco),
    cat: m.categoria === "Novilha" ? "novilhas" : "vacas",
    rot: m.categoria || "Matriz",
    lote: m.lote || "",
    status: m.status,
    matriz: m
  }));
  ix.crias.filter((c) => !c.novilha && (c.situacao === "mamando" || c.situacao === "desmamado") && !soc.has(`c:${c.id}`)).forEach((c) => {
    const mae = ix.matPorId.get(c.matrizId);
    out.push({ k: `c:${c.id}`, brinco: c.brinco ? String(c.brinco) : "s/ n\xBA", cat: "bezerros", rot: categoriaCria(c), lote: c.situacao === "mamando" && mae && mae.lote ? `${mae.lote} (ao p\xE9)` : "", status: c.situacao === "mamando" ? "Mamando" : "Desmamado", cria: c, mae: c.maeBrinco || "" });
  });
  (d.touros || []).forEach((t) => {
    if (ehBoi(t)) {
      if (boiAtivo(t)) out.push({ k: `t:${t.id}`, brinco: String(t.brinco || "\u2014"), cat: "bois", rot: "Boi", lote: t.lote || "", status: "Na fazenda" });
      return;
    }
    if (t.tipo === "Touro vivo" && !t.dataSaida && !/vendid|mort/i.test(String(t.situacao || ""))) out.push({ k: `t:${t.id}`, brinco: String(t.brinco || t.nome || "\u2642"), cat: "touros", rot: "Touro", lote: t.lote || "", status: "Touro vivo", nome: t.nome || "" });
  });
  return out;
}
function avistamentos(ix, desde) {
  const d = ix.dados;
  const vistos = /* @__PURE__ */ new Map();
  const add = (k, data, fonte, id, extra) => {
    if (!k || !data) return;
    if (!vistos.has(k)) vistos.set(k, []);
    vistos.get(k).push({ data, fonte, id, ...extra || {} });
  };
  const chave2 = (cru) => {
    const s2 = String(cru || "").trim();
    if (!s2) return "";
    if (s2.startsWith("t:")) return s2;
    if (s2.startsWith("c:")) {
      const c = ix.criaPorId.get(s2.slice(2));
      if (c && c.novilha) return `m:${c.novilha.id}`;
      if (c && (c.situacao === "touro" || c.situacao === "boi")) {
        const t = touroDaCria(c);
        if (t) return `t:${t.id}`;
      }
      return s2;
    }
    return `m:${s2}`;
  };
  const touroDaCria = (c) => (d.touros || []).find((t) => c.brinco && String(t.brinco || "").trim() === String(c.brinco).trim());
  const criaK = (id) => id ? chave2(`c:${id}`) : "";
  const porBrinco = /* @__PURE__ */ new Map();
  const addB = (b, k) => {
    const n = num3(b);
    if (!n) return;
    if (!porBrinco.has(n)) porBrinco.set(n, []);
    porBrinco.get(n).push(k);
  };
  d.matrizes.forEach((m) => addB(m.brinco, `m:${m.id}`));
  ix.crias.forEach((c) => {
    if (!c.novilha && c.brinco && c.situacao !== "touro" && c.situacao !== "boi") addB(c.brinco, `c:${c.id}`);
  });
  (d.touros || []).forEach((t) => addB(t.brinco, `t:${t.id}`));
  const semCadastro = [];
  (d.eventos || []).forEach((e) => {
    if (e.anulada) return;
    const data = dia2(e.data);
    if (e.tipo === "manejo") {
      const nome = e.descricao || e.etapa || "Manejo";
      const fl = lista4(e.foraDoLote);
      const porAnimal = new Map(fl.filter((f) => f.animal).map((f) => [f.animal, f]));
      ids2(e.presentes).forEach((x) => {
        const f = porAnimal.get(x);
        add(chave2(x), data, nome, e.id, { manejo: true, lote: e.lote || "", nota: f && f.nota || "", mudar: f && f.mudar || "", animalCru: x });
      });
      fl.forEach((f) => {
        if (f.animal) return;
        const achados = porBrinco.get(num3(f.brinco)) || [];
        if (achados.length === 1) add(achados[0], data, `${nome} (anotado sem cadastro)`, e.id, { manejo: true, lote: e.lote || "", nota: f.nota || "", semCadastro: true });
        else if (!desde || data >= desde) semCadastro.push({ brinco: String(f.brinco ?? "").trim(), data, manejo: nome, lote: e.lote || "", nota: f.nota || f.obs || "", manejoId: e.id, repetido: achados.length > 1 });
      });
    } else if (e.tipo === "diagnostico") add(chave2(e.matrizId), data, `Toque (${e.resultado || "diagn\xF3stico"})`, e.id);
    else if (e.tipo === "iatf") add(chave2(e.matrizId), data, e.tipoServico || "IATF", e.id);
    else if (e.tipo === "pesagem") {
      if (e.criaId) add(criaK(e.criaId), data, "Pesagem", e.id);
      else if (e.matrizId) add(chave2(e.matrizId), data, "Pesagem", e.id);
    } else if (e.tipo === "desmama") add(criaK(e.criaId), data, "Desmama", e.id);
    else if (e.tipo === "nascimento") {
      add(chave2(e.matrizId), data, "Pariu", e.id);
      if (e.resultadoParto !== "Natimorto") add(criaK(e.id), data, "Nasceu", e.id);
    }
  });
  vistos.forEach((l) => l.sort((a, b) => b.data.localeCompare(a.data)));
  return { vistos, semCadastro };
}
function analisarConferencia(ix, opcoes2) {
  const op = opcoes2 || {};
  const hoje = ix.hoje;
  const rodadas = rodadasConferencia(ix.dados, op.inicio);
  const inicio = rodadas[0].inicio;
  const { vistos, semCadastro } = avistamentos(ix, inicio);
  const prod = new Map(analisarMatrizes(ix.dados, hoje, ix.criaDaMatriz).map((l) => [`m:${l.id}`, l]));
  const ativos2 = rebanhoAtivo(ix);
  const confirmadas = [];
  const soc = animaisComSocio(ix.dados);
  ix.crias.forEach((c) => {
    if (c.novilha || c.situacao !== "confirmar" || soc.has(`c:${c.id}`)) return;
    const v = (vistos.get(`c:${c.id}`) || []).filter((x) => x.data >= inicio);
    if (!v.length) return;
    const rot = categoriaCria(c);
    const a = { k: `c:${c.id}`, brinco: c.brinco ? String(c.brinco) : "s/ n\xBA", cat: rot === "Novilha" ? "novilhas" : rot === "Garrote" ? "bois" : "bezerros", rot, lote: "", status: "A confirmar", cria: c, mae: c.maeBrinco || "", confirmada: true };
    ativos2.push(a);
    const ev = (ix.dados.eventos || []).find((e) => e.id === v[0].id);
    confirmadas.push({ k: a.k, id: c.id, brinco: a.brinco, rot, sexo: c.sexo || "", data: v[0].data, manejo: v[0].fonte, lote: ev && ev.lote || "", mae: a.mae, nasc: c.nascData || "" });
  });
  const aConfirmar = ix.crias.filter((c) => !c.novilha && c.situacao === "confirmar" && !soc.has(`c:${c.id}`)).length - confirmadas.length;
  const ativosK = new Set(ativos2.map((a) => a.k));
  const linhas = ativos2.map((a) => {
    const vs = vistos.get(a.k) || [];
    const porRodada = rodadas.map((r) => vs.filter((v) => naRodada(v.data, r)));
    const p = prod.get(a.k);
    const motivos = [];
    if (p && GRUPOS_SUSPEITOS[p.grupo]) motivos.push(GRUPOS_SUSPEITOS[p.grupo]);
    else if (p && p.semEmprenhar) motivos.push(`${p.mesesSemParir} meses sem emprenhar`);
    if (p && p.previsaoVencida) motivos.push(`previs\xE3o de parto venceu h\xE1 ${p.previsaoVencida} dias`);
    return {
      ...a,
      ultimo: vs[0] || null,
      diasSemVer: vs[0] ? diasEntre2(vs[0].data, hoje) : null,
      rodadas: porRodada.map((l) => l.length ? l[0] : null),
      vezes: vs.filter((v) => v.data >= inicio).length,
      mesesSemParir: p ? p.mesesSemParir : null,
      nPartos: p ? p.nPartos : null,
      grupoProd: p ? p.grupo : "",
      motivos
    };
  });
  const atual = rodadas.length - 1;
  linhas.forEach((l) => {
    l.faltou = !l.rodadas[atual];
    l.faltouTodas = l.rodadas.every((x) => !x);
    l.suspeita = l.faltou && l.motivos.length > 0;
  });
  const fora = [];
  const vistoDepois = (k) => (vistos.get(k) || []).filter((v) => v.data >= inicio && v.fonte !== "Pariu" && v.fonte !== "Nasceu");
  ix.dados.matrizes.forEach((m) => {
    const k = `m:${m.id}`;
    if (ativosK.has(k)) return;
    const v = vistoDepois(k);
    if (v.length) fora.push({ k, brinco: String(m.brinco), rot: m.categoria || "Matriz", situacao: m.status === "Morta" ? "Est\xE1 como morta" : "Est\xE1 como vendida", data: v[0].data, manejo: v[0].fonte, lote: v[0].lote || "" });
  });
  ix.crias.forEach((c) => {
    const k = `c:${c.id}`;
    if (c.novilha || ativosK.has(k) || c.situacao === "touro" || c.situacao === "boi") return;
    const v = vistoDepois(k);
    if (!v.length) return;
    fora.push({ k, brinco: c.brinco ? String(c.brinco) : "s/ n\xBA", rot: categoriaCria(c), situacao: c.situacao === "morto" ? "Est\xE1 como morta" : "Est\xE1 como vendida", data: v[0].data, manejo: v[0].fonte, lote: v[0].lote || "" });
  });
  (ix.dados.touros || []).forEach((t) => {
    const k = `t:${t.id}`;
    if (ativosK.has(k)) return;
    const v = vistoDepois(k);
    if (v.length) fora.push({ k, brinco: String(t.brinco || t.nome || ""), rot: ehBoi(t) ? "Boi" : "Touro", situacao: "Est\xE1 como sa\xEDdo do rebanho", data: v[0].data, manejo: v[0].fonte, lote: v[0].lote || "" });
  });
  const emSociedade = [];
  const feitosSoc = /* @__PURE__ */ new Set();
  soc.forEach((info) => {
    const it = info.item;
    if (feitosSoc.has(it.id)) return;
    feitosSoc.add(it.id);
    const ks = [it.matrizId && `m:${it.matrizId}`, it.criaId && `c:${it.criaId}`].filter(Boolean);
    const v = ks.flatMap((x) => vistoDepois(x)).sort((a, b) => b.data.localeCompare(a.data))[0] || null;
    emSociedade.push({ k: ks[0], brinco: String(it.brinco), socio: info.socio, sociedadeId: info.sociedadeId, item: it, visto: v });
    if (v) fora.push({ k: ks[0], brinco: String(it.brinco), rot: it.tipoAnimal || "Novilha", situacao: `Est\xE1 em sociedade com ${info.socio}`, data: v.data, manejo: v.fonte, lote: v.lote || "" });
  });
  return { rodadas, atual, inicio, linhas, vistos, aConfirmar, emSociedade: emSociedade.sort((a, b) => ordemBrinco4(a.brinco, b.brinco)), confirmadas: confirmadas.sort((a, b) => ordemBrinco4(a.brinco, b.brinco)), semCadastro: semCadastro.sort((a, b) => b.data.localeCompare(a.data) || ordemBrinco4(a.brinco, b.brinco)), fora: fora.sort((a, b) => ordemBrinco4(a.brinco, b.brinco)) };
}
var cacheVistos = /* @__PURE__ */ new WeakMap();
function vistoNoCurral(ix, k) {
  let c = cacheVistos.get(ix);
  if (!c) {
    const rods = rodadasConferencia(ix.dados);
    c = { vistos: avistamentos(ix).vistos, rod: rods[rods.length - 1] };
    cacheVistos.set(ix, c);
  }
  const l = c.vistos.get(k) || [];
  return { ultimo: l[0] || null, naRodada: l.find((x) => naRodada(x.data, c.rod)) || null, rodada: c.rod };
}
function confirmarNaFazenda(ix, idsNasc, lote, agora) {
  const d = ix.dados;
  const now = agora || (/* @__PURE__ */ new Date()).toISOString();
  const out = { matrizes: [], pulados: [] };
  const loteOk = padronizarLote(String(lote || "").trim(), d.matrizes);
  (idsNasc || []).forEach((id) => {
    const c = ix.criaPorId.get(id);
    if (!c) return;
    const brinco = String(c.brinco || "").trim();
    if (c.novilha || c.situacao !== "confirmar") {
      out.pulados.push({ brinco, motivo: "j\xE1 confirmada" });
      return;
    }
    if (c.sexo !== "F\xEAmea") {
      out.pulados.push({ brinco, motivo: "macho: cadastre em Rebanho > Bois" });
      return;
    }
    if (!brinco) {
      out.pulados.push({ brinco: "s/ n\xBA", motivo: "sem n\xFAmero" });
      return;
    }
    if (d.matrizes.some((m) => m.id === idNovilha(id) || String(m.brinco).trim() === brinco && m.status !== "Vendida" && m.status !== "Morta")) {
      out.pulados.push({ brinco, motivo: "j\xE1 existe matriz com esse brinco" });
      return;
    }
    out.matrizes.push({
      id: idNovilha(id),
      brinco: /^\d+$/.test(brinco) ? Number(brinco) : brinco,
      categoria: "Novilha",
      raca: racaDoHistorico(c.nasc) || "",
      lote: loteOk,
      dataNascimento: c.nascData || "",
      partosAnteriores: 0,
      status: "Vazia",
      destino: "",
      dataBaixa: "",
      motivoBaixa: "",
      createdAt: now
    });
  });
  return out;
}

// src/ultimoManejo.js
var SEM_CADASTRO = / \(anotado sem cadastro\)$/;
function mapaUltimoManejo(ix) {
  const { vistos } = avistamentos(ix, "");
  const out = /* @__PURE__ */ new Map();
  vistos.forEach((lista5, k) => {
    const ms = lista5.filter((v) => v.manejo);
    if (!ms.length) return;
    const data = ms[0].data;
    const doDia = ms.filter((v) => v.data === data);
    const nomes = [...new Set(doDia.map((v) => String(v.fonte || "Manejo").replace(SEM_CADASTRO, "")))];
    out.set(k, { data, nome: nomes.join(" + "), lote: (doDia.find((v) => v.lote) || {}).lote || "", vezes: ms.length });
  });
  return out;
}
function comUltimoManejo(rs2, mapa) {
  return rs2.map((x) => {
    const m = mapa.get(x.k);
    return { ...x, r: { ...x.r, manejoNome: m ? m.nome : "", manejoData: m ? m.data : "", manejoLote: m ? m.lote : "" } };
  });
}

// src/util.js
var ROTULO_CURTO = {
  cadastro: "Nova matriz",
  touro: "Touro / s\xEAmen",
  iatf: "IATF",
  diagnostico: "Toque",
  nascimento: "Nascimento",
  desmama: "Desmama",
  recria: "Recria",
  pesagem: "Peso",
  venda: "Venda",
  vendaitem: "Animal vendido",
  insumo: "Insumo",
  descarte: "Descarte",
  morte: "Morte",
  manejo: "Manejo"
};
var rotuloEvento = (tipo) => (TIPOS_EVENTO.find((t) => t.id === tipo) || {}).label || tipo;
var ORDEM_LANCAR = ["nascimento", "morte", "desmama", "descarte", "insumo", "iatf", "diagnostico", "recria", "cadastro"];
function descreverEvento(e, dados, opc = {}) {
  const brincos = mapaBrincos(dados.matrizes);
  const mae = e.matrizId ? brincos[e.matrizId] || "?" : "";
  const partes = [];
  if (e.tipo === "nascimento") {
    if (mae) partes.push(`m\xE3e ${mae}`);
    if (e.brincoBezerro) partes.push(`cria ${e.brincoBezerro}`);
    if (e.sexo) partes.push(e.sexo === "Macho" ? "macho" : "f\xEAmea");
    if (e.resultadoParto === "Natimorto") partes.push("natimorto");
  } else if (e.tipo === "diagnostico") {
    if (mae) partes.push(`vaca ${mae}`);
    if (e.resultado) partes.push(e.resultado.toLowerCase());
    if (e.dg) partes.push(`DG ${e.dg}`);
  } else if (e.tipo === "iatf") {
    if (mae) partes.push(`vaca ${mae}`);
    const t = nomeTouroEvento(e, dados.touros);
    if (t) partes.push(t);
  } else if (e.tipo === "desmama") {
    if (e.brincoBezerro) partes.push(`cria ${e.brincoBezerro}`);
    if (e.pesoDesmama) partes.push(`${e.pesoDesmama} kg`);
  } else if (e.tipo === "pesagem") {
    if (e.brinco) partes.push(`animal ${e.brinco}`);
    if (e.peso) partes.push(`${fmtKg(e.peso)}`);
  } else if (e.tipo === "vendaitem") {
    if (e.brinco) partes.push(`animal ${e.brinco}`);
    if (e.tipoAnimal) partes.push(e.tipoAnimal);
    if (e.peso) partes.push(`${fmtKg(e.peso)}`);
  } else if (e.tipo === "venda") {
    if (e.animais) partes.push(e.animais);
    if (e.valorTotal && !opc.semValores) partes.push(fmtBRL(parseFloat(e.valorTotal)));
  } else if (e.tipo === "morte") {
    if (e.tipoAnimal) partes.push(e.brinco ? `${e.tipoAnimal.toLowerCase()} ${e.brinco}` : `${e.tipoAnimal.toLowerCase()} sem n\xFAmero`);
    if (e.causa) partes.push(e.causa.toLowerCase());
    if (String(e.anulada ?? "").trim().toLowerCase() === "sim") partes.push("anulada");
  } else if (e.tipo === "manejo" && e.etapa === "Geral") {
    if (e.descricao) partes.push(e.descricao);
    if (e.lote) partes.push(`lote ${e.lote}`);
    const n = String(e.presentes || "").split(",").filter(Boolean).length;
    if (n) partes.push(`${n} animal(is)`);
  } else if (e.tipo === "manejo") {
    if (e.etapa) partes.push(e.etapa);
    const n = String(e.presentes || "").split(",").filter(Boolean).length;
    if (n) partes.push(`${n} animal(is)`);
  } else if (e.tipo === "insumo") {
    if (e.produto) partes.push(e.produto);
    if (e.quantidade) partes.push(`${e.quantidade} ${e.unidade || ""}`.trim());
  } else if (mae) {
    partes.push(`vaca ${mae}`);
  }
  return [rotuloEvento(e.tipo), ...partes].join(" \xB7 ");
}
var fmtBRL = (n) => (n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
var fmtKg = (n) => {
  const x = Number(n);
  if (n === null || n === void 0 || n === "" || isNaN(x)) return "\u2014";
  return `${(Math.round(x * 10) / 10).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} kg`;
};
var fmtNum = (n, casas) => n === null || n === void 0 || isNaN(n) ? "\u2014" : Number(n).toLocaleString("pt-BR", { maximumFractionDigits: casas === void 0 ? 1 : casas, minimumFractionDigits: 0 });
var fmtIdade = (dias) => dias === null || dias === void 0 ? "\u2014" : dias < 60 ? `${dias} dias` : `${fmtNum(dias / 30.4, 1)} meses`;
var fmtGmd = (g) => g === null || g === void 0 ? "\u2014" : `${fmtNum(g, 2)} kg/dia`;

// src/relatoriosCrias.js
var dataBR = (d) => d ? formatarDataBR(d) : "\u2014";
var ordemBrinco5 = (a, b) => String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true });
var ROTULO_SITUACAO = { mamando: "Mamando", desmamado: "Desmamado(a)", novilha: "Novilha", matriz: "Virou matriz", vendido: "Vendido(a)", morto: "Morto(a)", confirmar: "A confirmar", touro: "Touro", boi: "Boi" };
function totaisPeso(itens2, pegarPeso) {
  const pesos = itens2.map((x) => pegarPeso ? pegarPeso(x) : x.pesoAtual).map((p) => p === null || p === void 0 || p === "" || isNaN(Number(p)) ? null : Number(p));
  const com = pesos.filter((p) => p !== null);
  const kg2 = com.reduce((s2, p) => s2 + p, 0);
  return { n: itens2.length, comPeso: com.length, semPeso: itens2.length - com.length, kg: kg2, media: com.length ? kg2 / com.length : null };
}
var resumoPesos = (t) => [
  { rotulo: "Animais", valor: t.n },
  { rotulo: "Com peso", valor: t.comPeso },
  { rotulo: "Sem peso", valor: t.semPeso },
  { rotulo: "Peso total", valor: fmtKg(t.kg) },
  { rotulo: "Peso m\xE9dio", valor: fmtKg(t.media) }
];
var resumoSexo = (crias) => [
  { rotulo: "Machos", valor: crias.filter((c) => c.sexo === "Macho").length },
  { rotulo: "F\xEAmeas", valor: crias.filter((c) => c.sexo === "F\xEAmea").length }
];
var rotuloOrigem = (c) => c.origem && c.origem.rotulo || (typeof c.origem === "string" ? c.origem : "") || "\u2014";
var COLUNAS_CRIA = [
  { k: "brinco", label: "Brinco", mono: true, largura: 15 },
  { k: "sexo", label: "Sexo" },
  { k: "nasc", label: "Nascimento", mono: true },
  { k: "idade", label: "Idade" },
  { k: "mae", label: "M\xE3e", mono: true },
  { k: "origem", label: "Origem / pai" },
  { k: "situacao", label: "Situa\xE7\xE3o" },
  { k: "peso", label: "\xDAltimo peso", align: "right", mono: true },
  { k: "dataPeso", label: "Pesado em", mono: true },
  { k: "gmd", label: "Ganho/dia", align: "right", mono: true }
];
var linhaCria = (c) => ({
  brinco: c.brinco || "s/ n\xBA",
  sexo: c.sexo || "\u2014",
  nasc: dataBR(c.nascData),
  idade: fmtIdade(c.idadeDias),
  mae: c.maeBrinco ? `${c.maeBrinco}${c.maeMorta ? " (morreu)" : ""}` : "\u2014",
  origem: rotuloOrigem(c),
  situacao: (ROTULO_SITUACAO[c.situacao] || c.situacao || "\u2014") + (c.orfa ? " \xB7 \xF3rf\xE3" : ""),
  peso: c.pesoAtual === null || c.pesoAtual === void 0 ? "\u2014" : fmtKg(c.pesoAtual),
  dataPeso: dataBR(c.pesoData),
  gmd: fmtGmd(c.gmd)
});
function relatorioCrias2(crias, { titulo, subtitulo, nota, secaoTitulo } = {}) {
  const t = totaisPeso(crias);
  return {
    titulo: titulo || "Crias",
    subtitulo: subtitulo || "",
    resumo: [{ rotulo: "Crias", valor: crias.length }, ...resumoSexo(crias), ...resumoPesos(t).slice(1)],
    secoes: [{ titulo: secaoTitulo || "Crias", nota: nota || "", colunas: COLUNAS_CRIA, linhas: crias.map(linhaCria), fonte: 8 }]
  };
}
function resumoMarcados(escolhidos, cfg) {
  const t = totaisPeso(escolhidos, (l) => l.cria ? l.cria.pesoAtual : l.pesoAtual);
  const metaQtd = cfg && Number(cfg.metaQtdMacho) > 0 ? Number(cfg.metaQtdMacho) : null;
  const metaPeso = cfg && Number(cfg.metaPesoMacho) > 0 ? Number(cfg.metaPesoMacho) : null;
  const abaixo = metaPeso ? escolhidos.filter((l) => {
    const p = l.cria ? l.cria.pesoAtual : l.pesoAtual;
    return p !== null && p !== void 0 && p < metaPeso;
  }).length : 0;
  return { ...t, metaQtd, metaPeso, faltamQtd: metaQtd ? Math.max(0, metaQtd - t.n) : null, passouQtd: metaQtd ? Math.max(0, t.n - metaQtd) : null, abaixoAlvo: abaixo };
}
var statusMacho = (l, metaPeso) => {
  const c = l.cria;
  if (c.pesoAtual === null) return "sem peso";
  if (l.pronto) return "no peso";
  return metaPeso ? `faltam ${fmtNum(metaPeso - c.pesoAtual, 1)} kg${l.dias ? ` \xB7 ~${l.dias} dias` : ""}` : "em ganho";
};
function relatorioParaVender({ linhas, escolhidos, cfg, filtroRotulo, valorKg, hoje }) {
  const m = resumoMarcados(escolhidos, cfg);
  const metaPeso = m.metaPeso;
  const colunas2 = [
    { k: "brinco", label: "Brinco", mono: true, largura: 15 },
    { k: "nasc", label: "Nascimento", mono: true },
    { k: "idade", label: "Idade" },
    { k: "mae", label: "M\xE3e", mono: true },
    { k: "origem", label: "Origem / pai" },
    { k: "peso", label: "\xDAltimo peso", align: "right", mono: true },
    { k: "dataPeso", label: "Pesado em", mono: true },
    { k: "gmd", label: "Ganho/dia", align: "right", mono: true },
    { k: "status", label: "Situa\xE7\xE3o" }
  ];
  const lin = (l) => {
    const c = l.cria;
    return { brinco: c.brinco || "s/ n\xBA", nasc: dataBR(c.nascData), idade: fmtIdade(c.idadeDias), mae: c.maeBrinco || "\u2014", origem: rotuloOrigem(c), peso: c.pesoAtual === null ? "\u2014" : fmtKg(c.pesoAtual), dataPeso: dataBR(c.pesoData), gmd: fmtGmd(c.gmd), status: statusMacho(l, metaPeso) };
  };
  const ordem = (a, b) => ordemBrinco5(a.cria, b.cria);
  const resumo = [{ rotulo: "Machos na lista", valor: linhas.length }];
  if (metaPeso) resumo.push({ rotulo: "Peso alvo", valor: fmtKg(metaPeso) });
  if (m.metaQtd) resumo.push({ rotulo: "Quantidade para negociar", valor: m.metaQtd });
  if (escolhidos.length) {
    resumo.push({ rotulo: "Marcados", valor: m.n }, { rotulo: "Peso total dos marcados", valor: fmtKg(m.kg) }, { rotulo: "Peso m\xE9dio dos marcados", valor: fmtKg(m.media) });
    if (m.semPeso) resumo.push({ rotulo: "Marcados sem peso", valor: m.semPeso });
    if (m.faltamQtd) resumo.push({ rotulo: "Faltam para a meta de quantidade", valor: m.faltamQtd });
    if (valorKg > 0) resumo.push({ rotulo: `Estimativa (R$ ${fmtNum(valorKg, 2)}/kg)`, valor: fmtBRL(m.kg * valorKg) });
  }
  const secoes = [];
  if (escolhidos.length) secoes.push({ titulo: "Marcados para venda", colunas: colunas2, linhas: escolhidos.slice().sort(ordem).map(lin), fonte: 8 });
  secoes.push({ titulo: `Machos (${filtroRotulo || "lista"})`, colunas: colunas2, linhas: linhas.slice().sort(ordem).map(lin), fonte: 8 });
  return { titulo: "Machos para vender", subtitulo: `Fazenda Ibira\xE7u \xB7 ${dataBR(hoje)}${escolhidos.length ? ` \xB7 ${m.n} marcados, ${fmtKg(m.kg)}` : ""}`, resumo, secoes };
}
function relatorioNovilhasLista({ mostradas, escolhidas, cfg, filtroRotulo, rotuloDestino, hoje }) {
  const colunas2 = [
    { k: "brinco", label: "Brinco", mono: true, largura: 15 },
    { k: "nasc", label: "Nascimento", mono: true },
    { k: "idade", label: "Idade" },
    { k: "mae", label: "M\xE3e", mono: true },
    { k: "destino", label: "Destino" },
    { k: "peso", label: "\xDAltimo peso", align: "right", mono: true },
    { k: "dataPeso", label: "Pesada em", mono: true },
    { k: "gmd", label: "Ganho/dia", align: "right", mono: true },
    { k: "status", label: "Situa\xE7\xE3o" }
  ];
  const lin = (n) => ({
    brinco: n.brinco,
    nasc: dataBR(n.nascData),
    idade: fmtIdade(n.idadeDias),
    mae: n.maeBrinco || "\u2014",
    destino: rotuloDestino && rotuloDestino[n.destino] || n.destino || "\u2014",
    peso: n.pesoAtual === null ? "\u2014" : fmtKg(n.pesoAtual),
    dataPeso: dataBR(n.pesoData),
    gmd: fmtGmd(n.gmd),
    status: n.pesoAtual === null ? "sem pesagem" : n.apta ? "apta para matriz" : `faltam ${fmtNum(n.faltam, 1)} kg${n.diasParaApta ? ` \xB7 ~${n.diasParaApta} dias` : ""}`
  });
  const ord = (a, b) => ordemBrinco5(a, b);
  const t = totaisPeso(mostradas);
  const tm = totaisPeso(escolhidas);
  const resumo = [{ rotulo: "Novilhas na lista", valor: mostradas.length }, { rotulo: `Aptas (${fmtNum(cfg.pesoMatriz, 0)} kg ou mais)`, valor: mostradas.filter((n) => n.apta).length }, { rotulo: "Peso m\xE9dio", valor: fmtKg(t.media) }, { rotulo: "Sem peso", valor: t.semPeso }];
  if (escolhidas.length) resumo.push({ rotulo: "Marcadas", valor: tm.n }, { rotulo: "Peso total das marcadas", valor: fmtKg(tm.kg) });
  const secoes = [];
  if (escolhidas.length) secoes.push({ titulo: "Marcadas", colunas: colunas2, linhas: escolhidas.slice().sort(ord).map(lin), fonte: 8 });
  secoes.push({ titulo: `Novilhas (${filtroRotulo || "todas"})`, colunas: colunas2, linhas: mostradas.slice().sort(ord).map(lin), fonte: 8 });
  return { titulo: "Novilhas em recria", subtitulo: `Fazenda Ibira\xE7u \xB7 ${dataBR(hoje)}`, resumo, secoes };
}
function relatorioVendaPorPeso({ venda, itens: itens2, criasPorId, matrizPorId, dono = true }) {
  const colunas2 = [
    { k: "brinco", label: "Brinco", mono: true, largura: 15 },
    { k: "tipo", label: "Tipo" },
    { k: "sexo", label: "Sexo" },
    { k: "nasc", label: "Nascimento", mono: true },
    { k: "idade", label: "Idade na venda" },
    { k: "mae", label: "M\xE3e", mono: true },
    { k: "peso", label: "Peso", align: "right", mono: true },
    ...dono ? [{ k: "valor", label: "Valor", align: "right", mono: true }] : []
  ];
  const idadeNaVenda = (c) => c && c.nascData && venda.data ? Math.round((/* @__PURE__ */ new Date(`${venda.data}T12:00:00`) - /* @__PURE__ */ new Date(`${c.nascData}T12:00:00`)) / 864e5) : null;
  const lin = (i) => {
    let c = i.criaId && criasPorId ? criasPorId.get(i.criaId) : null;
    if (!c && i.matrizId && matrizPorId && matrizPorId.get(i.matrizId)) {
      const m = matrizPorId.get(i.matrizId);
      c = { sexo: "F\xEAmea", nascData: m.dataNascimento || "", maeBrinco: "" };
    }
    return {
      brinco: i.brinco || "s/ n\xBA",
      tipo: i.tipoAnimal || "\u2014",
      sexo: c && c.sexo || "\u2014",
      nasc: c ? dataBR(c.nascData) : "\u2014",
      idade: c ? fmtIdade(idadeNaVenda(c)) : "\u2014",
      mae: c && c.maeBrinco || "\u2014",
      peso: i.peso === "" || i.peso === void 0 ? "\u2014" : fmtKg(Number(i.peso)),
      valor: i.valor === "" || i.valor === void 0 || i.valor === null ? "\u2014" : fmtBRL(Number(i.valor))
    };
  };
  const ord = itens2.slice().sort((a, b) => String(a.brinco || "~").localeCompare(String(b.brinco || "~"), "pt-BR", { numeric: true }));
  const t = totaisPeso(itens2, (i) => i.peso === "" ? null : i.peso);
  const resumo = [{ rotulo: "Data", valor: dataBR(venda.data) }, { rotulo: "Comprador", valor: venda.comprador || "\u2014" }, { rotulo: "Animais", valor: itens2.length || venda.qtd || "\u2014" }, { rotulo: "Peso total", valor: t.comPeso ? fmtKg(t.kg) : venda.pesoTotal ? fmtKg(Number(venda.pesoTotal)) : "\u2014" }, { rotulo: "Peso m\xE9dio", valor: fmtKg(t.media) }];
  if (dono && venda.valorKg) resumo.push({ rotulo: "Valor do kg", valor: fmtBRL(Number(venda.valorKg)) });
  if (dono && venda.frete) resumo.push({ rotulo: "Frete", valor: fmtBRL(Number(venda.frete)) });
  if (dono && venda.valorTotal) resumo.push({ rotulo: "Total", valor: fmtBRL(Number(venda.valorTotal)) });
  return { titulo: `Venda de ${dataBR(venda.data)}${venda.comprador ? ` \xB7 ${venda.comprador}` : ""}`, subtitulo: "Fazenda Ibira\xE7u \xB7 venda por peso", resumo, secoes: [{ titulo: "Animais vendidos", colunas: colunas2, linhas: ord.map(lin), fonte: 8 }] };
}
function relatorioVendasLista({ vendas, dono = true }) {
  const colunas2 = [
    { k: "data", label: "Data", mono: true },
    { k: "comprador", label: "Comprador" },
    { k: "animais", label: "Animais" },
    { k: "qtd", label: "Qtd", align: "right", mono: true },
    { k: "kg", label: "Peso total", align: "right", mono: true },
    { k: "media", label: "Peso m\xE9dio", align: "right", mono: true },
    ...dono ? [{ k: "valorKg", label: "R$/kg", align: "right", mono: true }, { k: "total", label: "Total", align: "right", mono: true }] : []
  ];
  const linhas = vendas.map(({ venda, itens: itens2 }) => {
    const t = totaisPeso(itens2, (i) => i.peso === "" ? null : i.peso);
    const kg2 = t.comPeso ? t.kg : Number(venda.pesoTotal) || null;
    const qtd = itens2.length || Number(venda.qtd) || 0;
    return { data: dataBR(venda.data), comprador: venda.comprador || "\u2014", animais: venda.animais || "\u2014", qtd, kg: kg2 === null ? "\u2014" : fmtKg(kg2), media: t.media === null ? "\u2014" : fmtKg(t.media), valorKg: venda.valorKg ? fmtBRL(Number(venda.valorKg)) : "\u2014", total: venda.valorTotal ? fmtBRL(Number(venda.valorTotal)) : "\u2014" };
  });
  const kgTotal = vendas.reduce((s2, { venda, itens: itens2 }) => {
    const t = totaisPeso(itens2, (i) => i.peso === "" ? null : i.peso);
    return s2 + (t.comPeso ? t.kg : Number(venda.pesoTotal) || 0);
  }, 0);
  return { titulo: "Vendas por peso", subtitulo: "Fazenda Ibira\xE7u", resumo: [{ rotulo: "Vendas", valor: vendas.length }, { rotulo: "Animais", valor: linhas.reduce((s2, l) => s2 + l.qtd, 0) }, { rotulo: "Peso total", valor: fmtKg(kgTotal) }], secoes: [{ titulo: "Vendas", colunas: colunas2, linhas, fonte: 8.5 }] };
}
function totaisAnimais(rs2) {
  const porCat = /* @__PURE__ */ new Map();
  rs2.forEach(({ r }) => porCat.set(r.cat || r.rot || "Animais", (porCat.get(r.cat || r.rot || "Animais") || 0) + 1));
  return { ...totaisPeso(rs2.map((x) => x.r), (r) => r.peso), porCat: [...porCat.entries()] };
}
var ORDENS_ANIMAIS = [["padrao", "Como est\xE1"], ["brinco", "N\xFAmero do brinco"], ["pesados", "Mais pesados"], ["leves", "Mais leves"]];
function ordenarAnimais(rs2, ordem) {
  if (!ordem || ordem === "padrao") return rs2;
  const cmpB = (a, b) => String(a.r.brinco).localeCompare(String(b.r.brinco), "pt-BR", { numeric: true });
  const tem = (x) => x.r.peso !== null && x.r.peso !== void 0;
  if (ordem === "brinco") return rs2.slice().sort(cmpB);
  const sinal = ordem === "pesados" ? -1 : 1;
  return rs2.slice().sort((a, b) => tem(a) === tem(b) ? tem(a) ? sinal * (a.r.peso - b.r.peso) || cmpB(a, b) : cmpB(a, b) : tem(a) ? -1 : 1);
}
function relatorioAnimais(rs2, { titulo = "Animais", subtitulo = "", ordemRotulo = "" } = {}) {
  const t = totaisAnimais(rs2);
  const comManejo = rs2.length > 0 && rs2[0].r.manejoNome !== void 0;
  const colunas2 = [
    { k: "brinco", label: "Brinco", mono: true, largura: 15 },
    { k: "rot", label: "Categoria" },
    { k: "sit", label: "Situa\xE7\xE3o" },
    { k: "det", label: "Detalhes", quebra: true },
    ...comManejo ? [{ k: "manejo", label: "\xDAltimo manejo", quebra: true }, { k: "dataManejo", label: "Data do manejo", mono: true }, { k: "lote", label: "Lote", quebra: true }] : [],
    { k: "peso", label: "\xDAltimo peso", align: "right", mono: true },
    { k: "dataPeso", label: "Pesado em", mono: true }
  ];
  const linhas = rs2.map(({ r }) => ({
    brinco: r.brinco,
    rot: r.rot,
    sit: r.pill ? r.pill.t : "",
    det: [r.titulo, r.linha].filter(Boolean).join(" \xB7 "),
    peso: r.peso === null || r.peso === void 0 ? "\u2014" : fmtKg(r.peso),
    dataPeso: r.pesoData ? dataBR(r.pesoData) : "\u2014",
    ...comManejo ? { manejo: r.manejoNome || "\u2014", dataManejo: r.manejoData ? dataBR(r.manejoData) : "\u2014", lote: r.lote || "\u2014" } : {}
  }));
  return {
    titulo,
    subtitulo: subtitulo || `Fazenda Ibira\xE7u${ordemRotulo ? ` \xB7 ordem: ${ordemRotulo.toLowerCase()}` : ""}`,
    resumo: [{ rotulo: "Animais", valor: t.n }, ...t.porCat.map(([c, n]) => ({ rotulo: c, valor: n })), { rotulo: "Com peso", valor: t.comPeso }, { rotulo: "Sem peso", valor: t.semPeso }, { rotulo: "Peso total", valor: t.comPeso ? fmtKg(t.kg) : "\u2014" }, { rotulo: "Peso m\xE9dio", valor: t.media === null ? "\u2014" : fmtKg(t.media) }],
    secoes: [{ titulo, colunas: colunas2, linhas, fonte: 8.5 }]
  };
}

// src/telas/EditorCadastro.jsx
import React5, { useMemo as useMemo5, useState as useState5 } from "react";
import { Save as Save3 } from "lucide-react";
var opcoes = (k) => (CAMPOS_EDICAO_MATRIZ.find((c) => c.key === k) || {}).options || [];
var s = (v) => String(v ?? "").trim();
function Campo2({ id, rot, valor, onChange, tipo = "text", lista: lista5, opc, extra }) {
  return /* @__PURE__ */ React5.createElement("div", { className: "fld" }, /* @__PURE__ */ React5.createElement("label", { htmlFor: `ed-${id}` }, rot), opc ? /* @__PURE__ */ React5.createElement("select", { id: `ed-${id}`, value: valor ?? "", onChange: (e) => onChange(e.target.value) }, opc.map((o) => /* @__PURE__ */ React5.createElement("option", { key: o, value: o }, o || "(em branco)"))) : /* @__PURE__ */ React5.createElement("input", { id: `ed-${id}`, type: tipo, value: valor ?? "", list: lista5, inputMode: tipo === "number" ? "numeric" : void 0, onChange: (e) => onChange(e.target.value), ...extra }));
}
function EditorCadastro({ k }) {
  const { ix, ownerMode, salvarMatriz, corrigirNascimento, salvarTouro } = useFicha();
  const tipo = k[0];
  const id = k.slice(2);
  const orig = useMemo5(() => {
    if (!ix) return null;
    if (tipo === "m") return ix.matPorId.get(id) || null;
    if (tipo === "c") {
      const c = ix.criaPorId.get(id);
      return c ? c.nasc : null;
    }
    return (ix.dados.touros || []).find((t) => t.id === id) || null;
  }, [ix, tipo, id]);
  const [f, setF] = useState5(() => ({ ...orig || {}, maeBrinco: tipo === "c" && orig && orig.matrizId ? s((ix.matPorId.get(orig.matrizId) || {}).brinco) : "" }));
  const [msg, setMsg] = useState5(null);
  const [gravando, setGravando] = useState5(false);
  const listas = useMemo5(() => {
    if (!ix) return { lotes: [], racas: [], maes: [] };
    const d = ix.dados;
    return {
      lotes: [...new Set(d.matrizes.map((m) => m.lote).concat((d.touros || []).map((t) => t.lote)).filter(Boolean))].sort(),
      racas: [...new Set(d.matrizes.map((m) => m.raca).filter(Boolean))].sort(),
      maes: d.matrizes.map((m) => s(m.brinco)).filter(Boolean)
    };
  }, [ix]);
  if (!ownerMode || !orig || !salvarMatriz && !corrigirNascimento && !salvarTouro) return null;
  const set = (campo2) => (v) => {
    setF((x) => ({ ...x, [campo2]: v }));
    setMsg(null);
  };
  let campos;
  if (tipo === "m") {
    campos = [
      ["brinco", "Brinco"],
      ["categoria", "Categoria", null, opcoes("categoria")],
      ["raca", "Ra\xE7a", "text", "ed-racas"],
      ["lote", "Lote", "text", "ed-lotes"],
      ["dataNascimento", "Nascimento", "date"],
      ["partosAnteriores", "Partos antes da fazenda", "number"],
      ["status", "Status", null, opcoes("status")]
    ];
    if (f.status === "Vendida" || f.status === "Morta") campos.push(["dataBaixa", f.status === "Morta" ? "Data da morte" : "Data da venda", "date"], ["motivoBaixa", "Motivo / causa"]);
  } else if (tipo === "c") {
    campos = [
      ["brincoBezerro", "Brinco da cria"],
      ["sexo", "Sexo", null, ["Macho", "F\xEAmea"]],
      ["data", "Nascimento", "date"],
      ["maeBrinco", "Brinco da m\xE3e", "text", "ed-maes"],
      ["resultadoParto", "Resultado do parto", null, ["Vivo", "Natimorto"]],
      ["pelagem", "Pelagem"],
      ["tipoParto", "Tipo de parto", null, ["", "Normal", "Dist\xF3cico (com dificuldade)"]],
      ["observacoes", "Observa\xE7\xF5es"]
    ];
  } else {
    campos = [
      ["nome", "Nome"],
      ["brinco", "Brinco"],
      ["raca", "Ra\xE7a", "text", "ed-racas"],
      ["lote", "Lote", "text", "ed-lotes"],
      ["dataNascimento", "Nascimento", "date"],
      ["situacao", "Situa\xE7\xE3o", null, ["", "Vendido", "Morto"]],
      ["dataSaida", "Data de sa\xEDda", "date"]
    ];
  }
  const mudou = campos.some(([c]) => s(f[c]) !== s(c === "maeBrinco" ? orig.matrizId ? (ix.matPorId.get(orig.matrizId) || {}).brinco : "" : orig[c]));
  async function salvar2() {
    setGravando(true);
    try {
      if (tipo === "m") {
        if (!s(f.brinco)) {
          setMsg({ erro: true, t: "O brinco n\xE3o pode ficar vazio." });
          return;
        }
        const outra = ix.dados.matrizes.find((m2) => m2.id !== orig.id && s(m2.brinco) === s(f.brinco) && m2.status !== "Vendida" && m2.status !== "Morta");
        if (outra && f.status !== "Vendida" && f.status !== "Morta") {
          setMsg({ erro: true, t: `J\xE1 existe outra matriz ativa com o brinco ${s(f.brinco)}.` });
          return;
        }
        const ativa2 = f.status !== "Vendida" && f.status !== "Morta";
        const m = {
          ...orig,
          brinco: /^\d+$/.test(s(f.brinco)) ? Number(s(f.brinco)) : s(f.brinco),
          categoria: f.categoria,
          raca: s(f.raca),
          lote: padronizarLote(s(f.lote), ix.dados.matrizes.filter((x) => x.id !== orig.id)),
          dataNascimento: s(f.dataNascimento),
          partosAnteriores: parseInt(f.partosAnteriores, 10) || 0,
          status: f.status,
          dataBaixa: ativa2 ? "" : s(f.dataBaixa),
          motivoBaixa: ativa2 ? "" : s(f.motivoBaixa)
        };
        salvarMatriz(m);
        setMsg({ t: `Cadastro da ${m.brinco} salvo.${ativa2 && (orig.status === "Vendida" || orig.status === "Morta") ? " Voltou para o rebanho." : ""}` });
      } else if (tipo === "c") {
        const campos2 = {};
        ["brincoBezerro", "sexo", "data", "resultadoParto", "pelagem", "tipoParto", "observacoes"].forEach((c) => {
          if (s(f[c]) !== s(orig[c])) campos2[c] = f[c];
        });
        const maeAntes = orig.matrizId ? s((ix.matPorId.get(orig.matrizId) || {}).brinco) : "";
        if (s(f.maeBrinco) !== maeAntes) {
          const mae = ix.dados.matrizes.filter((m) => s(m.brinco) === s(f.maeBrinco));
          if (!mae.length) {
            setMsg({ erro: true, t: `A m\xE3e ${s(f.maeBrinco)} n\xE3o est\xE1 no cadastro. Cadastre a vaca primeiro.` });
            return;
          }
          campos2.matrizId = (mae.find((m) => m.status !== "Vendida" && m.status !== "Morta") || mae[0]).id;
        }
        const r = await corrigirNascimento(orig.id, campos2);
        setMsg({ erro: !r.ok, t: r.msg });
      } else {
        const t = { ...orig, nome: s(f.nome) || orig.nome, brinco: s(f.brinco), raca: s(f.raca), lote: s(f.lote), dataNascimento: s(f.dataNascimento), situacao: f.situacao || "", dataSaida: s(f.dataSaida) };
        const e = salvarTouro(t);
        setMsg(e ? { erro: true, t: e } : { t: `${t.nome} salvo.` });
      }
    } finally {
      setGravando(false);
    }
  }
  return /* @__PURE__ */ React5.createElement("section", { className: "fx-card full ed-card", "data-testid": "editor-cadastro", style: { marginBottom: 12 } }, /* @__PURE__ */ React5.createElement("h3", null, "Cadastro \xB7 corrigir aqui"), /* @__PURE__ */ React5.createElement("div", { className: "ed-grid" }, campos.map(([c, rot, tp, l]) => /* @__PURE__ */ React5.createElement(Campo2, { key: c, id: c, rot, valor: f[c], onChange: set(c), tipo: tp || "text", lista: Array.isArray(l) ? void 0 : l, opc: Array.isArray(l) ? l : void 0 }))), /* @__PURE__ */ React5.createElement("datalist", { id: "ed-lotes" }, listas.lotes.map((x) => /* @__PURE__ */ React5.createElement("option", { key: x, value: x }))), /* @__PURE__ */ React5.createElement("datalist", { id: "ed-racas" }, listas.racas.map((x) => /* @__PURE__ */ React5.createElement("option", { key: x, value: x }))), /* @__PURE__ */ React5.createElement("datalist", { id: "ed-maes" }, listas.maes.slice(0, 400).map((x) => /* @__PURE__ */ React5.createElement("option", { key: x, value: x }))), /* @__PURE__ */ React5.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 8 } }, /* @__PURE__ */ React5.createElement("button", { className: "btn sm", disabled: !mudou || gravando, onClick: salvar2, "data-testid": "editor-salvar" }, /* @__PURE__ */ React5.createElement(Save3, { size: 16 }), " Salvar altera\xE7\xF5es"), mudou && /* @__PURE__ */ React5.createElement("button", { className: "btn sm quiet", onClick: () => {
    setF({ ...orig, maeBrinco: tipo === "c" && orig.matrizId ? s((ix.matPorId.get(orig.matrizId) || {}).brinco) : "" });
    setMsg(null);
  } }, "Desfazer"), msg && /* @__PURE__ */ React5.createElement("span", { className: "sub", style: { margin: 0, color: msg.erro ? "var(--late)" : "var(--green)" }, "data-testid": "editor-msg" }, msg.t)));
}

// src/telas/Ficha.jsx
var br = (d) => d ? formatarDataBR(d) : "\u2014";
var Ctx = createContext({ abrir: () => {
}, buscar: () => {
}, ix: null, ownerMode: false });
var useFicha = () => useContext(Ctx);
function Pill({ t, cor }) {
  return /* @__PURE__ */ React6.createElement("span", { className: `fx-pill p-${cor || "gray"}` }, t);
}
function LinhaAnimal({ k, extra, n, resumo }) {
  const { abrir, ix } = useFicha();
  const r = resumo || ix && resumoAnimal(ix, k, br);
  if (!r) return null;
  const temPeso = r.peso !== null && r.peso !== void 0;
  const colunas2 = resumo && resumo.manejoNome !== void 0;
  return /* @__PURE__ */ React6.createElement("button", { className: `fx-li${n ? " fx-li-n" : ""}${colunas2 ? " fx-li-c" : ""}`, onClick: () => abrir(k), "data-testid": `animal-${r.brinco}`, "aria-label": `Abrir ficha do ${r.rot} ${r.brinco}` }, n ? /* @__PURE__ */ React6.createElement("span", { className: "fx-n" }, n) : null, /* @__PURE__ */ React6.createElement("span", { className: "fx-bb" }, r.brinco, /* @__PURE__ */ React6.createElement("small", null, r.rot)), /* @__PURE__ */ React6.createElement("span", { className: "fx-two" }, /* @__PURE__ */ React6.createElement("b", { style: r.cor ? { color: `var(--${r.cor === "late" ? "late" : r.cor})` } : void 0 }, r.titulo), /* @__PURE__ */ React6.createElement("span", null, r.linha)), colunas2 && /* @__PURE__ */ React6.createElement("span", { className: "fx-cx" }, /* @__PURE__ */ React6.createElement("span", { className: "fx-cm", "data-testid": "ult-manejo", title: r.manejoLote ? `Lote em que foi feito: ${r.manejoLote}` : void 0 }, /* @__PURE__ */ React6.createElement("i", { className: "fx-cr" }, "\xDAltimo manejo"), r.manejoData ? /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("b", null, r.manejoNome), /* @__PURE__ */ React6.createElement("span", { className: "fx-cd" }, br(r.manejoData))) : /* @__PURE__ */ React6.createElement("em", null, "nenhum manejo registrado")), /* @__PURE__ */ React6.createElement("span", { className: "fx-cl", "data-testid": "lote-linha" }, /* @__PURE__ */ React6.createElement("i", { className: "fx-cr" }, "Lote"), r.lote ? /* @__PURE__ */ React6.createElement("b", null, r.lote) : /* @__PURE__ */ React6.createElement("em", null, "sem lote"))), extra || /* @__PURE__ */ React6.createElement("span", { className: "fx-dir" }, n ? /* @__PURE__ */ React6.createElement("b", { className: "fx-pk", "data-testid": "peso-linha" }, temPeso ? fmtKg(r.peso) : "sem peso") : null, /* @__PURE__ */ React6.createElement(Pill, { t: r.pill.t, cor: r.pill.cor })));
}
function ListaAnimais({ chaves, vazio: vazio2, passo = 60, titulo = "Animais", subtitulo = "", arquivo = "animais", semPdf = false, hoje, colunasManejo = false }) {
  const { ix } = useFicha();
  const [lim, setLim] = useState6(passo);
  const [ordem, setOrdem] = useState6("padrao");
  const [gerando, setGerando] = useState6(false);
  useEffect3(() => setLim(passo), [chaves.length, passo, ordem]);
  const mapaManejo = useMemo6(() => ix && colunasManejo ? mapaUltimoManejo(ix) : null, [ix, colunasManejo]);
  const rs2 = useMemo6(() => {
    if (!ix) return [];
    const base = chaves.map((k) => ({ k, r: resumoAnimal(ix, k, br) })).filter((x) => x.r);
    return mapaManejo ? comUltimoManejo(base, mapaManejo) : base;
  }, [ix, chaves, mapaManejo]);
  const ord = useMemo6(() => ordenarAnimais(rs2, ordem), [rs2, ordem]);
  const t = useMemo6(() => totaisAnimais(rs2), [rs2]);
  if (!chaves.length) return /* @__PURE__ */ React6.createElement("div", { className: "fx-lista" }, /* @__PURE__ */ React6.createElement("div", { className: "empty" }, vazio2 || "Nenhum animal com esse filtro."));
  async function pdf() {
    if (gerando) return;
    setGerando(true);
    try {
      await baixarPDF(relatorioAnimais(ord, { titulo, subtitulo, ordemRotulo: (ORDENS_ANIMAIS.find((o) => o[0] === ordem) || [])[1] }), { paisagem: true, arquivo: `${arquivo}${hoje ? `-${hoje}` : ""}.pdf` });
    } catch (e) {
      console.error(e);
    }
    setGerando(false);
  }
  return /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("div", { className: "fx-tot", "data-testid": "lista-totais", role: "status" }, /* @__PURE__ */ React6.createElement("span", { className: "fx-tot-n" }, /* @__PURE__ */ React6.createElement("b", { "data-testid": "lista-qtd" }, t.n), " animal(is)"), t.porCat.length > 1 && t.porCat.map(([c, n]) => /* @__PURE__ */ React6.createElement("span", { key: c, className: "fx-tot-c", "data-testid": `tot-${c}` }, n, " ", c.toLowerCase())), /* @__PURE__ */ React6.createElement("span", { className: "fx-tot-p", "data-testid": "lista-peso" }, t.comPeso ? `${fmtKg(t.kg)} em ${t.comPeso} com peso \xB7 m\xE9dia ${fmtKg(t.media)}` : "nenhum com peso", t.semPeso && t.comPeso ? ` \xB7 ${t.semPeso} sem peso` : ""), /* @__PURE__ */ React6.createElement("span", { className: "fx-tot-a" }, /* @__PURE__ */ React6.createElement("label", { className: "fx-ord" }, "Ordem", /* @__PURE__ */ React6.createElement("select", { value: ordem, onChange: (e) => setOrdem(e.target.value), "aria-label": "Ordem da lista", "data-testid": "lista-ordem" }, ORDENS_ANIMAIS.map(([v, rot]) => /* @__PURE__ */ React6.createElement("option", { key: v, value: v }, rot)))), !semPdf && /* @__PURE__ */ React6.createElement("button", { className: "btn quiet sm", onClick: pdf, disabled: gerando, "data-testid": "lista-pdf" }, gerando ? /* @__PURE__ */ React6.createElement(Loader23, { size: 15, className: "spin" }) : /* @__PURE__ */ React6.createElement(FileDown2, { size: 15 }), " PDF"))), /* @__PURE__ */ React6.createElement("div", { className: "fx-lista" }, mapaManejo && /* @__PURE__ */ React6.createElement("div", { className: "fx-cab", "aria-hidden": "true", "data-testid": "lista-cabecalho" }, /* @__PURE__ */ React6.createElement("span", null, "N\xBA"), /* @__PURE__ */ React6.createElement("span", null, "Brinco"), /* @__PURE__ */ React6.createElement("span", null, "Animal"), /* @__PURE__ */ React6.createElement("span", null, "\xDAltimo manejo"), /* @__PURE__ */ React6.createElement("span", null, "Lote"), /* @__PURE__ */ React6.createElement("span", null, "Peso \xB7 situa\xE7\xE3o")), ord.slice(0, lim).map((x, i) => /* @__PURE__ */ React6.createElement(LinhaAnimal, { key: x.k, k: x.k, n: i + 1, resumo: mapaManejo ? x.r : void 0 })), ord.length > lim && /* @__PURE__ */ React6.createElement("button", { className: "fx-mais", onClick: () => setLim((n) => n + 200) }, "Mostrar mais (", ord.length - lim, ")")));
}
function Card({ titulo, n, children, full }) {
  return /* @__PURE__ */ React6.createElement("section", { className: `fx-card${full ? " full" : ""}` }, /* @__PURE__ */ React6.createElement("h3", null, titulo, n !== void 0 && /* @__PURE__ */ React6.createElement("span", null, n)), children);
}
function Dl({ itens: itens2 }) {
  return /* @__PURE__ */ React6.createElement("dl", { className: "fx-dl" }, itens2.filter(Boolean).map(([a, b], i) => /* @__PURE__ */ React6.createElement(React6.Fragment, { key: i }, /* @__PURE__ */ React6.createElement("dt", null, a), /* @__PURE__ */ React6.createElement("dd", null, b))));
}
function Link({ k, children }) {
  const { abrir } = useFicha();
  return k ? /* @__PURE__ */ React6.createElement("button", { className: "fx-link", onClick: () => abrir(k) }, children) : /* @__PURE__ */ React6.createElement(React6.Fragment, null, children);
}
function Vazio({ children }) {
  return /* @__PURE__ */ React6.createElement("div", { className: "fx-vazio" }, children);
}
function PesagensDoDono({ pontos }) {
  const { ownerMode, editarPesagem, excluirPesagem } = useFicha();
  const [sel, setSel] = useState6(null);
  const [msg, setMsg] = useState6("");
  const [ocupado, setOcupado] = useState6(false);
  if (!ownerMode || !editarPesagem) return null;
  const lista5 = (pontos || []).filter((p) => p.fonte === "Pesagem" && p.peso > 0).slice().reverse();
  if (!lista5.length) return null;
  async function salvar2() {
    setOcupado(true);
    const r = await editarPesagem(sel.id, { peso: sel.peso, data: sel.data });
    setOcupado(false);
    setMsg(r.msg || "");
    if (r.ok) setSel(null);
  }
  async function excluir() {
    setOcupado(true);
    const r = await excluirPesagem(sel.id);
    setOcupado(false);
    setMsg(r.msg || "");
    if (r.ok) setSel(null);
  }
  return /* @__PURE__ */ React6.createElement("details", { className: "fx-dono", "data-testid": "pesagens-dono" }, /* @__PURE__ */ React6.createElement("summary", null, /* @__PURE__ */ React6.createElement(Lock, { size: 13 }), " Pesagens deste animal (s\xF3 o dono corrige ou exclui)", /* @__PURE__ */ React6.createElement("b", null, lista5.length)), /* @__PURE__ */ React6.createElement("ul", null, lista5.map((p) => /* @__PURE__ */ React6.createElement("li", { key: p.id }, sel && sel.id === p.id ? sel.modo === "editar" ? /* @__PURE__ */ React6.createElement("div", { className: "fx-edit" }, /* @__PURE__ */ React6.createElement("label", null, "Data", /* @__PURE__ */ React6.createElement("input", { type: "date", value: sel.data, onChange: (e) => setSel({ ...sel, data: e.target.value }), "aria-label": "Data da pesagem" })), /* @__PURE__ */ React6.createElement("label", null, "Peso (kg)", /* @__PURE__ */ React6.createElement("input", { type: "text", inputMode: "decimal", value: sel.peso, onChange: (e) => setSel({ ...sel, peso: e.target.value }), "aria-label": "Peso da pesagem" })), /* @__PURE__ */ React6.createElement("button", { className: "btn sm", onClick: salvar2, disabled: ocupado, "data-testid": "pesagem-salvar" }, "Salvar"), /* @__PURE__ */ React6.createElement("button", { className: "btn quiet sm", onClick: () => setSel(null) }, "Cancelar")) : /* @__PURE__ */ React6.createElement("div", { className: "fx-edit" }, /* @__PURE__ */ React6.createElement("span", null, "Excluir a pesagem de ", /* @__PURE__ */ React6.createElement("b", null, p.peso, " kg"), " de ", br(p.data), "? Ela sai do hist\xF3rico do animal. A planilha guarda uma c\xF3pia na aba Excluidos."), /* @__PURE__ */ React6.createElement("button", { className: "btn sm danger", onClick: excluir, disabled: ocupado, "data-testid": "pesagem-confirmar-excluir" }, "Sim, excluir"), /* @__PURE__ */ React6.createElement("button", { className: "btn quiet sm", onClick: () => setSel(null) }, "N\xE3o")) : /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("span", { className: "fx-pv" }, /* @__PURE__ */ React6.createElement("b", null, p.peso, " kg"), " \xB7 ", br(p.data), p.vezes ? ` \xB7 pesado ${p.vezes}x neste dia` : ""), /* @__PURE__ */ React6.createElement("button", { className: "chip lock", onClick: () => {
    setMsg("");
    setSel({ id: p.id, modo: "editar", peso: String(p.peso).replace(".", ","), data: p.data });
  }, "aria-label": `Corrigir pesagem de ${br(p.data)}`, "data-testid": "pesagem-editar" }, /* @__PURE__ */ React6.createElement(Pencil2, { size: 14 })), /* @__PURE__ */ React6.createElement("button", { className: "chip lock", onClick: () => {
    setMsg("");
    setSel({ id: p.id, modo: "excluir" });
  }, "aria-label": `Excluir pesagem de ${br(p.data)}`, "data-testid": "pesagem-excluir" }, /* @__PURE__ */ React6.createElement(Trash23, { size: 14 })))))), msg && /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { margin: "6px 0 0" }, "data-testid": "pesagem-msg" }, msg));
}
function ExcluirAnimal({ k }) {
  const { ownerMode, ix, excluirAnimal } = useFicha();
  const [passo, setPasso] = useState6(0);
  const [msg, setMsg] = useState6("");
  const [ocupado, setOcupado] = useState6(false);
  const plano = useMemo6(() => ix ? planoExcluirAnimal(ix.dados, k) : null, [ix, k]);
  if (!ownerMode || !excluirAnimal) return null;
  if (msg && (!plano || plano.erro)) return /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { marginTop: 12 }, "data-testid": "excluir-animal-msg" }, msg);
  if (!plano || plano.erro) return null;
  async function excluir() {
    setOcupado(true);
    const r = await excluirAnimal(k);
    setOcupado(false);
    setMsg(r.msg || "");
    setPasso(0);
  }
  return /* @__PURE__ */ React6.createElement("details", { className: "fx-dono", "data-testid": "excluir-animal" }, /* @__PURE__ */ React6.createElement("summary", null, /* @__PURE__ */ React6.createElement(Trash23, { size: 13 }), " Excluir este animal (s\xF3 o dono)"), plano.ok ? passo === 0 ? /* @__PURE__ */ React6.createElement("div", { className: "fx-edit", style: { padding: "0 0 10px" } }, /* @__PURE__ */ React6.createElement("span", { style: { flex: "1 1 100%", fontSize: 14, lineHeight: 1.4 } }, "Use s\xF3 para animal lan\xE7ado por engano. Se ele saiu do rebanho (vendido, morto), use ", /* @__PURE__ */ React6.createElement("b", null, "Alterar situa\xE7\xE3o"), ", que guarda o hist\xF3rico."), /* @__PURE__ */ React6.createElement("button", { className: "btn sm danger", onClick: () => {
    setMsg("");
    setPasso(1);
  }, "data-testid": "excluir-animal-abrir" }, "Excluir este animal")) : /* @__PURE__ */ React6.createElement("div", { className: "fx-edit", style: { padding: "0 0 10px" } }, /* @__PURE__ */ React6.createElement("span", { style: { flex: "1 1 100%", fontSize: 14, lineHeight: 1.4 } }, "Vai apagar: ", /* @__PURE__ */ React6.createElement("b", null, plano.titulo), plano.pesagens ? ` e ${plano.pesagens} pesagem(ns)` : "", ". A planilha guarda uma c\xF3pia na aba Excluidos, mas o app n\xE3o desfaz.", plano.avisos.length ? ` ${plano.avisos.join(" ")}` : ""), /* @__PURE__ */ React6.createElement("button", { className: "btn sm danger", onClick: excluir, disabled: ocupado, "data-testid": "excluir-animal-confirmar" }, "Sim, excluir"), /* @__PURE__ */ React6.createElement("button", { className: "btn quiet sm", onClick: () => setPasso(0) }, "N\xE3o")) : /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { margin: "0 0 10px" }, "data-testid": "excluir-animal-bloqueio" }, "N\xE3o d\xE1 para excluir: ainda tem ", plano.bloqueios.join(", "), ". Para tirar do rebanho use ", /* @__PURE__ */ React6.createElement("b", null, "Alterar situa\xE7\xE3o"), " (vendido, morto), que guarda o hist\xF3rico."), msg && /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { margin: "0 0 10px" }, "data-testid": "excluir-animal-msg" }, msg));
}
function Peso({ pontos, gmd }) {
  const pts = (pontos || []).filter((p) => p.peso > 0);
  if (!pts.length) return /* @__PURE__ */ React6.createElement(Card, { titulo: "Peso" }, /* @__PURE__ */ React6.createElement(Vazio, null, "Ainda n\xE3o foi pesado."));
  const W = 300;
  const H = 100;
  const pad = 8;
  const xs = pts.map((p) => new Date(p.data).getTime());
  const ys = pts.map((p) => p.peso);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  const X6 = (x) => pad + (x1 === x0 ? (W - 2 * pad) / 2 : (x - x0) / (x1 - x0) * (W - 2 * pad));
  const Y = (y) => H - pad - (y1 === y0 ? (H - 2 * pad) / 2 : (y - y0) / (y1 - y0) * (H - 2 * pad));
  const d = pts.map((p, i) => `${i ? "L" : "M"}${X6(xs[i]).toFixed(1)},${Y(p.peso).toFixed(1)}`).join(" ");
  const u = pts[pts.length - 1];
  return /* @__PURE__ */ React6.createElement(Card, { titulo: "Peso", n: `${pts.length} pesagem(ns)` }, /* @__PURE__ */ React6.createElement("div", { className: "fx-dest" }, /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("small", null, "\xDAltimo peso"), /* @__PURE__ */ React6.createElement("b", null, u.peso, " kg")), /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("small", null, "Em"), /* @__PURE__ */ React6.createElement("b", null, br(u.data))), gmd ? /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("small", null, "Ganho por dia"), /* @__PURE__ */ React6.createElement("b", null, String(Number(gmd).toFixed(2)).replace(".", ","), " kg")) : null), pts.length > 1 && /* @__PURE__ */ React6.createElement("svg", { className: "fx-spark", viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: "none", role: "img", "aria-label": "Evolu\xE7\xE3o do peso" }, /* @__PURE__ */ React6.createElement("path", { d, fill: "none", stroke: "var(--green)", strokeWidth: "2.5", vectorEffect: "non-scaling-stroke" }), pts.map((p, i) => /* @__PURE__ */ React6.createElement("circle", { key: i, cx: X6(xs[i]), cy: Y(p.peso), r: "3.5", fill: "var(--green)" }))), /* @__PURE__ */ React6.createElement(PesagensDoDono, { pontos: pts }));
}
function Manejos({ dados, ids: ids4, brinco }) {
  const ms = manejosDoAnimal(dados, ids4, brinco);
  return /* @__PURE__ */ React6.createElement(Card, { titulo: "Sanidade e manejos", n: ms.length }, !ms.length ? /* @__PURE__ */ React6.createElement(Vazio, null, "Nenhum manejo registrado para este animal.") : ms.slice(0, 10).map((m) => /* @__PURE__ */ React6.createElement("div", { className: "fx-row", key: m.id }, /* @__PURE__ */ React6.createElement("span", { className: "d" }, br(m.data)), /* @__PURE__ */ React6.createElement("span", null, m.titulo, m.aplic && /* @__PURE__ */ React6.createElement("small", null, m.aplic), m.nota && /* @__PURE__ */ React6.createElement("small", { style: { color: "var(--amber)" } }, "Obs.: ", m.nota)), /* @__PURE__ */ React6.createElement("span", null, m.lote ? /* @__PURE__ */ React6.createElement(Pill, { t: m.lote }) : null))));
}
function Linha({ itens: itens2 }) {
  const l = itens2.filter((x) => x.data).sort((a, b) => b.data.localeCompare(a.data));
  if (!l.length) return null;
  return /* @__PURE__ */ React6.createElement(Card, { titulo: "Linha do tempo", n: l.length, full: true }, /* @__PURE__ */ React6.createElement("div", { className: "fx-tl" }, l.slice(0, 50).map((x, i) => /* @__PURE__ */ React6.createElement("div", { className: "ev", key: i, style: { "--c": `var(--${x.c || "mut"})` } }, /* @__PURE__ */ React6.createElement("small", null, br(x.data)), x.t, x.s ? /* @__PURE__ */ React6.createElement("span", null, " \xB7 ", x.s) : null))));
}
function NoCurral({ ix, k }) {
  const v = vistoNoCurral(ix, k);
  const r = v.rodada;
  if (v.naRodada) return /* @__PURE__ */ React6.createElement("div", { className: "fx-alerta ok", "data-testid": "no-curral" }, "Passou no curral em ", br(v.naRodada.data), " \xB7 ", v.naRodada.fonte, " (", r.nome, " da confer\xEAncia)");
  return /* @__PURE__ */ React6.createElement("div", { className: "fx-alerta", "data-testid": "no-curral" }, "Ainda n\xE3o passou no curral na ", r.nome.toLowerCase(), " da confer\xEAncia (desde ", br(r.inicio), "). ", v.ultimo ? `\xDAltima vez: ${br(v.ultimo.data)} \xB7 ${v.ultimo.fonte}.` : "Nenhum manejo, toque ou pesagem registrado.");
}
function Cabecalho({ tipo, brinco, pills, linha, grande = true }) {
  return /* @__PURE__ */ React6.createElement("div", { className: "fx-head" }, /* @__PURE__ */ React6.createElement("div", { className: "tipo" }, tipo), /* @__PURE__ */ React6.createElement("div", { className: "brinco", style: grande ? void 0 : { fontSize: 34 } }, brinco), /* @__PURE__ */ React6.createElement("div", { className: "pills" }, pills), linha && /* @__PURE__ */ React6.createElement("div", { className: "linha" }, linha));
}
function SociedadeDoAnimal({ ix, matrizId, criaId }) {
  const ls = sociedadesDoAnimal(ix.dados, { matrizId, criaId });
  if (!ls.length) return null;
  return ls.map((x) => /* @__PURE__ */ React6.createElement("div", { key: x.id, className: `fx-alerta${x.situacao === SIT_COM_SOCIO ? "" : " ok"}`, "data-testid": "ficha-sociedade" }, x.situacao === SIT_COM_SOCIO ? `Em sociedade com ${x.socio} desde ${br(x.dataSaida)}: saiu com ${x.pesoSaida ? `${x.pesoSaida} kg` : "peso n\xE3o informado"}. N\xE3o est\xE1 na fazenda.` : `Esteve em sociedade com ${x.socio} (saiu em ${br(x.dataSaida)} com ${x.pesoSaida ? `${x.pesoSaida} kg` : "peso n\xE3o informado"}): ${x.situacao.toLowerCase()} em ${br(x.dataFim)}${x.pesoFinal ? `, ${x.pesoFinal} kg, rendimento de ${x.ganho} kg` : ""}.`));
}
function FichaMatriz({ ix, m }) {
  const r = reproducaoDaMatriz(ix, m);
  const info = infoAnimalVenda(ix.dados, m.brinco, ix.hoje, ix.crias);
  const evs2 = eventosDoAnimal(ix.dados, [m.id], m.brinco);
  const ult = r.diags[0];
  const cria = r.cria;
  const tl = [
    ...r.nasc ? [{ data: r.nasc, t: "Nasceu", s: cria ? `m\xE3e ${cria.maeBrinco || "?"}` : "", c: "blue" }] : [],
    ...r.ps.map((p) => ({ data: p.data, t: `Pariu ${p.brincoBezerro || "s/ n\xBA"}`, s: p.sexo, c: "green" })),
    ...r.iatfs.map((e) => ({ data: e.data, t: e.tipoServico || "IATF", s: nomeTouroEvento(e, ix.dados.touros), c: "blue" })),
    ...r.diags.map((e) => ({ data: e.data, t: `Toque: ${e.resultado}`, s: [e.dg ? `${e.dg} dias` : "", e.veterinario].filter(Boolean).join(" \xB7 "), c: e.resultado === "Prenhe" ? "green" : e.resultado === "Vazia" ? "amber" : "late" })),
    ...manejosDoAnimal(ix.dados, [m.id], m.brinco).map((x) => ({ data: x.data, t: x.titulo, s: x.lote, c: /indu/i.test(x.titulo) ? "amber" : "mut" })),
    ...evs2.filter((e) => e.tipo === "pesagem").map((e) => ({ data: e.data, t: `Pesagem ${e.peso} kg`, c: "mut" })),
    ...evs2.filter((e) => e.tipo === "morte").map((e) => ({ data: e.data, t: "Morte", s: e.causa, c: "late" })),
    ...evs2.filter((e) => e.tipo === "descarte").map((e) => ({ data: e.data, t: "Descarte", s: e.motivo, c: "late" })),
    ...m.status === "Vendida" && m.dataBaixa ? [{ data: m.dataBaixa, t: "Vendida", c: "mut" }] : []
  ];
  return /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(
    Cabecalho,
    {
      tipo: `${m.categoria || "Matriz"}${m.raca ? ` \xB7 ${m.raca}` : ""}`,
      brinco: m.brinco,
      pills: /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(Pill, { t: m.status, cor: corStatus(m.status) }), m.lote && /* @__PURE__ */ React6.createElement(Pill, { t: m.lote }), r.ps.length > 0 && /* @__PURE__ */ React6.createElement(Pill, { t: `${r.ps.length} parto${r.ps.length > 1 ? "s" : ""}`, cor: "blue" }), m.destino && /* @__PURE__ */ React6.createElement(Pill, { t: `recria: ${m.destino}`, cor: "amber" })),
      linha: r.nasc ? `Nascida em ${br(r.nasc)} \xB7 ${idadeCurta(r.nasc, ix.hoje)}` : "Nascimento n\xE3o informado"
    }
  ), /* @__PURE__ */ React6.createElement(EditorCadastro, { key: `m:${m.id}`, k: `m:${m.id}` }), /* @__PURE__ */ React6.createElement(SociedadeDoAnimal, { ix, matrizId: m.id, criaId: (ix.criaDaMatriz.get(m.id) || {}).id || "" }), m.status === "Vendida" && /* @__PURE__ */ React6.createElement(ReativarAnimal, { key: `r:${m.id}`, ix, tipo: "m", id: m.id }), r.alertas.map((a, i) => /* @__PURE__ */ React6.createElement("div", { key: i, className: `fx-alerta${a.ruim ? " ruim" : ""}` }, a.t)), m.status !== "Vendida" && m.status !== "Morta" && /* @__PURE__ */ React6.createElement(NoCurral, { ix, k: `m:${m.id}` }), /* @__PURE__ */ React6.createElement("div", { className: "fx-grid" }, /* @__PURE__ */ React6.createElement(Card, { titulo: "Identifica\xE7\xE3o" }, /* @__PURE__ */ React6.createElement(Dl, { itens: [
    ["Nascimento", br(r.nasc)],
    ["Idade", idadeCurta(r.nasc, ix.hoje) || "\u2014"],
    ["Ra\xE7a", m.raca || cria && racaDoHistorico(cria.nasc) || "\u2014"],
    ["M\xE3e", cria && cria.matrizId ? /* @__PURE__ */ React6.createElement(Link, { k: `m:${cria.matrizId}` }, cria.maeBrinco) : cria && cria.maeBrinco || "\u2014"],
    ["Pai / origem", cria && cria.origem ? cria.origem.rotulo : "\u2014"],
    ["Lote", m.lote || "\u2014"],
    ["Partos antes de entrar", m.partosAnteriores || 0],
    (m.status === "Vendida" || m.status === "Morta") && ["Baixa", `${br(m.dataBaixa)} ${m.motivoBaixa || ""}`]
  ] })), /* @__PURE__ */ React6.createElement(Card, { titulo: "Reprodu\xE7\xE3o agora" }, /* @__PURE__ */ React6.createElement("div", { className: "fx-dest" }, /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("small", null, "\xDAltimo toque"), /* @__PURE__ */ React6.createElement("b", null, ult ? ult.resultado : "\u2014"), /* @__PURE__ */ React6.createElement("small", null, ult ? `${br(ult.data)}${ult.dg ? ` \xB7 ${ult.dg} d` : ""}` : "")), /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("small", null, "Previs\xE3o de parto"), /* @__PURE__ */ React6.createElement("b", null, r.prev && r.prev.data ? br(r.prev.data) : "\u2014"), /* @__PURE__ */ React6.createElement("small", null, r.prev ? `pelo ${r.prev.origem}` : ""))), /* @__PURE__ */ React6.createElement(Dl, { itens: [
    ["\xDAltima IATF", r.iatfs[0] ? `${br(r.iatfs[0].data)}${r.touroIatf ? ` \xB7 ${r.touroIatf}` : ""}` : "\u2014"],
    ["\xDAltimo parto", r.ps[0] ? br(r.ps[0].data) : "\u2014"],
    ["Intervalo entre partos", r.ipp ? `${Math.round(r.ipp / 30.4)} meses (${r.ipp} d)` : "\u2014"]
  ] })), m.categoria === "Novilha" && /* @__PURE__ */ React6.createElement(Card, { titulo: "Indu\xE7\xE3o", n: r.inds.length ? "induzida" : "n\xE3o induzida", full: true }, !r.inds.length ? /* @__PURE__ */ React6.createElement(Vazio, null, "Nenhuma indu\xE7\xE3o registrada. Fa\xE7a em Manejo > Indu\xE7\xE3o.") : r.inds.map((x) => /* @__PURE__ */ React6.createElement("div", { className: "fx-row", key: x.id }, /* @__PURE__ */ React6.createElement("span", { className: "d" }, br(x.data)), /* @__PURE__ */ React6.createElement("span", null, x.etapa, x.produtos.length > 0 && /* @__PURE__ */ React6.createElement("small", null, x.produtos.join(" + "))), /* @__PURE__ */ React6.createElement("span", null, x.res ? /* @__PURE__ */ React6.createElement(Pill, { t: x.res, cor: x.res === "Ciclando" ? "green" : "late" }) : null)))), /* @__PURE__ */ React6.createElement(Card, { titulo: "Partos e crias", n: r.ps.length, full: true }, !r.ps.length ? /* @__PURE__ */ React6.createElement(Vazio, null, "Nenhum parto registrado.") : r.ps.map((p) => {
    const c = ix.criaPorId.get(p.id);
    return /* @__PURE__ */ React6.createElement("div", { className: "fx-row", key: p.id }, /* @__PURE__ */ React6.createElement("span", { className: "d" }, br(p.data)), /* @__PURE__ */ React6.createElement("span", null, c ? /* @__PURE__ */ React6.createElement(Link, { k: chaveDaCria(c) }, c.brinco || "s/ n\xBA") : p.brincoBezerro || "s/ n\xBA", " \xB7 ", p.sexo || "?", c && c.origem && /* @__PURE__ */ React6.createElement("small", null, c.origem.rotulo)), /* @__PURE__ */ React6.createElement("span", null, c ? /* @__PURE__ */ React6.createElement(Pill, { t: rotuloSit(c), cor: corSituacao(c.situacao) }) : p.resultadoParto === "Natimorto" ? /* @__PURE__ */ React6.createElement(Pill, { t: "Natimorto", cor: "late" }) : null));
  })), /* @__PURE__ */ React6.createElement(Peso, { pontos: info.pontos }), /* @__PURE__ */ React6.createElement(Manejos, { dados: ix.dados, ids: [m.id], brinco: m.brinco }), /* @__PURE__ */ React6.createElement(Linha, { itens: tl })));
}
function AlterarSituacao({ ix, c }) {
  const { ownerMode, alterarSituacao } = useFicha();
  const [aberto, setAberto] = useState6(false);
  const [esc, setEsc] = useState6("");
  const [data, setData] = useState6(ix.hoje);
  const [lote, setLote] = useState6("");
  const [cat, setCat] = useState6("Boi");
  const [msg, setMsg] = useState6("");
  if (!ownerMode || !alterarSituacao) return null;
  const opcoes2 = ESCOLHAS_SITUACAO.filter((e2) => !(e2.soFemea && c.sexo !== "F\xEAmea") && !(e2.soMacho && c.sexo === "F\xEAmea") && e2.id !== c.situacao);
  const e = ESCOLHAS_SITUACAO.find((x) => x.id === esc);
  function gravar() {
    const p = planoSituacaoCria(ix, c.id, esc, { data, lote, categoria: cat });
    if (p.erro) {
      setMsg(p.erro);
      return;
    }
    setMsg(alterarSituacao(p) || p.resumo);
    setAberto(false);
    setEsc("");
  }
  if (!aberto) return /* @__PURE__ */ React6.createElement("div", { style: { margin: "0 0 12px" } }, /* @__PURE__ */ React6.createElement("button", { className: "btn sm quiet", onClick: () => {
    setAberto(true);
    setMsg("");
  }, "data-testid": "alterar-situacao" }, "Alterar situa\xE7\xE3o (dono)"), msg && /* @__PURE__ */ React6.createElement("span", { className: "sub", style: { marginLeft: 8, color: "var(--green)" }, "data-testid": "alterar-situacao-msg" }, msg));
  return /* @__PURE__ */ React6.createElement("div", { className: "fx-card", style: { marginBottom: 12, background: "var(--s2)" }, "data-testid": "alterar-situacao-painel" }, /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Hoje: ", /* @__PURE__ */ React6.createElement("b", null, rotuloSit(c)), ". Escolha a situa\xE7\xE3o certa. Fica registrado no nascimento que foi o dono quem alterou."), /* @__PURE__ */ React6.createElement("div", { className: "fx-chips" }, opcoes2.map((x) => /* @__PURE__ */ React6.createElement("button", { key: x.id, className: `fx-cp${esc === x.id ? " on" : ""}`, "aria-pressed": esc === x.id, onClick: () => {
    setEsc(x.id);
    setMsg("");
  } }, x.nome))), e && e.data && /* @__PURE__ */ React6.createElement("label", { className: "sub" }, "Data ", /* @__PURE__ */ React6.createElement("input", { type: "date", className: "fx-cp", value: data, onChange: (ev) => setData(ev.target.value), "aria-label": "Data da situa\xE7\xE3o" })), e && (esc === "novilha" || esc === "touro" || esc === "boi") && /* @__PURE__ */ React6.createElement("label", { className: "sub", style: { marginLeft: 8 } }, "Lote ", /* @__PURE__ */ React6.createElement("input", { className: "fx-cp", value: lote, onChange: (ev) => setLote(ev.target.value), placeholder: esc === "novilha" ? "NOVILHAS" : "ex.: Touro", "aria-label": "Lote" })), esc === "boi" && /* @__PURE__ */ React6.createElement("label", { className: "sub", style: { marginLeft: 8 } }, "Tipo ", /* @__PURE__ */ React6.createElement("select", { className: "fx-cp", value: cat, onChange: (ev) => setCat(ev.target.value), "aria-label": "Tipo de boi" }, ["Boi", "Garrote", "Rufi\xE3o", "Outro"].map((x) => /* @__PURE__ */ React6.createElement("option", { key: x }, x)))), esc === "touro" && /* @__PURE__ */ React6.createElement("p", { className: "sub" }, "Entra em Rebanho > Touros como touro vivo. Os dados de touro (androl\xF3gico etc.) voc\xEA completa por l\xE1."), /* @__PURE__ */ React6.createElement("div", { style: { display: "flex", gap: 8, marginTop: 8 } }, /* @__PURE__ */ React6.createElement("button", { className: "btn sm", disabled: !esc, onClick: gravar, "data-testid": "alterar-situacao-gravar" }, "Gravar"), /* @__PURE__ */ React6.createElement("button", { className: "btn sm quiet", onClick: () => {
    setAberto(false);
    setMsg("");
  } }, "Cancelar")), msg && /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { color: "var(--late)" } }, msg));
}
function ReativarAnimal({ ix, tipo, id }) {
  const { ownerMode, reativar } = useFicha();
  const [aberto, setAberto] = useState6(false);
  const [status, setStatus] = useState6("Vazia");
  const [repetido, setRepetido] = useState6(false);
  const [msg, setMsg] = useState6({ t: "", ok: false });
  if (!ownerMode || !reativar) return null;
  function gravar(forcar) {
    const p = planoReativar(ix, tipo, id, { status, permitirRepetido: !!forcar });
    if (p.erro) {
      setRepetido(!!p.repetido);
      setMsg({ t: p.erro, ok: false });
      return;
    }
    setMsg({ t: reativar(p) || p.resumo, ok: true });
    setAberto(false);
    setRepetido(false);
  }
  if (!aberto) return /* @__PURE__ */ React6.createElement("div", { style: { margin: "0 0 12px" } }, /* @__PURE__ */ React6.createElement("button", { className: "btn sm quiet", onClick: () => {
    setAberto(true);
    setMsg({ t: "", ok: false });
  }, "data-testid": "reativar-abrir" }, "Reativar animal (dono)"), msg.t && /* @__PURE__ */ React6.createElement("span", { className: "sub", style: { marginLeft: 8, color: msg.ok ? "var(--green)" : "var(--late)" }, "data-testid": "reativar-msg" }, msg.t));
  return /* @__PURE__ */ React6.createElement("div", { className: "fx-card", style: { marginBottom: 12, background: "var(--s2)" }, "data-testid": "reativar-painel" }, /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Tira a baixa por venda e solta a liga\xE7\xE3o deste brinco com a venda. A linha da venda continua nas vendas, com o peso e o valor."), tipo === "m" && /* @__PURE__ */ React6.createElement("label", { className: "sub" }, "Volta como ", /* @__PURE__ */ React6.createElement("select", { className: "fx-cp", value: status, onChange: (e) => setStatus(e.target.value), "aria-label": "Status ao reativar" }, STATUS_REATIVAR.map((x) => /* @__PURE__ */ React6.createElement("option", { key: x }, x)))), /* @__PURE__ */ React6.createElement("div", { style: { display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React6.createElement("button", { className: "btn sm", onClick: () => gravar(false), "data-testid": "reativar-gravar" }, "Reativar"), repetido && /* @__PURE__ */ React6.createElement("button", { className: "btn sm", onClick: () => gravar(true), "data-testid": "reativar-mesmo-assim" }, "Reativar mesmo assim"), /* @__PURE__ */ React6.createElement("button", { className: "btn sm quiet", onClick: () => {
    setAberto(false);
    setRepetido(false);
    setMsg({ t: "", ok: false });
  } }, "Cancelar")), msg.t && !msg.ok && /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { color: "var(--late)" }, "data-testid": "reativar-erro" }, msg.t));
}
function FichaCria({ ix, c }) {
  const n = c.nasc;
  const irmaos = c.matrizId ? (ix.partos.get(c.matrizId) || []).filter((p) => p.id !== c.id) : [];
  const evs2 = eventosDoAnimal(ix.dados, [c.id], c.brinco);
  const tl = [
    { data: c.nascData, t: "Nasceu", s: `m\xE3e ${c.maeBrinco || "?"}`, c: "blue" },
    ...c.pontos.filter((p) => p.fonte !== "Nascimento").map((p) => ({ data: p.data, t: `${p.fonte || "Pesagem"} ${p.peso} kg`, c: "mut" })),
    ...c.desmamaData ? [{ data: c.desmamaData, t: "Desmama", c: "green" }] : [],
    ...c.situacao === "vendido" && c.vendaData ? [{ data: c.vendaData, t: "Vendido", c: "mut" }] : [],
    ...c.mortoData ? [{ data: c.mortoData, t: "Morte", s: c.causaMorte, c: "late" }] : [],
    ...evs2.filter((e) => e.tipo === "manejo").map((e) => ({ data: e.data, t: e.descricao || e.etapa || "Manejo", s: e.lote, c: "mut" }))
  ];
  const raca = racaDoHistorico(n);
  return /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(
    Cabecalho,
    {
      tipo: `${categoriaCria(c)}${raca ? ` \xB7 ${raca}` : ""}`,
      brinco: c.brinco || "s/ n\xBA",
      pills: /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(Pill, { t: rotuloSit(c), cor: corSituacao(c.situacao) }), /* @__PURE__ */ React6.createElement(Pill, { t: c.sexo || "sexo?", cor: c.sexo === "F\xEAmea" ? "amber" : "blue" }), c.orfa && /* @__PURE__ */ React6.createElement(Pill, { t: "\xD3rf\xE3", cor: "late" }), c.historico && /* @__PURE__ */ React6.createElement(Pill, { t: "Hist\xF3rico" })),
      linha: `Nasceu em ${br(c.nascData)} \xB7 ${idadeTexto(c.nascData, ix.hoje)}`
    }
  ), /* @__PURE__ */ React6.createElement(EditorCadastro, { key: `c:${c.id}`, k: `c:${c.id}` }), /* @__PURE__ */ React6.createElement(SociedadeDoAnimal, { ix, matrizId: c.novilha ? c.novilha.id : "", criaId: c.id }), c.situacao === "confirmar" && /* @__PURE__ */ React6.createElement("div", { className: "fx-alerta" }, "Situa\xE7\xE3o a confirmar: n\xE3o se sabe se virou novilha, foi apartada, vendida ou est\xE1 a meia."), c.situacaoDono && /* @__PURE__ */ React6.createElement("div", { className: "fx-alerta ok" }, "Situa\xE7\xE3o definida pelo dono", c.situacaoDono.data ? ` (${br(c.situacaoDono.data)})` : "", "."), /* @__PURE__ */ React6.createElement(AlterarSituacao, { ix, c }), c.situacao === "vendido" && !c.novilha && /* @__PURE__ */ React6.createElement(ReativarAnimal, { key: `r:${c.id}`, ix, tipo: "c", id: c.id }), c.orfa && /* @__PURE__ */ React6.createElement("div", { className: "fx-alerta ruim" }, "A m\xE3e morreu: cria \xF3rf\xE3, mamando."), (c.situacao === "mamando" || c.situacao === "desmamado" || c.situacao === "confirmar") && /* @__PURE__ */ React6.createElement(NoCurral, { ix, k: `c:${c.id}` }), /* @__PURE__ */ React6.createElement("div", { className: "fx-grid" }, /* @__PURE__ */ React6.createElement(Card, { titulo: "Identifica\xE7\xE3o" }, /* @__PURE__ */ React6.createElement(Dl, { itens: [
    ["Nascimento", br(c.nascData)],
    ["Idade", idadeTexto(c.nascData, ix.hoje) || "\u2014"],
    ["Sexo", c.sexo || "\u2014"],
    ["M\xE3e", c.matrizId ? /* @__PURE__ */ React6.createElement(Link, { k: `m:${c.matrizId}` }, c.maeBrinco) : /* @__PURE__ */ React6.createElement(React6.Fragment, null, c.maeBrinco || "\u2014", c.maeFora ? /* @__PURE__ */ React6.createElement("span", { className: "mut" }, " (fora do cadastro)") : null)],
    ["Pai / origem", c.origem ? c.origem.rotulo : "\u2014"],
    ["Tipo de parto", n.tipoParto || "\u2014"],
    ["Peso ao nascer", n.pesoNascer ? `${n.pesoNascer} kg` : "\u2014"],
    ["Pelagem", n.pelagem || "\u2014"],
    ["Registro", c.historico ? "Planilha antiga" : "Lan\xE7ado no app"]
  ] })), /* @__PURE__ */ React6.createElement(Card, { titulo: "Situa\xE7\xE3o" }, /* @__PURE__ */ React6.createElement(Dl, { itens: [
    ["Agora", rotuloSit(c)],
    ["Desmama", br(c.desmamaData)],
    ["Venda", c.situacao === "vendido" ? br(c.vendaData) : "\u2014"],
    ["Morte", c.situacao === "morto" ? `${br(c.mortoData)}${c.causaMorte ? ` \xB7 ${c.causaMorte}` : ""}` : "\u2014"]
  ] }), n.observacoes && /* @__PURE__ */ React6.createElement("p", { className: "fx-obs" }, n.observacoes)), /* @__PURE__ */ React6.createElement(Peso, { pontos: c.pontos.filter((p) => p.fonte !== "Nascimento" || p.peso), gmd: c.gmd }), /* @__PURE__ */ React6.createElement(Card, { titulo: "Irm\xE3os (mesma m\xE3e)", n: irmaos.length }, !irmaos.length ? /* @__PURE__ */ React6.createElement(Vazio, null, "Nenhum outro parto da m\xE3e registrado.") : irmaos.map((p) => {
    const x = ix.criaPorId.get(p.id);
    return /* @__PURE__ */ React6.createElement("div", { className: "fx-row", key: p.id }, /* @__PURE__ */ React6.createElement("span", { className: "d" }, br(p.data)), /* @__PURE__ */ React6.createElement("span", null, x ? /* @__PURE__ */ React6.createElement(Link, { k: chaveDaCria(x) }, x.brinco || "s/ n\xBA") : p.brincoBezerro || "s/ n\xBA", " \xB7 ", p.sexo || ""), /* @__PURE__ */ React6.createElement("span", null, x ? /* @__PURE__ */ React6.createElement(Pill, { t: rotuloSit(x), cor: corSituacao(x.situacao) }) : null));
  })), /* @__PURE__ */ React6.createElement(Manejos, { dados: ix.dados, ids: [c.id], brinco: c.brinco }), /* @__PURE__ */ React6.createElement(Linha, { itens: tl })));
}
function FichaTouro({ ix, t }) {
  const filhos = ix.crias.filter((c) => c.origem && c.origem.pai && String(c.origem.pai).toUpperCase().includes(String(t.nome || "").toUpperCase()));
  const M = filhos.filter((c) => c.sexo === "Macho").length;
  return /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(
    Cabecalho,
    {
      tipo: `${t.tipo || "Touro / s\xEAmen"}${t.raca ? ` \xB7 ${t.raca}` : ""}`,
      brinco: t.nome,
      grande: false,
      pills: /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(Pill, { t: t.tipo === "Touro vivo" ? "Touro vivo" : "S\xEAmen", cor: "blue" }), t.situacao && /* @__PURE__ */ React6.createElement(Pill, { t: t.situacao }))
    }
  ), t.tipo === "Touro vivo" && /* @__PURE__ */ React6.createElement(EditorCadastro, { key: `t:${t.id}`, k: `t:${t.id}` }), /* @__PURE__ */ React6.createElement("div", { className: "fx-grid" }, /* @__PURE__ */ React6.createElement(Card, { titulo: "Dados" }, /* @__PURE__ */ React6.createElement(Dl, { itens: [["Ra\xE7a", t.raca || "\u2014"], t.tipo !== "Touro vivo" && ["Doses", t.doses ?? "\u2014"], ["Fornecedor", t.fornecedor || t.vendedor || "\u2014"], t.brinco && ["Brinco", t.brinco], t.lote && ["Lote", t.lote]] }), t.observacoes && /* @__PURE__ */ React6.createElement("p", { className: "fx-obs" }, t.observacoes)), /* @__PURE__ */ React6.createElement(Card, { titulo: "Filhos registrados", n: filhos.length }, /* @__PURE__ */ React6.createElement("div", { className: "fx-dest" }, /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("small", null, "Machos"), /* @__PURE__ */ React6.createElement("b", null, M)), /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("small", null, "F\xEAmeas"), /* @__PURE__ */ React6.createElement("b", null, filhos.length - M))), filhos.slice(0, 15).map((c) => /* @__PURE__ */ React6.createElement("div", { className: "fx-row", key: c.id }, /* @__PURE__ */ React6.createElement("span", { className: "d" }, br(c.nascData)), /* @__PURE__ */ React6.createElement("span", null, /* @__PURE__ */ React6.createElement(Link, { k: chaveDaCria(c) }, c.brinco || "s/ n\xBA"), " \xB7 m\xE3e ", c.maeBrinco || "?"), /* @__PURE__ */ React6.createElement("span", null, /* @__PURE__ */ React6.createElement(Pill, { t: rotuloSit(c), cor: corSituacao(c.situacao) })))))));
}
function FichaBoi({ ix, t }) {
  const pts = pesagensBoi(ix.dados, t);
  const ativo = boiAtivo(t);
  const evs2 = (ix.dados.eventos || []).filter((e) => e.tipo === "manejo" && String(e.presentes || "").split(",").includes(t.id));
  return /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(
    Cabecalho,
    {
      tipo: `${categoriaBoi(t)}${t.raca ? ` \xB7 ${t.raca}` : ""}`,
      brinco: t.brinco || t.nome,
      pills: /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(Pill, { t: ativo ? "Na fazenda" : "Saiu", cor: ativo ? "green" : "gray" }), t.lote && /* @__PURE__ */ React6.createElement(Pill, { t: t.lote })),
      linha: t.dataNascimento ? `Nascido em ${br(t.dataNascimento)} \xB7 ${idadeCurta(t.dataNascimento, ix.hoje)}` : t.dataCompra ? `Entrou em ${br(t.dataCompra)}` : ""
    }
  ), /* @__PURE__ */ React6.createElement(EditorCadastro, { key: `t:${t.id}`, k: `t:${t.id}` }), ativo && /* @__PURE__ */ React6.createElement(NoCurral, { ix, k: `t:${t.id}` }), /* @__PURE__ */ React6.createElement("div", { className: "fx-grid" }, /* @__PURE__ */ React6.createElement(Card, { titulo: "Identifica\xE7\xE3o" }, /* @__PURE__ */ React6.createElement(Dl, { itens: [
    ["Nome / apelido", t.nome && t.nome !== t.brinco ? t.nome : "\u2014"],
    ["Ra\xE7a", t.raca || "\u2014"],
    ["Origem", t.origem || "\u2014"],
    ["Entrada", br(t.dataCompra)],
    ["Peso de entrada", t.pesoAtual ? `${t.pesoAtual} kg` : "\u2014"],
    ["Vendedor", t.vendedor || "\u2014"],
    ["Lote", t.lote || "\u2014"],
    !ativo && ["Sa\xEDda", `${br(t.dataSaida)} ${t.motivoSaida || ""}`]
  ] }), t.observacoes && /* @__PURE__ */ React6.createElement("p", { className: "fx-obs" }, t.observacoes)), /* @__PURE__ */ React6.createElement(Peso, { pontos: pts }), /* @__PURE__ */ React6.createElement(Card, { titulo: "Manejos", n: evs2.length }, !evs2.length ? /* @__PURE__ */ React6.createElement(Vazio, null, "Nenhum manejo registrado.") : evs2.map((e) => /* @__PURE__ */ React6.createElement("div", { className: "fx-row", key: e.id }, /* @__PURE__ */ React6.createElement("span", { className: "d" }, br(e.data)), /* @__PURE__ */ React6.createElement("span", null, e.descricao || e.etapa), /* @__PURE__ */ React6.createElement("span", null))))));
}
function FichaProvider({ dados, hoje, ownerMode, children, onEditarPesagem, onExcluirPesagem, onExcluirAnimal, onEditarMatriz, onEditarBoi, onAlterarSituacao, onReativar, onSalvarMatriz, onCorrigirNascimento, onSalvarTouro }) {
  const ix = useMemo6(() => indiceRebanho(dados, hoje), [dados, hoje]);
  const [pilha, setPilha] = useState6([]);
  const [busca, setBusca] = useState6(null);
  const caixa = useRef3(null);
  const valor = useMemo6(() => ({
    ix,
    ownerMode,
    editarPesagem: onEditarPesagem,
    excluirPesagem: onExcluirPesagem,
    excluirAnimal: onExcluirAnimal,
    alterarSituacao: onAlterarSituacao,
    reativar: onReativar,
    salvarMatriz: onSalvarMatriz,
    corrigirNascimento: onCorrigirNascimento,
    salvarTouro: onSalvarTouro,
    abrir: (k2) => {
      setBusca(null);
      setPilha((p) => [...p, k2]);
      setTimeout(() => caixa.current && caixa.current.scrollTo(0, 0), 0);
    },
    buscar: (q) => {
      setPilha([]);
      setBusca(q || "");
    }
  }), [ix, ownerMode, onEditarPesagem, onExcluirPesagem, onExcluirAnimal, onAlterarSituacao, onReativar, onSalvarMatriz, onCorrigirNascimento, onSalvarTouro]);
  const aberto = pilha.length > 0 || busca !== null;
  useEffect3(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    const k2 = (e) => {
      if (e.key === "Escape" && !document.querySelector(".ov")) {
        if (pilha.length) setPilha((p) => p.slice(0, -1));
        else setBusca(null);
      }
    };
    window.addEventListener("keydown", k2);
    return () => window.removeEventListener("keydown", k2);
  }, [aberto, pilha.length]);
  const k = pilha[pilha.length - 1];
  let corpo = null;
  let editar = null;
  if (k) {
    const id = k.slice(2);
    if (k[0] === "m") {
      const m = ix.matPorId.get(id);
      corpo = m ? /* @__PURE__ */ React6.createElement(FichaMatriz, { ix, m }) : /* @__PURE__ */ React6.createElement(Vazio, null, "Animal n\xE3o encontrado.");
      if (m && ownerMode && !onSalvarMatriz) editar = () => onEditarMatriz(m);
    } else if (k[0] === "c") {
      const c = ix.criaPorId.get(id);
      corpo = c ? /* @__PURE__ */ React6.createElement(FichaCria, { ix, c }) : /* @__PURE__ */ React6.createElement(Vazio, null, "Animal n\xE3o encontrado.");
    } else {
      const t = (dados.touros || []).find((x) => x.id === id);
      corpo = !t ? /* @__PURE__ */ React6.createElement(Vazio, null, "Animal n\xE3o encontrado.") : ehBoi(t) ? /* @__PURE__ */ React6.createElement(FichaBoi, { ix, t }) : /* @__PURE__ */ React6.createElement(FichaTouro, { ix, t });
      if (t && ehBoi(t) && ownerMode) editar = () => onEditarBoi(t);
    }
  }
  return /* @__PURE__ */ React6.createElement(Ctx.Provider, { value: valor }, children, aberto && /* @__PURE__ */ React6.createElement("div", { className: "fx-sobre", ref: caixa, role: "dialog", "aria-modal": "true", "aria-label": k ? "Ficha do animal" : "Buscar animal" }, /* @__PURE__ */ React6.createElement("div", { className: "fx-barra" }, k ? /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("button", { className: "chip lock", onClick: () => setPilha((p) => p.slice(0, -1)), "aria-label": "Voltar" }, /* @__PURE__ */ React6.createElement(ChevronLeft, { size: 18 })), /* @__PURE__ */ React6.createElement("b", { className: "fx-tit" }, "Ficha do animal"), /* @__PURE__ */ React6.createElement("button", { className: "chip lock", onClick: () => valor.buscar(""), "aria-label": "Buscar outro animal" }, /* @__PURE__ */ React6.createElement(Search2, { size: 17 }))) : /* @__PURE__ */ React6.createElement("label", { className: "fx-busca" }, /* @__PURE__ */ React6.createElement(Search2, { size: 19 }), /* @__PURE__ */ React6.createElement(
    "input",
    {
      autoFocus: true,
      inputMode: "numeric",
      autoComplete: "off",
      placeholder: "Brinco do animal ou nome do touro",
      "aria-label": "Brinco do animal",
      value: busca || "",
      onChange: (e) => setBusca(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          const r = buscarAnimais2(ix, busca);
          const ex = r.filter((x) => x.grupo === "exato");
          if (ex.length === 1) valor.abrir(ex[0].k);
          else if (r.length === 1) valor.abrir(r[0].k);
        }
      }
    }
  )), /* @__PURE__ */ React6.createElement("button", { className: "chip lock", onClick: () => {
    setPilha([]);
    setBusca(null);
  }, "aria-label": "Fechar" }, /* @__PURE__ */ React6.createElement(X2, { size: 18 }))), /* @__PURE__ */ React6.createElement("div", { className: "fx-corpo" }, k ? /* @__PURE__ */ React6.createElement(React6.Fragment, null, corpo, /* @__PURE__ */ React6.createElement(ExcluirAnimal, { key: `x-${k}`, k }), editar ? /* @__PURE__ */ React6.createElement("button", { className: "btn wide", style: { marginTop: 14 }, onClick: editar }, "Alterar cadastro") : ownerMode ? null : /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { marginTop: 14, display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ React6.createElement(Lock, { size: 14 }), " Todos veem a ficha. Alterar cadastro s\xF3 com a senha.")) : /* @__PURE__ */ React6.createElement(ResultadoBusca, { ix, q: busca }))));
}
function ResultadoBusca({ ix, q }) {
  const r = useMemo6(() => buscarAnimais2(ix, q), [ix, q]);
  const txt2 = String(q || "").trim();
  const nExato = r.filter((x) => x.grupo === "exato").length;
  const repetido = nExato > 1;
  const grupos = [["exato", repetido ? "N\xFAmero repetido: mais de um animal com esse brinco. Escolha qual." : "Brinco exato"], ["comeca", `Come\xE7am com ${txt2}`], ["contem", `T\xEAm ${txt2} no meio do n\xFAmero`]];
  return /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("p", { className: "sub", style: { margin: "4px 2px 12px" }, "data-testid": "busca-msg" }, !txt2 ? `Digite o brinco: vaca, novilha, cria, boi ou touro (ou o nome do touro). A partir do ${MIN_DIGITOS_BUSCA}\xBA n\xFAmero j\xE1 aparecem os parecidos.` : !r.length ? /^\d$/.test(txt2) ? "Digite mais um n\xFAmero para ver os parecidos." : "Nenhum animal com esse brinco no banco." : `${r.total > r.length ? `${r.length} de ${r.total}` : r.length} encontrado(s)${r.total > r.length ? " (digite mais n\xFAmeros para afinar)" : ""}`), grupos.map(([g, rot]) => {
    const itens2 = r.filter((x) => x.grupo === g);
    if (!itens2.length) return null;
    return /* @__PURE__ */ React6.createElement("div", { key: g, "data-testid": `busca-${g}` }, (g !== "exato" || repetido || r.length > itens2.length) && /* @__PURE__ */ React6.createElement("p", { className: "fx-gr", style: g === "exato" && repetido ? { color: "var(--amber)" } : void 0 }, rot, " ", /* @__PURE__ */ React6.createElement("b", null, itens2.length)), /* @__PURE__ */ React6.createElement("div", { className: "fx-lista", style: { marginBottom: 12 } }, itens2.map((x) => /* @__PURE__ */ React6.createElement(LinhaAnimal, { key: x.k, k: x.k }))));
  }));
}

// src/telas/Inducao.jsx
var br2 = (d) => d ? formatarDataBR(d) : "\u2014";
var PRODUTOS_ETAPA = { [ETAPAS_INDUCAO[0]]: ["Implante de progesterona"], [ETAPAS_INDUCAO[1]]: ["Cipionato de estradiol"], [ETAPAS_INDUCAO[2]]: [] };
var ids3 = (v) => String(v || "").split(",").filter(Boolean);
var Chip = ({ on, onClick, children, testid }) => /* @__PURE__ */ React7.createElement("button", { type: "button", className: `fx-cp${on ? " on" : ""}`, "aria-pressed": on, onClick, "data-testid": testid }, children);
function Inducao({ dados, hoje, ownerMode, modoTeste, onGravarLote }) {
  const { ix, abrir } = useFicha();
  const [form, setForm] = useState7(null);
  const [msg, setMsg] = useState7(null);
  const [salvando, setSalvando] = useState7(false);
  const [q, setQ] = useState7("");
  const [aviso, setAviso] = useState7("");
  const corte = configCompleta(dados.config).pesoMatriz;
  const novs = useMemo7(() => dados.matrizes.filter(noPlantel).filter((m) => m.categoria === "Novilha").map((m) => {
    const cria = ix && ix.criaDaMatriz.get(m.id);
    const nasc = m.dataNascimento || cria && cria.nascData || "";
    const inds = inducoesDe(dados, m.id);
    return { m, u: ix ? ix.ultimoPeso(m.brinco) : null, idade: nasc ? idadeMesesDias(nasc, hoje) : null, ind: inds[inds.length - 1] || null, ult: inds[0] || null };
  }), [dados, ix, hoje]);
  const naoInd = novs.filter((x) => !x.ind);
  const prontas = naoInd.filter((x) => x.u && x.u.peso >= corte);
  const historico = useMemo7(() => dados.eventos.filter(ehInducao).sort((a, b) => b.data.localeCompare(a.data) || (b.createdAt || "").localeCompare(a.createdAt || "")), [dados.eventos]);
  function nova() {
    setMsg(null);
    setForm({ data: hoje, etapa: ETAPAS_INDUCAO[0], produtos: PRODUTOS_ETAPA[ETAPAS_INDUCAO[0]], responsavel: "", observacoes: "", filtro: prontas.length ? "prontas" : "nao", marcadas: [], res: {}, ref: "" });
  }
  function mudarEtapa(etapa) {
    setForm((f) => {
      const n = { ...f, etapa, produtos: PRODUTOS_ETAPA[etapa] || [], res: {} };
      if (etapa !== ETAPAS_INDUCAO[0]) {
        const d0 = historico.find((e) => etapaDaInducao(e) === ETAPAS_INDUCAO[0]);
        if (d0) {
          n.marcadas = ids3(d0.presentes).filter((id) => novs.some((x) => x.m.id === id));
          n.filtro = "continuar";
          n.ref = d0.id;
        }
      } else {
        n.ref = "";
        if (f.filtro === "continuar") n.filtro = "nao";
      }
      return n;
    });
  }
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const marcar = (id) => setForm((f) => ({ ...f, marcadas: f.marcadas.includes(id) ? f.marcadas.filter((x) => x !== id) : [...f.marcadas, id] }));
  async function gravar() {
    const f = form;
    const aval2 = f.etapa === ETAPAS_INDUCAO[2];
    if (!f.marcadas.length) return setMsg({ tipo: "erro", t: "Marque pelo menos uma novilha." });
    if (aval2 && f.marcadas.some((id) => !f.res[id])) return setMsg({ tipo: "erro", t: "Na avalia\xE7\xE3o, marque Ciclando ou N\xE3o para cada novilha marcada." });
    const agora = (/* @__PURE__ */ new Date()).toISOString();
    const ev = {
      id: `ind-${novoId()}`,
      tipo: "manejo",
      data: f.data,
      protocoloId: "",
      etapa: `Indu\xE7\xE3o \xB7 ${f.etapa}`,
      manejoRef: f.ref || "",
      responsavel: f.responsavel || "",
      descricao: `Indu\xE7\xE3o de novilhas \xB7 ${f.etapa}`,
      aplicacoes: JSON.stringify(f.produtos.map((p) => ({ tipo: "Horm\xF4nio", produto: p }))),
      presentes: (aval2 ? f.marcadas.filter((id) => f.res[id] === "Ciclando") : f.marcadas).join(","),
      ausentes: aval2 ? f.marcadas.filter((id) => f.res[id] !== "Ciclando").join(",") : "",
      observacoes: f.observacoes || "",
      lote: "",
      foraDoLote: "",
      createdAt: agora
    };
    setSalvando(true);
    const r = await onGravarLote({ estado: { ...dados, eventos: [...dados.eventos, ev] }, eventosParaGravar: [{ tipo: "manejo", evento: ev }], matrizesParaGravar: [], tourosParaGravar: [] }, `indu\xE7\xE3o ${f.etapa}`);
    setSalvando(false);
    if (!r.ok) return setMsg({ tipo: "erro", t: r.msg });
    setForm(null);
    const cicl = aval2 ? ev.presentes.split(",").filter(Boolean).length : 0;
    setMsg({ tipo: "ok", t: `Indu\xE7\xE3o gravada: ${f.etapa}, ${f.marcadas.length} novilha(s)${aval2 ? `, ${cicl} ciclando` : ""}.${modoTeste ? " (modo teste: s\xF3 na tela)" : ""}${r.offline ? " Sem internet: vai para a planilha quando voltar." : ""}` });
  }
  if (!form) {
    return /* @__PURE__ */ React7.createElement("div", { "data-testid": "inducao" }, msg && /* @__PURE__ */ React7.createElement(Aviso, { tipo: msg.tipo === "ok" ? "ok" : void 0, onClose: () => setMsg(null) }, msg.t), /* @__PURE__ */ React7.createElement("div", { className: "fx-resumo" }, /* @__PURE__ */ React7.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React7.createElement("small", null, "Novilhas no plantel"), /* @__PURE__ */ React7.createElement("b", null, novs.length)), /* @__PURE__ */ React7.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React7.createElement("small", null, "N\xE3o induzidas"), /* @__PURE__ */ React7.createElement("b", { style: { color: "var(--amber)" } }, naoInd.length)), /* @__PURE__ */ React7.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React7.createElement("small", null, "Prontas (\u2265 ", corte, " kg)"), /* @__PURE__ */ React7.createElement("b", { style: { color: "var(--green)" } }, prontas.length), /* @__PURE__ */ React7.createElement("i", null, "n\xE3o induzidas")), /* @__PURE__ */ React7.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React7.createElement("small", null, "Induzidas"), /* @__PURE__ */ React7.createElement("b", null, novs.length - naoInd.length))), /* @__PURE__ */ React7.createElement("p", { className: "sub" }, "A indu\xE7\xE3o segue por etapas, igual a um protocolo: ", /* @__PURE__ */ React7.createElement("b", null, "D0"), " coloca o implante de progesterona, ", /* @__PURE__ */ React7.createElement("b", null, "D12"), " retira e aplica o cipionato e, na ", /* @__PURE__ */ React7.createElement("b", null, "avalia\xE7\xE3o"), ' (toque), voc\xEA marca quem est\xE1 ciclando. A novilha passa a mostrar "Induzida em" no Rebanho e na ficha.'), /* @__PURE__ */ React7.createElement("button", { className: "btn wide", onClick: nova, "data-testid": "nova-inducao" }, /* @__PURE__ */ React7.createElement(Plus3, { size: 18 }), " Nova indu\xE7\xE3o"), /* @__PURE__ */ React7.createElement("section", { className: "fx-card", style: { marginTop: 14 } }, /* @__PURE__ */ React7.createElement("h3", null, "Indu\xE7\xF5es feitas", /* @__PURE__ */ React7.createElement("span", null, historico.length)), !historico.length ? /* @__PURE__ */ React7.createElement("div", { className: "fx-vazio" }, "Nenhuma indu\xE7\xE3o registrada ainda.") : historico.map((e) => {
      const aval2 = /avalia/i.test(etapaDaInducao(e));
      const n = ids3(e.presentes).length;
      const nao = ids3(e.ausentes).length;
      let prods = [];
      try {
        prods = JSON.parse(e.aplicacoes || "[]").map((a) => a.produto).filter(Boolean);
      } catch (x) {
      }
      return /* @__PURE__ */ React7.createElement("div", { className: "fx-row", key: e.id }, /* @__PURE__ */ React7.createElement("span", { className: "d" }, br2(e.data)), /* @__PURE__ */ React7.createElement("span", null, etapaDaInducao(e), /* @__PURE__ */ React7.createElement("small", null, [prods.join(" + "), e.responsavel].filter(Boolean).join(" \xB7 "))), /* @__PURE__ */ React7.createElement("span", { className: `fx-pill p-${aval2 ? "green" : "blue"}` }, aval2 ? `${n} ciclando \xB7 ${nao} n\xE3o` : `${n} novilha(s)`));
    })));
  }
  const aval = form.etapa === ETAPAS_INDUCAO[2];
  const qq = q.trim();
  const achadas = qq ? porRelevancia(novs.filter((x) => temBrinco(x.m.brinco, qq)), qq, (x) => x.m.brinco) : [];
  function digitar(v) {
    setQ(v);
    setAviso("");
    const t = v.trim();
    if (!t) return;
    if (!novs.some((x) => temBrinco(x.m.brinco, t))) {
      const m = dados.matrizes.find((x) => String(x.brinco) === t);
      setAviso(m ? `O brinco ${t} \xE9 ${m.categoria === "Novilha" ? "novilha fora do plantel" : `${String(m.categoria || "matriz").toLowerCase()} (${m.status})`}, n\xE3o entra na indu\xE7\xE3o.` : `Nenhuma novilha com o brinco ${t}.`);
    }
  }
  function marcarDigitado() {
    const exata = achadas.find((x) => String(x.m.brinco) === qq) || (achadas.length === 1 ? achadas[0] : null);
    if (!exata) return;
    if (!form.marcadas.includes(exata.m.id)) marcar(exata.m.id);
    setAviso(`${exata.m.brinco} marcada.`);
    setQ("");
  }
  let lista5 = form.filtro === "prontas" ? prontas : form.filtro === "nao" ? naoInd : form.filtro === "continuar" ? novs.filter((x) => form.marcadas.includes(x.m.id)) : novs;
  if (qq) lista5 = achadas;
  lista5 = lista5.slice().sort((a, b) => (b.u && b.u.peso || 0) - (a.u && a.u.peso || 0) || String(a.m.brinco).localeCompare(String(b.m.brinco), "pt-BR", { numeric: true }));
  const produtos = opcoesAtuais("produtos", "");
  const pessoas = opcoesAtuais("pessoas", "");
  return /* @__PURE__ */ React7.createElement("div", { "data-testid": "inducao-form" }, /* @__PURE__ */ React7.createElement("section", { className: "fx-card", style: { marginBottom: 12 } }, /* @__PURE__ */ React7.createElement("h3", null, "Nova indu\xE7\xE3o"), /* @__PURE__ */ React7.createElement("div", { className: "fld" }, /* @__PURE__ */ React7.createElement("label", { htmlFor: "ind-data" }, "Data"), /* @__PURE__ */ React7.createElement("input", { id: "ind-data", type: "date", value: form.data, onChange: (e) => set("data", e.target.value) })), /* @__PURE__ */ React7.createElement("div", { className: "fld", role: "group", "aria-label": "Etapa" }, /* @__PURE__ */ React7.createElement("span", { className: "lbl fx-lbl" }, "Etapa"), /* @__PURE__ */ React7.createElement("div", { className: "fx-chips" }, ETAPAS_INDUCAO.map((e) => /* @__PURE__ */ React7.createElement(Chip, { key: e, on: form.etapa === e, onClick: () => mudarEtapa(e), testid: `etapa-${e}` }, e)))), /* @__PURE__ */ React7.createElement("div", { className: "fld", role: "group", "aria-label": "Produtos" }, /* @__PURE__ */ React7.createElement("span", { className: "lbl fx-lbl" }, "Produtos aplicados"), /* @__PURE__ */ React7.createElement("div", { className: "fx-chips" }, produtos.map((p) => /* @__PURE__ */ React7.createElement(Chip, { key: p, on: form.produtos.includes(p), onClick: () => set("produtos", form.produtos.includes(p) ? form.produtos.filter((x) => x !== p) : [...form.produtos, p]) }, p)))), /* @__PURE__ */ React7.createElement("div", { className: "fld" }, /* @__PURE__ */ React7.createElement("label", { htmlFor: "ind-resp" }, "Respons\xE1vel"), /* @__PURE__ */ React7.createElement("input", { id: "ind-resp", list: "ind-pessoas", value: form.responsavel, onChange: (e) => set("responsavel", e.target.value) }), /* @__PURE__ */ React7.createElement("datalist", { id: "ind-pessoas" }, pessoas.map((p) => /* @__PURE__ */ React7.createElement("option", { key: p, value: p })))), /* @__PURE__ */ React7.createElement("div", { className: "fld" }, /* @__PURE__ */ React7.createElement("label", { htmlFor: "ind-obs" }, "Observa\xE7\xE3o"), /* @__PURE__ */ React7.createElement("input", { id: "ind-obs", value: form.observacoes, onChange: (e) => set("observacoes", e.target.value) }))), /* @__PURE__ */ React7.createElement("div", { className: "fx-chips" }, form.ref && /* @__PURE__ */ React7.createElement(Chip, { on: form.filtro === "continuar", onClick: () => set("filtro", "continuar") }, "Do \xFAltimo D0"), /* @__PURE__ */ React7.createElement(Chip, { on: form.filtro === "prontas", onClick: () => set("filtro", "prontas") }, "Prontas \u2265 ", corte, " kg", /* @__PURE__ */ React7.createElement("b", null, prontas.length)), /* @__PURE__ */ React7.createElement(Chip, { on: form.filtro === "nao", onClick: () => set("filtro", "nao") }, "N\xE3o induzidas", /* @__PURE__ */ React7.createElement("b", null, naoInd.length)), /* @__PURE__ */ React7.createElement(Chip, { on: form.filtro === "todas", onClick: () => set("filtro", "todas") }, "Todas", /* @__PURE__ */ React7.createElement("b", null, novs.length))), /* @__PURE__ */ React7.createElement("label", { className: "search fx-search", style: { marginTop: 4 } }, /* @__PURE__ */ React7.createElement(Search3, null), /* @__PURE__ */ React7.createElement(
    "input",
    {
      inputMode: "numeric",
      autoComplete: "off",
      placeholder: "Digite o brinco e toque para marcar (Enter marca)",
      "aria-label": "Brinco da novilha",
      "data-testid": "ind-brinco",
      value: q,
      onChange: (e) => digitar(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          marcarDigitado();
        }
      }
    }
  )), aviso && /* @__PURE__ */ React7.createElement("p", { className: "sub", style: { margin: "0 2px 8px", color: /marcada/.test(aviso) ? "var(--green)" : "var(--amber)" }, role: "status" }, aviso), /* @__PURE__ */ React7.createElement("div", { className: "contador" }, form.marcadas.length, " marcada(s)", qq ? ` \xB7 mostrando ${achadas.length} com "${qq}"` : ""), /* @__PURE__ */ React7.createElement("div", { className: "fx-lista", style: { marginTop: 8 } }, !lista5.length && /* @__PURE__ */ React7.createElement("div", { className: "empty" }, "Nenhuma novilha com esse filtro."), lista5.map((x) => {
    const on = form.marcadas.includes(x.m.id);
    return /* @__PURE__ */ React7.createElement("div", { key: x.m.id, className: `fx-li fx-marca${on ? " on" : ""}` }, /* @__PURE__ */ React7.createElement("button", { type: "button", className: "fx-marca-bt", onClick: () => marcar(x.m.id), "aria-pressed": on, "data-testid": `ind-${x.m.brinco}` }, /* @__PURE__ */ React7.createElement("span", { className: "fx-bb" }, x.m.brinco, /* @__PURE__ */ React7.createElement("small", null, on ? "\u2713 marcada" : "Novilha")), /* @__PURE__ */ React7.createElement("span", { className: "fx-two" }, /* @__PURE__ */ React7.createElement("b", null, x.u ? `${x.u.peso} kg` : "Sem peso", x.idade ? ` \xB7 ${x.idade.meses} meses` : ""), /* @__PURE__ */ React7.createElement("span", null, x.ult ? `${x.ult.etapa} em ${br2(x.ult.data)}` : "N\xE3o induzida", " \xB7 ", x.m.lote || "sem lote"))), aval && on ? /* @__PURE__ */ React7.createElement("span", { className: "fx-res" }, ["Ciclando", "N\xE3o"].map((r) => /* @__PURE__ */ React7.createElement("button", { key: r, type: "button", className: `fx-pill p-${form.res[x.m.id] === r ? r === "Ciclando" ? "green" : "late" : "gray"}`, onClick: () => set("res", { ...form.res, [x.m.id]: r }), "data-testid": `res-${x.m.brinco}-${r}` }, r))) : /* @__PURE__ */ React7.createElement("button", { type: "button", className: "fx-pill p-gray", onClick: () => abrir(`m:${x.m.id}`), "aria-label": `Ficha da novilha ${x.m.brinco}` }, "ficha"));
  })), msg && /* @__PURE__ */ React7.createElement(Aviso, { tipo: msg.tipo === "ok" ? "ok" : void 0 }, msg.t), /* @__PURE__ */ React7.createElement("div", { style: { display: "flex", gap: 8, marginTop: 12 } }, /* @__PURE__ */ React7.createElement("button", { className: "btn", style: { flex: 1 }, onClick: gravar, disabled: salvando, "data-testid": "gravar-inducao" }, salvando ? /* @__PURE__ */ React7.createElement(Loader24, { size: 17, className: "spin" }) : /* @__PURE__ */ React7.createElement(Save4, { size: 17 }), " Gravar (", form.marcadas.length, ")"), /* @__PURE__ */ React7.createElement("button", { className: "btn quiet", onClick: () => {
    setForm(null);
    setMsg(null);
  } }, "Cancelar")));
}

// src/telas/Vacinas.jsx
import React8, { useMemo as useMemo8, useState as useState8 } from "react";
import { Syringe, FileDown as FileDown3, Loader2 as Loader25, Plus as Plus4, Trash2 as Trash24, Save as Save5 } from "lucide-react";
var NIVEL = { atrasada: "atrasada", pendente: "pendente", futura: "ok" };
function Calendario({ dados, onSalvarConfig, onFechar }) {
  const [regras, setRegras] = useState8(() => calendarioVacinas(dados.config));
  const [diasMin, setDiasMin] = useState8(String((dados.config || {}).diasMinPosParto || DIAS_MIN_POS_PARTO_PADRAO));
  const [ok, setOk] = useState8("");
  const mudar = (i, k, v) => setRegras((rs2) => rs2.map((r, j) => j === i ? { ...r, [k]: v } : r));
  function salvar2() {
    onSalvarConfig({ calendarioVacinas: JSON.stringify(regras.filter((r) => String(r.nome || "").trim())), diasMinPosParto: parseInt(diasMin, 10) || DIAS_MIN_POS_PARTO_PADRAO });
    setOk("Calend\xE1rio salvo.");
  }
  return /* @__PURE__ */ React8.createElement("section", { className: "sheet pad", "data-testid": "calendario-vacinas" }, /* @__PURE__ */ React8.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Calend\xE1rio de vacinas"), regras.map((r, i) => /* @__PURE__ */ React8.createElement("div", { key: r.id, style: { borderBottom: "1px solid var(--line2)", padding: "10px 0" } }, /* @__PURE__ */ React8.createElement("label", { style: { display: "flex", gap: 8, alignItems: "center", fontWeight: 600 } }, /* @__PURE__ */ React8.createElement("input", { type: "checkbox", checked: r.ativo !== false, onChange: (e) => mudar(i, "ativo", e.target.checked), style: { width: 20, minHeight: 20 } }), r.tipo === "periodo" ? /* @__PURE__ */ React8.createElement("input", { "aria-label": "Nome da vacina", value: r.nome, onChange: (e) => mudar(i, "nome", e.target.value) }) : r.nome), /* @__PURE__ */ React8.createElement("div", { className: "sub", style: { margin: "4px 0 0 28px" } }, r.id === "reprodutiva" && "Matrizes: uma dose por ciclo (depois do parto). Vaca sem registro aparece para confirmar.", r.id === "lepto" && /* @__PURE__ */ React8.createElement(React8.Fragment, null, "Vaca cheia: refor\xE7o aos ", /* @__PURE__ */ React8.createElement("input", { "aria-label": "Meses de prenhez", style: { width: 60, minHeight: 34, display: "inline-block" }, value: r.meses, onChange: (e) => mudar(i, "meses", e.target.value) }), " meses de prenhez (obrigat\xF3rio)."), r.tipo === "idade" && /* @__PURE__ */ React8.createElement(React8.Fragment, null, "Bezerras de ", /* @__PURE__ */ React8.createElement("input", { "aria-label": "Idade m\xEDnima (meses)", style: { width: 54, minHeight: 34, display: "inline-block" }, value: r.idadeMin, onChange: (e) => mudar(i, "idadeMin", e.target.value) }), " a ", /* @__PURE__ */ React8.createElement("input", { "aria-label": "Idade m\xE1xima (meses)", style: { width: 54, minHeight: 34, display: "inline-block" }, value: r.idadeMax, onChange: (e) => mudar(i, "idadeMax", e.target.value) }), " meses, uma vez na vida."), r.tipo === "periodo" && /* @__PURE__ */ React8.createElement("span", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginTop: 6 } }, "Para ", /* @__PURE__ */ React8.createElement("select", { "aria-label": "Para quem", value: r.publico, onChange: (e) => mudar(i, "publico", e.target.value), style: { width: "auto", minHeight: 36 } }, /* @__PURE__ */ React8.createElement("option", { value: "matrizes" }, "matrizes"), /* @__PURE__ */ React8.createElement("option", { value: "cheias" }, "vacas cheias"), /* @__PURE__ */ React8.createElement("option", { value: "todos" }, "todas as vacas e novilhas")), "a cada ", /* @__PURE__ */ React8.createElement("input", { "aria-label": "Intervalo em meses", style: { width: 60, minHeight: 34 }, value: r.intervaloMeses, onChange: (e) => mudar(i, "intervaloMeses", e.target.value) }), " meses", /* @__PURE__ */ React8.createElement("button", { type: "button", className: "x-peq", "aria-label": "Tirar esta vacina", onClick: () => setRegras((rs2) => rs2.filter((_, j) => j !== i)) }, /* @__PURE__ */ React8.createElement(Trash24, { size: 16 })))))), /* @__PURE__ */ React8.createElement("button", { type: "button", className: "btn quiet sm", style: { marginTop: 10 }, onClick: () => setRegras((rs2) => [...rs2, { id: `v${Date.now()}`, nome: "", tipo: "periodo", publico: "matrizes", intervaloMeses: 12, ativo: true }]) }, /* @__PURE__ */ React8.createElement(Plus4, { size: 15 }), " Vacina peri\xF3dica (ex.: clostridioses, raiva)"), /* @__PURE__ */ React8.createElement("div", { className: "fld", style: { marginTop: 14 } }, /* @__PURE__ */ React8.createElement("label", { htmlFor: "dias-min" }, "Dias m\xEDnimos de parida para entrar no protocolo"), /* @__PURE__ */ React8.createElement("input", { id: "dias-min", type: "number", value: diasMin, onChange: (e) => setDiasMin(e.target.value) })), ok && /* @__PURE__ */ React8.createElement(Aviso, { tipo: "ok" }, ok), /* @__PURE__ */ React8.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React8.createElement("button", { className: "btn", onClick: salvar2 }, /* @__PURE__ */ React8.createElement(Save5, { size: 17 }), " Salvar calend\xE1rio"), /* @__PURE__ */ React8.createElement("button", { className: "btn quiet", onClick: onFechar }, "Voltar")));
}
function Vacinas({ dados, hoje, ownerMode, modoTeste, onGravarLote, onSalvarConfig }) {
  const [vacinando, setVacinando] = useState8(null);
  const [calendario, setCalendario] = useState8(false);
  const [conf, setConf] = useState8({});
  const [msg, setMsg] = useState8("");
  const [pdf, setPdf] = useState8(false);
  const [verFuturas, setVerFuturas] = useState8(false);
  const pend = useMemo8(() => pendenciasVacinas(dados, dados.config, hoje), [dados, hoje]);
  const grupos = useMemo8(() => {
    const mp = /* @__PURE__ */ new Map();
    pend.filter((p) => verFuturas || p.nivel !== "futura").forEach((p) => {
      if (!mp.has(p.regra.id)) mp.set(p.regra.id, { regra: p.regra, itens: [] });
      mp.get(p.regra.id).itens.push(p);
    });
    return [...mp.values()];
  }, [pend, verFuturas]);
  if (calendario && ownerMode) return /* @__PURE__ */ React8.createElement(Calendario, { dados, onSalvarConfig, onFechar: () => setCalendario(false) });
  if (vacinando) {
    return /* @__PURE__ */ React8.createElement(ManejoCurral, { key: vacinando.titulo, dados, hoje, itensAvulsos: vacinando.itens, etapa: "Vacina\xE7\xE3o", titulo: vacinando.titulo, aplicacoesIniciais: vacinando.aplicacoes, modoTeste, onGravarLote, onVoltar: () => setVacinando(null) });
  }
  const tipoAplicacao = (regra) => regra.id === "reprodutiva" ? "Vacina reprodutiva" : regra.id === "lepto" ? "Refor\xE7o Lepto" : regra.id === "brucelose" ? "Brucelose" : regra.nome;
  function vacinar(g) {
    setVacinando({
      titulo: `Vacina\xE7\xE3o: ${g.regra.nome}`,
      itens: g.itens.map((p) => ({ id: p.animalId, brinco: p.brinco, linha1: [p.tipo, p.mae ? `m\xE3e ${p.mae}` : ""].filter(Boolean).join(" \xB7 "), linha2: p.situacao })),
      aplicacoes: [{ tipo: tipoAplicacao(g.regra), produto: "" }]
    });
  }
  function vacinacaoAvulsa() {
    const vacas = dados.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta" && (noPlantel(m) || m.categoria === "Novilha")).map((m) => ({ id: m.id, brinco: m.brinco, linha1: [m.categoria, m.lote].filter(Boolean).join(" \xB7 "), linha2: m.status }));
    const crias = listarCrias(dados, hoje).filter((c) => c.ativa && !c.novilha && c.situacao !== "confirmar").map((c) => ({ id: `c:${c.id}`, brinco: c.brinco, linha1: c.sexo === "F\xEAmea" ? "Bezerra" : "Bezerro", linha2: `m\xE3e ${c.maeBrinco || "?"}` }));
    setVacinando({ titulo: "Vacina\xE7\xE3o avulsa", itens: [...vacas, ...crias].sort((a, b) => String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true })), aplicacoes: [] });
  }
  async function confirmar(p, foi) {
    if (!foi) {
      setConf((c) => ({ ...c, [p.animalId]: void 0 }));
      setMsg(`Vaca ${p.brinco}: continua pendente. Vacine e registre em "Vacinar estes".`);
      return;
    }
    const data = conf[p.animalId] || hoje;
    const ev = manejoConfirmacaoVacina([p.animalId], data);
    const r = await onGravarLote({ estado: { ...dados, eventos: [...dados.eventos, ev] }, eventosParaGravar: [{ tipo: "manejo", evento: ev }], matrizesParaGravar: [], tourosParaGravar: [] }, `vacina confirmada ${p.brinco}`);
    setMsg(r.ok ? `Vaca ${p.brinco}: vacina reprodutiva registrada em ${formatarDataBR(data)}.` : r.msg);
  }
  return /* @__PURE__ */ React8.createElement("section", { "data-testid": "tela-vacinas" }, /* @__PURE__ */ React8.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 } }, /* @__PURE__ */ React8.createElement("button", { className: "btn sm", onClick: vacinacaoAvulsa }, /* @__PURE__ */ React8.createElement(Syringe, { size: 15 }), " Vacina\xE7\xE3o avulsa (escolher animais)"), /* @__PURE__ */ React8.createElement("button", { className: "btn ghost sm", disabled: pdf, onClick: async () => {
    setPdf(true);
    try {
      await baixarPDF(relatorioVacinas(dados, dados.config, hoje));
    } catch (e) {
      console.error(e);
    }
    setPdf(false);
  } }, pdf ? /* @__PURE__ */ React8.createElement(Loader25, { size: 15, className: "spin" }) : /* @__PURE__ */ React8.createElement(FileDown3, { size: 15 }), " PDF das pend\xEAncias"), ownerMode && /* @__PURE__ */ React8.createElement("button", { className: "btn quiet sm", onClick: () => setCalendario(true) }, "Calend\xE1rio de vacinas"), /* @__PURE__ */ React8.createElement("button", { className: "btn quiet sm", onClick: () => setVerFuturas((v) => !v) }, verFuturas ? "S\xF3 as de agora" : "Ver tamb\xE9m as pr\xF3ximas")), msg && /* @__PURE__ */ React8.createElement(Aviso, { tipo: "ok", onClose: () => setMsg("") }, msg), grupos.length === 0 && /* @__PURE__ */ React8.createElement("div", { className: "sheet" }, /* @__PURE__ */ React8.createElement("div", { className: "empty" }, "Nenhuma vacina pendente agora.")), grupos.map((g) => /* @__PURE__ */ React8.createElement("div", { className: "grp-vac", key: g.regra.id, "data-testid": `grupo-${g.regra.id}` }, /* @__PURE__ */ React8.createElement("header", null, /* @__PURE__ */ React8.createElement("b", null, g.regra.nome, /* @__PURE__ */ React8.createElement("span", { className: "mut", style: { fontSize: 13, fontWeight: 500 } }, " \xB7 ", g.itens.length, " animal(is)")), /* @__PURE__ */ React8.createElement("button", { className: "btn sm", onClick: () => vacinar(g) }, /* @__PURE__ */ React8.createElement(Syringe, { size: 15 }), " Vacinar estes")), g.itens.map((p) => /* @__PURE__ */ React8.createElement("div", { key: `${g.regra.id}-${p.animalId}`, className: "led-r", style: { "--cols": "72px minmax(0,1fr)", minHeight: 54 } }, /* @__PURE__ */ React8.createElement("span", { className: "b" }, p.brinco), /* @__PURE__ */ React8.createElement("span", { className: "two" }, /* @__PURE__ */ React8.createElement("b", { style: { fontSize: 14 } }, [p.tipo, p.status].filter(Boolean).join(" \xB7 ")), /* @__PURE__ */ React8.createElement("span", { className: `vac-tag ${NIVEL[p.nivel]}`, style: { whiteSpace: "normal" } }, p.situacao), p.confirmar && /* @__PURE__ */ React8.createElement("span", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginTop: 6, color: "var(--tx)" } }, "Foi vacinada?", /* @__PURE__ */ React8.createElement("input", { type: "date", "aria-label": `Data da vacina da ${p.brinco}`, value: conf[p.animalId] || hoje, onChange: (e) => setConf((c) => ({ ...c, [p.animalId]: e.target.value })), style: { width: "auto", minHeight: 34 } }), /* @__PURE__ */ React8.createElement("button", { className: "btn sm", style: { minHeight: 34 }, onClick: () => confirmar(p, true) }, "Sim"), /* @__PURE__ */ React8.createElement("button", { className: "btn quiet sm", style: { minHeight: 34 }, onClick: () => confirmar(p, false) }, "N\xE3o"))))))));
}

// src/telas/ManejoGeral.jsx
import React11, { useEffect as useEffect4, useMemo as useMemo11, useState as useState10 } from "react";
import { Save as Save6, Loader2 as Loader26, FileDown as FileDown4, Plus as Plus6, X as X3, Check as Check4, ArrowLeft as ArrowLeft3, ClipboardCheck, Pencil as Pencil3, Trash2 as Trash25 } from "lucide-react";

// src/telas/ManejoBusca.jsx
import React10, { useMemo as useMemo10, useRef as useRef4, useState as useState9 } from "react";
import { Search as Search4, Check as Check3, Plus as Plus5, AlertTriangle, StickyNote } from "lucide-react";

// src/telas/SugestoesBrinco.jsx
import React9, { useMemo as useMemo9 } from "react";
function SugestoesBrinco({ valor, onEscolher, max = 6 }) {
  const { ix } = useFicha();
  const txt2 = String(valor || "").trim();
  const lista5 = useMemo9(() => {
    if (!ix || txt2.length < MIN_DIGITOS_BUSCA || !/^\d+$/.test(txt2)) return [];
    return buscarAnimais2(ix, txt2, 40).map((x) => ({ ...x, r: resumoAnimal(ix, x.k, (d) => d) })).filter((x) => x.r && x.r.brinco && x.r.brinco !== "s/ n\xBA").filter((x) => !(x.r.pill && /vendid|morta|saiu/i.test(x.r.pill.t))).slice(0, max);
  }, [ix, txt2, max]);
  if (!lista5.length || lista5.length === 1 && lista5[0].grupo === "exato") return null;
  return /* @__PURE__ */ React9.createElement("div", { className: "sug-brinco", role: "listbox", "aria-label": "Brincos parecidos", "data-testid": "sugestoes-brinco" }, lista5.map((x) => /* @__PURE__ */ React9.createElement("button", { key: x.k, type: "button", role: "option", "aria-selected": "false", className: `sug-b ${x.grupo}`, onClick: () => onEscolher(String(x.r.brinco)), "data-testid": `sug-${x.r.brinco}` }, /* @__PURE__ */ React9.createElement("b", null, x.r.brinco), /* @__PURE__ */ React9.createElement("small", null, x.r.rot))));
}

// src/telas/ManejoBusca.jsx
var mesmaInclusao = (i, f) => String(i.brinco) === String(f.brinco) && (i.animal || "") === (f.animal || "");
function CampoNota({ brinco, valor, onChange, autoFocus, id }) {
  return /* @__PURE__ */ React10.createElement(
    "input",
    {
      id,
      className: "nota-inp",
      value: valor || "",
      onChange: (e) => onChange(e.target.value),
      maxLength: 300,
      autoFocus,
      autoComplete: "off",
      "aria-label": `Observa\xE7\xE3o do brinco ${brinco}`,
      placeholder: "Observa\xE7\xE3o deste brinco (opcional)",
      "data-testid": `nota-${brinco}`
    }
  );
}
function Ficha({ f, repetido, marcado, incluido, lote, nota, onNota, onMarcar, onIncluir }) {
  const cor = f.naLista ? "good" : f.obs ? f.ativo ? "soon" : "late" : "mut";
  return /* @__PURE__ */ React10.createElement("div", { className: `ficha-busca ${cor}`, "data-testid": `ficha-${f.chave}` }, /* @__PURE__ */ React10.createElement("div", { className: "fb-topo" }, /* @__PURE__ */ React10.createElement("b", { className: "b" }, f.brinco), /* @__PURE__ */ React10.createElement("span", { className: "fb-tit" }, f.titulo), repetido && /* @__PURE__ */ React10.createElement("span", { className: "tag-dup", "data-testid": "tag-tipo" }, tipoDaFicha(f))), /* @__PURE__ */ React10.createElement("div", { className: `fb-sit ${f.situacao.nivel}`, "data-testid": "ficha-situacao" }, f.situacao.texto), f.linhas.map((l) => /* @__PURE__ */ React10.createElement("div", { key: l, className: "fb-lin" }, l)), /* @__PURE__ */ React10.createElement("div", { className: "fb-lin" }, f.loteAtual ? /* @__PURE__ */ React10.createElement(React10.Fragment, null, "Lote atual: ", /* @__PURE__ */ React10.createElement("b", null, f.loteAtual)) : f.tipo === "cria" ? "Cria: n\xE3o tem lote pr\xF3prio" : "Sem lote no cadastro"), /* @__PURE__ */ React10.createElement("div", { className: `fb-obs ${f.naLista ? "good" : f.ativo ? "soon" : "late"}` }, f.naLista ? `Est\xE1 na lista do lote ${lote}.` : f.obs), /* @__PURE__ */ React10.createElement(CampoNota, { brinco: f.brinco, valor: nota, onChange: (t) => onNota(chaveNota(f), t) }), nota && !f.naLista && !incluido && /* @__PURE__ */ React10.createElement("div", { className: "fb-lin", style: { margin: "3px 0 0" } }, "A observa\xE7\xE3o \xE9 gravada quando voc\xEA incluir o brinco no manejo."), /* @__PURE__ */ React10.createElement("div", { style: { height: 8 } }), f.naLista ? /* @__PURE__ */ React10.createElement("button", { type: "button", className: `btn wide${marcado ? " quiet" : ""}`, onClick: () => onMarcar(f), "data-testid": "ficha-acao" }, /* @__PURE__ */ React10.createElement(Check3, { size: 17 }), " ", marcado ? "Marcada. Toque para desmarcar" : repetido ? `Marcar a ${tipoDaFicha(f).toLowerCase()} ${f.brinco}` : "Marcar como presente") : incluido ? /* @__PURE__ */ React10.createElement("button", { type: "button", className: "btn wide quiet", disabled: true, "data-testid": "ficha-acao" }, /* @__PURE__ */ React10.createElement(Check3, { size: 17 }), " J\xE1 inclu\xEDda no manejo") : /* @__PURE__ */ React10.createElement("button", { type: "button", className: "btn wide", onClick: () => onIncluir(f), "data-testid": "ficha-acao" }, /* @__PURE__ */ React10.createElement(Plus5, { size: 17 }), " ", f.ativo ? repetido ? `Incluir a ${tipoDaFicha(f).toLowerCase()} ${f.brinco}` : "Incluir no manejo" : "Incluir mesmo assim"));
}
function ConferirBrincos({ dados, lote, hoje, itens: itens2, marcados, onToggle, incluidos, onIncluir, indice, esperados, rotuloContador, notas, onNota }) {
  const nts = notas || {};
  const [q, setQ] = useState9("");
  const [abertas, setAbertas] = useState9({});
  const [msg, setMsg] = useState9(null);
  const [escolha, setEscolha] = useState9(null);
  const [letras, setLetras] = useState9(false);
  const entrada = useRef4(null);
  const b = q.trim();
  const fichas = useMemo10(() => b ? buscarAnimais(dados, lote, b, hoje, { indice, esperados }) : [], [dados, lote, b, hoje, indice, esperados]);
  const repetidos = useMemo10(() => brincosRepetidos(dados, indice, hoje), [dados, indice, hoje]);
  const repetidoNaBusca = fichas.length > 1;
  const filtrados = useMemo10(() => b ? itens2.filter((x) => String(x.brinco).toLowerCase().startsWith(b.toLowerCase())) : itens2, [itens2, b]);
  const n = itens2.filter((x) => marcados.has(x.id)).length;
  const marcadoNaFicha = (f) => marcados.has(f.animal) || incluidos.some((i) => mesmaInclusao(i, f));
  function marcarDaLista(x) {
    if (marcados.has(x.id) || !repetidos.has(chaveBrinco(x.brinco))) {
      onToggle(x.id);
      return;
    }
    const fs = buscarAnimais(dados, lote, x.brinco, hoje, { indice, esperados }).filter((f) => f.ativo);
    if (fs.length < 2) {
      onToggle(x.id);
      return;
    }
    setMsg(null);
    setEscolha({ id: x.id, brinco: x.brinco, fichas: fs });
  }
  function escolher(f) {
    setEscolha(null);
    if (f.naLista) {
      if (!marcados.has(f.animal)) onToggle(f.animal);
      setMsg({ t: `${f.brinco}: marcada a ${tipoDaFicha(f).toLowerCase()}.`, tom: "good" });
      return;
    }
    incluir(f);
  }
  function marcar(f) {
    if (marcados.has(f.animal)) {
      onToggle(f.animal);
      setMsg({ t: `${f.brinco} desmarcada.`, tom: "late" });
      return;
    }
    onToggle(f.animal);
    setMsg({ t: `${f.brinco} marcada.`, tom: "good" });
    setQ("");
  }
  function incluir(f) {
    if (incluidos.some((i) => mesmaInclusao(i, f))) {
      setMsg({ t: `${f.brinco} j\xE1 est\xE1 inclu\xEDda.`, tom: "late" });
      return;
    }
    onIncluir(f);
    setMsg({ t: f.semCadastro ? `${f.brinco} inclu\xEDda: ${f.obs}.` : `${f.brinco} inclu\xEDda${f.obs ? `: ${f.obs}` : ""}.`, tom: f.semCadastro || f.obs ? "late" : "good" });
    setQ("");
  }
  function enter() {
    if (!b) return;
    if (fichas.length === 1) {
      const f = fichas[0];
      if (f.naLista) {
        if (!marcados.has(f.animal)) marcar(f);
        else setMsg({ t: `${f.brinco} j\xE1 est\xE1 marcada.`, tom: "good" });
      } else incluir(f);
      return;
    }
    if (fichas.length > 1) {
      setMsg({ t: `Aten\xE7\xE3o: o n\xFAmero ${b} \xE9 de mais de um animal (${fichas.map((x) => tipoDaFicha(x).toLowerCase()).join(" e ")}). Toque no animal certo.`, tom: "late" });
      return;
    }
    incluir(fichaSemCadastro(b));
  }
  return /* @__PURE__ */ React10.createElement("div", null, /* @__PURE__ */ React10.createElement("div", { className: "contador", "data-testid": "contador" }, n, " de ", itens2.length, " ", rotuloContador || "conferidos"), /* @__PURE__ */ React10.createElement("label", { className: "search", style: { marginTop: 8 } }, /* @__PURE__ */ React10.createElement(Search4, null), /* @__PURE__ */ React10.createElement(
    "input",
    {
      ref: entrada,
      inputMode: letras ? "text" : "numeric",
      enterKeyHint: "done",
      autoCapitalize: "characters",
      autoComplete: "off",
      placeholder: "Digite o brinco do animal",
      "aria-label": "Brinco para conferir",
      value: q,
      onChange: (e) => {
        setQ(e.target.value);
        setMsg(null);
      },
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          enter();
        }
      }
    }
  ), /* @__PURE__ */ React10.createElement(
    "button",
    {
      type: "button",
      className: "tec-bt",
      "aria-label": letras ? "Usar teclado de n\xFAmeros" : "Usar teclado de letras",
      "data-testid": "trocar-teclado",
      onClick: () => {
        setLetras(!letras);
        const el = entrada.current;
        if (el) {
          el.blur();
          setTimeout(() => el.focus(), 60);
        }
      }
    },
    letras ? "123" : "ABC"
  )), /* @__PURE__ */ React10.createElement(SugestoesBrinco, { valor: q, onEscolher: (x) => {
    setQ(x);
    setMsg(null);
    if (entrada.current) entrada.current.focus();
  } }), msg && /* @__PURE__ */ React10.createElement("div", { className: `hint ${msg.tom}`, role: "status", "data-testid": "msg-marcar", style: { margin: "6px 2px", fontSize: 13.5 } }, msg.t), repetidoNaBusca && /* @__PURE__ */ React10.createElement("div", { className: "alerta-dup", role: "alert", "data-testid": "alerta-duplicado-busca" }, /* @__PURE__ */ React10.createElement("div", { className: "ad-tit" }, /* @__PURE__ */ React10.createElement(AlertTriangle, { size: 17, style: { verticalAlign: -3 } }), " Aten\xE7\xE3o: o n\xFAmero ", b, " \xE9 de ", fichas.length, " animais"), /* @__PURE__ */ React10.createElement("div", { className: "ad-sub" }, fichas.map((f) => tipoDaFicha(f).toLowerCase()).join(" e "), ". Veja a ficha de cada um abaixo e toque no animal certo para este manejo.")), fichas.map((f) => /* @__PURE__ */ React10.createElement(Ficha, { key: f.chave, f, repetido: repetidoNaBusca, lote, nota: nts[chaveNota(f)], onNota, marcado: marcadoNaFicha(f), incluido: incluidos.some((i) => mesmaInclusao(i, f)), onMarcar: marcar, onIncluir: incluir })), b && fichas.length === 0 && filtrados.length === 0 && /* @__PURE__ */ React10.createElement("div", { className: "ficha-busca late", "data-testid": "ficha-sem-cadastro" }, /* @__PURE__ */ React10.createElement("div", { className: "fb-topo" }, /* @__PURE__ */ React10.createElement("b", { className: "b" }, b), /* @__PURE__ */ React10.createElement("span", { className: "fb-tit" }, /* @__PURE__ */ React10.createElement(AlertTriangle, { size: 14, style: { verticalAlign: -2 } }), " Brinco sem cadastro")), /* @__PURE__ */ React10.createElement("div", { className: "fb-lin" }, "N\xE3o est\xE1 no banco de dados (matrizes, novilhas, crias e touros) nem em nenhum lote."), /* @__PURE__ */ React10.createElement("div", { style: { height: 8 } }), /* @__PURE__ */ React10.createElement(CampoNota, { brinco: b, valor: nts[`b:${b}`], onChange: (t) => onNota(`b:${b}`, t) }), /* @__PURE__ */ React10.createElement("div", { style: { height: 8 } }), /* @__PURE__ */ React10.createElement("button", { type: "button", className: "btn wide", onClick: () => incluir(fichaSemCadastro(b)), "data-testid": "incluir-sem-cadastro" }, /* @__PURE__ */ React10.createElement(Plus5, { size: 17 }), " Incluir ", b, " mesmo assim")), /* @__PURE__ */ React10.createElement("div", { className: "marcar", "data-testid": "lista-marcar", hidden: filtrados.length === 0 && !!b }, filtrados.map((x) => {
    const on = marcados.has(x.id);
    const nota = nts[x.id] || "";
    const aberta = !!abertas[x.id];
    return /* @__PURE__ */ React10.createElement("div", { key: x.id, className: `marca-lin${on ? " on" : ""}` }, /* @__PURE__ */ React10.createElement("div", { className: "marca-topo" }, /* @__PURE__ */ React10.createElement("button", { type: "button", className: "marca-bt", "aria-pressed": on, "aria-label": `${on ? "Desmarcar" : "Marcar"} ${x.brinco}`, onClick: () => marcarDaLista(x) }, /* @__PURE__ */ React10.createElement("span", { className: "caixa" }, on ? /* @__PURE__ */ React10.createElement(Check3, { size: 18 }) : null), /* @__PURE__ */ React10.createElement("span", { className: "b" }, x.brinco), /* @__PURE__ */ React10.createElement("span", { className: "two" }, /* @__PURE__ */ React10.createElement("b", null, x.linha1, repetidos.has(chaveBrinco(x.brinco)) && /* @__PURE__ */ React10.createElement(React10.Fragment, null, " ", /* @__PURE__ */ React10.createElement("span", { className: "tag-dup", "data-testid": `repetido-${x.brinco}`, title: "Este n\xFAmero tamb\xE9m \xE9 de outro animal" }, "n\xBA repetido"))), /* @__PURE__ */ React10.createElement("span", { className: x.nivel || "mut" }, x.linha2))), onNota && /* @__PURE__ */ React10.createElement(
      "button",
      {
        type: "button",
        className: `nota-bt${nota ? " tem" : ""}`,
        "aria-expanded": aberta,
        "aria-label": `Observa\xE7\xE3o do brinco ${x.brinco}${nota ? " (tem observa\xE7\xE3o)" : ""}`,
        "data-testid": `nota-bt-${x.brinco}`,
        onClick: () => setAbertas((a) => ({ ...a, [x.id]: !a[x.id] }))
      },
      /* @__PURE__ */ React10.createElement(StickyNote, { size: 19 })
    )), escolha && escolha.id === x.id && /* @__PURE__ */ React10.createElement("div", { className: "alerta-dup", role: "alertdialog", "aria-label": `Qual animal \xE9 o ${escolha.brinco}?`, "data-testid": "escolha-duplicado" }, /* @__PURE__ */ React10.createElement("div", { className: "ad-tit" }, /* @__PURE__ */ React10.createElement(AlertTriangle, { size: 17, style: { verticalAlign: -3 } }), " O n\xFAmero ", escolha.brinco, " \xE9 de ", escolha.fichas.length, " animais"), /* @__PURE__ */ React10.createElement("div", { className: "ad-sub" }, "Para qual deles \xE9 este manejo?"), escolha.fichas.map((f) => /* @__PURE__ */ React10.createElement("button", { key: f.chave, type: "button", className: "ad-op", onClick: () => escolher(f), "data-testid": `escolher-${f.chave}` }, /* @__PURE__ */ React10.createElement("b", null, tipoDaFicha(f), " ", f.brinco), /* @__PURE__ */ React10.createElement("span", null, [f.situacao.texto, f.loteAtual ? `lote ${f.loteAtual}` : "", ...f.linhas.filter((l) => /^(Nascida|Mãe)/.test(l))].filter(Boolean).join(" \xB7 ")))), /* @__PURE__ */ React10.createElement("button", { type: "button", className: "btn quiet sm", onClick: () => setEscolha(null), "data-testid": "escolha-cancelar" }, "Cancelar")), onNota && aberta && /* @__PURE__ */ React10.createElement("div", { className: "nota-cx" }, /* @__PURE__ */ React10.createElement(CampoNota, { brinco: x.brinco, valor: nota, onChange: (t) => onNota(x.id, t), autoFocus: true })), onNota && !aberta && nota && /* @__PURE__ */ React10.createElement("div", { className: "nota-txt", "data-testid": `nota-txt-${x.brinco}` }, nota));
  }), filtrados.length === 0 && !b && /* @__PURE__ */ React10.createElement("div", { className: "empty" }, "Nenhum animal cadastrado neste lote ainda.")));
}

// src/telas/ManejoGeral.jsx
var CHAVE = "rascunho-manejo-geral-v1";
var OUTRO = "__outro__";
var vazio = (hoje) => ({ data: hoje, lote: "", loteDigitado: "", descricao: "", responsavel: "", aplicacoes: [], incluirCrias: null, marcados: [], incluidos: [], aprovar: [], notas: {}, obs: "" });
var migrarRascunho = (r) => {
  if (!r) return r;
  if (r.fora && !r.incluidos) {
    const { fora: fora2, ...resto2 } = r;
    return { ...resto2, incluidos: fora2.map((x) => ({ brinco: x.brinco, animal: x.animal || "" })) };
  }
  const { fora, ...resto } = r;
  return resto;
};
function Conferencia({ dados, manejoId, msg, onVoltar, ownerMode, onAbrir, onExcluir }) {
  const rel = useMemo11(() => relatorioConferencia(dados, manejoId), [dados, manejoId]);
  const e = dados.eventos.find((x) => x.id === manejoId);
  const rep = useMemo11(() => e ? faltasRepetidas(dados, e.lote) : [], [dados, e]);
  const resumo = useMemo11(() => resumoExclusao(dados, manejoId), [dados, manejoId]);
  const [pdf, setPdf] = useState10(false);
  const [confirmando, setConfirmando] = useState10(false);
  const [erroExcluir, setErroExcluir] = useState10("");
  const excluir = async () => {
    const r = await onExcluir(manejoId);
    if (r && !r.ok) {
      setErroExcluir(r.msg);
    }
  };
  return /* @__PURE__ */ React11.createElement("section", { className: "sheet pad", "data-testid": "conferencia" }, /* @__PURE__ */ React11.createElement("button", { className: "btn quiet sm", onClick: onVoltar, style: { marginBottom: 10 } }, /* @__PURE__ */ React11.createElement(ArrowLeft3, { size: 15 }), " Voltar"), msg && /* @__PURE__ */ React11.createElement(Aviso, { tipo: "ok" }, msg), /* @__PURE__ */ React11.createElement("h2", { className: "h2", style: { marginTop: 0 } }, rel.titulo), rel.subtitulo && /* @__PURE__ */ React11.createElement("p", { className: "sub", style: { marginTop: 0 } }, rel.subtitulo), /* @__PURE__ */ React11.createElement(Kpis, { itens: rel.resumo }), rep.length > 0 && /* @__PURE__ */ React11.createElement(Aviso, null, "Faltaram tamb\xE9m no manejo anterior deste lote: ", /* @__PURE__ */ React11.createElement("b", null, rep.map((x) => x.brinco).join(", ")), ". Vale procurar."), /* @__PURE__ */ React11.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", margin: "12px 0" } }, /* @__PURE__ */ React11.createElement("button", { className: "btn ghost sm", disabled: pdf, onClick: async () => {
    setPdf(true);
    try {
      await baixarPDF(rel);
    } catch (err) {
      console.error(err);
    }
    setPdf(false);
  } }, pdf ? /* @__PURE__ */ React11.createElement(Loader26, { size: 15, className: "spin" }) : /* @__PURE__ */ React11.createElement(FileDown4, { size: 15 }), " PDF da confer\xEAncia"), onAbrir && /* @__PURE__ */ React11.createElement("button", { className: "btn sm", onClick: () => onAbrir(manejoId), "data-testid": "abrir-manejo" }, /* @__PURE__ */ React11.createElement(Pencil3, { size: 15 }), " ", ownerMode ? "Editar manejo" : "Incluir brincos e observa\xE7\xF5es"), ownerMode && onExcluir && /* @__PURE__ */ React11.createElement("button", { className: "btn quiet sm", onClick: () => {
    setErroExcluir("");
    setConfirmando(true);
  }, "data-testid": "excluir-manejo" }, /* @__PURE__ */ React11.createElement(Trash25, { size: 15 }), " Excluir manejo")), confirmando && resumo && /* @__PURE__ */ React11.createElement(Aviso, null, /* @__PURE__ */ React11.createElement("div", { "data-testid": "confirmar-exclusao" }, /* @__PURE__ */ React11.createElement("b", null, "Excluir este manejo?"), " ", formatarDataBR(resumo.data), " \xB7 lote ", resumo.lote, " \xB7 ", resumo.descricao, ".", /* @__PURE__ */ React11.createElement("div", { style: { margin: "6px 0" } }, "Ele some do app e da planilha (a planilha guarda uma c\xF3pia na aba Excluidos).", resumo.pendentes ? ` ${resumo.pendentes} pedido(s) de mudan\xE7a de lote que ainda esperam voc\xEA somem junto.` : "", resumo.notasPendentes ? ` ${resumo.notasPendentes} observa\xE7\xE3o(\xF5es) ainda n\xE3o efetivada(s) somem junto.` : "", resumo.aprovadas ? ` ${resumo.aprovadas} mudan\xE7a(s) de lote j\xE1 confirmada(s) N\xC3O voltam: o animal continua no lote novo.` : ""), erroExcluir && /* @__PURE__ */ React11.createElement("div", { className: "late", role: "alert", style: { margin: "4px 0" } }, erroExcluir), /* @__PURE__ */ React11.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React11.createElement("button", { className: "btn sm", onClick: excluir, "data-testid": "confirmar-exclusao-sim" }, /* @__PURE__ */ React11.createElement(Trash25, { size: 15 }), " Sim, excluir"), /* @__PURE__ */ React11.createElement("button", { className: "btn quiet sm", onClick: () => setConfirmando(false) }, "N\xE3o, manter")))), rel.secoes.filter((s2) => s2.linhas.length).map((s2) => /* @__PURE__ */ React11.createElement(SecaoRelatorio, { key: s2.titulo, secao: s2 })));
}
function PendenciasLote({ dados, onDecidirLote }) {
  const pend = useMemo11(() => pendenciasLote(dados), [dados]);
  const [msg, setMsg] = useState10("");
  if (!pend.length && !msg) return null;
  const decidir = (itens2, aprovar) => {
    const r = onDecidirLote(itens2.map((p) => ({ manejoId: p.manejoId, animal: p.animal, aprovar })));
    setMsg(r || "");
  };
  return /* @__PURE__ */ React11.createElement("section", { className: "sheet pad", "data-testid": "pendencias-lote", style: { marginBottom: 12 } }, /* @__PURE__ */ React11.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Mudan\xE7as de lote para confirmar", /* @__PURE__ */ React11.createElement("small", null, pend.length)), msg && /* @__PURE__ */ React11.createElement(Aviso, { tipo: "ok", onClose: () => setMsg("") }, msg), pend.map((p) => /* @__PURE__ */ React11.createElement("div", { key: `${p.manejoId}-${p.animal}`, className: "pend-lote", "data-testid": `pend-${p.brinco}` }, /* @__PURE__ */ React11.createElement("div", null, /* @__PURE__ */ React11.createElement("b", { className: "b" }, p.brinco), /* @__PURE__ */ React11.createElement("div", { className: "l2" }, p.de || "sem lote", " \u2192 ", /* @__PURE__ */ React11.createElement("b", null, p.para)), /* @__PURE__ */ React11.createElement("div", { className: "l3" }, formatarDataBR(p.data), " \xB7 ", p.descricao, p.responsavel ? ` \xB7 ${p.responsavel}` : "")), /* @__PURE__ */ React11.createElement("div", { className: "pend-bts" }, /* @__PURE__ */ React11.createElement("button", { className: "btn sm", onClick: () => decidir([p], true), "aria-label": `Confirmar mudan\xE7a de lote da ${p.brinco}` }, /* @__PURE__ */ React11.createElement(Check4, { size: 15 }), " Mudar"), /* @__PURE__ */ React11.createElement("button", { className: "btn quiet sm", onClick: () => decidir([p], false), "aria-label": `Recusar mudan\xE7a de lote da ${p.brinco}` }, /* @__PURE__ */ React11.createElement(X3, { size: 15 }), " N\xE3o")))), pend.length > 1 && /* @__PURE__ */ React11.createElement("button", { className: "btn ghost sm", style: { marginTop: 10 }, onClick: () => decidir(pend, true) }, "Confirmar todas (", pend.length, ")"));
}
function PendenciasNotas({ dados, onEfetivarNotas, onAbrir }) {
  const pend = useMemo11(() => pendenciasNotas(dados), [dados]);
  const [msg, setMsg] = useState10(null);
  if (!pend.length && !msg) return null;
  const efetivar = (itens2) => {
    const r = onEfetivarNotas(itens2.map((p) => ({ manejoId: p.manejoId, idx: p.idx, feito: true })));
    setMsg(r ? { t: r, desfazer: itens2.map((p) => ({ manejoId: p.manejoId, idx: p.idx, feito: false })) } : null);
  };
  const desfazer = () => {
    const r = onEfetivarNotas(msg.desfazer);
    setMsg(r ? { t: "Voltou para a lista de observa\xE7\xF5es para efetivar.", desfazer: null } : null);
  };
  return /* @__PURE__ */ React11.createElement("section", { className: "sheet pad", "data-testid": "pendencias-notas", style: { marginBottom: 12 } }, /* @__PURE__ */ React11.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Observa\xE7\xF5es para efetivar", /* @__PURE__ */ React11.createElement("small", null, pend.length)), msg && /* @__PURE__ */ React11.createElement(Aviso, { tipo: "ok", onClose: () => setMsg(null) }, msg.t, msg.desfazer && /* @__PURE__ */ React11.createElement("button", { type: "button", className: "btn quiet sm", style: { marginLeft: 8 }, onClick: desfazer, "data-testid": "desfazer-notas" }, "Desfazer")), pend.map((p) => /* @__PURE__ */ React11.createElement("div", { key: `${p.manejoId}-${p.idx}`, className: "pend-lote", "data-testid": `nota-pend-${p.brinco}` }, /* @__PURE__ */ React11.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React11.createElement("b", { className: "b" }, p.brinco), /* @__PURE__ */ React11.createElement("span", { className: "nota-quem" }, " ", p.semCadastro || !p.animal ? "sem cadastro" : p.sit || ""), /* @__PURE__ */ React11.createElement("div", { className: "l2 nota-corpo" }, p.nota), /* @__PURE__ */ React11.createElement("button", { type: "button", className: "l3 link-lin", onClick: () => onAbrir(p.manejoId) }, formatarDataBR(p.data), " \xB7 lote ", p.lote, " \xB7 ", p.descricao, p.responsavel ? ` \xB7 ${p.responsavel}` : "")), /* @__PURE__ */ React11.createElement("div", { className: "pend-bts" }, /* @__PURE__ */ React11.createElement("button", { className: "btn sm", onClick: () => efetivar([p]), "aria-label": `Efetivada a observa\xE7\xE3o do brinco ${p.brinco}` }, /* @__PURE__ */ React11.createElement(Check4, { size: 15 }), " Efetivada")))), pend.length > 1 && /* @__PURE__ */ React11.createElement("button", { className: "btn ghost sm", style: { marginTop: 10 }, onClick: () => efetivar(pend), "data-testid": "efetivar-todas" }, "Marcar todas como efetivadas (", pend.length, ")"));
}
function ManejoGeral({ dados, hoje, ownerMode, modoTeste, scriptDesatualizado, onGravarLote, onDecidirLote, onEfetivarNotas, onCorrigirManejo, onExcluirManejo }) {
  const [f, setF] = useState10(() => ({ ...vazio(hoje), ...migrarRascunho(lerLocal(CHAVE, null)) || {} }));
  const [tela, setTela] = useState10(() => lerLocal(CHAVE, null) ? "form" : "inicio");
  const [ver, setVer] = useState10(null);
  const [erro, setErro] = useState10("");
  const [gravando, setGravando] = useState10(false);
  const [avisoInicio, setAvisoInicio] = useState10("");
  const editando = tela === "form" && !!f.editId;
  const eventoEdicao = editando ? dados.eventos.find((x) => x.id === f.editId) : null;
  const soAcrescenta = editando && !ownerMode;
  useEffect4(() => {
    if (tela === "form" && !f.editId) gravarNoCelular(CHAVE, f);
  }, [f, tela]);
  const set = (k, v) => {
    setErro("");
    setF((x) => ({ ...x, [k]: v }));
  };
  const lotes = useMemo11(() => lotesParaManejo(dados), [dados]);
  const lote = f.lote === OUTRO ? padronizarLote(f.loteDigitado, dados.matrizes) : f.lote;
  const comCrias = useMemo11(() => !!lote && temCriasAoPe(dados, lote, hoje), [dados, lote, hoje]);
  const incluirCrias = f.incluirCrias === null ? comCrias : f.incluirCrias && comCrias;
  const indice = useMemo11(() => indiceBusca(dados, hoje), [dados, hoje]);
  const mesmoLoteGravado = !!eventoEdicao && mesmoLote(lote, eventoEdicao.lote);
  const extras = useMemo11(() => eventoEdicao && mesmoLoteGravado ? idsDoManejo(eventoEdicao) : void 0, [eventoEdicao, mesmoLoteGravado]);
  const jaGravados = useMemo11(() => new Set(eventoEdicao ? String(eventoEdicao.presentes || "").split(",").filter(Boolean) : []), [eventoEdicao]);
  const itens2 = useMemo11(() => animaisDoLote(dados, lote, { hoje, incluirCrias, indice, extras }), [dados, lote, hoje, incluirCrias, indice, extras]);
  const esperados = useMemo11(() => new Set(itens2.map((x) => x.id)), [itens2]);
  const incl = useMemo11(() => resolverInclusoes(dados, lote, f.incluidos, hoje, { indice, esperados }), [dados, lote, f.incluidos, hoje, indice, esperados]);
  const fora = incl.fora;
  const marcadosTodos = useMemo11(() => [.../* @__PURE__ */ new Set([...f.marcados.filter((id) => esperados.has(id)), ...incl.marcadosExtra])], [f.marcados, esperados, incl.marcadosExtra]);
  const marcados = useMemo11(() => new Set(marcadosTodos), [marcadosTodos]);
  const feitos = useMemo11(() => listarManejosGerais(dados), [dados]);
  const abrirEdicao = (id) => {
    const e = dados.eventos.find((x) => x.id === id);
    if (!e) return;
    const base = formDoManejo(dados, e);
    const existe = lotes.find((l) => mesmoLote(l.lote, base.lote));
    setErro("");
    setAvisoInicio("");
    setF({ ...vazio(hoje), ...base, lote: existe ? existe.lote : OUTRO, loteDigitado: existe ? "" : base.lote });
    setVer(null);
    setTela("form");
  };
  const sairDaEdicao = () => {
    const id = f.editId;
    setErro("");
    setF(vazio(hoje));
    setTela("inicio");
    setVer(id ? { id } : null);
  };
  const excluirManejo = async (id) => {
    const r = await onExcluirManejo(id);
    if (r && r.ok) {
      setVer(null);
      setAvisoInicio(r.msg);
    }
    return r;
  };
  if (ver) return /* @__PURE__ */ React11.createElement(Conferencia, { dados, manejoId: ver.id, msg: ver.msg, onVoltar: () => setVer(null), ownerMode, onAbrir: abrirEdicao, onExcluir: onExcluirManejo ? excluirManejo : null });
  if (tela === "inicio") {
    return /* @__PURE__ */ React11.createElement(React11.Fragment, null, avisoInicio && /* @__PURE__ */ React11.createElement(Aviso, { tipo: "ok", onClose: () => setAvisoInicio("") }, avisoInicio), ownerMode && /* @__PURE__ */ React11.createElement(PendenciasLote, { dados, onDecidirLote }), ownerMode && onEfetivarNotas && /* @__PURE__ */ React11.createElement(PendenciasNotas, { dados, onEfetivarNotas, onAbrir: (id) => setVer({ id }) }), /* @__PURE__ */ React11.createElement("section", { className: "sheet pad", "data-testid": "geral-inicio" }, /* @__PURE__ */ React11.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Manejo geral"), /* @__PURE__ */ React11.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Pour-on, brinco mosquicida, verm\xEDfugo, vacina ou s\xF3 confer\xEAncia. Escolha o lote, marque quem passou no curral e o app mostra quem faltou e quem veio de outro lote."), scriptDesatualizado && /* @__PURE__ */ React11.createElement(Aviso, null, "A planilha ainda n\xE3o aceita o manejo geral (precisa do script 13). ", ownerMode ? "Implante a vers\xE3o nova do script." : "Avise o propriet\xE1rio."), /* @__PURE__ */ React11.createElement("button", { className: "btn wide", onClick: () => {
      setF(vazio(hoje));
      setTela("form");
    }, disabled: scriptDesatualizado }, /* @__PURE__ */ React11.createElement(Plus6, { size: 17 }), " Novo manejo"), feitos.length > 0 && /* @__PURE__ */ React11.createElement(React11.Fragment, null, /* @__PURE__ */ React11.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Manejos feitos", /* @__PURE__ */ React11.createElement("small", null, feitos.length)), feitos.slice(0, 30).map((c) => /* @__PURE__ */ React11.createElement("button", { key: c.id, className: "card-prot", onClick: () => setVer({ id: c.id }), "data-testid": `manejo-${c.id}` }, /* @__PURE__ */ React11.createElement("b", null, formatarDataBR(c.data), " \xB7 ", c.descricao), /* @__PURE__ */ React11.createElement("div", { className: "l2" }, "Lote ", c.lote, " \xB7 ", c.conferidos.length, " de ", c.esperados, " conferidos", c.faltando.length ? ` \xB7 ${c.faltando.length} faltando` : "", c.fora.length ? ` \xB7 ${c.fora.length} de fora` : "", c.notas.length ? ` \xB7 ${c.notas.length} observa\xE7\xE3o(\xF5es)` : "", c.responsavel ? ` \xB7 ${c.responsavel}` : ""))))));
  }
  function toggle(id) {
    if (soAcrescenta && jaGravados.has(id)) {
      setErro("Quem j\xE1 foi marcado neste manejo s\xF3 o propriet\xE1rio pode desmarcar.");
      return;
    }
    set("marcados", marcados.has(id) ? f.marcados.filter((x) => x !== id) : [...f.marcados.filter((x) => esperados.has(x)), id]);
  }
  function incluir(ficha) {
    setErro("");
    setF((x) => {
      if (x.incluidos.some((i) => String(i.brinco) === String(ficha.brinco) && (i.animal || "") === (ficha.animal || ""))) return x;
      return {
        ...x,
        incluidos: [...x.incluidos, { brinco: ficha.brinco, animal: ficha.animal || "" }],
        aprovar: ficha.mudar === "pendente" && !x.aprovar.includes(ficha.animal) ? [...x.aprovar, ficha.animal] : x.aprovar
      };
    });
  }
  function tirar(x) {
    setF((s2) => {
      const { [chaveNota(x)]: _tirada, ...notas } = s2.notas || {};
      return { ...s2, incluidos: s2.incluidos.filter((i) => !(String(i.brinco) === String(x.brinco) && (i.animal || "") === (x.animal || ""))), aprovar: s2.aprovar.filter((a) => a !== x.animal), notas };
    });
  }
  function anotar(chave2, texto) {
    setErro("");
    setF((s2) => ({ ...s2, notas: { ...s2.notas || {}, [chave2]: texto } }));
  }
  function rapido(m) {
    const ja = f.descricao.trim();
    const desc = ja.toLowerCase().includes(m.rotulo.toLowerCase()) ? ja : ja ? `${ja} + ${m.rotulo}` : m.rotulo;
    const aps = m.aplicacao && !f.aplicacoes.some((a) => a.tipo === m.aplicacao) ? [...f.aplicacoes, { tipo: m.aplicacao, produto: "" }] : f.aplicacoes;
    setF((x) => ({ ...x, descricao: desc, aplicacoes: aps }));
  }
  async function gravarEdicao() {
    if (gravando) return;
    const r = editarManejoGeral(dados, f.editId, {
      data: f.data,
      lote,
      descricao: f.descricao,
      responsavel: f.responsavel,
      aplicacoes: f.aplicacoes,
      esperados: itens2.map((x) => x.id),
      marcados: marcadosTodos,
      fora,
      observacoes: f.obs,
      incluirCrias,
      aprovar: f.aprovar,
      notas: f.notas
    }, { dono: !!ownerMode, hoje });
    if (r.erros && r.erros.length) {
      setErro(r.erros.join(" "));
      return;
    }
    setGravando(true);
    const res = await onCorrigirManejo(r.mudancas, `edi\xE7\xE3o de manejo ${f.descricao}`);
    setGravando(false);
    if (!res || !res.ok) {
      setErro(res && res.msg || "N\xE3o consegui gravar.");
      return;
    }
    const e = r.evento;
    const itensFora = JSON.parse(e.foraDoLote);
    const pend = itensFora.filter((x) => x.mudar === "pendente").length;
    const nNotas = itensFora.filter((x) => x.nota).length;
    const msg = [
      ownerMode ? "Manejo alterado." : "Brincos e observa\xE7\xF5es inclu\xEDdos no manejo.",
      nNotas ? `${nNotas} observa\xE7\xE3o(\xF5es) por brinco no manejo.` : "",
      r.mudancas.matrizes.length ? `${r.mudancas.matrizes.length} animal(is) mudado(s) para o lote ${e.lote}.` : "",
      pend ? `${pend} mudan\xE7a(s) de lote esperando o propriet\xE1rio confirmar.` : "",
      res.offline ? "Sem internet: ficou no celular e vai para a planilha quando a internet voltar." : "",
      modoTeste ? "(modo teste: s\xF3 na tela)" : ""
    ].filter(Boolean).join(" ");
    setF(vazio(hoje));
    setTela("inicio");
    setVer({ id: e.id, msg });
  }
  async function gravar() {
    if (editando) return gravarEdicao();
    if (gravando) return;
    const r = aplicarManejoGeral(dados, {
      data: f.data,
      lote,
      descricao: f.descricao,
      responsavel: f.responsavel,
      aplicacoes: f.aplicacoes,
      esperados: itens2.map((x) => x.id),
      marcados: marcadosTodos,
      fora,
      observacoes: f.obs,
      incluirCrias,
      dono: ownerMode,
      aprovar: f.aprovar,
      notas: f.notas
    });
    if (r.erros && r.erros.length) {
      setErro(r.erros.join(" "));
      return;
    }
    setGravando(true);
    const e = r.eventosNovos[0];
    const res = await onGravarLote(
      { estado: r.estado, eventosParaGravar: [{ tipo: "manejo", evento: e }], matrizesParaGravar: r.matrizesAlteradas, tourosParaGravar: [] },
      `manejo ${f.descricao}: lote ${lote}`
    );
    setGravando(false);
    if (!res.ok) {
      setErro(res.msg);
      return;
    }
    apagarLocal(CHAVE);
    const pend = r.eventosNovos[0] ? JSON.parse(e.foraDoLote).filter((x) => x.mudar === "pendente").length : 0;
    const nSem = JSON.parse(e.foraDoLote).filter(semCad).length;
    const nNotas = JSON.parse(e.foraDoLote).filter((x) => x.nota).length;
    const msg = [
      "Manejo gravado.",
      nSem ? `${nSem} brinco(s) sem cadastro anotado(s).` : "",
      nNotas ? `${nNotas} observa\xE7\xE3o(\xF5es) por brinco gravada(s)${ownerMode ? ' (ficam em "Observa\xE7\xF5es para efetivar")' : " para o propriet\xE1rio efetivar"}.` : "",
      r.matrizesAlteradas.length ? `${r.matrizesAlteradas.length} animal(is) mudado(s) para o lote ${lote}.` : "",
      pend ? `${pend} mudan\xE7a(s) de lote esperando o propriet\xE1rio confirmar.` : "",
      res.offline ? "Sem internet: ficou no celular e vai para a planilha quando a internet voltar." : "",
      modoTeste ? "(modo teste: s\xF3 na tela)" : ""
    ].filter(Boolean).join(" ");
    setF(vazio(hoje));
    setTela("inicio");
    setVer({ id: e.id, msg });
  }
  const nMarc = itens2.filter((x) => marcados.has(x.id)).length;
  const total = nMarc + fora.length;
  const nSemCad = fora.filter(semCad).length;
  const foraOutro = fora.filter((x) => !semCad(x));
  const semCadastro = fora.filter(semCad);
  return /* @__PURE__ */ React11.createElement("section", { className: "sheet pad", "data-testid": "geral-form" }, /* @__PURE__ */ React11.createElement("button", { className: "btn quiet sm", onClick: () => editando ? sairDaEdicao() : setTela("inicio"), style: { marginBottom: 10 } }, /* @__PURE__ */ React11.createElement(ArrowLeft3, { size: 15 }), " ", editando ? "Voltar sem salvar" : "Voltar (o rascunho fica guardado)"), /* @__PURE__ */ React11.createElement("h2", { className: "h2", style: { marginTop: 0 } }, !editando ? "Novo manejo" : ownerMode ? "Editar manejo" : "Incluir brincos e observa\xE7\xF5es"), scriptDesatualizado && /* @__PURE__ */ React11.createElement(Aviso, null, "A planilha ainda n\xE3o aceita o manejo geral (precisa do script 13)."), soAcrescenta ? /* @__PURE__ */ React11.createElement("div", { className: "sub", "data-testid": "cabecalho-travado", style: { marginTop: 0 } }, /* @__PURE__ */ React11.createElement("b", null, formatarDataBR(f.data), " \xB7 lote ", lote, " \xB7 ", f.descricao), f.responsavel ? ` \xB7 ${f.responsavel}` : "", /* @__PURE__ */ React11.createElement("div", { style: { fontSize: 13, marginTop: 4 } }, "Aqui voc\xEA inclui mais brincos e escreve ou corrige observa\xE7\xF5es. O que j\xE1 foi gravado fica como est\xE1: s\xF3 o propriet\xE1rio muda o manejo ou tira brincos.")) : /* @__PURE__ */ React11.createElement(React11.Fragment, null, /* @__PURE__ */ React11.createElement("div", { className: "grid2" }, /* @__PURE__ */ React11.createElement("div", { className: "fld" }, /* @__PURE__ */ React11.createElement("label", { htmlFor: "mg-data" }, "Data"), /* @__PURE__ */ React11.createElement("input", { id: "mg-data", type: "date", value: f.data, onChange: (e) => set("data", e.target.value) })), /* @__PURE__ */ React11.createElement("div", { className: "fld" }, /* @__PURE__ */ React11.createElement("label", { htmlFor: "mg-lote" }, "Lote"), /* @__PURE__ */ React11.createElement("select", { id: "mg-lote", value: f.lote, onChange: (e) => setF((x) => ({ ...x, lote: e.target.value, marcados: [], incluirCrias: null })) }, /* @__PURE__ */ React11.createElement("option", { value: "" }, "Escolha o lote"), lotes.map((l) => /* @__PURE__ */ React11.createElement("option", { key: l.lote, value: l.lote }, l.lote, " (", l.n, ")")), /* @__PURE__ */ React11.createElement("option", { value: OUTRO }, "Outro lote (digitar)")))), f.lote === OUTRO && /* @__PURE__ */ React11.createElement("div", { className: "fld" }, /* @__PURE__ */ React11.createElement("label", { htmlFor: "mg-lote-novo" }, "Nome do lote"), /* @__PURE__ */ React11.createElement("input", { id: "mg-lote-novo", value: f.loteDigitado, onChange: (e) => {
    setErro("");
    setF((x) => ({ ...x, loteDigitado: e.target.value }));
  }, placeholder: "Ex.: Pasto da grota" })), /* @__PURE__ */ React11.createElement("div", { className: "fld" }, /* @__PURE__ */ React11.createElement("label", { htmlFor: "mg-desc" }, "Manejo (o que est\xE1 sendo feito)"), /* @__PURE__ */ React11.createElement("div", { className: "pills", style: { marginTop: 0 } }, MANEJOS_RAPIDOS.map((m) => /* @__PURE__ */ React11.createElement("button", { key: m.rotulo, type: "button", "aria-pressed": f.descricao.toLowerCase().includes(m.rotulo.toLowerCase()), onClick: () => rapido(m) }, m.rotulo))), /* @__PURE__ */ React11.createElement("input", { id: "mg-desc", value: f.descricao, onChange: (e) => set("descricao", e.target.value), placeholder: "Ex.: Pour-on no lombo e confer\xEAncia" })), /* @__PURE__ */ React11.createElement("div", { className: "fld" }, /* @__PURE__ */ React11.createElement("label", { htmlFor: "mg-resp" }, "Respons\xE1vel"), /* @__PURE__ */ React11.createElement("input", { id: "mg-resp", value: f.responsavel, onChange: (e) => set("responsavel", e.target.value) })), /* @__PURE__ */ React11.createElement(AplicacoesEditor, { valor: f.aplicacoes, onChange: (a) => set("aplicacoes", a) })), !lote && /* @__PURE__ */ React11.createElement("p", { className: "sub", "data-testid": "geral-sem-lote" }, f.lote === OUTRO ? "Digite o nome do lote novo para come\xE7ar a conferir os brincos." : 'Escolha o lote (ou "Outro lote") para conferir os brincos.'), lote && /* @__PURE__ */ React11.createElement(React11.Fragment, null, comCrias && /* @__PURE__ */ React11.createElement("label", { className: "chk-lin", style: { margin: "4px 0 10px" } }, /* @__PURE__ */ React11.createElement("input", { type: "checkbox", checked: incluirCrias, onChange: (e) => set("incluirCrias", e.target.checked), "data-testid": "incluir-crias" }), "Incluir as crias ao p\xE9 (bezerros mamando das vacas deste lote)"), /* @__PURE__ */ React11.createElement(Rotulo, null, "Conferir os brincos do lote ", lote), itens2.length === 0 && /* @__PURE__ */ React11.createElement("p", { className: "sub", "data-testid": "lote-sem-animais" }, 'Este lote ainda n\xE3o tem animais no cadastro. Digite o brinco de cada animal que passar: se ele existe em outro lote, o app mostra a situa\xE7\xE3o dele e inclui com a observa\xE7\xE3o; se n\xE3o existe em lugar nenhum, inclui anotado como "sem cadastro".'), /* @__PURE__ */ React11.createElement(ConferirBrincos, { dados, lote, hoje, itens: itens2, marcados, onToggle: toggle, incluidos: f.incluidos, onIncluir: incluir, indice, esperados, rotuloContador: "conferidos", notas: f.notas || {}, onNota: anotar }), fora.length > 0 && /* @__PURE__ */ React11.createElement("div", { className: "fora-lote", "data-testid": "fora-lote" }, foraOutro.length > 0 && /* @__PURE__ */ React11.createElement(Rotulo, null, "Inclu\xEDdos de fora da lista do lote (", foraOutro.length, ")"), foraOutro.map((x) => /* @__PURE__ */ React11.createElement("div", { key: `${x.animal}-${x.brinco}`, className: "fora-lin", "data-testid": `fora-${x.brinco}` }, /* @__PURE__ */ React11.createElement("div", { className: "fora-top" }, /* @__PURE__ */ React11.createElement("b", { className: "b" }, x.brinco), /* @__PURE__ */ React11.createElement("span", { className: "late" }, x.obs), !(soAcrescenta && x.manter) && /* @__PURE__ */ React11.createElement("button", { type: "button", className: "x-peq", "aria-label": `Tirar ${x.brinco}`, onClick: () => tirar(x) }, /* @__PURE__ */ React11.createElement(X3, { size: 16 }))), x.sit && /* @__PURE__ */ React11.createElement("div", { className: "sub fora-sit", style: { margin: "2px 0 0", fontSize: 13 } }, x.sit), /* @__PURE__ */ React11.createElement(CampoNota, { brinco: x.brinco, valor: (f.notas || {})[chaveNota(x)], onChange: (t) => anotar(chaveNota(x), t) }), x.mudar === "pendente" && (ownerMode ? /* @__PURE__ */ React11.createElement("label", { className: "chk-lin", style: { fontSize: 14 } }, /* @__PURE__ */ React11.createElement(
    "input",
    {
      type: "checkbox",
      checked: f.aprovar.includes(x.animal),
      "aria-label": `Mudar ${x.brinco} para o lote ${lote}`,
      onChange: (e) => set("aprovar", e.target.checked ? [...f.aprovar, x.animal] : f.aprovar.filter((a) => a !== x.animal))
    }
  ), "Mudar para o lote ", lote) : /* @__PURE__ */ React11.createElement("div", { className: "sub", style: { fontSize: 13 } }, "A mudan\xE7a para o lote ", lote, " vai para o propriet\xE1rio confirmar.")))), semCadastro.length > 0 && /* @__PURE__ */ React11.createElement("div", { style: { marginTop: foraOutro.length ? 10 : 0 } }, /* @__PURE__ */ React11.createElement(Rotulo, null, "Sem cadastro (", semCadastro.length, ")"), /* @__PURE__ */ React11.createElement("p", { className: "sub", style: { margin: "0 0 4px", fontSize: 13 } }, "N\xE3o est\xE3o no banco de dados nem em nenhum lote. Ficam anotados no manejo.")), semCadastro.map((x) => /* @__PURE__ */ React11.createElement("div", { key: `sc-${x.brinco}`, className: "fora-lin", "data-testid": `fora-${x.brinco}` }, /* @__PURE__ */ React11.createElement("div", { className: "fora-top" }, /* @__PURE__ */ React11.createElement("b", { className: "b" }, x.brinco), /* @__PURE__ */ React11.createElement("span", { className: "late" }, x.obs), !(soAcrescenta && x.manter) && /* @__PURE__ */ React11.createElement("button", { type: "button", className: "x-peq", "aria-label": `Tirar ${x.brinco}`, onClick: () => tirar(x) }, /* @__PURE__ */ React11.createElement(X3, { size: 16 }))), /* @__PURE__ */ React11.createElement(CampoNota, { brinco: x.brinco, valor: (f.notas || {})[chaveNota(x)], onChange: (t) => anotar(chaveNota(x), t) }))))), !soAcrescenta && /* @__PURE__ */ React11.createElement("div", { className: "fld", style: { marginTop: 12 } }, /* @__PURE__ */ React11.createElement("label", { htmlFor: "mg-obs" }, "Observa\xE7\xE3o"), /* @__PURE__ */ React11.createElement("input", { id: "mg-obs", value: f.obs, onChange: (e) => set("obs", e.target.value) })), erro && /* @__PURE__ */ React11.createElement(Aviso, null, erro), /* @__PURE__ */ React11.createElement("button", { className: "btn wide", style: { marginTop: 8 }, onClick: gravar, disabled: gravando || total === 0 || scriptDesatualizado }, gravando ? /* @__PURE__ */ React11.createElement(Loader26, { size: 18, className: "spin" }) : /* @__PURE__ */ React11.createElement(Save6, { size: 18 }), " ", editando ? "Salvar altera\xE7\xF5es" : "Gravar manejo", " (", nMarc, " de ", itens2.length, fora.length ? ` + ${fora.length} de fora${nSemCad ? `, ${nSemCad} sem cadastro` : ""}` : "", ")"), total === 0 && !scriptDesatualizado && /* @__PURE__ */ React11.createElement("p", { className: "sub", "data-testid": "dica-gravar", style: { textAlign: "center", marginTop: 8 } }, "Para gravar: marque quem passou ou digite um brinco."), lote && itens2.length > nMarc && nMarc > 0 && /* @__PURE__ */ React11.createElement("p", { className: "sub", style: { textAlign: "center" } }, /* @__PURE__ */ React11.createElement(ClipboardCheck, { size: 14, style: { verticalAlign: -2 } }), " ", itens2.length - nMarc, " ainda n\xE3o marcado(s): ao gravar, entram como faltando."));
}

// src/telas/Manejo.jsx
function Manejo({ dados, hoje, ownerMode, modoTeste, onGravarLote, onSalvarProtocolo, onSalvarConfig, scriptAntes13, onDecidirLote, onEfetivarNotas, onCorrigirManejo, onExcluirManejo, novoProtocolo }) {
  const [aba, setAba] = useState11("protocolos");
  const [novo, setNovo] = useState11(novoProtocolo || null);
  const [volta, setVolta] = useState11(0);
  const pend = pendenciasVacinas(dados, dados.config, hoje).filter((p) => p.nivel !== "futura").length;
  const ativos2 = (dados.protocolos || []).filter((p) => p.status !== "Encerrado").length;
  const pendLote = ownerMode ? pendenciasLote(dados).length + pendenciasNotas(dados).length : 0;
  return /* @__PURE__ */ React12.createElement("div", { className: "wrap" }, /* @__PURE__ */ React12.createElement("div", { className: "head" }, /* @__PURE__ */ React12.createElement("div", null, /* @__PURE__ */ React12.createElement("small", null, "Curral"), /* @__PURE__ */ React12.createElement("h1", null, "Manejo"))), /* @__PURE__ */ React12.createElement(
    IndexTabs,
    {
      rotulo: "Manejo",
      value: aba,
      onChange: (a) => {
        setAba(a);
        setVolta((n) => n + 1);
      },
      tabs: [{ id: "protocolos", label: "Protocolos", count: ativos2 }, { id: "vacinas", label: "Vacinas", count: pend }, { id: "geral", label: "Geral", count: pendLote || void 0 }, { id: "inducao", label: "Indu\xE7\xE3o" }]
    }
  ), aba === "protocolos" && /* @__PURE__ */ React12.createElement(Protocolos, { key: `p${volta}`, dados, hoje, ownerMode, modoTeste, onSalvarProtocolo, onGravarLote, abrirNovo: novo, onNovoConsumido: () => setNovo(null) }), aba === "geral" && /* @__PURE__ */ React12.createElement(ManejoGeral, { key: `g${volta}`, dados, hoje, ownerMode, modoTeste, scriptDesatualizado: !!scriptAntes13, onGravarLote, onDecidirLote, onEfetivarNotas, onCorrigirManejo, onExcluirManejo }), aba === "inducao" && /* @__PURE__ */ React12.createElement(Inducao, { key: `i${volta}`, dados, hoje, ownerMode, modoTeste, onGravarLote }), aba === "vacinas" && /* @__PURE__ */ React12.createElement(Vacinas, { key: `v${volta}`, dados, hoje, ownerMode, modoTeste, onGravarLote, onSalvarConfig }));
}

// src/estilos.js
var CSS = `
:root{
  --bg:#131B16; --s1:#1C2620; --s2:#243029; --line:#33423A; --line2:#2B382F;
  --tx:#EFEADD; --mut:#A9B5AA; --amber:#E0A458; --amber-bg:rgba(224,164,88,.14);
  --green:#8DBB78; --late:#F0937A; --late-bg:rgba(240,147,122,.14); --blue:#8FB4C9;
  --disp:'Newsreader',Georgia,'Times New Roman',serif;
  --body:'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif;
  --mono:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,monospace;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:var(--bg);color:var(--tx);font-family:var(--body);-webkit-text-size-adjust:100%}
button,input,select,textarea{font-family:inherit;color:inherit}
button{cursor:pointer}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid var(--amber);outline-offset:2px}
.num{font-family:var(--mono);font-variant-numeric:tabular-nums}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* ---- estrutura ---- */
.app{min-height:100vh;display:flex}
.side{display:none}
.main{flex:1;min-width:0;padding-bottom:calc(84px + env(safe-area-inset-bottom))}
.wrap{max-width:1000px;margin:0 auto;padding:0 16px}
.topbar{position:sticky;top:0;z-index:20;background:rgba(19,27,22,.94);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.topbar .in{max-width:1000px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:10px}
.brand{display:flex;flex-direction:column;line-height:1.05;min-width:0;flex:1}
.brand small{font:600 10.5px var(--mono);letter-spacing:.14em;color:var(--amber);text-transform:uppercase}
.brand b{font:600 21px var(--disp);letter-spacing:.005em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 10px;border-radius:6px;border:1px solid var(--line);background:var(--s1);color:var(--tx);font:600 12.5px var(--mono);letter-spacing:.04em}
.chip select{appearance:none;-webkit-appearance:none;background:transparent;border:none;font:600 12.5px var(--mono);color:inherit;padding:0 2px;height:100%;cursor:pointer}
.chip select option{background:var(--s1);color:var(--tx)}
.chip.lock{width:40px;justify-content:center;padding:0}
.chip.on{border-color:var(--amber);color:var(--amber)}
.chip.fila-off{border-color:var(--amber);color:var(--amber);background:var(--amber-bg)}
.chip.fila-erro{border-color:var(--late);color:var(--late);background:var(--late-bg)}
.lado-fila{display:none}
@media (min-width:900px){.lado-fila{display:flex;justify-content:flex-end;max-width:1000px;margin:12px auto 0;padding:0 16px}}
.ficha-rapida{border:1px solid var(--line);border-left:3px solid var(--green);border-radius:6px;background:var(--s2);padding:9px 12px;margin:8px 0 12px;font-size:13.5px;line-height:1.5}
.ficha-rapida b{font:600 15px var(--mono)}
.ficha-rapida .lin{display:flex;flex-wrap:wrap;gap:4px 14px;color:var(--mut)}
.ficha-rapida .lin span b{font:600 13.5px var(--body);color:var(--tx)}
.ficha-rapida.ruim{border-left-color:var(--late)}
.ficha-rapida.atencao{border-left-color:var(--amber)}
.tag2x{display:inline-block;font:700 11px var(--mono) !important;padding:1px 6px;border-radius:4px;background:var(--amber);color:#1B140A !important;margin-left:6px;vertical-align:middle;letter-spacing:.03em}
.idade-md{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.apl-lin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 40px;gap:8px;align-items:center;margin-bottom:8px}
.apl-lin select,.apl-lin input{min-height:44px}
.contador{font:600 13px var(--mono);letter-spacing:.04em;color:var(--amber);text-transform:uppercase;margin-top:6px}
.marcar{border:1px solid var(--line);border-radius:8px;overflow:hidden;margin-top:10px;background:var(--s1)}
.marca-lin{border-bottom:1px solid var(--line2);border-left:4px solid transparent}
.marca-lin.on{border-left-color:var(--green);background:rgba(141,187,120,.08)}
.marca-bt{display:grid;grid-template-columns:32px 80px minmax(0,1fr);gap:10px;align-items:center;width:100%;min-height:58px;padding:6px 12px;background:transparent;border:none;color:inherit;text-align:left}
.marca-bt .caixa{width:28px;height:28px;border-radius:6px;border:2px solid var(--line);display:grid;place-items:center;color:#1B140A}
.marca-lin.on .caixa{background:var(--green);border-color:var(--green)}
.marca-bt .b{font:600 18px var(--mono)}
.marca-bt .two{display:flex;flex-direction:column;line-height:1.3;min-width:0}
.marca-bt .two b{font-size:14.5px;font-weight:600}
.marca-bt .two span{font-size:12.5px;color:var(--mut)}
.marca-bt .two span.late{color:var(--late)}
.marca-bt .two span.soon{color:var(--amber)}
.marca-bt .two span.good{color:var(--green)}
.tec-bt{flex:none;min-height:38px;min-width:52px;padding:0 10px;border-radius:6px;border:1px solid var(--line);background:var(--s2);color:var(--tx);font:700 13px var(--mono)}
.marca-topo{display:flex;align-items:stretch}
.marca-topo .marca-bt{flex:1;min-width:0;width:auto}
.nota-bt{flex:none;width:52px;border:none;border-left:1px solid var(--line2);background:transparent;color:var(--mut);display:grid;place-items:center}
.nota-bt.tem{color:var(--amber)}
.nota-cx{padding:0 12px 10px 54px}
.nota-txt{padding:0 12px 8px 54px;font-size:13px;color:var(--amber);line-height:1.35;overflow-wrap:anywhere}
.nota-inp{width:100%;min-height:44px;padding:8px 10px;border-radius:6px;border:1px solid var(--line);background:var(--bg);font-size:15.5px;color:var(--tx)}
.nota-quem{font-size:13px;color:var(--mut)}
.nota-corpo{white-space:pre-wrap;overflow-wrap:anywhere;color:var(--amber)}
.link-lin{display:block;text-align:left;background:none;border:none;padding:0;color:var(--mut);text-decoration:underline;text-decoration-color:var(--line)}
.ficha-busca{border:1px solid var(--line);border-left:4px solid var(--line);border-radius:8px;background:var(--s2);padding:10px 12px;margin:10px 0}
.tag-dup{font:600 11.5px var(--mono);letter-spacing:.04em;text-transform:uppercase;color:var(--amber);background:var(--amber-bg);border:1px solid var(--amber);border-radius:5px;padding:1px 6px;white-space:nowrap}
.alerta-dup{border:1px solid var(--amber);border-left:4px solid var(--amber);border-radius:8px;background:var(--amber-bg);padding:10px 12px;margin:10px 0}
.alerta-dup .ad-tit{font-weight:700;font-size:15.5px;color:var(--amber)}
.alerta-dup .ad-sub{font-size:14px;margin:4px 0 8px;line-height:1.4}
.alerta-dup .ad-op{display:block;width:100%;text-align:left;min-height:48px;margin:0 0 8px;padding:8px 12px;border-radius:8px;border:1px solid var(--line);background:var(--s2);color:var(--tx);font-size:14px}
.alerta-dup .ad-op b{display:block;font-size:16px}
.alerta-dup .ad-op span{display:block;color:var(--mut);font-size:13px;margin-top:2px;line-height:1.35}
.ficha-busca.good{border-left-color:var(--green)}
.ficha-busca.soon{border-left-color:var(--amber)}
.ficha-busca.late{border-left-color:var(--late)}
.ficha-busca .fb-topo{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.ficha-busca .fb-topo .b{font:600 22px var(--mono)}
.ficha-busca .fb-tit{font-weight:600;font-size:15px}
.ficha-busca .fb-sit{font-weight:600;font-size:15px;margin-top:4px;line-height:1.35}
.ficha-busca .fb-sit.good{color:var(--green)}
.ficha-busca .fb-sit.soon{color:var(--amber)}
.ficha-busca .fb-sit.late{color:var(--late)}
.ficha-busca .fb-lin{font-size:13.5px;color:var(--mut);margin-top:3px;line-height:1.4}
.ficha-busca .fb-lin b{color:var(--tx);font-weight:600}
.ficha-busca .fb-obs{font-size:13.5px;margin:6px 0 8px;line-height:1.35}
.ficha-busca .fb-obs.good{color:var(--green)}
.ficha-busca .fb-obs.soon{color:var(--amber)}
.ficha-busca .fb-obs.late{color:var(--late)}
.marca-extra{padding:0 12px 10px 56px}
.marca-extra select{min-height:40px}
.pills{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.pills button{min-height:36px;padding:0 12px;border-radius:18px;border:1px solid var(--line);background:var(--bg);color:var(--tx);font:600 13px var(--body)}
.pills button[aria-pressed=true]{border-color:var(--amber);color:var(--amber);background:var(--amber-bg)}
.toque-lin{border-bottom:1px solid var(--line2);padding:10px 14px;border-left:4px solid transparent}
.toque-lin.cheia{border-left-color:var(--green)}
.toque-lin.vazia{border-left-color:var(--amber)}
.toque-lin.descarte{border-left-color:var(--late)}
.toque-lin.ausente{opacity:.6}
.toque-lin .cab{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.toque-lin .cab .b{font:600 22px var(--mono)}
.toque-lin .info{font-size:12.8px;color:var(--mut);line-height:1.45;margin-top:2px}
.toque-lin .info b{color:var(--tx);font-weight:600}
.res-bts{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:6px;margin-top:8px}
.res-bts button{min-height:46px;border-radius:6px;border:1.5px solid var(--line);background:var(--bg);color:var(--tx);font:700 14px var(--body)}
.res-bts button.cheia[aria-pressed=true]{background:var(--green);border-color:var(--green);color:#10200F}
.res-bts button.vazia[aria-pressed=true]{background:var(--amber);border-color:var(--amber);color:#1B140A}
.res-bts button.descarte[aria-pressed=true]{background:var(--late);border-color:var(--late);color:#250C06}
.res-bts button.aus[aria-pressed=true]{background:var(--s2);border-color:var(--mut)}
.toque-lin .mais{display:grid;grid-template-columns:110px minmax(0,1fr);gap:8px;margin-top:8px;align-items:center}
.toque-lin .mais input,.toque-lin .mais select{min-height:42px}
.toque-lin .calc{font-size:12.8px;color:var(--green);margin-top:6px;line-height:1.4}
.toque-lin .avs{font-size:12.8px;color:var(--late);margin-top:6px}
.pend-lote{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line2)}
.pend-lote .b{font:600 17px var(--mono)}
.pend-lote .l2{font-size:14px;margin-top:2px}
.pend-lote .l3{font-size:12.5px;color:var(--mut);margin-top:2px}
.pend-bts{display:flex;gap:6px;flex:none}
.fora-lote{margin-top:14px;padding:10px 12px;border:1px solid var(--late);border-radius:8px;background:var(--late-bg)}
.fora-lin{padding:6px 0;border-bottom:1px solid var(--line2)}
.fora-lin:last-child{border-bottom:none}
.fora-top{display:grid;grid-template-columns:70px minmax(0,1fr) 32px;gap:8px;align-items:center}
.fora-top .b{font:600 16px var(--mono)}
.fora-top .late{font-size:13.5px}
.chk input{width:20px;height:20px;accent-color:var(--amber)}
.chk-lin{display:flex;gap:10px;align-items:center;line-height:1.35;text-transform:none;letter-spacing:0;font-family:var(--body)}
.chk-lin input{width:22px;height:22px;flex:none;accent-color:var(--amber)}
.conf-pes-cols{display:grid;grid-template-columns:1fr;gap:14px}
@media (min-width:700px){.conf-pes-cols{grid-template-columns:1fr 1fr}}
.conf-pes-tit{font:600 12px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin-bottom:6px}
.conf-pes-tit.late{color:var(--late)}
.sb-item{border:1px solid var(--line);border-radius:8px;margin-bottom:6px;background:var(--bg)}
.sb-item.on{border-color:var(--late)}
.sb-bt{display:flex;gap:10px;align-items:baseline;width:100%;background:transparent;border:none;color:inherit;padding:10px 12px;text-align:left;min-height:44px}
.sb-bt b{font:600 16px var(--mono)}
.sb-bt span{font-size:13.5px;color:var(--mut)}
.sb-escolha{display:flex;gap:8px;padding:0 10px 10px;flex-wrap:wrap}
.sb-escolha select{flex:1 1 200px;min-height:44px;padding:8px 10px;border-radius:6px;border:1px solid var(--line);background:var(--s1);color:var(--tx);font-size:15px}
.np-chips{display:flex;flex-wrap:wrap;gap:6px}
.np-chip{font:500 12.5px var(--mono);padding:4px 8px;border-radius:5px;background:var(--amber-bg);color:var(--tx)}
.np-chip b{font-weight:700}
.rep-lin{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line2)}
.rep-lin>b{font:600 16px var(--mono);min-width:56px}
.rep-peso{display:inline-flex;gap:6px;align-items:center;font:500 14px var(--mono)}
#pesar-sinal{width:100%}
.card-prot{display:block;width:100%;text-align:left;background:var(--s1);border:1px solid var(--line);border-radius:8px;padding:12px 14px;margin-bottom:10px;color:inherit}
.card-prot b{font:600 17px var(--body)}
.card-prot .l2{font-size:13px;color:var(--mut);margin-top:3px;line-height:1.45}
.card-prot .prox{font:600 12.5px var(--mono);color:var(--amber);margin-top:6px;text-transform:uppercase;letter-spacing:.04em}
.manejo-lin{display:grid;grid-template-columns:62px 92px minmax(0,1fr) auto;gap:8px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line2);font-size:14px}
.manejo-lin .d{font:600 15px var(--mono);color:var(--amber)}
.manejo-ed{display:grid;grid-template-columns:76px minmax(0,1fr) 40px;gap:6px;align-items:start;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid var(--line2)}
.manejo-ed>div{grid-column:1/-1;grid-row:2}
.manejo-ed input,.manejo-ed textarea{min-height:42px}
.manejo-ed textarea{grid-column:3/4;min-height:42px}
.vac-tag{display:inline-block;font:600 11.5px var(--body);padding:2px 7px;border-radius:4px;margin-top:4px}
.vac-tag.ok{background:rgba(141,187,120,.15);color:var(--green)}
.vac-tag.pendente{background:var(--amber-bg);color:var(--amber)}
.vac-tag.atrasada{background:var(--late-bg);color:var(--late)}
.grp-vac{border:1px solid var(--line);border-radius:8px;margin-bottom:14px;overflow:hidden;background:var(--s1)}
.grp-vac>header{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;background:var(--s2);flex-wrap:wrap}
.grp-vac>header b{font:600 16px var(--body)}



.bnav{position:fixed;left:0;right:0;bottom:0;z-index:30;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;height:calc(64px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);background:var(--s1);border-top:1px solid var(--line)}
.bnav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:none;background:transparent;color:var(--mut);font:600 10.5px var(--mono);letter-spacing:.07em;text-transform:uppercase;border-top:3px solid transparent;margin-top:-1px;min-width:0}
.bnav button[aria-current=page]{color:var(--amber);border-top-color:var(--amber);background:var(--bg)}
.bnav svg{width:21px;height:21px}
.bnav.mini button{font-size:9.5px;letter-spacing:.02em}
.bnav.micro button{font:600 9px var(--body);letter-spacing:0;text-transform:none;padding:0 1px;overflow:hidden;white-space:nowrap}
.bnav.micro svg{width:19px;height:19px}
.sel-row .two b{white-space:nowrap}
.sel-row .two span{font-size:13px;line-height:1.25}

.banner-teste{background:var(--amber);color:#1B140A;font:600 12.5px var(--body);padding:8px 16px;display:flex;gap:10px;align-items:center;justify-content:center;text-align:center;flex-wrap:wrap}
.banner-teste button{border:1.5px solid #1B140A;background:transparent;border-radius:5px;padding:3px 10px;font:600 12px var(--mono);color:#1B140A}
.aviso{display:flex;gap:10px;align-items:flex-start;background:var(--late-bg);border:1px solid var(--late);border-radius:8px;padding:10px 12px;margin:14px 0;font-size:14px;line-height:1.4}
.aviso.info{background:var(--amber-bg);border-color:var(--amber)}
.aviso.ok{background:rgba(141,187,120,.12);border-color:var(--green)}
.aviso button.x{margin-left:auto;background:none;border:none;color:var(--mut);padding:2px}

@media (min-width:900px){
  .side{display:flex;flex-direction:column;width:244px;flex:none;position:sticky;top:0;height:100vh;padding:22px 16px;background:var(--s1);border-right:1px solid var(--line);gap:6px}
  .side .brand{margin-bottom:18px;padding:0 6px;flex:none}
  .side .brand b{font-size:25px;white-space:normal}
  .side nav{display:flex;flex-direction:column;gap:2px}
  .side nav button{display:flex;align-items:center;gap:12px;height:46px;padding:0 12px;border:none;border-left:3px solid transparent;border-radius:0 6px 6px 0;background:transparent;color:var(--mut);font:600 14px var(--body);text-align:left}
  .side nav button svg{width:19px;height:19px;flex:none}
  .side nav button:hover{background:var(--s2);color:var(--tx)}
  .side nav button[aria-current=page]{background:var(--s2);color:var(--amber);border-left-color:var(--amber)}
  .side .foot{margin-top:auto;display:flex;flex-direction:column;gap:8px}
  .side .chip{height:42px;width:100%;justify-content:space-between}
  .bnav{display:none}
  .topbar{display:none}
  .main{padding-bottom:48px}
  .wrap{padding:0 28px}
}

/* ---- t\xEDtulos de tela ---- */
.head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;padding:22px 0 14px}
.head small{display:block;white-space:nowrap;font:600 11px var(--mono);letter-spacing:.14em;color:var(--amber);text-transform:uppercase;margin-bottom:4px}
.head h1{margin:0;font:600 34px/1 var(--disp);letter-spacing:-.005em}
.head .acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;align-items:center;margin-left:auto}
.sub{color:var(--mut);font-size:14px;line-height:1.45;margin:0 2px 14px}
.h2{font:600 21px var(--disp);margin:26px 0 10px;display:flex;align-items:baseline;gap:10px}
.h2 small{font:500 12px var(--mono);color:var(--mut);letter-spacing:.04em}

/* ---- abas de \xEDndice (caderno) ---- */
.itabs{display:flex;gap:4px;overflow-x:auto;margin-bottom:-1px;position:relative;z-index:1;scrollbar-width:none;padding-top:2px}
.itabs::-webkit-scrollbar{display:none}
.itab{flex:none;height:44px;padding:0 16px;border:1px solid var(--line);border-bottom:none;border-radius:8px 8px 0 0;background:var(--bg);color:var(--mut);font:600 12px var(--mono);letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.itab[aria-selected=true]{background:var(--s1);color:var(--amber);box-shadow:inset 0 3px 0 var(--amber);height:46px;margin-top:-2px}
.sheet{border:1px solid var(--line);border-radius:0 8px 8px 8px;background:var(--s1);box-shadow:4px 4px 0 rgba(0,0,0,.28)}
.sheet.pad{padding:16px}
@media (min-width:600px){.sheet.pad{padding:22px}}

/* ---- formul\xE1rios ---- */
.fld{margin-bottom:14px}
.fld>label,.fld>.lbl{display:block;font:600 11.5px var(--mono);letter-spacing:.07em;text-transform:uppercase;color:var(--mut);margin-bottom:6px}
.fld .req{color:var(--amber)}
.in,.fld input,.fld select,.fld textarea{width:100%;min-height:48px;padding:10px 12px;border-radius:6px;border:1px solid var(--line);background:var(--bg);font-size:16px;color:var(--tx)}
.fld input[type=date]{font-family:var(--mono)}
.toque-lin input,.toque-lin select,.apl-lin input,.apl-lin select,.manejo-ed input,.marca-extra select,.grp-vac input,.grp-vac select,.vac-conf input,.detalhe input[type=date],[data-testid=calendario-vacinas] input:not([type=checkbox]),[data-testid=calendario-vacinas] select{width:100%;padding:8px 10px;border-radius:6px;border:1px solid var(--line);background:var(--bg);font-size:16px;color:var(--tx)}
.grp-vac input[type=date],.detalhe input[type=date]{width:auto;font-family:var(--mono);font-size:14px}
.vac-tag.ok{background:rgba(141,187,120,.15)!important;color:var(--green)!important}
.vac-tag.pendente{background:var(--amber-bg)!important;color:var(--amber)!important}
.vac-tag.atrasada{background:var(--late-bg)!important;color:var(--late)!important}
.fld textarea{min-height:200px;font:13px/1.45 var(--mono);resize:vertical}
.fld .hint{font-size:12.5px;color:var(--mut);margin-top:5px}
.grid2{display:grid;gap:0 14px}
@media (min-width:640px){.grid2{grid-template-columns:1fr 1fr}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 20px;border-radius:6px;border:1.5px solid var(--amber);background:var(--amber);color:#1B140A;font:700 15px var(--body)}
.btn.wide{width:100%}
.btn.ghost{background:transparent;color:var(--amber)}
.btn.quiet{background:var(--s2);border-color:var(--line);color:var(--tx)}
.btn.sm{min-height:38px;padding:0 12px;font-size:13px}
.btn.ok{background:var(--green);border-color:var(--green)}
.btn:disabled{opacity:.55;cursor:default}
.spin{animation:giro 1s linear infinite}
@keyframes giro{to{transform:rotate(360deg)}}


/* escolha r\xE1pida (at\xE9 3 op\xE7\xF5es) */
.seg{display:flex;gap:6px}
.seg button{flex:1;min-height:48px;padding:6px 8px;border:1px solid var(--line);background:var(--bg);border-radius:6px;font:600 15px var(--body);color:var(--tx)}
.seg button[aria-pressed=true]{background:var(--amber-bg);border-color:var(--amber);color:var(--amber)}

/* seletor de matriz com busca */
.picker{position:relative}
.picker .sug{position:absolute;left:0;right:0;top:100%;z-index:15;margin-top:2px;background:var(--s2);border:1px solid var(--line);border-radius:6px;max-height:280px;overflow:auto;box-shadow:0 8px 22px rgba(0,0,0,.45)}
.picker .sug button{display:flex;width:100%;justify-content:space-between;align-items:center;gap:10px;min-height:48px;padding:6px 12px;border:none;border-bottom:1px solid var(--line2);background:transparent;text-align:left}
.picker .sug button:hover,.picker .sug button.act{background:var(--s1)}
.picker .sel{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:48px;padding:6px 12px;border-radius:6px;border:1px solid var(--amber);background:var(--amber-bg)}
.picker .sel b{font:600 19px var(--mono)}

/* ---- livro-caixa (linhas de caderno) ---- */
.led-h,.led-r{display:grid;grid-template-columns:var(--cols);gap:8px;align-items:center;padding:0 16px}
.led-h{padding-top:9px;padding-bottom:9px;border-bottom:1px solid var(--line);font:600 10.5px var(--mono);letter-spacing:.08em;color:var(--mut);text-transform:uppercase}
.led-r{min-height:60px;padding-top:6px;padding-bottom:6px;border-bottom:1px solid var(--line2);width:100%;background:transparent;border-left:none;border-right:none;border-top:none;text-align:left;color:inherit}
button.led-r:hover{background:var(--s2)}
.led-r .b{font:600 17px var(--mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.led-r .two{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.led-r .two b{font-weight:600;font-size:15px}
.led-r .two span{font-size:13px;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.led-r .m{font:500 14px var(--mono)}
.led-r .r{text-align:right;font:600 15px var(--mono)}
.led-h .r{text-align:right}

.cols-reb{--cols:70px minmax(0,1fr) 74px 50px}
@media (min-width:700px){.cols-reb{--cols:90px minmax(0,1fr) 120px 100px}}
.led-r.cols-reb{padding-top:9px;padding-bottom:9px}
.reb-lista{display:flex;flex-direction:column;font:500 12px/17px var(--mono);white-space:nowrap}
.led-r .reb-lista.r{align-items:flex-end;font:600 12px/17px var(--mono)}
.cols-cheia{--cols:50px minmax(0,1fr) 62px 40px 74px;column-gap:8px !important}
@media (min-width:700px){.cols-cheia{--cols:90px minmax(0,1fr) 110px 90px 110px;column-gap:14px !important}}
.led-r.cols-cheia{padding-top:9px;padding-bottom:9px;align-items:start}
.led-r.cols-cheia>.b,.led-r.cols-cheia>.two{align-self:center}
.prev-col{padding-left:8px;border-left:1px solid var(--line2);display:flex;flex-direction:column;align-items:flex-end;font:600 12px/17px var(--mono)}
.prev-col b{font:600 12.5px/17px var(--mono)}
.reb-lista .mut{font-weight:400}
.led-r .two span.quebra{white-space:normal;overflow:visible;text-overflow:clip}
.parto-lin{padding:6px 0;border-bottom:1px solid var(--line2);font-size:14px}
.parto-lin:last-of-type{border-bottom:none}
.parto-lin .m{font:600 14px var(--mono)}
.parto-lin .mut{color:var(--mut)}
.parto-lin .parto-cria{color:var(--tx);margin-top:2px;line-height:1.4}
.parto-lin .parto-cria b{font:600 14px var(--mono)}
.parto-lin .parto-cria b.late{font-family:var(--body);color:var(--late)}
.late{color:var(--late)} .soon{color:var(--amber)} .good{color:var(--green)} .mut{color:var(--mut)}
.hide-s{display:none}
@media (min-width:700px){.hide-s{display:block}}
.bar-sum{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 16px;border-bottom:1px solid var(--line);background:var(--bg);font:600 11px var(--mono);letter-spacing:.08em;text-transform:uppercase}
.search{display:flex;align-items:center;gap:10px;padding:0 16px;border-bottom:1px solid var(--line)}
.search svg{width:19px;height:19px;color:var(--mut);flex:none}
.search input{flex:1;min-width:0;height:52px;border:none;background:transparent;font-size:18px;outline:none}
.empty{padding:34px 16px;text-align:center;color:var(--mut);font-size:14.5px}
.detalhe{padding:12px 16px 16px;background:var(--bg);border-bottom:1px solid var(--line2);font-size:14px;line-height:1.5;color:var(--mut)}
.detalhe b{color:var(--tx)}
.tag{display:inline-block;padding:2px 9px;border-radius:20px;font:600 11px var(--mono);letter-spacing:.05em;text-transform:uppercase;border:1px solid currentColor}

/* ---- sum\xE1rio com pontinhos ---- */
.lead{display:flex;align-items:baseline;gap:8px;padding:7px 0;font-size:15px}
.lead i{flex:1;border-bottom:2px dotted var(--line);min-width:12px;transform:translateY(-3px)}
.lead b{font:600 16px var(--mono);white-space:nowrap}
.lead.big b{font:600 22px var(--disp)}
.lead button{background:none;border:none;padding:0;color:var(--tx);text-align:left;font:inherit;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}

/* ---- indicadores ---- */
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.kpi{background:var(--s1);border:1px solid var(--line);border-radius:8px;padding:13px 14px;min-width:0}
.kpi small{display:block;font:600 10.5px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin-bottom:5px}
.kpi b{display:block;font:600 30px/1.05 var(--disp)}
.kpi span{display:block;font-size:12.5px;color:var(--mut);margin-top:3px}
.panel{background:var(--s1);border:1px solid var(--line);border-radius:8px;padding:16px;margin-bottom:16px}
.panel h3{margin:0 0 8px;font:600 19px var(--disp)}
.sbar{display:flex;height:16px;border-radius:3px;overflow:hidden;background:var(--s2);margin:8px 0 6px}
.sbar i{display:block;height:100%}
.legend{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--mut)}
.legend span::before{content:'';display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;background:var(--c)}
.mbars{display:flex;align-items:flex-end;gap:8px;height:150px;padding-top:8px}
.mbars .c{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;min-width:0}
.mbars .c i{display:block;width:100%;max-width:46px;background:var(--amber);border-radius:3px 3px 0 0;min-height:2px}
.mbars .c b{font:600 12px var(--mono)}
.mbars .c span{font:500 10.5px var(--mono);color:var(--mut)}
.cols2{display:grid;gap:16px}
@media (min-width:860px){.cols2{grid-template-columns:1fr 1fr}}

/* ---- tabelas (relat\xF3rios / planilha) ---- */
.tbwrap{overflow-x:auto;border:1px solid var(--line);border-radius:8px;background:var(--s1)}
table.tb{border-collapse:collapse;width:100%;font-size:14px}
table.tb th{position:sticky;top:0;background:var(--bg);padding:9px 12px;text-align:left;font:600 10.5px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mut);border-bottom:1px solid var(--line);white-space:nowrap}
table.tb td{padding:8px 12px;border-bottom:1px solid var(--line2);white-space:nowrap;vertical-align:top}
table.tb td.wrapt{white-space:normal;min-width:230px}
table.tb tr:nth-child(even) td{background:rgba(255,255,255,.015)}
.led-h.com-n,.led-r.com-n{grid-template-columns:30px var(--cols);padding-left:10px}
.led-n{font:500 12px var(--mono);color:var(--mut);text-align:right}
.sel-row.com-n{grid-template-columns:34px 30px var(--cols)}
.sel-resumo{position:sticky;top:66px;z-index:6;display:flex;flex-wrap:wrap;gap:6px 18px;align-items:baseline;margin:10px 0;padding:10px 14px;background:var(--s2);border:1px solid var(--amber);border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.sel-resumo b{font:700 22px var(--mono);color:var(--tx)}
.sel-resumo .gr{display:flex;flex-direction:column;line-height:1.15}
.sel-resumo .gr small{font:600 10px var(--mono);letter-spacing:.09em;text-transform:uppercase;color:var(--mut)}
.sel-resumo .meta{flex-basis:100%;font:500 13px var(--body);color:var(--mut)}
.sel-resumo .meta .ok{color:var(--green)}
.sel-resumo .meta .al{color:var(--amber)}
@media (min-width:900px){.sel-resumo{top:8px}}
@media print{.sel-resumo{position:static;box-shadow:none}}
table.tb .r{text-align:right}
table.tb th.nn,table.tb td.nn{width:1%;min-width:0;padding-left:8px;padding-right:6px;text-align:right;font:500 12px var(--mono);font-variant-numeric:tabular-nums;color:var(--mut);white-space:nowrap}
table.tb td.nn{border-right:1px solid var(--line2)}
table.tb .mono{font-family:var(--mono);font-variant-numeric:tabular-nums}
.nota{font-size:13px;color:var(--mut);margin:6px 2px 10px}

/* confer\xEAncia do lote por foto */
.lote-item{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;align-items:start;padding:11px 14px;border-bottom:1px solid var(--line2)}
.lote-item:last-child{border-bottom:none}
.lote-item .n{font:600 13px var(--mono);color:var(--amber);padding-top:2px}
.lote-item .txt{display:flex;flex-direction:column;gap:2px;min-width:0}
.lote-item .txt b{font-weight:600;font-size:14.5px;line-height:1.3}
.lote-item .txt span{font-size:13px;color:var(--mut);line-height:1.35}
.lote-item .m{font:500 13px var(--mono);padding-top:2px;white-space:nowrap}

/* ---- janela (modal) ---- */
.ov{position:fixed;inset:0;z-index:50;background:rgba(5,9,7,.72);display:flex;align-items:flex-end;justify-content:center}
.ov .box{width:100%;max-width:560px;max-height:92vh;overflow:auto;background:var(--s1);border:1px solid var(--line);border-radius:14px 14px 0 0;padding:18px 18px calc(22px + env(safe-area-inset-bottom))}
@media (min-width:640px){.ov{align-items:center}.ov .box{border-radius:12px}}
.ov .top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.ov h2{margin:0;font:600 26px var(--disp)}
.ov .x{width:44px;height:44px;border:none;background:var(--s2);border-radius:6px;display:flex;align-items:center;justify-content:center}
.hist{list-style:none;margin:0;padding:0}
.hist li{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px dotted var(--line);font-size:14px}
.hist li span:last-child{font-family:var(--mono);color:var(--mut);white-space:nowrap}

details.ferr{margin-top:22px;border:1px dashed var(--line);border-radius:8px;padding:0 14px}
details.ferr summary{min-height:48px;display:flex;align-items:center;cursor:pointer;color:var(--mut);font:600 12px var(--mono);letter-spacing:.08em;text-transform:uppercase}
details.ferr .in2{padding:4px 0 16px;display:flex;flex-wrap:wrap;gap:8px}
.foot-note{margin:30px 0 8px;text-align:center;font:500 11px var(--mono);color:var(--mut);opacity:.75;letter-spacing:.04em}

.loading{display:flex;align-items:center;justify-content:center;gap:10px;min-height:60vh;color:var(--mut);font:500 14px var(--mono)}

/* ---- crias, pesagem e venda ---- */
.cols-cria{--cols:64px minmax(0,1fr) 84px}
.cols-cria .two b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (min-width:700px){.cols-cria{--cols:84px minmax(0,1.1fr) 110px 110px 130px}}
.filtros{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 16px;border-bottom:1px solid var(--line)}
.filtros select{min-height:40px;padding:0 10px;border-radius:6px;border:1px solid var(--line);background:var(--bg);font-size:14px}
.filtros .seg{flex:1 1 220px}
.filtros .seg button{min-height:40px;font-size:13px}
.pill{display:inline-block;padding:1px 8px;border-radius:20px;font:600 11px var(--mono);letter-spacing:.04em;border:1px solid currentColor;white-space:nowrap}
.pill.pronto{color:var(--green)} .pill.falta{color:var(--amber)} .pill.fora{color:var(--mut)} .pill.alerta{color:var(--late)}
.chk{width:26px;height:26px;accent-color:var(--amber);flex:none}
.sel-row{display:grid;grid-template-columns:34px var(--cols);gap:8px;align-items:center;padding:0 8px 0 8px;border-bottom:1px solid var(--line2);min-height:60px;background:transparent}
.sel-row:hover{background:var(--s2)}
.sel-row .led-r{border:none;padding:0;min-height:58px;background:transparent}
.cols-vender{--cols:56px minmax(0,1fr) 68px}
@media (min-width:700px){.cols-vender{--cols:80px minmax(0,1fr) 100px 100px 150px}}
.cols-nov{--cols:56px minmax(0,1fr) 68px}
@media (min-width:700px){.cols-nov{--cols:84px minmax(0,1fr) 100px 100px 150px}}
.cmp{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));margin:10px 0}
.linha-add{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:8px;align-items:end}
.linha-add .fld{margin-bottom:0}
.rapido{border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:12px;margin-bottom:12px}
.item-lin{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line2)}
.item-lin:last-child{border-bottom:none}
.item-lin .t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.item-lin .t b{font:600 17px var(--mono)}
.item-lin .t span{font-size:13px;color:var(--mut)}
.item-lin .p{font:600 17px var(--mono);white-space:nowrap}
.x-peq{width:40px;height:40px;border:1px solid var(--line);background:var(--s2);border-radius:6px;display:flex;align-items:center;justify-content:center;flex:none}
.vlin{border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:10px;margin-bottom:10px}
.vlin .l1{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 44px;gap:8px;align-items:end}
.vlin .l2{margin-top:8px}
.vlin .fld{margin-bottom:0}
.vlin .info{font-size:12.5px;color:var(--mut);margin-top:6px;line-height:1.35}
.vlin .info.ruim{color:var(--late)}
@media (min-width:700px){
  .vlin{display:grid;grid-template-columns:130px 220px 140px 44px;gap:8px;align-items:end}
  .vlin .l1,.vlin .l2{display:contents}
  .vlin .f-b{order:1}.vlin .f-t{order:2}.vlin .f-p{order:3}.vlin .f-x{order:4}
  .vlin .info{order:5;grid-column:1 / -1;margin-top:2px}
}
.totais{border:1px solid var(--amber);border-radius:8px;background:var(--amber-bg);padding:12px 14px;margin:12px 0}
.totais .grande{font:600 28px var(--disp)}
.venda-hist{border-bottom:1px solid var(--line2)}
.venda-hist>button{display:grid;grid-template-columns:70px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;min-height:60px;padding:6px 16px;background:transparent;border:none;text-align:left;color:inherit}
.venda-hist>button:hover{background:var(--s2)}
.venda-hist .itens{padding:4px 16px 12px;background:var(--bg)}


/* ---- v11: busca, ficha do animal, listas do rebanho, cadastros ---- */
.fx-buscar{gap:8px}
.fx-buscar span{font:600 12.5px var(--body);letter-spacing:0;text-transform:none}
@media (max-width:560px){.fx-buscar span{display:none}.fx-buscar{width:40px;justify-content:center;padding:0}}
.side .foot{display:flex;flex-direction:column;gap:8px}
.fx-sobre{position:fixed;inset:0;z-index:45;background:var(--bg);overflow-y:auto;-webkit-overflow-scrolling:touch}
.fx-barra{position:sticky;top:0;z-index:2;display:flex;gap:10px;align-items:center;max-width:880px;margin:0 auto;padding:10px 16px;background:rgba(19,27,22,.96);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.fx-tit{flex:1;font:600 19px var(--disp)}
.fx-busca{flex:1;display:flex;align-items:center;gap:8px;height:48px;border-radius:10px;border:1px solid var(--amber);background:var(--s1);padding:0 14px;color:var(--amber)}
.fx-busca input{flex:1;min-width:0;background:transparent;border:none;outline:none;font:600 20px var(--mono);color:var(--tx)}
.fx-corpo{max-width:880px;margin:0 auto;padding:16px 16px 60px}
.fx-head{background:linear-gradient(160deg,var(--s2),var(--s1));border:1px solid var(--line);border-radius:16px;padding:18px;margin-bottom:12px;position:relative;overflow:hidden}
.fx-head::after{content:'';position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(var(--amber-bg),transparent 70%);pointer-events:none}
.fx-head .tipo{font:600 11px var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--amber)}
.fx-head .brinco{font:600 46px var(--mono);line-height:1.05;margin:4px 0 8px;word-break:break-word}
.fx-head .pills{display:flex;gap:6px;flex-wrap:wrap}
.fx-head .linha{color:var(--mut);font-size:13.5px;margin-top:10px}
.fx-pill{display:inline-flex;align-items:center;height:24px;padding:0 9px;border-radius:999px;font:600 11.5px var(--mono);letter-spacing:.03em;white-space:nowrap;border:none}
button.fx-pill{cursor:pointer;height:30px}
.p-green{background:rgba(141,187,120,.14);color:var(--green)} .p-amber{background:var(--amber-bg);color:var(--amber)}
.p-late{background:var(--late-bg);color:var(--late)} .p-blue{background:rgba(143,180,201,.14);color:var(--blue)} .p-gray{background:rgba(169,181,170,.12);color:var(--mut)}
.fx-alerta{border-left:3px solid var(--amber);background:var(--amber-bg);border-radius:8px;padding:9px 12px;font-size:13.5px;margin-bottom:8px}
.fx-alerta.ruim{border-color:var(--late);background:var(--late-bg)}
.fx-alerta.ok{border-color:var(--green);background:rgba(141,187,120,.12)}
.fx-grid{display:grid;grid-template-columns:1fr;gap:12px}
@media (min-width:760px){.fx-grid{grid-template-columns:1fr 1fr}.fx-grid .full{grid-column:1/-1}}
.fx-card{background:var(--s1);border:1px solid var(--line2);border-radius:14px;padding:14px 16px}
.fx-card h3{margin:0 0 10px;font:600 12px var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--mut);display:flex;justify-content:space-between;gap:8px}
.fx-dl{display:grid;grid-template-columns:auto 1fr;gap:7px 14px;font-size:14px;margin:0}
.fx-dl dt{color:var(--mut)} .fx-dl dd{margin:0;text-align:right;font-weight:600}
.fx-link{color:var(--amber);background:none;border:none;padding:0;font:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.fx-row{display:grid;grid-template-columns:86px minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line2);font-size:14px}
.fx-row:last-child{border-bottom:none}
.fx-row .d{font:600 13px var(--mono);color:var(--mut)}
.fx-row small{display:block;color:var(--mut);font-size:12.5px}
.fx-dest{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px}
.fx-dest div{flex:1;min-width:110px;background:var(--s2);border-radius:10px;padding:9px 11px}
.fx-dest small{display:block;color:var(--mut);font-size:11.5px}
.fx-dest b{font:600 16px var(--mono)}
.fx-vazio{color:var(--mut);font-size:14px;text-align:center;padding:10px}
.fx-obs{color:var(--mut);font-size:12.5px;line-height:1.5;margin:10px 0 0}
.fx-spark{width:100%;height:110px;display:block}
.fx-tl{position:relative;margin-left:8px}
.fx-tl::before{content:'';position:absolute;left:5px;top:4px;bottom:4px;width:2px;background:var(--line)}
.fx-tl .ev{position:relative;padding:0 0 14px 24px;font-size:14px;line-height:1.4}
.fx-tl .ev::before{content:'';position:absolute;left:0;top:4px;width:12px;height:12px;border-radius:50%;background:var(--s1);border:2px solid var(--c,var(--mut))}
.fx-tl .ev small{display:block;font:600 11.5px var(--mono);color:var(--mut)}
.fx-tl .ev span{color:var(--mut)}
.fx-lista{background:var(--s1);border:1px solid var(--line2);border-radius:14px;overflow:hidden}
.fx-li{display:grid;grid-template-columns:82px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;min-height:62px;padding:8px 14px;border:none;border-bottom:1px solid var(--line2);background:transparent;text-align:left;color:inherit;font:inherit}
.fx-li:last-child{border-bottom:none}
button.fx-li:hover{background:var(--s2)}
.fx-bb{font:600 19px var(--mono);overflow:hidden;text-overflow:ellipsis}
.fx-bb small{display:block;font:500 10.5px var(--mono);color:var(--mut);letter-spacing:.06em;text-transform:uppercase;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-two{min-width:0;line-height:1.35}
.fx-two b{display:block;font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-two span{display:block;font-size:12.5px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-mais{display:block;width:100%;height:46px;border:none;background:var(--s2);color:var(--amber);font:600 13px var(--mono);cursor:pointer}
.fx-marca{grid-template-columns:minmax(0,1fr) auto;padding:0 14px 0 0}
.fx-marca.on{background:rgba(141,187,120,.10);box-shadow:inset 4px 0 0 var(--green)}
.fx-marca-bt{display:grid;grid-template-columns:82px minmax(0,1fr);gap:12px;align-items:center;min-height:62px;padding:8px 0 8px 14px;border:none;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer}
.fx-res{display:flex;gap:4px}
.fx-resumo{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin:0 0 14px}
.fx-kpi{background:var(--s1);border:1px solid var(--line2);border-radius:14px;padding:12px 14px;text-align:left;color:inherit;font:inherit}
button.fx-kpi{cursor:pointer} button.fx-kpi:hover{border-color:var(--line)}
.fx-kpi small{display:block;color:var(--mut);font-size:12px;margin-bottom:4px}
.fx-kpi b{font:600 24px var(--mono)}
.fx-kpi i{font-style:normal;color:var(--mut);font-size:12px;margin-left:6px}
.fx-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}
.fx-cp{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:transparent;font-size:13px;color:var(--mut);cursor:pointer}
.fx-cp.on{border-color:var(--green);color:var(--tx);background:rgba(141,187,120,.14)}
.fx-cp b{font-family:var(--mono);margin-left:5px;font-weight:600}
.fx-search{border:1px solid var(--line);border-radius:10px;margin-bottom:10px;background:var(--s1)}
.fx-lbl{display:block;font:600 11.5px var(--mono);letter-spacing:.07em;text-transform:uppercase;color:var(--mut);margin-bottom:6px}
.fx-meses{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;align-items:end;height:92px}
.fx-meses>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;height:100%}
.fx-meses>div>div{width:100%;border-radius:4px 4px 0 0}
.fx-meses span{font:600 10.5px var(--mono);color:var(--mut)}
.fx-meses small{font:600 9.5px var(--mono);color:var(--mut)}
.fx-cad{margin-bottom:12px}
.fx-cad p{color:var(--mut);font-size:12.5px;margin:-4px 0 10px}
.fx-cad .vals{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.fx-cad .v{display:inline-flex;align-items:center;gap:4px;min-height:34px;padding:0 4px 0 11px;border-radius:999px;background:var(--s2);border:1px solid var(--line2);font-size:13px}
.fx-cad .v button{width:28px;height:28px;border:none;background:transparent;color:var(--mut);display:grid;place-items:center;border-radius:50%;cursor:pointer}
.fx-cad .v.add{border-style:dashed;color:var(--amber);background:transparent;padding:0 12px;cursor:pointer;font:inherit;font-size:13px}
.fx-cad .v.add input{background:transparent;border:none;outline:none;width:150px;font-size:13px;color:var(--tx)}
.fx-cad .v.off{opacity:.55;text-decoration:line-through}


/* ---- v11.1: produtividade ---- */
.pd-lead{margin-top:-6px;max-width:70ch;line-height:1.5}
.pd-lead b{color:var(--tx)}
.pd-dot{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:6px}
.pd-barras{display:flex;flex-direction:column;gap:6px}
.pd-barra{display:grid;grid-template-columns:minmax(0,11.5rem) minmax(0,1fr) 34px;gap:10px;align-items:center;width:100%;min-height:34px;border:none;background:transparent;color:inherit;padding:0;text-align:left;cursor:pointer;font:inherit}
.pd-barra .nome{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pd-barra .trilho{height:18px;border-radius:4px;background:var(--s2);overflow:hidden}
.pd-barra .trilho span{display:block;height:100%;border-radius:4px}
.pd-barra b{font:600 14px var(--mono);text-align:right}
@media (max-width:480px){.pd-barra{grid-template-columns:minmax(0,8.5rem) minmax(0,1fr) 30px}.pd-barra .nome{font-size:12px}}
.pd-tabela-box{overflow:auto;max-height:70vh;border:1px solid var(--line2);border-radius:14px;background:var(--s1)}
.pd-tabela{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
.pd-tabela th{position:sticky;top:0;z-index:1;background:var(--s1);text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);font:600 10.5px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--mut);white-space:nowrap}
.pd-tabela th button{font:inherit;color:inherit;background:none;border:none;padding:0;cursor:pointer;letter-spacing:inherit;text-transform:inherit}
.pd-tabela th[aria-sort] button{color:var(--amber)}
.pd-tabela td{padding:9px 10px;border-bottom:1px solid var(--line2);vertical-align:top}
.pd-tabela tbody tr{cursor:pointer}
.pd-tabela tbody tr:hover{background:var(--s2)}
.pd-tabela .num{text-align:right}
.pd-tabela th.nn,.pd-tabela td.nn{width:34px;min-width:34px;max-width:34px;padding-left:6px;padding-right:6px;text-align:right;font:500 12px var(--mono);color:var(--mut);position:sticky;left:0;z-index:1;background:var(--s1)}
.pd-tabela td.nn{border-right:1px solid var(--line2);z-index:0}
.pd-tabela tbody tr:hover td.nn{background:var(--s2)}
.pd-tabela th.nn{z-index:3}
.pd-tabela td.nn + td.br{left:34px}
.fx-li.fx-li-n{grid-template-columns:30px 82px minmax(0,1fr) auto}
/* v11.13: colunas \xDAltimo manejo e Lote (tela Rebanho). Tela larga: colunas com cabe\xE7alho. Celular: uma segunda linha embaixo. */
.fx-li-c .fx-n{grid-column:1;grid-row:1}.fx-li-c .fx-bb{grid-column:2;grid-row:1}.fx-li-c .fx-two{grid-column:3;grid-row:1}.fx-li-c .fx-dir{grid-column:4;grid-row:1}
.fx-cx{grid-column:2 / -1;grid-row:2;display:flex;gap:14px;min-width:0;padding-top:2px;border-top:1px dotted var(--line2)}
.fx-cm,.fx-cl{display:flex;flex-direction:column;min-width:0;line-height:1.3}
.fx-cm{flex:1 1 60%}.fx-cl{flex:1 1 40%}
.fx-cr{font:600 9.5px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-style:normal}
.fx-cm b,.fx-cl b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-cd{font:500 12px var(--mono);color:var(--mut)}
.fx-cm em,.fx-cl em{font-size:12.5px;font-style:normal;color:var(--mut)}
.fx-cab{display:none}
@media (min-width:860px){
  .fx-li.fx-li-c,.fx-cab{grid-template-columns:30px 82px minmax(0,1.15fr) minmax(0,1.1fr) minmax(0,.8fr) 112px}
  .fx-li.fx-li-c{min-height:56px}
  .fx-cx{display:contents}
  .fx-cr{display:none}
  .fx-cm{grid-column:4;grid-row:1}.fx-cl{grid-column:5;grid-row:1}.fx-li-c .fx-dir{grid-column:6}
  .fx-cab{display:grid;gap:12px;padding:7px 14px;background:var(--bg);border-bottom:1px solid var(--line2);font:600 10px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}
  .fx-cab span:first-child{text-align:right}
  .fx-cab span:last-child{text-align:right}
}
.sug-brinco{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.sug-b{display:inline-flex;flex-direction:column;align-items:flex-start;min-height:40px;padding:3px 12px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--tx);cursor:pointer;line-height:1.1}
.sug-b b{font:600 16px var(--mono)}
.sug-b small{font:500 10px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}
.sug-b.exato{border-color:var(--amber)}
.sug-b:hover{background:var(--s2)}
.fx-dono{margin-top:12px;border:1px dashed var(--line);border-radius:10px;padding:0 12px}
.fx-dono summary{min-height:42px;display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--mut);font:600 11px var(--mono);letter-spacing:.07em;text-transform:uppercase}
.fx-dono summary b{margin-left:auto;color:var(--tx)}
.fx-dono ul{list-style:none;margin:0;padding:0 0 8px}
.fx-dono li{display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px dotted var(--line)}
.fx-dono .fx-pv{flex:1;font:500 14px var(--mono)}
.fx-dono .fx-edit{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;width:100%}
.fx-dono .fx-edit label{display:flex;flex-direction:column;font:600 10.5px var(--mono);letter-spacing:.07em;text-transform:uppercase;color:var(--mut);gap:3px}
.fx-dono .fx-edit input{min-height:38px;border-radius:8px;border:1px solid var(--line);background:var(--s1);color:var(--tx);padding:0 8px;font:500 15px var(--mono);width:130px}
.fx-dono .fx-edit>span{flex:1 1 100%;font-size:14px;line-height:1.4}
.btn.danger{background:var(--late);border-color:var(--late);color:#fff}
.fx-dir{display:flex;flex-direction:column;align-items:flex-end;gap:4px;min-width:0}
.fx-pk{font:600 14px var(--mono);white-space:nowrap;color:var(--tx)}
.fx-tot{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;padding:9px 14px;margin:0 0 8px;background:var(--bg);border:1px solid var(--line2);border-radius:12px;font:600 11.5px var(--mono);letter-spacing:.05em;text-transform:uppercase;color:var(--mut)}
.fx-tot b{font-size:15px;color:var(--tx)}
.fx-tot-p{color:var(--amber)}
.fx-tot-a{margin-left:auto;display:flex;gap:8px;align-items:center}
.fx-ord{display:flex;gap:6px;align-items:center;font:600 10.5px var(--mono);letter-spacing:.08em}
.fx-ord select{min-height:34px;border-radius:8px;border:1px solid var(--line);background:var(--s1);color:var(--tx);font:500 13px var(--body);padding:0 8px;text-transform:none;letter-spacing:0}
.fx-gr{margin:10px 2px 6px;font:600 11.5px var(--mono);letter-spacing:.07em;text-transform:uppercase;color:var(--mut)}
.fx-gr b{color:var(--tx);margin-left:4px}
.fx-n{font:500 12px var(--mono);color:var(--mut);text-align:right}
.pd-tabela td.br{font:600 16px var(--mono);position:sticky;left:0;background:var(--s1)}
.pd-tabela tbody tr:hover td.br{background:var(--s2)}
.pd-tabela td small{display:block;font:500 11px var(--body);color:var(--mut);margin-top:3px}
.pd-tabela td small.late{color:var(--late)}
.pd-tabela td.lista{font:500 12px/17px var(--mono);white-space:nowrap}
.pd-tabela td.lista span{display:block}
.pd-tabela td.acao{min-width:15rem;font-size:12.5px;color:var(--mut)}
.pd-defs{margin-top:14px;color:var(--mut);font-size:13px}
.pd-defs summary{cursor:pointer;font:600 12px var(--mono);letter-spacing:.06em;text-transform:uppercase;padding:8px 0}
.pd-defs ul{margin:6px 0 0;padding-left:1.1rem;line-height:1.6}
.pd-defs b{color:var(--tx)}
.ed-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:0 12px}
.ed-grid .fld{margin-bottom:10px}
.ed-grid input,.ed-grid select{width:100%}
.link{background:none;border:none;padding:0;color:var(--amber);text-decoration:underline;cursor:pointer;font:inherit}
.inv-tabela td{white-space:nowrap}
.inv-tabela td.acao{white-space:normal}
.pd-pdf{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.pd-alerta{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;border-left:3px solid var(--late);background:var(--late-bg);border-radius:8px;padding:10px 12px;margin:0 0 12px;font-size:14px}
.pd-alerta b{font-family:var(--mono)}
.pd-alerta .acts{display:flex;gap:8px;flex-wrap:wrap}
.pd-filtro{border:1px solid var(--late);background:transparent;color:var(--late);border-radius:999px;padding:3px 10px;font:600 11.5px var(--mono);cursor:pointer}
.pd-filtro.on{background:var(--late-bg)}
.quebra.late{color:var(--late)}
@media print{
  :root{--bg:#fff;--s1:#fff;--s2:#f3f3f3;--line:#999;--line2:#ccc;--tx:#000;--mut:#444;--amber:#7a4a00;--green:#1d5c1d;--late:#a02020}
  .side,.bnav,.topbar,.noprint,.itabs,.banner-teste,details.ferr{display:none!important}
  .sheet,.panel,.tbwrap,.kpis{box-shadow:none;break-inside:avoid}
  .main{padding:0}
}
`;

// src/excel.js
import * as XLSX from "xlsx";
var nomeAba = (s2) => String(s2).replace(/[\\/?*[\]:]/g, " ").slice(0, 31) || "Aba";
var semAcento2 = (s2) => String(s2).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9_-]+/g, "_");
function exportarExcel({ matrizes, touros, eventos }, ano, hoje) {
  const evs2 = filtrarPorAno(eventos, ano);
  const wb = XLSX.utils.book_new();
  const kpis = calcularKPIs(matrizes, evs2);
  const resumo = [["Relat\xF3rio Fazenda Ibira\xE7u", ""], ["Gerado em", hoje], ...buildResumoRows(kpis, ano)];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(resumo), "Resumo");
  ABAS_EXCEL.forEach(([nome, tipo]) => {
    const linhas = linhasPlanilha(tipo, { matrizes, touros, eventos: evs2, todosEventos: eventos });
    XLSX.utils.book_append_sheet(wb, linhas.length ? XLSX.utils.json_to_sheet(linhas) : XLSX.utils.aoa_to_sheet([["Sem registros"]]), nomeAba(nome));
  });
  const arquivo = `Fazenda_Ibiracu_${ano === "todos" ? "todos_os_anos" : ano}_${hoje}.xlsx`;
  XLSX.writeFile(wb, arquivo);
  return arquivo;
}
function exportarRelatorioExcel(rel, ano, hoje) {
  const wb = XLSX.utils.book_new();
  const topo = [[rel.titulo, ""], ["Gerado em", hoje], ["Ano de gest\xE3o", rotuloAno(ano)], ["", ""], ...rel.resumo.map((r) => [r.rotulo, r.valor])];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(topo), "Resumo");
  const usados = /* @__PURE__ */ new Set(["Resumo"]);
  rel.secoes.forEach((secao) => {
    const s2 = numerarSecao(secao);
    let nome = nomeAba(s2.titulo);
    let n = 2;
    while (usados.has(nome)) {
      nome = nomeAba(`${s2.titulo} ${n++}`);
    }
    usados.add(nome);
    const aoa = [s2.colunas.map((c) => c.label), ...s2.linhas.map((l) => s2.colunas.map((c) => l[c.k] === void 0 ? "" : l[c.k]))];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), nome);
  });
  const arquivo = `${semAcento2(rel.titulo)}_${hoje}.xlsx`;
  XLSX.writeFile(wb, arquivo);
  return arquivo;
}

// src/telas/Lancar.jsx
import React17, { useState as useState15, useEffect as useEffect6, useMemo as useMemo14, useRef as useRef6 } from "react";
import { Save as Save9, Check as Check6, Loader2 as Loader210 } from "lucide-react";

// src/telas/FichaRapida.jsx
import React13 from "react";
function FichaRapida({ ficha, digitado, ocultarSemPeso }) {
  if (!digitado || !String(digitado).trim()) return null;
  if (!ficha || !ficha.achado) {
    if (String(digitado).trim().length < 3) return null;
    return /* @__PURE__ */ React13.createElement("div", { className: "ficha-rapida ruim", "data-testid": "ficha-rapida", role: "status" }, "Brinco ", String(digitado).trim(), " n\xE3o encontrado (cria ou novilha). Confira o n\xFAmero.");
  }
  if (ficha.jaMorto) {
    return /* @__PURE__ */ React13.createElement("div", { className: "ficha-rapida ruim", "data-testid": "ficha-rapida", role: "status" }, /* @__PURE__ */ React13.createElement("b", null, ficha.brinco), " \xB7 Este animal morreu", ficha.mortoEm ? ` em ${formatarDataBR(ficha.mortoEm)}` : "", ". N\xE3o d\xE1 para pesar.");
  }
  if (ficha.jaVendido) {
    return /* @__PURE__ */ React13.createElement("div", { className: "ficha-rapida ruim", "data-testid": "ficha-rapida", role: "status" }, /* @__PURE__ */ React13.createElement("b", null, ficha.brinco), " \xB7 Este animal j\xE1 foi vendido", ficha.vendidoEm ? ` em ${formatarDataBR(ficha.vendidoEm)}` : "", ".");
  }
  const tipo = ficha.categoria && ficha.categoria !== "Cria" ? ficha.categoria : ficha.sexo === "F\xEAmea" ? "Bezerra" : ficha.sexo === "Macho" ? "Bezerro" : "Cria";
  return /* @__PURE__ */ React13.createElement("div", { className: `ficha-rapida${ficha.mesmaData && ficha.mesmaData.length ? " atencao" : ""}`, "data-testid": "ficha-rapida", role: "status" }, /* @__PURE__ */ React13.createElement("div", null, /* @__PURE__ */ React13.createElement("b", null, ficha.brinco), " \xB7 ", tipo, ficha.sexo && tipo !== "Bezerro" && tipo !== "Bezerra" ? ` \xB7 ${ficha.sexo}` : ""), /* @__PURE__ */ React13.createElement("div", { className: "lin" }, /* @__PURE__ */ React13.createElement("span", null, "Idade ", /* @__PURE__ */ React13.createElement("b", null, ficha.idade ? ficha.idade.texto : "?")), /* @__PURE__ */ React13.createElement("span", null, "Nasceu ", /* @__PURE__ */ React13.createElement("b", null, ficha.nascData ? formatarDataBR(ficha.nascData) : "?")), /* @__PURE__ */ React13.createElement("span", null, "M\xE3e ", /* @__PURE__ */ React13.createElement("b", null, ficha.maeBrinco || "\u2014"))), !ocultarSemPeso && /* @__PURE__ */ React13.createElement("div", { className: "lin" }, ficha.ultimoPeso ? /* @__PURE__ */ React13.createElement("span", null, "\xDAltimo peso ", /* @__PURE__ */ React13.createElement("b", null, fmtKg(ficha.ultimoPeso.peso)), " em ", formatarDataBR(ficha.ultimoPeso.data)) : /* @__PURE__ */ React13.createElement("span", null, /* @__PURE__ */ React13.createElement("b", null, "Ainda n\xE3o foi pesado")), ficha.desmamaData ? /* @__PURE__ */ React13.createElement("span", null, "Desmama em ", /* @__PURE__ */ React13.createElement("b", null, formatarDataBR(ficha.desmamaData))) : null));
}

// src/telas/Lote.jsx
import React14, { useState as useState12 } from "react";
import { ClipboardPaste, Check as Check5, Loader2 as Loader27 } from "lucide-react";
function lerBlocoLote(texto) {
  let t = String(texto || "").trim();
  if (!t) return { erro: "Cole o texto que o Claude devolveu." };
  t = t.replace(/^```[a-zA-Z]*\s*/m, "").replace(/```\s*$/m, "").trim();
  let obj;
  try {
    obj = JSON.parse(t);
  } catch (e) {
    return { erro: "N\xE3o consegui ler o texto colado. Cole o bloco inteiro, do primeiro [ at\xE9 o \xFAltimo ]." };
  }
  const itens2 = Array.isArray(obj) ? obj : obj && Array.isArray(obj.itens) ? obj.itens : null;
  if (!itens2) return { erro: "O texto colado n\xE3o tem uma lista de lan\xE7amentos." };
  if (itens2.length === 0) return { erro: "A lista est\xE1 vazia." };
  if (itens2.length > 200) return { erro: "Muitos lan\xE7amentos de uma vez (mais de 200). Divida em partes." };
  if (itens2.some((i) => !i || typeof i !== "object" || !i.tipo)) return { erro: 'Algum item n\xE3o tem o campo "tipo".' };
  return { itens: itens2 };
}
function mudancas(aplicado, dados) {
  const partes = [];
  aplicado.matrizes.forEach((m) => {
    const antes = dados.matrizes.find((x) => x.id === m.id);
    if (!antes) {
      partes.push(`nova matriz ${m.brinco} (${m.status})`);
      return;
    }
    if (antes.status !== m.status) partes.push(`${m.brinco}: ${antes.status} \u2192 ${m.status}`);
    if (antes.categoria !== m.categoria) partes.push(`${m.brinco}: ${antes.categoria} \u2192 ${m.categoria}`);
  });
  return partes.join(" \xB7 ");
}
function LoteFoto({ dados, hoje, onGravarLote, modoTeste }) {
  const [texto, setTexto] = useState12("");
  const [erro, setErro] = useState12("");
  const [prev, setPrev] = useState12(null);
  const [gravando, setGravando] = useState12(false);
  const [feito, setFeito] = useState12("");
  function conferir() {
    setFeito("");
    const r = lerBlocoLote(texto);
    if (r.erro) {
      setErro(r.erro);
      setPrev(null);
      return;
    }
    setErro("");
    setPrev(aplicarLote(dados, r.itens, { hoje }));
  }
  async function gravar() {
    if (!prev || prev.aplicados.length === 0) return;
    setGravando(true);
    const r = await onGravarLote(prev);
    setGravando(false);
    if (r.ok) {
      setFeito(r.msg);
      setPrev(null);
      setTexto("");
    } else setErro(r.msg);
  }
  return /* @__PURE__ */ React14.createElement("div", null, /* @__PURE__ */ React14.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Lote por foto"), /* @__PURE__ */ React14.createElement("p", { className: "sub" }, "Tire a foto da folha do manejo e mande para o Claude no chat. Ele devolve um bloco de texto com os lan\xE7amentos. Cole aqui, confira o que vai mudar em cada vaca e s\xF3 ent\xE3o grave."), /* @__PURE__ */ React14.createElement("div", { className: "fld" }, /* @__PURE__ */ React14.createElement("label", { htmlFor: "lote-texto" }, "Bloco de lan\xE7amentos"), /* @__PURE__ */ React14.createElement("textarea", { id: "lote-texto", value: texto, onChange: (e) => setTexto(e.target.value), placeholder: '[ { "tipo": "nascimento", "matriz": "3012", "data": "10/10/26", "sexo": "F" } ]', spellCheck: false })), /* @__PURE__ */ React14.createElement("button", { className: "btn wide quiet", onClick: conferir }, /* @__PURE__ */ React14.createElement(ClipboardPaste, { size: 18 }), " Conferir antes de gravar"), erro && /* @__PURE__ */ React14.createElement(Aviso, null, erro), feito && /* @__PURE__ */ React14.createElement(Aviso, { tipo: "ok" }, feito, modoTeste ? " (modo teste: s\xF3 na tela, nada foi para a planilha)" : ""), prev && /* @__PURE__ */ React14.createElement("div", { style: { marginTop: 18 } }, /* @__PURE__ */ React14.createElement("h2", { className: "h2" }, "Confer\xEAncia", /* @__PURE__ */ React14.createElement("small", null, prev.aplicados.length, " para gravar \xB7 ", prev.rejeitados.length, " com problema")), prev.aplicados.length > 0 && /* @__PURE__ */ React14.createElement("div", { className: "sheet", "data-testid": "lote-aplicados" }, prev.aplicados.map((a) => /* @__PURE__ */ React14.createElement("div", { className: "lote-item", key: a.indice, "data-testid": "lote-item" }, /* @__PURE__ */ React14.createElement("span", { className: "n" }, a.indice + 1), /* @__PURE__ */ React14.createElement("div", { className: "txt" }, /* @__PURE__ */ React14.createElement("b", null, descreverEvento(a.eventos[0], prev.estado)), /* @__PURE__ */ React14.createElement("span", null, mudancas(a, dados) || "sem mudan\xE7a no cadastro da vaca")), /* @__PURE__ */ React14.createElement("span", { className: "m mut" }, formatarDataBR(a.eventos[0].data))))), prev.avisos.length > 0 && /* @__PURE__ */ React14.createElement(Aviso, { tipo: "info" }, /* @__PURE__ */ React14.createElement("b", null, "Aten\xE7\xE3o:"), /* @__PURE__ */ React14.createElement("ul", { style: { margin: "6px 0 0", paddingLeft: 18 } }, prev.avisos.map((a, i) => /* @__PURE__ */ React14.createElement("li", { key: i }, "linha ", a.indice + 1, ": ", a.aviso)))), prev.rejeitados.length > 0 && /* @__PURE__ */ React14.createElement(Aviso, null, /* @__PURE__ */ React14.createElement("b", null, "N\xE3o v\xE3o ser gravados:"), /* @__PURE__ */ React14.createElement("ul", { style: { margin: "6px 0 0", paddingLeft: 18 }, "data-testid": "lote-rejeitados" }, prev.rejeitados.map((r, i) => /* @__PURE__ */ React14.createElement("li", { key: i }, "linha ", r.indice + 1, ": ", r.motivo)))), /* @__PURE__ */ React14.createElement("button", { className: "btn wide", disabled: gravando || prev.aplicados.length === 0, onClick: gravar, style: { marginTop: 10 } }, gravando ? /* @__PURE__ */ React14.createElement(Loader27, { size: 18, className: "spin" }) : /* @__PURE__ */ React14.createElement(Check5, { size: 18 }), gravando ? "Gravando..." : `Gravar ${prev.aplicados.length} lan\xE7amento(s)`)));
}

// src/telas/Morte.jsx
import React15, { useMemo as useMemo12, useState as useState13, useRef as useRef5, useEffect as useEffect5 } from "react";
import { Save as Save7, Loader2 as Loader28, Undo2 } from "lucide-react";
var campoDef = (k) => CAMPOS.morte.find((c) => c.key === k);
var inicial = (brinco, hoje) => ({ brinco: brinco || "", data: hoje, causa: "", tipoAnimal: "", observacoes: "" });
function FormMorte({ dados, hoje, brincoFixo, onRegistrar, modoTeste, aoTerminar }) {
  const [form, setForm] = useState13(() => inicial(brincoFixo, hoje));
  const [erro, setErro] = useState13("");
  const [confirmar, setConfirmar] = useState13(false);
  const [salvando, setSalvando] = useState13(false);
  const [msg, setMsg] = useState13("");
  const timer2 = useRef5(null);
  useEffect5(() => () => clearTimeout(timer2.current), []);
  const info = useMemo12(() => infoAnimalMorte(dados, form.brinco), [dados, form.brinco]);
  const temBrinco2 = !!form.brinco.trim();
  function mudar(chave2, valor) {
    setForm((f) => ({ ...f, [chave2]: valor }));
    setErro("");
    setConfirmar(false);
    setMsg("");
  }
  async function salvar2(confirmado) {
    if (salvando) return;
    const f = { ...form, brinco: form.brinco.trim(), tipoAnimal: info.achado ? "" : form.tipoAnimal };
    const v = validarMorte(dados, f, hoje);
    if (v.erros.length) {
      setErro(v.erros.join(" "));
      setConfirmar(false);
      return;
    }
    if (info.matriz && !confirmado) {
      setConfirmar(true);
      setErro("");
      return;
    }
    setErro("");
    setConfirmar(false);
    setSalvando(true);
    const r = await onRegistrar(f);
    setSalvando(false);
    if (!r.ok) {
      setErro(r.msg);
      return;
    }
    setMsg(r.msg);
    setForm(inicial(brincoFixo, hoje));
    clearTimeout(timer2.current);
    timer2.current = setTimeout(() => setMsg(""), 12e3);
    if (aoTerminar) aoTerminar(r);
  }
  return /* @__PURE__ */ React15.createElement("div", null, /* @__PURE__ */ React15.createElement("div", { className: "fld" }, /* @__PURE__ */ React15.createElement("label", { htmlFor: "morte-brinco" }, "Brinco do animal"), /* @__PURE__ */ React15.createElement(
    "input",
    {
      id: "morte-brinco",
      type: "text",
      autoComplete: "off",
      autoCapitalize: "off",
      disabled: !!brincoFixo,
      value: form.brinco,
      onChange: (e) => mudar("brinco", e.target.value),
      placeholder: "Digite o n\xFAmero do brinco (cria, novilha ou vaca)"
    }
  ), !temBrinco2 && /* @__PURE__ */ React15.createElement("div", { className: "hint" }, "Deixe em branco se o animal n\xE3o tem n\xFAmero (touro, boi, bezerro sem brinco). A\xED escolha que animal \xE9."), temBrinco2 && info.achado && !info.jaMorto && !info.jaVendido && /* @__PURE__ */ React15.createElement("div", { className: "hint", "data-testid": "morte-achei" }, "Achei: ", info.descricao), temBrinco2 && info.achado && info.jaMorto && /* @__PURE__ */ React15.createElement("div", { className: "hint late" }, "Este animal j\xE1 est\xE1 registrado como morto", info.mortoEm ? ` em ${formatarDataBR(info.mortoEm)}` : "", "."), temBrinco2 && info.achado && !info.jaMorto && info.jaVendido && /* @__PURE__ */ React15.createElement("div", { className: "hint late" }, "Este animal j\xE1 foi vendido", info.vendidoEm ? ` em ${formatarDataBR(info.vendidoEm)}` : "", "."), temBrinco2 && !info.achado && /* @__PURE__ */ React15.createElement("div", { className: "hint late", "data-testid": "morte-nao-achei" }, "N\xE3o achei o n\xFAmero ", form.brinco.trim(), " no sistema. Se o n\xFAmero est\xE1 certo, escolha que animal \xE9 abaixo para registrar assim mesmo.")), /* @__PURE__ */ React15.createElement("div", { className: "grid2" }, /* @__PURE__ */ React15.createElement(Campo, { campo: campoDef("data"), value: form.data, onChange: mudar, matrizes: [], touros: [] }), /* @__PURE__ */ React15.createElement(Campo, { campo: campoDef("causa"), value: form.causa, onChange: mudar, matrizes: [], touros: [] })), !info.achado && /* @__PURE__ */ React15.createElement(Campo, { campo: { ...campoDef("tipoAnimal"), label: "Que animal \xE9", required: true }, value: form.tipoAnimal, onChange: mudar, matrizes: [], touros: [] }), /* @__PURE__ */ React15.createElement(Campo, { campo: { ...campoDef("observacoes"), label: "Observa\xE7\xE3o (livre)" }, value: form.observacoes, onChange: mudar, matrizes: [], touros: [] }), erro && /* @__PURE__ */ React15.createElement(Aviso, null, erro), confirmar && info.matriz && /* @__PURE__ */ React15.createElement(Aviso, { tipo: "info" }, "Vai registrar a morte de ", /* @__PURE__ */ React15.createElement("b", null, info.descricao), ". ", info.matriz.status === "Cheia" ? "Ela estava cheia e " : "Ela ", "sai da lista de vacas e da previs\xE3o de parto. Confirma?", /* @__PURE__ */ React15.createElement("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React15.createElement("button", { className: "btn sm", onClick: () => salvar2(true), disabled: salvando }, "Confirmar morte"), /* @__PURE__ */ React15.createElement("button", { className: "btn quiet sm", onClick: () => setConfirmar(false) }, "Voltar"))), msg && /* @__PURE__ */ React15.createElement(Aviso, { tipo: "ok" }, msg, modoTeste ? " (modo teste: s\xF3 na tela, nada foi para a planilha)" : ""), /* @__PURE__ */ React15.createElement("button", { className: "btn wide", onClick: () => salvar2(false), disabled: salvando, style: { marginTop: 6 } }, salvando ? /* @__PURE__ */ React15.createElement(Loader28, { size: 18, className: "spin" }) : /* @__PURE__ */ React15.createElement(Save7, { size: 18 }), " ", salvando ? "Gravando..." : "Registrar morte"));
}
function ModalMorte({ item, onEditar, onAnular, onFechar, onFeito }) {
  const e = item.e;
  const semCadastro = !e.criaId && !e.matrizId;
  const [form, setForm] = useState13({ data: e.data || "", causa: e.causa || "", observacoes: e.observacoes || "", tipoAnimal: e.tipoAnimal || "", brinco: e.brinco || "" });
  const [erro, setErro] = useState13("");
  const [anular, setAnular] = useState13(false);
  const [gravando, setGravando] = useState13(false);
  const mudar = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErro("");
  };
  async function salvar2() {
    if (gravando) return;
    setGravando(true);
    const campos = { data: form.data, causa: form.causa, observacoes: form.observacoes, ...semCadastro ? { tipoAnimal: form.tipoAnimal, brinco: form.brinco } : {} };
    const r = await onEditar(e.id, campos);
    setGravando(false);
    if (!r.ok) {
      setErro(r.msg);
      return;
    }
    onFeito(r.msg);
    onFechar();
  }
  async function confirmarAnular() {
    if (gravando) return;
    setGravando(true);
    const r = await onAnular(e.id);
    setGravando(false);
    if (!r.ok) {
      setErro(r.msg);
      setAnular(false);
      return;
    }
    onFeito(r.msg);
    onFechar();
  }
  return /* @__PURE__ */ React15.createElement(Modal, { titulo: `Morte \xB7 ${item.animal}`, onClose: onFechar, rotulo: "Corrigir morte" }, /* @__PURE__ */ React15.createElement(Lead, { rotulo: "Animal", valor: item.animal }), item.mae && /* @__PURE__ */ React15.createElement(Lead, { rotulo: "M\xE3e", valor: item.mae }), /* @__PURE__ */ React15.createElement(Lead, { rotulo: "Lote", valor: item.lote }), !item.ativa ? /* @__PURE__ */ React15.createElement("p", { className: "sub", style: { marginTop: 12 } }, "Esta morte foi anulada (lan\xE7amento errado). Ela n\xE3o conta nos relat\xF3rios. Se o animal realmente morreu, lance a morte de novo.") : /* @__PURE__ */ React15.createElement(React15.Fragment, null, /* @__PURE__ */ React15.createElement("div", { style: { marginTop: 14 } }, /* @__PURE__ */ React15.createElement("div", { className: "grid2" }, /* @__PURE__ */ React15.createElement(Campo, { campo: CAMPOS.morte.find((c) => c.key === "data"), value: form.data, onChange: mudar, matrizes: [], touros: [] }), /* @__PURE__ */ React15.createElement(Campo, { campo: CAMPOS.morte.find((c) => c.key === "causa"), value: form.causa, onChange: mudar, matrizes: [], touros: [] })), semCadastro && /* @__PURE__ */ React15.createElement("div", { className: "grid2" }, /* @__PURE__ */ React15.createElement(Campo, { campo: { ...CAMPOS.morte.find((c) => c.key === "tipoAnimal"), required: true }, value: form.tipoAnimal, onChange: mudar, matrizes: [], touros: [] }), /* @__PURE__ */ React15.createElement(Campo, { campo: CAMPOS.morte.find((c) => c.key === "brinco"), value: form.brinco, onChange: mudar, matrizes: [], touros: [] })), /* @__PURE__ */ React15.createElement(Campo, { campo: { ...CAMPOS.morte.find((c) => c.key === "observacoes"), label: "Observa\xE7\xE3o (livre)" }, value: form.observacoes, onChange: mudar, matrizes: [], touros: [] })), erro && /* @__PURE__ */ React15.createElement(Aviso, null, erro), anular && /* @__PURE__ */ React15.createElement(Aviso, { tipo: "info" }, "Anular quando a morte foi lan\xE7ada no animal errado ou por engano.", " ", e.matrizId ? `A vaca volta ao status de antes (${e.statusAnterior || "Vazia"}).` : "O animal volta a contar no rebanho.", " A linha fica guardada na planilha, marcada como anulada.", /* @__PURE__ */ React15.createElement("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React15.createElement("button", { className: "btn sm", onClick: confirmarAnular, disabled: gravando }, "Sim, anular esta morte"), /* @__PURE__ */ React15.createElement("button", { className: "btn quiet sm", onClick: () => setAnular(false) }, "N\xE3o"))), /* @__PURE__ */ React15.createElement("div", { style: { display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React15.createElement("button", { className: "btn", style: { flex: 1 }, onClick: salvar2, disabled: gravando }, gravando ? /* @__PURE__ */ React15.createElement(Loader28, { size: 17, className: "spin" }) : /* @__PURE__ */ React15.createElement(Save7, { size: 17 }), " Salvar corre\xE7\xE3o"), /* @__PURE__ */ React15.createElement("button", { className: "btn quiet", onClick: () => setAnular(true), disabled: gravando }, /* @__PURE__ */ React15.createElement(Undo2, { size: 17 }), " Anular"))));
}
function ListaMortes({ dados, ownerMode, onEditar, onAnular }) {
  const [aberta, setAberta] = useState13(null);
  const [aviso, setAviso] = useState13("");
  const todas = useMemo12(() => listarMortes(dados), [dados]);
  const lista5 = ownerMode ? todas : todas.filter((x) => x.ativa).slice(0, 6);
  const item = aberta ? todas.find((x) => x.e.id === aberta) : null;
  return /* @__PURE__ */ React15.createElement(React15.Fragment, null, /* @__PURE__ */ React15.createElement("h2", { className: "h2" }, ownerMode ? "Mortes lan\xE7adas" : "\xDAltimas mortes lan\xE7adas", /* @__PURE__ */ React15.createElement("small", null, ownerMode ? `${todas.filter((x) => x.ativa).length} ativa(s) \xB7 toque para corrigir` : "")), aviso && /* @__PURE__ */ React15.createElement(Aviso, { tipo: "ok", onClose: () => setAviso("") }, aviso), /* @__PURE__ */ React15.createElement("div", { className: "sheet", "data-testid": "lista-mortes" }, lista5.length === 0 ? /* @__PURE__ */ React15.createElement("div", { className: "empty" }, "Nenhuma morte lan\xE7ada.") : lista5.map((x) => {
    const corpo = /* @__PURE__ */ React15.createElement(React15.Fragment, null, /* @__PURE__ */ React15.createElement("span", { className: "two", style: { minWidth: 0 } }, /* @__PURE__ */ React15.createElement("b", null, x.animal, !x.ativa ? " \xB7 anulada" : ""), /* @__PURE__ */ React15.createElement("span", null, [x.e.causa, x.mae ? `m\xE3e ${x.mae}` : "", x.e.observacoes].filter(Boolean).join(" \xB7 "))), /* @__PURE__ */ React15.createElement("span", { className: "m mut" }, formatarDataBR(x.e.data)));
    return ownerMode ? /* @__PURE__ */ React15.createElement("button", { className: "led-r", key: x.e.id, style: { "--cols": "minmax(0,1fr) auto", minHeight: 56, opacity: x.ativa ? 1 : 0.55 }, onClick: () => setAberta(x.e.id), "aria-label": `Abrir morte de ${x.animal}` }, corpo) : /* @__PURE__ */ React15.createElement("div", { className: "led-r", key: x.e.id, style: { "--cols": "minmax(0,1fr) auto", minHeight: 56 } }, corpo);
  })), item && /* @__PURE__ */ React15.createElement(ModalMorte, { key: item.e.id, item, onEditar, onAnular, onFechar: () => setAberta(null), onFeito: setAviso }));
}

// src/telas/Nascimentos.jsx
import React16, { useMemo as useMemo13, useState as useState14 } from "react";
import { Search as Search5, Save as Save8, Loader2 as Loader29 } from "lucide-react";
var CHAVES_EDICAO = ["matrizId", "data", "resultadoParto", "sexo", "brincoBezerro", "pelagem", "tipoParto", "observacoes"];
var faltaNoNascimento = (e) => [!e.matrizId && !(situacaoHistorica(e) || {}).maeFora && "m\xE3e", !e.sexo && "sexo", !String(e.brincoBezerro ?? "").trim() && "brinco"].filter(Boolean);
function ModalNascimento({ nasc, dados, onEditar, onFechar, onFeito }) {
  const [form, setForm] = useState14(() => Object.fromEntries(CHAVES_EDICAO.map((k) => [k, nasc[k] ?? ""])));
  const [erro, setErro] = useState14("");
  const [gravando, setGravando] = useState14(false);
  const mudar = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErro("");
  };
  async function salvar2() {
    if (gravando) return;
    setGravando(true);
    const r = await onEditar(nasc.id, form);
    setGravando(false);
    if (!r.ok) {
      setErro(r.msg);
      return;
    }
    onFeito(r.msg);
    onFechar();
  }
  const titulo = `Nascimento ${nasc.brincoBezerro ? `da cria ${nasc.brincoBezerro}` : "sem n\xFAmero"}`;
  return /* @__PURE__ */ React16.createElement(Modal, { titulo, onClose: onFechar, rotulo: "Corrigir nascimento" }, /* @__PURE__ */ React16.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Lan\xE7ado em ", nasc.createdAt ? formatarDataBR(String(nasc.createdAt).slice(0, 10)) : "\u2014", ". M\xE3e, sexo e brinco n\xE3o podem ser apagados, s\xF3 trocados. Mudar o brinco leva junto as pesagens, a desmama e a novilha dessa cria."), /* @__PURE__ */ React16.createElement("div", { className: "grid2" }, CAMPOS.nascimento.filter((c) => CHAVES_EDICAO.includes(c.key)).map((c) => /* @__PURE__ */ React16.createElement("div", { key: c.key, style: c.type === "matriz" || c.key === "observacoes" ? { gridColumn: "1 / -1" } : void 0 }, /* @__PURE__ */ React16.createElement(Campo, { campo: c, value: form[c.key], onChange: mudar, matrizes: dados.matrizes, touros: dados.touros })))), erro && /* @__PURE__ */ React16.createElement(Aviso, null, erro), /* @__PURE__ */ React16.createElement("button", { className: "btn wide", onClick: salvar2, disabled: gravando }, gravando ? /* @__PURE__ */ React16.createElement(Loader29, { size: 17, className: "spin" }) : /* @__PURE__ */ React16.createElement(Save8, { size: 17 }), " Salvar corre\xE7\xE3o"));
}
function ListaNascimentos({ dados, onEditar }) {
  const [busca, setBusca] = useState14("");
  const [filtro, setFiltro] = useState14("todos");
  const [aberto, setAberto] = useState14(null);
  const [aviso, setAviso] = useState14("");
  const brincos = useMemo13(() => mapaBrincos(dados.matrizes), [dados.matrizes]);
  const todos = useMemo13(
    () => dados.eventos.filter((e) => e.tipo === "nascimento").sort((a, b) => (b.data || "").localeCompare(a.data || "") || (b.createdAt || "").localeCompare(a.createdAt || "")),
    [dados.eventos]
  );
  const faltando = todos.filter((e) => faltaNoNascimento(e).length > 0);
  const lista5 = useMemo13(() => {
    const q = busca.trim().toLowerCase();
    return (filtro === "faltando" ? faltando : todos).filter((e) => !q || String(e.brincoBezerro).toLowerCase().includes(q) || String(brincos[e.matrizId] || "").toLowerCase().includes(q));
  }, [todos, faltando, filtro, busca, brincos]);
  const mostradas = lista5.slice(0, 40);
  const nasc = aberto ? todos.find((e) => e.id === aberto) : null;
  return /* @__PURE__ */ React16.createElement(React16.Fragment, null, /* @__PURE__ */ React16.createElement("h2", { className: "h2" }, "Nascimentos lan\xE7ados", /* @__PURE__ */ React16.createElement("small", null, todos.length, " no total \xB7 toque para corrigir")), aviso && /* @__PURE__ */ React16.createElement(Aviso, { tipo: "ok", onClose: () => setAviso("") }, aviso), /* @__PURE__ */ React16.createElement("div", { className: "sheet" }, /* @__PURE__ */ React16.createElement("label", { className: "search" }, /* @__PURE__ */ React16.createElement(Search5, null), /* @__PURE__ */ React16.createElement("input", { placeholder: "Buscar pelo brinco da cria ou da m\xE3e", "aria-label": "Buscar nascimento", value: busca, onChange: (e) => setBusca(e.target.value) })), /* @__PURE__ */ React16.createElement("div", { className: "filtros" }, /* @__PURE__ */ React16.createElement("div", { className: "seg", role: "group", "aria-label": "Filtrar nascimentos" }, /* @__PURE__ */ React16.createElement("button", { "aria-pressed": filtro === "todos", onClick: () => setFiltro("todos") }, "Todos ", todos.length), /* @__PURE__ */ React16.createElement("button", { "aria-pressed": filtro === "faltando", onClick: () => setFiltro("faltando") }, "Faltando dados ", faltando.length))), mostradas.length === 0 && /* @__PURE__ */ React16.createElement("div", { className: "empty" }, filtro === "faltando" ? "Nenhum nascimento com dado faltando." : "Nenhum nascimento encontrado."), mostradas.map((e) => {
    const falta = faltaNoNascimento(e);
    return /* @__PURE__ */ React16.createElement("button", { key: e.id, className: "led-r", style: { "--cols": "minmax(0,1fr) auto", minHeight: 56 }, onClick: () => setAberto(e.id), "aria-label": `Corrigir nascimento ${e.brincoBezerro || "sem n\xFAmero"}` }, /* @__PURE__ */ React16.createElement("span", { className: "two", style: { minWidth: 0 } }, /* @__PURE__ */ React16.createElement("b", null, e.brincoBezerro ? `Cria ${e.brincoBezerro}` : "Cria sem n\xFAmero", " \xB7 ", e.sexo || "sexo ?", e.resultadoParto === "Natimorto" ? " \xB7 natimorto" : ""), /* @__PURE__ */ React16.createElement("span", null, "m\xE3e ", brincos[e.matrizId] || "?", falta.length ? ` \xB7 falta: ${falta.join(", ")}` : "")), /* @__PURE__ */ React16.createElement("span", { className: "m mut" }, formatarDataBR(e.data)));
  }), lista5.length > mostradas.length && /* @__PURE__ */ React16.createElement("div", { className: "empty", style: { fontSize: 13 } }, "Mostrando os ", mostradas.length, " mais recentes de ", lista5.length, ". Use a busca para achar os outros.")), nasc && /* @__PURE__ */ React16.createElement(ModalNascimento, { key: nasc.id, nasc, dados, onEditar, onFechar: () => setAberto(null), onFeito: setAviso }));
}

// src/telas/Lancar.jsx
function formularioInicial(tipo, hoje) {
  const f = {};
  (CAMPOS[tipo] || []).forEach((c) => {
    if (c.default) f[c.key] = c.default;
    if (c.key === "data") f.data = hoje;
  });
  return f;
}
function Lancar({
  dados,
  hoje,
  ownerMode,
  preset,
  onSalvar,
  onGravarLote,
  modoTeste,
  onRegistrarMorte,
  onEditarNascimento,
  onEditarMorte,
  onAnularMorte
}) {
  const tiposVisiveis = ORDEM_LANCAR.filter((id) => ownerMode || TIPOS_FUNCIONARIO.includes(id));
  const abas = [
    ...tiposVisiveis.map((id) => ({ id, label: ROTULO_CURTO[id] })),
    ...ownerMode ? [{ id: "lote", label: "Lote por foto" }] : []
  ];
  const [tipo, setTipo] = useState15("nascimento");
  const [form, setForm] = useState15(() => formularioInicial("nascimento", hoje));
  const [erro, setErro] = useState15("");
  const [dup, setDup] = useState15(false);
  const [salvo, setSalvo] = useState15("");
  const [travado, setTravado] = useState15(false);
  const timer2 = useRef6(null);
  const timerTrava = useRef6(null);
  useEffect6(() => () => {
    clearTimeout(timer2.current);
    clearTimeout(timerTrava.current);
  }, []);
  useEffect6(() => {
    if (!preset) return;
    setTipo(preset.tipo);
    setForm({ ...formularioInicial(preset.tipo, hoje), matrizId: preset.matrizId || "" });
    setErro("");
    setDup(false);
    setSalvo("");
  }, [preset && preset.n]);
  useEffect6(() => {
    if (!abas.some((a) => a.id === tipo)) trocarTipo("nascimento");
  }, [ownerMode]);
  function trocarTipo(novo) {
    setTipo(novo);
    setForm(formularioInicial(novo, hoje));
    setErro("");
    setDup(false);
    setSalvo("");
  }
  function atualizar(chave2, valor) {
    setForm((f) => {
      const prox = { ...f, [chave2]: valor };
      if (tipo === "nascimento" && (chave2 === "sexo" || chave2 === "data")) {
        const automatico = !f.brincoBezerro || f.brincoBezerro === f._sug;
        if (automatico) {
          const sug = sugerirBrincoBezerro(prox.data, prox.sexo, dados.eventos);
          prox.brincoBezerro = sug || "";
          prox._sug = sug || "";
        }
      }
      return prox;
    });
  }
  const fichaDesmama = useMemo14(
    () => tipo === "desmama" && form.brincoBezerro && String(form.brincoBezerro).trim() ? fichaAnimal(dados, form.brincoBezerro, form.data || hoje) : null,
    [tipo, form.brincoBezerro, form.data, dados, hoje]
  );
  const idadeAuto = fichaDesmama && fichaDesmama.achado ? fichaDesmama.idade : null;
  const idadeMeses = form._idadeManual ? form._meses : idadeAuto ? String(idadeAuto.meses) : "";
  const idadeDiasTxt = form._idadeManual ? form._dias : idadeAuto ? String(idadeAuto.dias) : "";
  function editarIdade(chave2, valor) {
    setForm((f) => ({ ...f, _idadeManual: true, _meses: chave2 === "m" ? valor : f._idadeManual ? f._meses : idadeMeses, _dias: chave2 === "d" ? valor : f._idadeManual ? f._dias : idadeDiasTxt }));
  }
  function salvar2(forcar) {
    if (travado) return;
    const falt = camposFaltando(tipo, form);
    if (falt.length) {
      setErro(`Falta preencher: ${falt.map((c) => c.label).join(", ")}.`);
      setDup(false);
      return;
    }
    if (!forcar && jaExiste(tipo, form, dados)) {
      setDup(true);
      setErro("");
      return;
    }
    setErro("");
    setDup(false);
    const { _sug, _idadeManual, _meses, _dias, ...limpo } = form;
    if (tipo === "desmama") {
      const nascData = fichaDesmama && fichaDesmama.achado ? fichaDesmama.nascData : "";
      if (_idadeManual && (String(_meses || "").trim() || String(_dias || "").trim())) limpo.idadeDias = diasDeMesesDias(nascData, _meses, _dias);
      else if (idadeAuto) limpo.idadeDias = idadeAuto.totalDias;
      else delete limpo.idadeDias;
    }
    const msg = onSalvar(tipo, limpo);
    setSalvo(msg);
    setForm(formularioInicial(tipo, hoje));
    clearTimeout(timer2.current);
    timer2.current = setTimeout(() => setSalvo(""), 6e3);
    setTravado(true);
    clearTimeout(timerTrava.current);
    timerTrava.current = setTimeout(() => setTravado(false), 1500);
  }
  const ultimos = useMemo14(() => {
    const nasc = dados.eventos.filter((e) => e.tipo === "nascimento" && e.brincoBezerro);
    const recente = (sexo) => nasc.filter((e) => e.sexo === sexo).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))[0];
    return { Macho: recente("Macho"), "F\xEAmea": recente("F\xEAmea") };
  }, [dados.eventos]);
  const recentes = useMemo14(
    () => [...dados.eventos].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")).slice(0, 6),
    [dados.eventos]
  );
  const campos = (CAMPOS[tipo] || []).filter((c) => (!c.showIf || c.showIf(form)) && !(tipo === "desmama" && c.key === "idadeDias"));
  const semMatrizes = dados.matrizes.length === 0 && tipo !== "cadastro";
  return /* @__PURE__ */ React17.createElement("div", { className: "wrap" }, /* @__PURE__ */ React17.createElement("div", { className: "head" }, /* @__PURE__ */ React17.createElement("div", null, /* @__PURE__ */ React17.createElement("small", null, "Livro do rebanho"), /* @__PURE__ */ React17.createElement("h1", null, "Lan\xE7ar"))), /* @__PURE__ */ React17.createElement(IndexTabs, { tabs: abas, value: tipo, onChange: trocarTipo, rotulo: "Tipo de lan\xE7amento" }), /* @__PURE__ */ React17.createElement("div", { className: "sheet pad" }, tipo === "lote" ? /* @__PURE__ */ React17.createElement(LoteFoto, { dados, hoje, onGravarLote, modoTeste }) : tipo === "morte" ? /* @__PURE__ */ React17.createElement(React17.Fragment, null, /* @__PURE__ */ React17.createElement("h2", { className: "h2", style: { marginTop: 0 } }, rotuloEvento(tipo)), /* @__PURE__ */ React17.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Vale para qualquer animal: cria, novilha, vaca, touro ou animal sem cadastro. A vaca que morre sai da lista de vacas."), /* @__PURE__ */ React17.createElement(FormMorte, { dados, hoje, onRegistrar: onRegistrarMorte, modoTeste })) : /* @__PURE__ */ React17.createElement(React17.Fragment, null, /* @__PURE__ */ React17.createElement("h2", { className: "h2", style: { marginTop: 0 } }, rotuloEvento(tipo)), semMatrizes && /* @__PURE__ */ React17.createElement(Aviso, { tipo: "info" }, ownerMode ? 'Cadastre pelo menos uma matriz em "Nova matriz" para poder lig\xE1-la aos outros lan\xE7amentos.' : "Ainda n\xE3o h\xE1 matrizes no sistema. Fale com o propriet\xE1rio."), tipo === "nascimento" && (ultimos.Macho || ultimos["F\xEAmea"]) && /* @__PURE__ */ React17.createElement("div", { style: { marginBottom: 16 } }, ["F\xEAmea", "Macho"].map((sx) => ultimos[sx] ? /* @__PURE__ */ React17.createElement(Lead, { key: sx, rotulo: sx === "Macho" ? "\xDAltimo macho" : "\xDAltima f\xEAmea", valor: `${ultimos[sx].brincoBezerro} \xB7 ${formatarDataBR(ultimos[sx].data)}` }) : null)), /* @__PURE__ */ React17.createElement("div", { className: "grid2" }, campos.map((c) => /* @__PURE__ */ React17.createElement("div", { key: c.key, style: c.type === "matriz" || c.key === "observacoes" || c.key === "motivo" ? { gridColumn: "1 / -1" } : void 0 }, /* @__PURE__ */ React17.createElement(Campo, { campo: c, value: form[c.key], onChange: atualizar, matrizes: dados.matrizes, touros: dados.touros }), tipo === "desmama" && c.key === "brincoBezerro" && /* @__PURE__ */ React17.createElement(FichaRapida, { ficha: fichaDesmama, digitado: form.brincoBezerro }))), tipo === "desmama" && /* @__PURE__ */ React17.createElement("div", { className: "fld", style: { gridColumn: "1 / -1" }, role: "group", "aria-label": "Idade na desmama" }, /* @__PURE__ */ React17.createElement("span", { className: "lbl", style: { display: "block", font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 6 } }, "Idade na desmama"), /* @__PURE__ */ React17.createElement("div", { className: "idade-md" }, /* @__PURE__ */ React17.createElement("div", { className: "fld", style: { margin: 0 } }, /* @__PURE__ */ React17.createElement("label", { htmlFor: "idade-meses" }, "Meses"), /* @__PURE__ */ React17.createElement("input", { id: "idade-meses", type: "number", inputMode: "numeric", min: "0", value: idadeMeses, onChange: (e) => editarIdade("m", e.target.value) })), /* @__PURE__ */ React17.createElement("div", { className: "fld", style: { margin: 0 } }, /* @__PURE__ */ React17.createElement("label", { htmlFor: "idade-dias" }, "Dias"), /* @__PURE__ */ React17.createElement("input", { id: "idade-dias", type: "number", inputMode: "numeric", min: "0", value: idadeDiasTxt, onChange: (e) => editarIdade("d", e.target.value) }))), /* @__PURE__ */ React17.createElement("div", { className: "hint", style: { fontSize: 12.5, color: "var(--mut)", marginTop: 4 }, "data-testid": "hint-idade" }, form._idadeManual ? /* @__PURE__ */ React17.createElement(React17.Fragment, null, "Idade digitada \xE0 m\xE3o.", idadeAuto ? /* @__PURE__ */ React17.createElement(React17.Fragment, null, " Pelo nascimento seria ", idadeAuto.texto, ". ", /* @__PURE__ */ React17.createElement("button", { type: "button", className: "btn quiet sm", style: { minHeight: 30, marginLeft: 6 }, onClick: () => setForm((f) => ({ ...f, _idadeManual: false, _meses: "", _dias: "" })) }, "Usar a calculada")) : null) : idadeAuto ? `Calculada pelo nascimento (${formatarDataBR(fichaDesmama.nascData)}) at\xE9 a data da desmama. Pode alterar se precisar.` : "Digite o brinco da cria para calcular a idade, ou preencha \xE0 m\xE3o."))), erro && /* @__PURE__ */ React17.createElement(Aviso, null, erro), dup && /* @__PURE__ */ React17.createElement(Aviso, { tipo: "info" }, "Esse lan\xE7amento parece j\xE1 existir (mesma vaca e mesma data). Confira antes de salvar de novo.", /* @__PURE__ */ React17.createElement("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React17.createElement("button", { className: "btn sm", onClick: () => salvar2(true), disabled: travado }, "Salvar mesmo assim"), /* @__PURE__ */ React17.createElement("button", { className: "btn quiet sm", onClick: () => setDup(false) }, "Cancelar"))), salvo && /* @__PURE__ */ React17.createElement(Aviso, { tipo: "ok" }, salvo, modoTeste ? " (modo teste: s\xF3 na tela, nada foi para a planilha)" : ""), /* @__PURE__ */ React17.createElement("button", { className: "btn wide", onClick: () => salvar2(false), disabled: travado, style: { marginTop: 6 } }, /* @__PURE__ */ React17.createElement(Save9, { size: 18 }), " Salvar registro"))), tipo === "morte" && /* @__PURE__ */ React17.createElement(ListaMortes, { dados, ownerMode, onEditar: onEditarMorte, onAnular: onAnularMorte }), tipo === "nascimento" && ownerMode && /* @__PURE__ */ React17.createElement(ListaNascimentos, { dados, onEditar: onEditarNascimento }), tipo !== "lote" && tipo !== "morte" && !(tipo === "nascimento" && ownerMode) && /* @__PURE__ */ React17.createElement(React17.Fragment, null, /* @__PURE__ */ React17.createElement("h2", { className: "h2" }, "\xDAltimos lan\xE7amentos"), /* @__PURE__ */ React17.createElement("div", { className: "sheet" }, recentes.length === 0 ? /* @__PURE__ */ React17.createElement("div", { className: "empty" }, "Nada lan\xE7ado ainda.") : recentes.map((e) => /* @__PURE__ */ React17.createElement("div", { className: "led-r", key: e.id, style: { "--cols": "1fr auto", minHeight: 48 } }, /* @__PURE__ */ React17.createElement("span", { style: { fontSize: 14.5 } }, descreverEvento(e, dados, { semValores: !ownerMode })), /* @__PURE__ */ React17.createElement("span", { className: "m mut" }, formatarDataBR(e.data)))))));
}

// src/telas/Parto.jsx
import React19, { useMemo as useMemo16, useState as useState17 } from "react";
import { Search as Search7 } from "lucide-react";

// src/telas/Toque.jsx
import React18, { useEffect as useEffect7, useMemo as useMemo15, useRef as useRef7, useState as useState16 } from "react";
import { Save as Save10, Loader2 as Loader211, FileDown as FileDown5, Search as Search6, ClipboardList } from "lucide-react";
var CHAVE2 = "toque-sessao-v1";
function Linha2({ dados, m, info, marca, data, cfg, onMarcar, gravada }) {
  const novilha = m.categoria === "Novilha" && info.crias === 0;
  const res = marca ? marca.resultado : "";
  const avs = avisosToque(dados, m, marca, data, cfg);
  const c = marca && res === "Cheia" ? concepcaoPeloToque(data, marca.dg) : "";
  const ori = c ? origemDaPrenhez(dados, m.id, c) : null;
  const classe = res === "Cheia" ? "cheia" : res === "Vazia" ? "vazia" : res === "Descarte" ? "descarte" : res === "Ausente" ? "ausente" : "";
  const prevAnt = m.status === "Cheia" ? previsaoPartoInfo(m.id, dados.eventos) : null;
  const set = (x) => onMarcar(m.id, x);
  const bt = (rotulo, valor, cls, extra) => /* @__PURE__ */ React18.createElement(
    "button",
    {
      type: "button",
      className: cls,
      "aria-pressed": res === valor && (!extra || marca.apta === extra.apta),
      disabled: gravada,
      onClick: () => set(res === valor && (!extra || marca.apta === extra.apta) ? null : { ...marca || {}, resultado: valor, apta: "", ...extra || {} })
    },
    rotulo
  );
  return /* @__PURE__ */ React18.createElement("div", { className: `toque-lin ${classe}`, "data-testid": `toque-${m.brinco}` }, /* @__PURE__ */ React18.createElement("div", { className: "cab" }, /* @__PURE__ */ React18.createElement("span", { className: "b" }, m.brinco), /* @__PURE__ */ React18.createElement("span", { style: { fontWeight: 600 } }, m.categoria || ""), /* @__PURE__ */ React18.createElement("span", { className: "mut", style: { fontSize: 13 } }, [m.lote, m.status].filter(Boolean).join(" \xB7 ")), gravada && /* @__PURE__ */ React18.createElement("span", { className: "vac-tag ok" }, "gravado")), /* @__PURE__ */ React18.createElement("div", { className: "info" }, /* @__PURE__ */ React18.createElement("b", null, info.crias), " cria(s) \xB7 \xFAltimo parto ", /* @__PURE__ */ React18.createElement("b", null, info.ultimoParto ? `${formatarDataBR(info.ultimoParto)} (${info.diasParida} d)` : "nenhum"), /* @__PURE__ */ React18.createElement("br", null), info.ultimoServico.texto ? /* @__PURE__ */ React18.createElement(React18.Fragment, null, "Servi\xE7o: ", /* @__PURE__ */ React18.createElement("b", null, info.ultimoServico.texto)) : "Sem IATF nem monta registrada", info.ultimoToque ? /* @__PURE__ */ React18.createElement(React18.Fragment, null, /* @__PURE__ */ React18.createElement("br", null), "\xDAltimo toque: ", formatarDataBR(info.ultimoToque.data), " ", info.ultimoToque.resultado, info.ultimoToque.dg ? ` (${info.ultimoToque.dg} dias)` : "", prevAnt && prevAnt.data ? ` \xB7 parto previsto ${formatarDataBR(prevAnt.data)}` : "") : null, info.vacina && info.vacina.texto ? /* @__PURE__ */ React18.createElement(React18.Fragment, null, /* @__PURE__ */ React18.createElement("br", null), /* @__PURE__ */ React18.createElement("span", { className: `vac-tag ${info.vacina.nivel}` }, info.vacina.texto)) : null), /* @__PURE__ */ React18.createElement("div", { className: "res-bts" }, novilha ? /* @__PURE__ */ React18.createElement(React18.Fragment, null, bt("Apta", "Vazia", "cheia", { apta: "Sim" }), bt("N\xE3o apta", "Vazia", "vazia", { apta: "N\xE3o" }), bt("Cheia", "Cheia", "cheia"), bt("Vazia", "Vazia", "vazia", { apta: "" }), bt("Descarte", "Descarte", "descarte")) : /* @__PURE__ */ React18.createElement(React18.Fragment, null, bt("Cheia", "Cheia", "cheia"), bt("Vazia", "Vazia", "vazia"), bt("Descarte", "Descarte", "descarte")), bt("Ausente", "Ausente", "aus")), marca && res === "Cheia" && /* @__PURE__ */ React18.createElement("div", { className: "mais" }, /* @__PURE__ */ React18.createElement("input", { "aria-label": `Dias de prenhez da ${m.brinco}`, inputMode: "numeric", placeholder: "Dias", value: marca.dg ?? "", disabled: gravada, onChange: (e) => set({ ...marca, dg: e.target.value.replace(/\D/g, "") }) }), /* @__PURE__ */ React18.createElement("input", { "aria-label": `Observa\xE7\xE3o da ${m.brinco}`, placeholder: "Observa\xE7\xE3o", value: marca.observacoes || "", disabled: gravada, onChange: (e) => set({ ...marca, observacoes: e.target.value }) })), marca && res === "Descarte" && /* @__PURE__ */ React18.createElement("div", { className: "mais" }, /* @__PURE__ */ React18.createElement("select", { "aria-label": `Motivo do descarte da ${m.brinco}`, value: marca.motivo || "", disabled: gravada, onChange: (e) => set({ ...marca, motivo: e.target.value }) }, /* @__PURE__ */ React18.createElement("option", { value: "" }, "Motivo"), opcoesAtuais("motivosDescarte", "", MOTIVOS_DESCARTE).map((x) => /* @__PURE__ */ React18.createElement("option", { key: x }, x))), /* @__PURE__ */ React18.createElement("input", { "aria-label": `Observa\xE7\xE3o da ${m.brinco}`, placeholder: "Observa\xE7\xE3o", value: marca.observacoes || "", disabled: gravada, onChange: (e) => set({ ...marca, observacoes: e.target.value }) })), marca && res === "Vazia" && /* @__PURE__ */ React18.createElement("div", { className: "mais", style: { gridTemplateColumns: "1fr" } }, /* @__PURE__ */ React18.createElement("input", { "aria-label": `Observa\xE7\xE3o da ${m.brinco}`, placeholder: "Observa\xE7\xE3o (opcional)", value: marca.observacoes || "", disabled: gravada, onChange: (e) => set({ ...marca, observacoes: e.target.value }) })), c && marca.dg !== "" && /* @__PURE__ */ React18.createElement("div", { className: "calc" }, "Concep\xE7\xE3o ", formatarDataBR(c), " \xB7 parto previsto ", formatarDataBR(previsaoPeloToque(data, marca.dg)), ori ? ` \xB7 ${ori.rotulo}` : ""), avs.length > 0 && /* @__PURE__ */ React18.createElement("div", { className: "avs" }, avs.join(" \xB7 ")));
}
function ResumoToque({ dados, toqueId, ownerMode, onMontarProtocolo, onVoltar }) {
  const rel = useMemo15(() => relatorioToque(dados, toqueId), [dados, toqueId]);
  const r = useMemo15(() => resumoToque(dados, toqueId), [dados, toqueId]);
  const [pdf, setPdf] = useState16(false);
  return /* @__PURE__ */ React18.createElement("section", { className: "sheet pad", "data-testid": "resumo-toque" }, /* @__PURE__ */ React18.createElement("h2", { className: "h2", style: { marginTop: 0 } }, rel.titulo), /* @__PURE__ */ React18.createElement(Kpis, { itens: rel.resumo }), /* @__PURE__ */ React18.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", margin: "12px 0" } }, /* @__PURE__ */ React18.createElement("button", { className: "btn ghost sm", disabled: pdf, onClick: async () => {
    setPdf(true);
    try {
      await baixarPDF(rel);
    } catch (e) {
      console.error(e);
    }
    setPdf(false);
  } }, pdf ? /* @__PURE__ */ React18.createElement(Loader211, { size: 15, className: "spin" }) : /* @__PURE__ */ React18.createElement(FileDown5, { size: 15 }), " PDF do toque"), ownerMode ? /* @__PURE__ */ React18.createElement("button", { className: "btn sm", onClick: () => onMontarProtocolo([...r.vaziasIds, ...r.aptasIds]) }, /* @__PURE__ */ React18.createElement(ClipboardList, { size: 15 }), " Montar protocolo com vazias e novilhas aptas (", r.vaziasIds.length + r.aptasIds.length, ")") : /* @__PURE__ */ React18.createElement("span", { className: "sub", style: { alignSelf: "center" } }, "O propriet\xE1rio monta o pr\xF3ximo protocolo com as vazias e as novilhas aptas."), onVoltar && /* @__PURE__ */ React18.createElement("button", { className: "btn quiet sm", onClick: onVoltar }, "Voltar")), rel.secoes.map((s2) => /* @__PURE__ */ React18.createElement(SecaoRelatorio, { key: s2.titulo, secao: s2 })));
}
function Toque({ dados, hoje, ownerMode, modoTeste, onGravarLote, onMontarProtocolo }) {
  const [sessao, setSessao] = useState16(() => lerLocal(CHAVE2, null));
  const [cab, setCab] = useState16({ data: hoje, veterinario: "", metodo: "Toque retal", aplicacoes: [], observacoes: "" });
  const [filtro, setFiltro] = useState16("faltam");
  const [busca, setBusca] = useState16("");
  const [msg, setMsg] = useState16(null);
  const [gravando, setGravando] = useState16(false);
  const [verResumo, setVerResumo] = useState16(null);
  const [confEncerrar, setConfEncerrar] = useState16(false);
  const topo = useRef7(null);
  useEffect7(() => {
    if (sessao) gravarNoCelular(CHAVE2, sessao);
    else apagarLocal(CHAVE2);
  }, [sessao]);
  const eleg = useMemo15(() => elegiveisToque(dados), [dados]);
  const infos = useMemo15(() => new Map(eleg.map((m) => [m.id, infoVaca(dados, m, sessao ? sessao.data : hoje)])), [eleg, dados, sessao && sessao.data, hoje]);
  const toques = useMemo15(() => listarToques(dados), [dados]);
  if (verResumo) return /* @__PURE__ */ React18.createElement(ResumoToque, { dados, toqueId: verResumo, ownerMode, onMontarProtocolo, onVoltar: () => setVerResumo(null) });
  if (!sessao) {
    return /* @__PURE__ */ React18.createElement("section", { className: "sheet pad", "data-testid": "toque-inicio" }, /* @__PURE__ */ React18.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Toque geral"), /* @__PURE__ */ React18.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Preencha o cabe\xE7alho e comece. Aparecem todas as matrizes e novilhas (", eleg.length, ") com o hist\xF3rico de cada uma. As marca\xE7\xF5es ficam guardadas neste celular at\xE9 gravar."), /* @__PURE__ */ React18.createElement("div", { className: "grid2" }, /* @__PURE__ */ React18.createElement("div", { className: "fld" }, /* @__PURE__ */ React18.createElement("label", { htmlFor: "tq-data" }, "Data do toque"), /* @__PURE__ */ React18.createElement("input", { id: "tq-data", type: "date", value: cab.data, onChange: (e) => setCab({ ...cab, data: e.target.value }) })), /* @__PURE__ */ React18.createElement("div", { className: "fld" }, /* @__PURE__ */ React18.createElement("label", { htmlFor: "tq-vet" }, "Veterin\xE1rio"), /* @__PURE__ */ React18.createElement("input", { id: "tq-vet", value: cab.veterinario, onChange: (e) => setCab({ ...cab, veterinario: e.target.value }) }))), /* @__PURE__ */ React18.createElement("div", { className: "seg", style: { marginBottom: 12 } }, ["Toque retal", "Ultrassom"].map((x) => /* @__PURE__ */ React18.createElement("button", { key: x, type: "button", "aria-pressed": cab.metodo === x, onClick: () => setCab({ ...cab, metodo: x }) }, x))), /* @__PURE__ */ React18.createElement(AplicacoesEditor, { valor: cab.aplicacoes, onChange: (a) => setCab({ ...cab, aplicacoes: a }) }), /* @__PURE__ */ React18.createElement("button", { className: "btn wide", onClick: () => setSessao({ ...cab, id: `tq-${novoId()}`, marcas: {}, gravadas: [] }), disabled: !cab.data }, "Come\xE7ar o toque"), toques.length > 0 && /* @__PURE__ */ React18.createElement(React18.Fragment, null, /* @__PURE__ */ React18.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Toques j\xE1 feitos"), toques.map((t2) => /* @__PURE__ */ React18.createElement("button", { key: t2.id, className: "card-prot", onClick: () => setVerResumo(t2.id) }, /* @__PURE__ */ React18.createElement("b", null, "Toque de ", formatarDataBR(t2.data)), /* @__PURE__ */ React18.createElement("div", { className: "l2" }, t2.diags.length, " avaliadas", t2.veterinario ? ` \xB7 ${t2.veterinario}` : "")))));
  }
  const marcas = sessao.marcas || {};
  const gravadas = new Set(sessao.gravadas || []);
  const naoGravadas = Object.entries(marcas).filter(([id, mk]) => mk && !gravadas.has(id) && mk.resultado !== "Ausente");
  const avaliadas = Object.values(marcas).filter((mk) => mk && mk.resultado).length;
  const contagem = (r) => Object.values(marcas).filter((mk) => mk && mk.resultado === r).length;
  function marcar(id, mk) {
    setMsg(null);
    setSessao((s2) => ({ ...s2, marcas: { ...s2.marcas, [id]: mk } }));
  }
  const t = busca.trim();
  const lista5 = eleg.filter((m) => {
    if (t) return temBrinco(m.brinco, t);
    const mk = marcas[m.id];
    if (filtro === "faltam") return !mk || !mk.resultado;
    if (filtro === "cheias") return mk && mk.resultado === "Cheia";
    if (filtro === "vazias") return mk && mk.resultado === "Vazia";
    if (filtro === "novilhas") return m.categoria === "Novilha";
    return true;
  });
  async function gravar() {
    if (gravando) return;
    const semDias = naoGravadas.filter(([, mk]) => mk.resultado === "Cheia" && (mk.dg === "" || mk.dg === void 0));
    if (semDias.length) {
      setMsg({ tipo: "erro", texto: `Faltam os dias de prenhez de ${semDias.length} vaca(s) cheia(s): ${semDias.map(([id]) => (dados.matrizes.find((m) => m.id === id) || {}).brinco).join(", ")}.` });
      return;
    }
    const lista22 = naoGravadas.map(([matrizId, mk]) => ({ matrizId, ...mk }));
    const r = aplicarToque(dados, sessao, lista22);
    if (!r.aplicados.length) {
      setMsg({ tipo: "erro", texto: r.rejeitados.map((x) => x.motivo).join(" ") || "Nada para gravar." });
      return;
    }
    setGravando(true);
    const res = await onGravarLote(r, `toque: ${r.aplicados.length} vaca(s)`);
    setGravando(false);
    if (!res.ok) {
      setMsg({ tipo: "erro", texto: res.msg });
      return;
    }
    const ids4 = r.aplicados.map((a) => a.matriz.id);
    const recusadas = r.rejeitados.map((x) => x.marca.matrizId);
    setSessao((s2) => ({ ...s2, gravadas: [.../* @__PURE__ */ new Set([...s2.gravadas || [], ...ids4, ...recusadas])] }));
    setMsg({ tipo: "ok", texto: `${ids4.length} avalia\xE7\xE3o(\xF5es) gravada(s).${r.rejeitados.length ? ` N\xE3o gravadas: ${r.rejeitados.map((x) => x.motivo).join("; ")}.` : ""}${res.offline ? " Sem internet: ficou no celular e vai para a planilha quando a internet voltar." : ""}${modoTeste ? " (modo teste: s\xF3 na tela)" : ""}` });
  }
  function encerrar() {
    const id = sessao.id;
    setSessao(null);
    setConfEncerrar(false);
    if ((sessao.gravadas || []).length) setVerResumo(id);
  }
  return /* @__PURE__ */ React18.createElement("section", { "data-testid": "toque-sessao" }, /* @__PURE__ */ React18.createElement("div", { className: "sheet pad", ref: topo }, /* @__PURE__ */ React18.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Toque de ", formatarDataBR(sessao.data), /* @__PURE__ */ React18.createElement("small", null, sessao.veterinario || "sem veterin\xE1rio", " \xB7 ", sessao.metodo)), /* @__PURE__ */ React18.createElement("div", { className: "bar-sum", style: { padding: 0, border: "none" }, "data-testid": "placar-toque" }, /* @__PURE__ */ React18.createElement("span", { className: "mut" }, avaliadas, " de ", eleg.length, " avaliadas"), /* @__PURE__ */ React18.createElement("span", { className: "good" }, contagem("Cheia"), " cheias"), /* @__PURE__ */ React18.createElement("span", { className: "soon" }, contagem("Vazia"), " vazias"), /* @__PURE__ */ React18.createElement("span", { className: "late" }, contagem("Descarte"), " descarte"), /* @__PURE__ */ React18.createElement("span", { className: "mut" }, gravadas.size, " gravadas")), /* @__PURE__ */ React18.createElement("div", { className: "pills" }, [["faltam", "Faltam"], ["todas", "Todas"], ["cheias", "Cheias"], ["vazias", "Vazias"], ["novilhas", "Novilhas"]].map(([id, r]) => /* @__PURE__ */ React18.createElement("button", { key: id, type: "button", "aria-pressed": filtro === id && !t, onClick: () => {
    setFiltro(id);
    setBusca("");
  } }, r))), /* @__PURE__ */ React18.createElement("label", { className: "search", style: { border: "1px solid var(--line)", borderRadius: 6 } }, /* @__PURE__ */ React18.createElement(Search6, null), /* @__PURE__ */ React18.createElement("input", { inputMode: "numeric", placeholder: "Digite o brinco da vaca no brete", "aria-label": "Buscar brinco no toque", value: busca, onChange: (e) => setBusca(e.target.value) }))), /* @__PURE__ */ React18.createElement("div", { className: "sheet", style: { marginTop: 10 } }, lista5.length === 0 && /* @__PURE__ */ React18.createElement("div", { className: "empty" }, t ? `Nenhuma vaca com o brinco ${t} no toque.` : filtro === "faltam" ? "Todas avaliadas." : "Nada aqui."), lista5.map((m) => /* @__PURE__ */ React18.createElement(Linha2, { key: m.id, dados, m, info: infos.get(m.id), marca: marcas[m.id], data: sessao.data, cfg: dados.config, onMarcar: marcar, gravada: gravadas.has(m.id) }))), /* @__PURE__ */ React18.createElement("div", { className: "sheet pad", style: { marginTop: 10, position: "sticky", bottom: 70, zIndex: 5 } }, msg && /* @__PURE__ */ React18.createElement(Aviso, { tipo: msg.tipo === "erro" ? void 0 : "ok" }, msg.texto), /* @__PURE__ */ React18.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React18.createElement("button", { className: "btn", style: { flex: "1 1 200px" }, onClick: gravar, disabled: gravando || naoGravadas.length === 0 }, gravando ? /* @__PURE__ */ React18.createElement(Loader211, { size: 18, className: "spin" }) : /* @__PURE__ */ React18.createElement(Save10, { size: 18 }), " Gravar ", naoGravadas.length, " avalia\xE7\xE3o(\xF5es)"), confEncerrar ? /* @__PURE__ */ React18.createElement("button", { className: "btn quiet", onClick: encerrar }, naoGravadas.length ? `Encerrar sem gravar ${naoGravadas.length}` : "Confirmar encerrar") : /* @__PURE__ */ React18.createElement("button", { className: "btn quiet", onClick: () => setConfEncerrar(true) }, "Encerrar toque"))));
}

// src/telas/Parto.jsx
var DIAS_6_MESES = MESES_SEM_EMPRENHAR * 30.44;
function textoDias(dias) {
  if (dias === null || dias === void 0) return { t: "\u2014", c: "mut" };
  if (dias < 0) return { t: `\u2212${Math.abs(dias)}`, c: "late" };
  if (dias === 0) return { t: "hoje", c: "late" };
  if (dias <= 15) return { t: `+${dias}`, c: "soon" };
  return { t: `+${dias}`, c: "good" };
}
function Calculo({ info }) {
  if (!info) return null;
  if (info.origem === "toque") return /* @__PURE__ */ React19.createElement(React19.Fragment, null, "C\xE1lculo: toque de ", /* @__PURE__ */ React19.createElement("b", null, formatarDataBR(info.base)), " com ", /* @__PURE__ */ React19.createElement("b", null, info.dg), " dias de gesta\xE7\xE3o, completando ", PERIODO_GESTACAO_DIAS, " dias.");
  if (info.origem === "iatf") return /* @__PURE__ */ React19.createElement(React19.Fragment, null, "C\xE1lculo: IATF de ", /* @__PURE__ */ React19.createElement("b", null, formatarDataBR(info.base)), " mais ", PERIODO_GESTACAO_DIAS, " dias.");
  return /* @__PURE__ */ React19.createElement(React19.Fragment, null, "Toque de ", /* @__PURE__ */ React19.createElement("b", null, formatarDataBR(info.base)), " sem os dias de gesta\xE7\xE3o (DG) anotados: n\xE3o d\xE1 para calcular a data.");
}
function VacinaCheia({ m, sit, hoje, dados, onGravarLote }) {
  const [data, setData] = useState17(hoje);
  const [msg, setMsg] = useState17("");
  async function confirmar(tipo) {
    const ev = manejoConfirmacaoVacina([m.id], data, tipo);
    const r = await onGravarLote({ estado: { ...dados, eventos: [...dados.eventos, ev] }, eventosParaGravar: [{ tipo: "manejo", evento: ev }], matrizesParaGravar: [], tourosParaGravar: [] }, `vacina ${m.brinco}`);
    setMsg(r.ok ? "Registrado." : r.msg);
  }
  const pedeInicial = !sit.inicial;
  const pedeReforco = sit.reforco && !sit.reforco.feito && (sit.reforco.atrasoDias || sit.reforco.faltam <= 30);
  const pergunta = (texto, tipo) => /* @__PURE__ */ React19.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginTop: 8, color: "var(--tx)" } }, texto, /* @__PURE__ */ React19.createElement("input", { type: "date", "aria-label": `Data: ${tipo}`, value: data, onChange: (e) => setData(e.target.value), style: { width: "auto", minHeight: 34 } }), /* @__PURE__ */ React19.createElement("button", { className: "btn sm", style: { minHeight: 34 }, onClick: () => confirmar(tipo) }, "Sim"), /* @__PURE__ */ React19.createElement("button", { className: "btn quiet sm", style: { minHeight: 34 }, onClick: () => setMsg("Continua pendente. Vacine em Manejo > Vacinas.") }, "N\xE3o"));
  return /* @__PURE__ */ React19.createElement("div", { style: { marginTop: 8 }, "data-testid": `vacina-${m.brinco}` }, /* @__PURE__ */ React19.createElement("span", { className: `vac-tag ${sit.nivel}` }, sit.texto || "Sem vacina registrada"), pedeReforco && onGravarLote && pergunta("J\xE1 tomou o refor\xE7o da Lepto?", "Refor\xE7o Lepto"), pedeInicial && onGravarLote && pergunta("Foi vacinada (vacina reprodutiva)?", "Vacina reprodutiva"), msg && /* @__PURE__ */ React19.createElement("div", { className: "hint", style: { marginTop: 4 } }, msg));
}
function PartoDetalhe({ e, c, hoje }) {
  const natimorto = e.resultadoParto === "Natimorto";
  const sexo = e.sexo === "F\xEAmea" ? "f\xEAmea" : e.sexo === "Macho" ? "macho" : "";
  const pesoNascer = String(e.pesoNascer ?? "").trim();
  const partes = [];
  if (natimorto) partes.push(/* @__PURE__ */ React19.createElement("b", { key: "n", className: "late" }, "natimorto"));
  else partes.push(/* @__PURE__ */ React19.createElement("span", { key: "b" }, "cria ", /* @__PURE__ */ React19.createElement("b", null, e.brincoBezerro || "s/ n\xBA")));
  if (sexo) partes.push(/* @__PURE__ */ React19.createElement("span", { key: "s" }, sexo));
  if (c && !natimorto) partes.push(/* @__PURE__ */ React19.createElement("span", { key: "st", "data-testid": "parto-cria-situacao" }, rotuloSituacao(c).toLowerCase(), c.orfa ? " (\xF3rf\xE3)" : ""));
  if (c && c.origem && c.origem.rotulo && c.origem.origem !== "Sem m\xE3e") partes.push(/* @__PURE__ */ React19.createElement("span", { key: "o" }, c.origem.rotulo));
  if (pesoNascer) partes.push(/* @__PURE__ */ React19.createElement("span", { key: "pn" }, "nasceu com ", pesoNascer.replace(".", ","), " kg"));
  if (c && c.pesoAtual && c.pesoData !== e.data) partes.push(/* @__PURE__ */ React19.createElement("span", { key: "pa" }, "\xFAltimo peso ", String(c.pesoAtual).replace(".", ","), " kg (", formatarDataBR(c.pesoData), ")"));
  if (e.tipoParto && e.tipoParto !== "Normal") partes.push(/* @__PURE__ */ React19.createElement("span", { key: "tp" }, "parto ", String(e.tipoParto).toLowerCase()));
  return /* @__PURE__ */ React19.createElement("div", { className: "parto-lin", "data-testid": "parto-lin" }, /* @__PURE__ */ React19.createElement("b", { className: "m" }, formatarDataBR(e.data)), " ", /* @__PURE__ */ React19.createElement("span", { className: "mut" }, "(h\xE1 ", diasEntre(e.data, hoje), " dias)"), /* @__PURE__ */ React19.createElement("div", { className: "parto-cria" }, partes.map((x, i) => /* @__PURE__ */ React19.createElement(React19.Fragment, { key: i }, i ? " \xB7 " : "", x))));
}
function Parto({ dados, hoje, ownerMode, modoTeste, onLancar, onGravarLote, onMontarProtocolo, onAbrirProdutividade }) {
  const { abrir } = useFicha();
  const [aba, setAba] = useState17("Cheia");
  const [so6, setSo6] = useState17(false);
  const [busca, setBusca] = useState17("");
  const [aberta, setAberta] = useState17(null);
  const todasCheias = useMemo16(() => linhasPrevisao(dados.matrizes, dados.eventos, "Cheia", hoje, ""), [dados, hoje]);
  const nVazias = dados.matrizes.filter((m) => m.status === "Vazia").length;
  const partos = useMemo16(() => partosPorMatriz(dados.eventos), [dados.eventos]);
  const toques = useMemo16(() => ultimosToques(dados.eventos), [dados.eventos]);
  const txtToque = (id, parto) => {
    const t = toques.get(id);
    return t ? `toque ${rotuloToque(t)}${antesDoParto(t, parto)}` : "sem toque lan\xE7ado";
  };
  const criaPorNasc = useMemo16(() => aba !== "Toque" ? new Map(listarCrias(dados, hoje).map((c) => [c.id, c])) : /* @__PURE__ */ new Map(), [dados, hoje, aba]);
  const linhas = useMemo16(() => {
    const q = busca.trim().toLowerCase();
    return linhasPrevisao(dados.matrizes, dados.eventos, aba, hoje, "").filter((l) => !q || String(l.matriz.brinco).toLowerCase().includes(q) || (partos.get(l.matriz.id) || []).some((e) => String(e.brincoBezerro || "").toLowerCase().includes(q))).filter((l) => !(aba === "Vazia" && so6) || l.diasDesdeParto !== null && l.diasDesdeParto > DIAS_6_MESES);
  }, [dados, aba, hoje, busca, partos, so6]);
  const seisMeses = useMemo16(() => linhasPrevisao(dados.matrizes, dados.eventos, "Vazia", hoje, "").filter((l) => l.diasDesdeParto !== null && l.diasDesdeParto > DIAS_6_MESES).length, [dados, hoje]);
  const atrasadas = todasCheias.filter((l) => l.dias !== null && l.dias < 0).length;
  const porVir = todasCheias.filter((l) => l.dias !== null && l.dias >= 0).length;
  const semPrev = todasCheias.filter((l) => l.dias === null).length;
  const vaziasSemParto = useMemo16(() => linhasPrevisao(dados.matrizes, dados.eventos, "Vazia", hoje, "").filter((l) => !l.ultimoParto).length, [dados, hoje]);
  const cols = "84px minmax(0,1fr) 78px 54px";
  const vazias = aba === "Vazia";
  const cacheVac = useMemo16(() => aplicacoesPorAnimal(dados), [dados]);
  const vacinaDe = (m) => situacaoVacinaVaca(dados, m, hoje, cacheVac);
  const pendVac = aba === "Cheia" ? todasCheias.filter((l) => vacinaDe(l.matriz).pendente).length : 0;
  return /* @__PURE__ */ React19.createElement("div", { className: "wrap" }, /* @__PURE__ */ React19.createElement("div", { className: "head" }, /* @__PURE__ */ React19.createElement("div", null, /* @__PURE__ */ React19.createElement("small", null, "Reprodu\xE7\xE3o"), /* @__PURE__ */ React19.createElement("h1", null, "Diagn\xF3stico"))), /* @__PURE__ */ React19.createElement(
    IndexTabs,
    {
      rotulo: "Situa\xE7\xE3o",
      value: aba,
      onChange: (v) => {
        setAba(v);
        setAberta(null);
      },
      tabs: [{ id: "Cheia", label: "Cheias", count: todasCheias.length }, { id: "Vazia", label: "Vazias", count: nVazias }, { id: "Toque", label: "Toque" }]
    }
  ), seisMeses > 0 && aba !== "Toque" && /* @__PURE__ */ React19.createElement("div", { className: "pd-alerta", role: "status", "data-testid": "alerta-6meses" }, /* @__PURE__ */ React19.createElement("span", null, /* @__PURE__ */ React19.createElement("b", null, seisMeses), " vaca(s) com mais de ", MESES_SEM_EMPRENHAR, " meses sem emprenhar (vazias, \xFAltimo parto h\xE1 mais de ", MESES_SEM_EMPRENHAR, " meses)."), /* @__PURE__ */ React19.createElement("span", { className: "acts" }, /* @__PURE__ */ React19.createElement("button", { className: "btn sm", onClick: () => {
    setAba("Vazia");
    setSo6(true);
    setAberta(null);
  } }, "Ver em Vazias"), onAbrirProdutividade && /* @__PURE__ */ React19.createElement("button", { className: "btn sm quiet", onClick: () => onAbrirProdutividade("seis") }, "Produtividade"))), aba === "Toque" && /* @__PURE__ */ React19.createElement(Toque, { dados, hoje, ownerMode, modoTeste, onGravarLote, onMontarProtocolo }), aba !== "Toque" && /* @__PURE__ */ React19.createElement("section", { className: "sheet" }, /* @__PURE__ */ React19.createElement("label", { className: "search" }, /* @__PURE__ */ React19.createElement(Search7, null), /* @__PURE__ */ React19.createElement("input", { placeholder: "Buscar pelo brinco da vaca ou da cria", "aria-label": "Buscar pelo brinco", value: busca, onChange: (e) => setBusca(e.target.value) })), /* @__PURE__ */ React19.createElement("div", { className: "bar-sum" }, aba === "Cheia" ? /* @__PURE__ */ React19.createElement(React19.Fragment, null, /* @__PURE__ */ React19.createElement("span", { className: "late" }, atrasadas, " atrasadas"), /* @__PURE__ */ React19.createElement("span", { className: "good" }, porVir, " por vir"), semPrev > 0 && /* @__PURE__ */ React19.createElement("span", { className: "mut" }, semPrev, " sem previs\xE3o"), pendVac > 0 && /* @__PURE__ */ React19.createElement("span", { className: "late" }, pendVac, " com vacina pendente")) : /* @__PURE__ */ React19.createElement(React19.Fragment, null, /* @__PURE__ */ React19.createElement("span", { className: "soon" }, nVazias, " vazias"), vaziasSemParto > 0 && /* @__PURE__ */ React19.createElement("span", { className: "mut" }, vaziasSemParto, " sem parto lan\xE7ado"), seisMeses > 0 && /* @__PURE__ */ React19.createElement("button", { className: `pd-filtro${so6 ? " on" : ""}`, "aria-pressed": so6, onClick: () => setSo6(!so6), "data-testid": "filtro-6meses" }, so6 ? `mostrando ${seisMeses} com mais de 6 meses \xB7 ver todas` : `${seisMeses} com mais de 6 meses sem emprenhar`))), vazias ? /* @__PURE__ */ React19.createElement("div", { className: "led-h cols-reb" }, /* @__PURE__ */ React19.createElement("span", null, "Brinco"), /* @__PURE__ */ React19.createElement("span", null, "Categoria"), /* @__PURE__ */ React19.createElement("span", null, "Partos"), /* @__PURE__ */ React19.createElement("span", { className: "r" }, "Crias")) : /* @__PURE__ */ React19.createElement("div", { className: "led-h cols-cheia" }, /* @__PURE__ */ React19.createElement("span", null, "Brinco"), /* @__PURE__ */ React19.createElement("span", null, "Categoria"), /* @__PURE__ */ React19.createElement("span", null, "Partos"), /* @__PURE__ */ React19.createElement("span", { className: "r" }, "Crias"), /* @__PURE__ */ React19.createElement("span", { className: "r" }, "Previs\xE3o")), linhas.length === 0 && /* @__PURE__ */ React19.createElement("div", { className: "empty" }, busca ? "Nenhuma matriz com esse brinco aqui." : `Nenhuma matriz ${aba === "Cheia" ? "cheia" : "vazia"}.`), vazias && linhas.map((l) => {
    const m = l.matriz;
    const ps = partos.get(m.id) || [];
    const antes = parseInt(m.partosAnteriores, 10) || 0;
    const aberto = aberta === m.id;
    return /* @__PURE__ */ React19.createElement(React19.Fragment, { key: m.id }, /* @__PURE__ */ React19.createElement("button", { className: "led-r cols-reb", "aria-expanded": aberto, onClick: () => setAberta(aberto ? null : m.id), "data-testid": `vazia-${m.brinco}` }, /* @__PURE__ */ React19.createElement("span", { className: "b" }, m.brinco), /* @__PURE__ */ React19.createElement("span", { className: "two" }, /* @__PURE__ */ React19.createElement("b", null, m.categoria), /* @__PURE__ */ React19.createElement("span", null, [m.raca, m.lote].filter(Boolean).join(" \xB7 ") || "\u2014"), /* @__PURE__ */ React19.createElement("span", { className: `quebra${l.diasDesdeParto !== null && l.diasDesdeParto > DIAS_6_MESES ? " late" : ""}` }, l.diasDesdeParto === null ? "sem parto lan\xE7ado" : `\xFAltimo parto h\xE1 ${l.diasDesdeParto} dias (${Math.round(l.diasDesdeParto / 30.44)} meses)`), /* @__PURE__ */ React19.createElement("span", { className: "quebra", "data-testid": "toque-data" }, txtToque(m.id, l.ultimoParto))), /* @__PURE__ */ React19.createElement("span", { className: "reb-lista", "data-testid": "parto-datas" }, ps.length === 0 && !antes && /* @__PURE__ */ React19.createElement("span", { className: "mut" }, "\u2014"), ps.map((e) => /* @__PURE__ */ React19.createElement("span", { key: e.id }, formatarDataBR(e.data))), antes > 0 && /* @__PURE__ */ React19.createElement("span", { className: "mut", title: "Partos antes de entrar na fazenda" }, "+", antes, " antes")), /* @__PURE__ */ React19.createElement("span", { className: "reb-lista r", "data-testid": "parto-crias" }, ps.length === 0 && !antes && /* @__PURE__ */ React19.createElement("span", { className: "mut" }, "\u2014"), ps.map((e) => /* @__PURE__ */ React19.createElement("span", { key: e.id, className: e.resultadoParto === "Natimorto" || !e.brincoBezerro ? "mut" : "" }, e.resultadoParto === "Natimorto" ? "natim." : e.brincoBezerro || "s/ n\xBA")), antes > 0 && /* @__PURE__ */ React19.createElement("span", null, "\xA0"))), aberto && /* @__PURE__ */ React19.createElement("div", { className: "detalhe", "data-testid": "vazia-detalhe" }, /* @__PURE__ */ React19.createElement("div", { "data-testid": "ultimo-toque-vazia" }, "\xDAltimo toque: ", /* @__PURE__ */ React19.createElement("b", null, toques.get(m.id) ? `${rotuloToque(toques.get(m.id))}${antesDoParto(toques.get(m.id), l.ultimoParto)}` : "nenhum lan\xE7ado")), ps.length === 0 && !antes && /* @__PURE__ */ React19.createElement("div", null, "Nenhum parto lan\xE7ado para esta vaca."), ps.map((e) => /* @__PURE__ */ React19.createElement(PartoDetalhe, { key: e.id, e, c: criaPorNasc.get(e.id), hoje })), antes > 0 && /* @__PURE__ */ React19.createElement("div", { className: "mut", style: { marginTop: 6 } }, "Mais ", antes, " parto(s) antes de entrar na fazenda (sem data lan\xE7ada)."), /* @__PURE__ */ React19.createElement("div", { style: { marginTop: 10 } }, /* @__PURE__ */ React19.createElement("button", { className: "btn sm quiet", onClick: () => abrir(`m:${m.id}`) }, "Ficha completa"))));
  }), !vazias && linhas.map((l) => {
    const m = l.matriz;
    const dd = aba === "Cheia" ? textoDias(l.dias) : { t: l.diasDesdeParto === null ? "\u2014" : String(l.diasDesdeParto), c: "mut" };
    const data = aba === "Cheia" ? l.previsao : l.ultimoParto;
    const aberto = aberta === m.id;
    return /* @__PURE__ */ React19.createElement(React19.Fragment, { key: m.id }, /* @__PURE__ */ React19.createElement("button", { className: "led-r cols-cheia", "aria-expanded": aberto, onClick: () => setAberta(aberto ? null : m.id), "data-testid": `cheia-${m.brinco}` }, /* @__PURE__ */ React19.createElement("span", { className: "b" }, m.brinco), /* @__PURE__ */ React19.createElement("span", { className: "two" }, /* @__PURE__ */ React19.createElement("b", null, m.categoria), /* @__PURE__ */ React19.createElement("span", null, [m.raca, m.lote].filter(Boolean).join(" \xB7 ") || "\u2014"), /* @__PURE__ */ React19.createElement("span", { className: "quebra", "data-testid": "toque-data" }, txtToque(m.id)), aba === "Cheia" && (() => {
      const v = vacinaDe(m);
      return v.pendente ? /* @__PURE__ */ React19.createElement("span", { style: { color: v.nivel === "atrasada" ? "var(--late)" : "var(--amber)" } }, v.reforco && v.reforco.atrasoDias ? "Lepto atrasada" : !v.inicial ? "vacina pendente" : "refor\xE7o Lepto em breve") : null;
    })()), (() => {
      const ps = partos.get(m.id) || [];
      const antes = parseInt(m.partosAnteriores, 10) || 0;
      return /* @__PURE__ */ React19.createElement(React19.Fragment, null, /* @__PURE__ */ React19.createElement("span", { className: "reb-lista", "data-testid": "cheia-datas" }, ps.length === 0 && !antes && /* @__PURE__ */ React19.createElement("span", { className: "mut" }, "\u2014"), ps.map((e) => /* @__PURE__ */ React19.createElement("span", { key: e.id }, formatarDataBR(e.data))), antes > 0 && /* @__PURE__ */ React19.createElement("span", { className: "mut", title: "Partos antes de entrar na fazenda" }, "+", antes, " antes")), /* @__PURE__ */ React19.createElement("span", { className: "reb-lista r", "data-testid": "cheia-crias" }, ps.length === 0 && !antes && /* @__PURE__ */ React19.createElement("span", { className: "mut" }, "\u2014"), ps.map((e) => /* @__PURE__ */ React19.createElement("span", { key: e.id, className: e.resultadoParto === "Natimorto" || !e.brincoBezerro ? "mut" : "" }, e.resultadoParto === "Natimorto" ? "natim." : e.brincoBezerro || "s/ n\xBA")), antes > 0 && /* @__PURE__ */ React19.createElement("span", null, "\xA0")));
    })(), /* @__PURE__ */ React19.createElement("span", { className: "prev-col r" }, /* @__PURE__ */ React19.createElement("b", { className: "m" }, data ? formatarDataBR(data) : "\u2014"), /* @__PURE__ */ React19.createElement("span", { className: dd.c }, dd.t))), aberto && /* @__PURE__ */ React19.createElement("div", { className: "detalhe" }, /* @__PURE__ */ React19.createElement("div", { "data-testid": "ultimo-toque-cheia" }, "\xDAltimo toque: ", /* @__PURE__ */ React19.createElement("b", null, toques.get(m.id) ? rotuloToque(toques.get(m.id)) : "nenhum lan\xE7ado")), aba === "Cheia" && /* @__PURE__ */ React19.createElement("div", null, /* @__PURE__ */ React19.createElement(Calculo, { info: l.info })), aba === "Cheia" && /* @__PURE__ */ React19.createElement(VacinaCheia, { key: m.id, m, sit: vacinaDe(m), hoje, dados, onGravarLote }), aba === "Cheia" && (partos.get(m.id) || []).map((e) => /* @__PURE__ */ React19.createElement(PartoDetalhe, { key: e.id, e, c: criaPorNasc.get(e.id), hoje })), l.ultimoParto ? /* @__PURE__ */ React19.createElement("div", null, "\xDAltimo parto: ", /* @__PURE__ */ React19.createElement("b", null, formatarDataBR(l.ultimoParto)), l.numeroCria ? ` (cria ${l.numeroCria})` : "") : /* @__PURE__ */ React19.createElement("div", null, "Nenhum parto lan\xE7ado para esta vaca."), aba === "Cheia" && l.dias !== null && l.dias < 0 && /* @__PURE__ */ React19.createElement("div", { className: "late", style: { marginTop: 4 } }, "A data prevista j\xE1 passou h\xE1 ", Math.abs(l.dias), " dia(s). Confira se ela j\xE1 pariu."), /* @__PURE__ */ React19.createElement("div", { style: { marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" } }, aba === "Cheia" ? /* @__PURE__ */ React19.createElement("button", { className: "btn sm", onClick: () => onLancar("nascimento", m.id) }, "Lan\xE7ar nascimento desta vaca") : null, /* @__PURE__ */ React19.createElement("button", { className: "btn sm quiet", onClick: () => abrir(`m:${m.id}`) }, "Ficha completa"))));
  })), /* @__PURE__ */ React19.createElement("p", { className: "sub", style: { marginTop: 14 } }, "Dias negativos: a data prevista j\xE1 passou. Confira se a vaca pariu e lance o nascimento. A previs\xE3o olha o hist\xF3rico inteiro da vaca, n\xE3o s\xF3 o ano escolhido."));
}

// src/telas/Crias.jsx
import React27, { useState as useState25, useMemo as useMemo24, useEffect as useEffect11 } from "react";

// src/telas/CriasLista.jsx
import React20, { useMemo as useMemo17, useState as useState18, useRef as useRef8, useEffect as useEffect8 } from "react";
import { Search as Search8, Scale, ShoppingCart, FileDown as FileDown6, Loader2 as Loader212 } from "lucide-react";
var NO_REBANHO = ["mamando", "desmamado", "novilha"];
var FILTROS_SIT = [
  ["rebanho", "No rebanho"],
  ["mamando", "Mamando"],
  ["desmamado", "Desmamadas(os)"],
  ["novilha", "Novilhas"],
  ["matriz", "Viraram matriz"],
  ["vendido", "Vendidas(os)"],
  ["morto", "Mortas(os)"],
  ["confirmar", "A confirmar"],
  ["orfa", "\xD3rf\xE3s (m\xE3e morreu)"],
  ["todas", "Todas"]
];
var ORDENS = [["nova", "Mais novas primeiro"], ["velha", "Mais velhas primeiro"], ["peso", "Mais pesadas"], ["ganho", "Maior ganho por dia"], ["brinco", "N\xFAmero do brinco"]];
var noFiltroSit = (c, id) => id === "todas" ? true : id === "rebanho" ? NO_REBANHO.includes(c.situacao) : id === "orfa" ? !!c.orfa : c.situacao === id;
var corSituacao2 = (s2) => s2 === "vendido" || s2 === "morto" ? "fora" : s2 === "mamando" || s2 === "confirmar" ? "falta" : "pronto";
function CriaFicha({
  c,
  dados,
  hoje,
  ownerMode,
  modoTeste,
  onLancar,
  onVender,
  onSalvarMatriz,
  onFechar,
  onRegistrarMorte,
  onEditarNascimento,
  onEditarMorte,
  onAnularMorte
}) {
  const [peso, setPeso] = useState18("");
  const [data, setData] = useState18(hoje);
  const [confirma, setConfirma] = useState18("");
  const [msg, setMsg] = useState18("");
  const [erro, setErro] = useState18("");
  const [travado, setTravado] = useState18(false);
  const [desmData, setDesmData] = useState18(hoje);
  const [desmPeso, setDesmPeso] = useState18("");
  const [registrandoMorte, setRegistrandoMorte] = useState18(false);
  const [editNasc, setEditNasc] = useState18(false);
  const [editMorte, setEditMorte] = useState18(false);
  const timer2 = useRef8(null);
  useEffect8(() => () => clearTimeout(timer2.current), []);
  function trava() {
    setTravado(true);
    clearTimeout(timer2.current);
    timer2.current = setTimeout(() => setTravado(false), 1500);
  }
  function registrar(forcar) {
    if (travado) return;
    const p = numPeso(peso);
    if (isNaN(p) || p <= 0) {
      setErro("Digite o peso em kg.");
      setConfirma("");
      return;
    }
    if (!data) {
      setErro("Escolha a data da pesagem.");
      return;
    }
    setErro("");
    const form = { brinco: c.brinco, criaId: c.id, data, peso: p };
    if (c.novilha) form.matrizId = c.novilha.id;
    if (!forcar) {
      if (jaExiste("pesagem", form, dados)) {
        setConfirma("Esta cria j\xE1 tem um peso lan\xE7ado nesta data. Confira antes de lan\xE7ar de novo.");
        return;
      }
      const av = avisoDePeso(c.pontos, p, data);
      if (av) {
        setConfirma(av);
        return;
      }
    }
    setConfirma("");
    setMsg(onLancar("pesagem", form));
    setPeso("");
    trava();
  }
  function desmamar() {
    if (travado) return;
    const p = numPeso(desmPeso);
    if (!desmData) {
      setErro("Escolha a data da desmama.");
      return;
    }
    setErro("");
    const form = { brincoBezerro: c.brinco, data: desmData };
    if (!isNaN(p) && p > 0) form.pesoDesmama = p;
    setMsg(onLancar("desmama", form));
    trava();
  }
  const podeDesmamar = ownerMode && c.situacao === "mamando" && c.brinco;
  const hist = [...c.pontos].reverse();
  const morte = c.situacao === "morto" ? listarMortes(dados).find((x) => x.ativa && x.e.criaId === c.id) || null : null;
  return /* @__PURE__ */ React20.createElement(Modal, { titulo: `Cria ${c.brinco || "sem n\xFAmero"}`, onClose: onFechar, rotulo: `Cria ${c.brinco || "sem n\xFAmero"}` }, /* @__PURE__ */ React20.createElement("div", { style: { marginBottom: 6 } }, /* @__PURE__ */ React20.createElement("span", { className: `pill ${corSituacao2(c.situacao)}` }, rotuloSituacao(c)), c.orfa && /* @__PURE__ */ React20.createElement("span", { className: "pill alerta", style: { marginLeft: 6 } }, "\xD3rf\xE3")), c.orfa && /* @__PURE__ */ React20.createElement(Aviso, { tipo: "info" }, "Cria \xF3rf\xE3: a m\xE3e ", c.maeBrinco || "?", " morreu", c.maeMortaData ? ` em ${formatarDataBR(c.maeMortaData)}` : "", ". A cria continua normal; os funcion\xE1rios cuidam dela at\xE9 se virar sozinha."), /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Sexo", valor: c.sexo || "\u2014" }), /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Nascimento", valor: `${formatarDataBR(c.nascData)} \xB7 ${fmtIdade(c.idadeDias)}` }), /* @__PURE__ */ React20.createElement(Lead, { rotulo: "M\xE3e", valor: c.maeBrinco ? `${c.maeBrinco}${c.maeMorta ? " (morreu)" : ""}${c.maeFora ? " (fora do cadastro)" : ""}` : "n\xE3o informada" }), /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Origem / pai", valor: c.origem.rotulo }), c.origem.iatfData && /* @__PURE__ */ React20.createElement(Lead, { rotulo: "IATF da m\xE3e", valor: formatarDataBR(c.origem.iatfData) }), c.pelagem && /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Pelagem", valor: c.pelagem }), /* @__PURE__ */ React20.createElement(Lead, { rotulo: "\xDAltimo peso", valor: c.pesoAtual === null ? "sem pesagem" : `${fmtKg(c.pesoAtual)} em ${formatarDataBR(c.pesoData)}` }), /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Ganho recente", valor: fmtGmd(c.gmd) }), c.desmamaData && /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Desmama", valor: formatarDataBR(c.desmamaData) }), c.situacao === "vendido" && /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Baixa (venda)", valor: c.vendaData ? formatarDataBR(c.vendaData) : "vendida" }), c.historico && /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Origem do registro", valor: "Hist\xF3rico (planilha REBANHO do Dropbox)" }), c.situacao === "confirmar" && /* @__PURE__ */ React20.createElement(Aviso, { tipo: "info" }, "Cria do hist\xF3rico sem a situa\xE7\xE3o atual (novilha, apartada, vendida ou em sociedade). Falta confirmar."), c.situacao === "morto" && /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Morte", valor: `${c.mortoData ? formatarDataBR(c.mortoData) : "sem data"} \xB7 ${c.causaMorte || "causa n\xE3o informada"}`, cor: "var(--late)" }), morte && morte.e.observacoes && /* @__PURE__ */ React20.createElement(Lead, { rotulo: "Observa\xE7\xE3o", valor: morte.e.observacoes }), /* @__PURE__ */ React20.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Pesagens", /* @__PURE__ */ React20.createElement("small", null, c.pontos.length, " registro(s)")), hist.length === 0 ? /* @__PURE__ */ React20.createElement("p", { className: "sub" }, "Nenhuma pesagem ainda.") : /* @__PURE__ */ React20.createElement("ul", { className: "hist", "data-testid": "pesagens" }, hist.map((p) => /* @__PURE__ */ React20.createElement("li", { key: p.id }, /* @__PURE__ */ React20.createElement("span", null, fmtKg(p.peso), p.fonte !== "Pesagem" ? ` \xB7 ${p.fonte.toLowerCase()}` : ""), /* @__PURE__ */ React20.createElement("span", null, formatarDataBR(p.data))))), c.ativa && /* @__PURE__ */ React20.createElement("div", { className: "rapido", style: { marginTop: 14 } }, /* @__PURE__ */ React20.createElement("div", { className: "grid2" }, /* @__PURE__ */ React20.createElement("div", { className: "fld" }, /* @__PURE__ */ React20.createElement("label", { htmlFor: "ficha-peso" }, "Peso (kg)"), /* @__PURE__ */ React20.createElement("input", { id: "ficha-peso", type: "number", inputMode: "decimal", value: peso, onChange: (e) => {
    setPeso(e.target.value);
    setConfirma("");
    setErro("");
  }, onKeyDown: (e) => {
    if (e.key === "Enter") registrar(false);
  } })), /* @__PURE__ */ React20.createElement("div", { className: "fld" }, /* @__PURE__ */ React20.createElement("label", { htmlFor: "ficha-data" }, "Data"), /* @__PURE__ */ React20.createElement("input", { id: "ficha-data", type: "date", value: data, onChange: (e) => {
    setData(e.target.value);
    setConfirma("");
  } }))), confirma && /* @__PURE__ */ React20.createElement(Aviso, { tipo: "info" }, confirma, /* @__PURE__ */ React20.createElement("div", { style: { marginTop: 8 } }, /* @__PURE__ */ React20.createElement("button", { className: "btn sm", onClick: () => registrar(true), disabled: travado }, "Lan\xE7ar mesmo assim"))), /* @__PURE__ */ React20.createElement("button", { className: "btn wide", onClick: () => registrar(false), disabled: travado }, /* @__PURE__ */ React20.createElement(Scale, { size: 18 }), " Registrar peso")), erro && /* @__PURE__ */ React20.createElement(Aviso, null, erro), msg && /* @__PURE__ */ React20.createElement(Aviso, { tipo: "ok" }, msg), podeDesmamar && /* @__PURE__ */ React20.createElement("div", { className: "rapido" }, /* @__PURE__ */ React20.createElement("div", { className: "lbl", style: { font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 8 } }, "Desmama (propriet\xE1rio)"), /* @__PURE__ */ React20.createElement("div", { className: "grid2" }, /* @__PURE__ */ React20.createElement("div", { className: "fld" }, /* @__PURE__ */ React20.createElement("label", { htmlFor: "desm-data" }, "Data da desmama"), /* @__PURE__ */ React20.createElement("input", { id: "desm-data", type: "date", value: desmData, onChange: (e) => setDesmData(e.target.value) })), /* @__PURE__ */ React20.createElement("div", { className: "fld" }, /* @__PURE__ */ React20.createElement("label", { htmlFor: "desm-peso" }, "Peso na desmama (kg)"), /* @__PURE__ */ React20.createElement("input", { id: "desm-peso", type: "number", inputMode: "decimal", value: desmPeso, onChange: (e) => setDesmPeso(e.target.value) }))), /* @__PURE__ */ React20.createElement("button", { className: "btn quiet wide", onClick: desmamar, disabled: travado }, "Desmamar", c.sexo === "F\xEAmea" ? " e levar para as novilhas" : "")), ownerMode && c.situacao === "mamando" && !c.brinco && /* @__PURE__ */ React20.createElement("p", { className: "sub" }, "Para desmamar esta cria, primeiro ela precisa de um n\xFAmero (brinco) no lan\xE7amento do nascimento."), ownerMode && c.novilha && c.ativa && /* @__PURE__ */ React20.createElement("div", { className: "rapido" }, /* @__PURE__ */ React20.createElement("div", { className: "lbl", style: { font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 8 } }, "Destino da novilha"), /* @__PURE__ */ React20.createElement("div", { className: "seg", role: "group", "aria-label": "Destino da novilha" }, DESTINOS_NOVILHA.map((d) => /* @__PURE__ */ React20.createElement("button", { key: d, "aria-pressed": c.novilha.destino === d, onClick: () => onSalvarMatriz(definirDestinoNovilha(c.novilha, d)) }, d)))), c.ativa && c.brinco && /* @__PURE__ */ React20.createElement("div", { style: { marginTop: 8 } }, !registrandoMorte ? /* @__PURE__ */ React20.createElement("button", { className: "btn quiet wide", onClick: () => setRegistrandoMorte(true) }, "Registrar morte desta cria") : /* @__PURE__ */ React20.createElement("div", { className: "rapido" }, /* @__PURE__ */ React20.createElement("div", { className: "lbl", style: { font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 8 } }, "Morte da cria ", c.brinco), /* @__PURE__ */ React20.createElement(FormMorte, { dados, hoje, brincoFixo: c.brinco, onRegistrar: onRegistrarMorte, modoTeste, aoTerminar: (r) => {
    setRegistrandoMorte(false);
    setMsg(r.msg);
  } }), /* @__PURE__ */ React20.createElement("button", { className: "btn quiet sm", style: { marginTop: 8 }, onClick: () => setRegistrandoMorte(false) }, "Cancelar"))), ownerMode && c.ativa && c.situacao !== "matriz" && /* @__PURE__ */ React20.createElement("button", { className: "btn ghost wide", style: { marginTop: 8 }, onClick: () => {
    onFechar();
    onVender([c.brinco]);
  }, disabled: !c.brinco }, /* @__PURE__ */ React20.createElement(ShoppingCart, { size: 18 }), " Vender ", c.sexo === "F\xEAmea" ? "esta cria" : "este animal"), ownerMode && /* @__PURE__ */ React20.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 } }, /* @__PURE__ */ React20.createElement("button", { className: "btn quiet", style: { flex: 1 }, onClick: () => setEditNasc(true) }, "Corrigir nascimento"), morte && /* @__PURE__ */ React20.createElement("button", { className: "btn quiet", style: { flex: 1 }, onClick: () => setEditMorte(true) }, "Corrigir ou anular a morte")), editNasc && /* @__PURE__ */ React20.createElement(ModalNascimento, { nasc: c.nasc, dados, onEditar: onEditarNascimento, onFechar: () => setEditNasc(false), onFeito: setMsg }), editMorte && morte && /* @__PURE__ */ React20.createElement(ModalMorte, { item: morte, onEditar: onEditarMorte, onAnular: onAnularMorte, onFechar: () => setEditMorte(false), onFeito: setMsg }));
}
function ListaCrias({
  crias,
  dados,
  hoje,
  ownerMode,
  modoTeste,
  onLancar,
  onVender,
  onSalvarMatriz,
  onRegistrarMorte,
  onEditarNascimento,
  onEditarMorte,
  onAnularMorte
}) {
  const [sexo, setSexo] = useState18("todos");
  const [sit, setSit] = useState18("rebanho");
  const [busca, setBusca] = useState18("");
  const [ordem, setOrdem] = useState18("nova");
  const [aberta, setAberta] = useState18(null);
  const [gerando, setGerando] = useState18(false);
  const porSituacao = useMemo17(() => crias.filter((c) => noFiltroSit(c, sit)), [crias, sit]);
  const contaSit = useMemo17(() => Object.fromEntries(FILTROS_SIT.map(([id]) => [id, crias.filter((c) => noFiltroSit(c, id)).length])), [crias]);
  const lista5 = useMemo17(() => {
    const q = busca.trim().toLowerCase();
    const l = porSituacao.filter((c) => sexo === "todos" || c.sexo === sexo).filter((c) => !q || temBrinco(c.brinco, q) || temBrinco(c.maeBrinco, q));
    const brincoCmp = (a, b) => String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true });
    const ord = {
      nova: (a, b) => (b.nascData || "").localeCompare(a.nascData || "") || brincoCmp(a, b),
      velha: (a, b) => (a.nascData || "").localeCompare(b.nascData || "") || brincoCmp(a, b),
      peso: (a, b) => (b.pesoAtual ?? -1) - (a.pesoAtual ?? -1) || brincoCmp(a, b),
      ganho: (a, b) => (b.gmd ?? -99) - (a.gmd ?? -99) || brincoCmp(a, b),
      brinco: brincoCmp
    }[ordem];
    return l.slice().sort(ord);
  }, [porSituacao, sexo, busca, ordem]);
  const conta = (sx) => porSituacao.filter((c) => sx === "todos" || c.sexo === sx).length;
  const ficha = aberta ? crias.find((c) => c.id === aberta) : null;
  const semPeso = lista5.filter((c) => c.ativa && c.pesoAtual === null).length;
  const tot = useMemo17(() => totaisPeso(lista5), [lista5]);
  async function gerarPDF() {
    if (gerando) return;
    setGerando(true);
    const rotSit = (FILTROS_SIT.find((f) => f[0] === sit) || [])[1] || "";
    const rotOrd = (ORDENS.find((o) => o[0] === ordem) || [])[1] || "";
    try {
      await baixarPDF(relatorioCrias2(lista5, {
        titulo: "Crias",
        subtitulo: `Fazenda Ibira\xE7u \xB7 ${formatarDataBR(hoje)} \xB7 ${rotSit}${sexo === "todos" ? "" : ` \xB7 ${sexo === "Macho" ? "machos" : "f\xEAmeas"}`}${busca.trim() ? ` \xB7 busca "${busca.trim()}"` : ""} \xB7 ordem: ${rotOrd.toLowerCase()}`,
        secaoTitulo: `Crias (${rotSit.toLowerCase()})`
      }), { paisagem: true, arquivo: `crias-${hoje}.pdf` });
    } catch (e) {
      console.error(e);
    }
    setGerando(false);
  }
  return /* @__PURE__ */ React20.createElement("section", { className: "sheet" }, /* @__PURE__ */ React20.createElement("label", { className: "search" }, /* @__PURE__ */ React20.createElement(Search8, null), /* @__PURE__ */ React20.createElement("input", { placeholder: "Buscar pelo brinco da cria ou da m\xE3e", "aria-label": "Buscar cria", value: busca, onChange: (e) => setBusca(e.target.value) })), /* @__PURE__ */ React20.createElement("div", { className: "filtros" }, /* @__PURE__ */ React20.createElement("div", { className: "seg", role: "group", "aria-label": "Filtrar por sexo" }, [["todos", "Todas"], ["Macho", "Machos"], ["F\xEAmea", "F\xEAmeas"]].map(([id, rot]) => /* @__PURE__ */ React20.createElement("button", { key: id, "aria-pressed": sexo === id, onClick: () => setSexo(id) }, rot, " ", conta(id))))), /* @__PURE__ */ React20.createElement("div", { className: "filtros" }, /* @__PURE__ */ React20.createElement("select", { "aria-label": "Situa\xE7\xE3o", value: sit, onChange: (e) => setSit(e.target.value) }, FILTROS_SIT.map(([id, rot]) => /* @__PURE__ */ React20.createElement("option", { key: id, value: id }, rot, " (", contaSit[id], ")"))), /* @__PURE__ */ React20.createElement("select", { "aria-label": "Ordem", value: ordem, onChange: (e) => setOrdem(e.target.value) }, ORDENS.map(([id, rot]) => /* @__PURE__ */ React20.createElement("option", { key: id, value: id }, rot)))), /* @__PURE__ */ React20.createElement("div", { className: "bar-sum", "data-testid": "crias-totais" }, /* @__PURE__ */ React20.createElement("span", null, lista5.length, " cria(s)"), /* @__PURE__ */ React20.createElement("span", null, lista5.filter((c) => c.sexo === "Macho").length, " machos \xB7 ", lista5.filter((c) => c.sexo === "F\xEAmea").length, " f\xEAmeas"), /* @__PURE__ */ React20.createElement("span", null, semPeso, " sem pesagem"), /* @__PURE__ */ React20.createElement("span", null, tot.comPeso ? `${fmtKg(tot.kg)} \xB7 m\xE9dia ${fmtKg(tot.media)}` : "sem peso"), /* @__PURE__ */ React20.createElement("button", { className: "btn quiet sm", onClick: gerarPDF, disabled: gerando || !lista5.length, "data-testid": "pdf-crias", style: { minHeight: 30, padding: "0 10px" } }, gerando ? /* @__PURE__ */ React20.createElement(Loader212, { size: 15, className: "spin" }) : /* @__PURE__ */ React20.createElement(FileDown6, { size: 15 }), " PDF")), /* @__PURE__ */ React20.createElement("div", { className: "led-h cols-cria com-n" }, /* @__PURE__ */ React20.createElement("span", { className: "led-n" }, "N\xBA"), /* @__PURE__ */ React20.createElement("span", null, "Brinco"), /* @__PURE__ */ React20.createElement("span", null, "Cria \xB7 m\xE3e \xB7 origem"), /* @__PURE__ */ React20.createElement("span", { className: "r" }, "Peso"), /* @__PURE__ */ React20.createElement("span", { className: "hide-s" }, "Situa\xE7\xE3o"), /* @__PURE__ */ React20.createElement("span", { className: "hide-s" }, "Pesada em")), lista5.length === 0 && /* @__PURE__ */ React20.createElement("div", { className: "empty" }, "Nenhuma cria neste filtro."), lista5.map((c, n) => /* @__PURE__ */ React20.createElement("button", { key: c.id, className: "led-r cols-cria com-n", onClick: () => setAberta(c.id), "aria-label": `Abrir cria ${c.brinco || "sem n\xFAmero"}` }, /* @__PURE__ */ React20.createElement("span", { className: "led-n" }, n + 1), /* @__PURE__ */ React20.createElement("span", { className: "b" }, c.brinco || "\u2014"), /* @__PURE__ */ React20.createElement("span", { className: "two" }, /* @__PURE__ */ React20.createElement("b", null, c.sexo || "Sexo ?", " \xB7 ", fmtIdade(c.idadeDias), c.orfa ? " \xB7 \xF3rf\xE3" : ""), /* @__PURE__ */ React20.createElement("span", null, "m\xE3e ", c.maeBrinco || "?", c.maeMorta ? " (morreu)" : "", " \xB7 ", c.origem.rotulo)), /* @__PURE__ */ React20.createElement("span", { className: "r" }, c.pesoAtual === null ? /* @__PURE__ */ React20.createElement("span", { className: "mut" }, "\u2014") : fmtKg(c.pesoAtual), c.gmd !== null && /* @__PURE__ */ React20.createElement("div", { style: { font: "500 11.5px var(--body)", color: "var(--mut)" } }, fmtGmd(c.gmd))), /* @__PURE__ */ React20.createElement("span", { className: "hide-s" }, /* @__PURE__ */ React20.createElement("span", { className: `pill ${corSituacao2(c.situacao)}` }, rotuloSituacao(c)), c.orfa && /* @__PURE__ */ React20.createElement("span", { className: "pill alerta", style: { marginLeft: 4 } }, "\xD3rf\xE3")), /* @__PURE__ */ React20.createElement("span", { className: "hide-s m mut" }, c.pesoData ? formatarDataBR(c.pesoData) : "\u2014"))), ficha && /* @__PURE__ */ React20.createElement(
    CriaFicha,
    {
      key: ficha.id,
      c: ficha,
      dados,
      hoje,
      ownerMode,
      modoTeste,
      onLancar,
      onVender,
      onSalvarMatriz,
      onRegistrarMorte,
      onEditarNascimento,
      onEditarMorte,
      onAnularMorte,
      onFechar: () => setAberta(null)
    }
  ));
}

// src/telas/CriasPesar.jsx
import React22, { useMemo as useMemo19, useRef as useRef9, useState as useState20, useEffect as useEffect9 } from "react";
import { Plus as Plus7, Trash2 as Trash26, Save as Save11, Loader2 as Loader213, ClipboardPaste as ClipboardPaste2, FileDown as FileDown7, Tag as TagIcon } from "lucide-react";

// src/pesagemConferencia.js
var ordemBrinco6 = (a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true });
function pesagemSemBrinco(data, peso, sinal, opcoes2) {
  const op = opcoes2 || {};
  const p = numPeso(peso);
  if (!data) return { erro: "Escolha a data da pesagem." };
  if (isNaN(p) || p <= 0) return { erro: "Digite o peso do animal sem brinco." };
  const s2 = String(sinal || "").trim();
  return {
    evento: {
      id: op.id || novoId(),
      tipo: "pesagem",
      data,
      criaId: "",
      matrizId: "",
      brinco: "",
      peso: p,
      observacoes: `${MARCA_SEM_BRINCO}${s2 ? `: ${s2}` : ""}`,
      createdAt: op.now || (/* @__PURE__ */ new Date()).toISOString()
    }
  };
}
function pesagensDoDia(estado, data) {
  return estado.eventos.filter((e) => e.tipo === "pesagem" && e.data === data);
}
function conferenciaPesagem(estado, data, hoje, opcoes2) {
  const op = opcoes2 || {};
  const pes = pesagensDoDia(estado, data);
  const crias = listarCrias(estado, hoje);
  const porId = new Map(crias.map((c) => [c.id, c]));
  const pesadosIds = new Set(pes.filter((e) => e.criaId).map((e) => e.criaId));
  const pesadosMatriz = new Set(pes.filter((e) => e.matrizId).map((e) => e.matrizId));
  const sexosDoDia = [...new Set(pes.map((e) => (porId.get(e.criaId) || {}).sexo).filter(Boolean))];
  const sexo = op.sexo !== void 0 ? op.sexo : sexosDoDia.length === 1 ? sexosDoDia[0] : "";
  const semBrinco = pes.filter(ehSemBrinco).map((e) => ({ id: e.id, peso: numPeso(e.peso), sinal: sinalSemBrinco(e), evento: e })).sort((a, b) => b.peso - a.peso);
  const naoPesados = crias.filter((c) => (c.situacao === "mamando" || c.situacao === "desmamado") && c.nascData && c.nascData <= data).filter((c) => !pesadosIds.has(c.id) && !(c.novilha && pesadosMatriz.has(c.novilha.id))).filter((c) => !sexo || c.sexo === sexo).map((c) => ({
    criaId: c.id,
    brinco: c.brinco || "s/ n\xBA",
    sexo: c.sexo,
    maeBrinco: c.maeBrinco || "",
    nascData: c.nascData,
    idade: (idadeMesesDias(c.nascData, data) || {}).texto || "",
    ultimoPeso: c.pesoAtual,
    ultimoPesoData: c.pesoData
  })).sort((a, b) => ordemBrinco6(a.brinco, b.brinco));
  const grupos = /* @__PURE__ */ new Map();
  pes.filter((e) => !ehSemBrinco(e) && (e.criaId || e.matrizId)).forEach((e) => {
    const k = e.criaId || e.matrizId;
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(e);
  });
  const repetidos = [...grupos.values()].filter((l) => l.length > 1).map((l) => ({ brinco: String(l[0].brinco || ""), pesagens: l.map((e) => ({ id: e.id, peso: numPeso(e.peso), createdAt: e.createdAt || "" })) })).sort((a, b) => ordemBrinco6(a.brinco, b.brinco));
  return { semBrinco, naoPesados, repetidos, pesados: pes.length, sexo, sexosDoDia };
}
function identificarSemBrinco(estado, pesagemId, criaId, opcoes2) {
  const op = opcoes2 || {};
  const e = estado.eventos.find((x) => x.id === pesagemId && x.tipo === "pesagem");
  if (!e || !ehSemBrinco(e)) return { erro: "Essa pesagem n\xE3o \xE9 de animal sem brinco (ou j\xE1 foi identificada)." };
  const nasc = estado.eventos.find((x) => x.id === criaId && x.tipo === "nascimento");
  if (!nasc) return { erro: "N\xE3o achei esse animal." };
  const ja = estado.eventos.some((x) => x.tipo === "pesagem" && x.data === e.data && x.criaId === criaId);
  if (ja) return { erro: `O ${nasc.brincoBezerro || "animal"} j\xE1 tem peso em ${formatarDataBR(e.data)}.` };
  const sinal = sinalSemBrinco(e);
  const hoje = (op.now || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 10);
  const campos = {
    criaId,
    brinco: String(nasc.brincoBezerro ?? "").trim(),
    observacoes: `Identificado em ${formatarDataBR(hoje)} (pesado sem brinco${sinal ? `: ${sinal}` : ""})`
  };
  return { mudancas: { eventos: [{ tipo: "pesagem", id: e.id, campos }], matrizes: [] }, brinco: campos.brinco, peso: numPeso(e.peso) };
}
function virarSemBrinco(estado, pesagemId) {
  const e = estado.eventos.find((x) => x.id === pesagemId && x.tipo === "pesagem");
  if (!e) return { erro: "N\xE3o achei essa pesagem." };
  if (ehSemBrinco(e)) return { erro: "Essa pesagem j\xE1 est\xE1 como sem brinco." };
  const b = String(e.brinco || "").trim();
  const campos = { criaId: "", matrizId: "", brinco: "", observacoes: `${MARCA_SEM_BRINCO}: anotado como ${b || "?"}` };
  return { mudancas: { eventos: [{ tipo: "pesagem", id: e.id, campos }], matrizes: [] }, brinco: b, peso: numPeso(e.peso) };
}

// src/telas/ConferenciaPesagem.jsx
import React21, { useMemo as useMemo18, useState as useState19 } from "react";
import { Check as Check7, X as X4 } from "lucide-react";
function ConferenciaPesagem({ dados, data, hoje, onCorrigirPesagem }) {
  const [sexo, setSexo] = useState19(null);
  const [aberto, setAberto] = useState19(null);
  const [escolha, setEscolha] = useState19("");
  const [msg, setMsg] = useState19(null);
  const conf = useMemo18(() => conferenciaPesagem(dados, data, hoje, sexo === null ? {} : { sexo }), [dados, data, hoje, sexo]);
  function aplicar(r, rotulo, texto) {
    if (r.erro) {
      setMsg({ tipo: "erro", texto: r.erro });
      return;
    }
    const res = onCorrigirPesagem ? onCorrigirPesagem(r.mudancas, rotulo) : "N\xE3o foi poss\xEDvel gravar agora.";
    if (typeof res === "string" && res) {
      setMsg({ tipo: "erro", texto: res });
      return;
    }
    setMsg({ tipo: "ok", texto });
    setAberto(null);
    setEscolha("");
  }
  function identificar(sb) {
    if (!escolha) {
      setMsg({ tipo: "erro", texto: "Escolha qual animal \xE9." });
      return;
    }
    const r = identificarSemBrinco(dados, sb.id, escolha);
    aplicar(r, `sem brinco identificado: ${r.brinco || ""}`, `Pronto: ${fmtKg(sb.peso)} agora \xE9 do ${r.brinco}. Saiu das duas listas.`);
  }
  function outroAnimal(p, brinco) {
    const r = virarSemBrinco(dados, p.id);
    aplicar(r, `peso repetido do ${brinco} virou sem brinco`, `O peso ${fmtKg(p.peso)} saiu do ${brinco} e foi para os sem brinco (anotado como ${brinco}).`);
  }
  const sexoAtual = sexo === null ? conf.sexo : sexo;
  if (!conf.semBrinco.length && !conf.repetidos.length && !conf.naoPesados.length) return null;
  return /* @__PURE__ */ React21.createElement("section", { className: "sheet pad conf-pes", "data-testid": "conferencia-pesagem", style: { marginTop: 14 } }, /* @__PURE__ */ React21.createElement("h3", { className: "h2", style: { marginTop: 0, fontSize: 19 } }, "Confer\xEAncia de ", formatarDataBR(data)), /* @__PURE__ */ React21.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Os sem brinco ficam aqui at\xE9 algu\xE9m dizer de quem \xE9 o peso. Toque no sem brinco e escolha entre os que ficaram sem peso."), /* @__PURE__ */ React21.createElement("div", { className: "pills", role: "group", "aria-label": "Sexo na confer\xEAncia" }, [["Macho", "Machos"], ["F\xEAmea", "F\xEAmeas"], ["", "Todos"]].map(([v, r]) => /* @__PURE__ */ React21.createElement("button", { key: r, type: "button", "aria-pressed": sexoAtual === v, onClick: () => setSexo(v) }, r))), msg && /* @__PURE__ */ React21.createElement(Aviso, { tipo: msg.tipo === "ok" ? "ok" : void 0, onClose: () => setMsg(null) }, msg.texto), /* @__PURE__ */ React21.createElement("div", { className: "conf-pes-cols" }, /* @__PURE__ */ React21.createElement("div", { "data-testid": "lista-sem-brinco" }, /* @__PURE__ */ React21.createElement("div", { className: "conf-pes-tit late" }, "Sem brinco com peso \xB7 ", conf.semBrinco.length), conf.semBrinco.length === 0 && /* @__PURE__ */ React21.createElement("p", { className: "sub", style: { margin: "4px 0" } }, "Nenhum."), conf.semBrinco.map((sb) => /* @__PURE__ */ React21.createElement("div", { key: sb.id, className: `sb-item${aberto === sb.id ? " on" : ""}` }, /* @__PURE__ */ React21.createElement("button", { type: "button", className: "sb-bt", onClick: () => {
    setAberto(aberto === sb.id ? null : sb.id);
    setEscolha("");
    setMsg(null);
  }, "aria-label": `Sem brinco de ${sb.peso} kg` }, /* @__PURE__ */ React21.createElement("b", null, fmtKg(sb.peso)), /* @__PURE__ */ React21.createElement("span", null, sb.sinal || "sem sinal")), aberto === sb.id && /* @__PURE__ */ React21.createElement("div", { className: "sb-escolha" }, /* @__PURE__ */ React21.createElement("select", { "aria-label": "Qual animal \xE9", value: escolha, onChange: (e) => setEscolha(e.target.value) }, /* @__PURE__ */ React21.createElement("option", { value: "" }, "Qual destes \xE9?"), conf.naoPesados.map((n) => /* @__PURE__ */ React21.createElement("option", { key: n.criaId, value: n.criaId }, n.brinco, " \xB7 ", n.idade, n.maeBrinco ? ` \xB7 m\xE3e ${n.maeBrinco}` : "", n.ultimoPeso ? ` \xB7 \xFAlt. ${n.ultimoPeso} kg` : ""))), /* @__PURE__ */ React21.createElement("button", { type: "button", className: "btn sm", onClick: () => identificar(sb) }, /* @__PURE__ */ React21.createElement(Check7, { size: 15 }), " Confirmar"))))), /* @__PURE__ */ React21.createElement("div", { "data-testid": "lista-nao-pesados" }, /* @__PURE__ */ React21.createElement("div", { className: "conf-pes-tit" }, "Ficaram sem peso \xB7 ", conf.naoPesados.length), conf.naoPesados.length === 0 && /* @__PURE__ */ React21.createElement("p", { className: "sub", style: { margin: "4px 0" } }, "Todos pesados."), /* @__PURE__ */ React21.createElement("div", { className: "np-chips" }, conf.naoPesados.map((n) => /* @__PURE__ */ React21.createElement("span", { key: n.criaId, className: "np-chip", title: `${n.idade}${n.maeBrinco ? ` \xB7 m\xE3e ${n.maeBrinco}` : ""}` }, /* @__PURE__ */ React21.createElement("b", null, n.brinco), " ", n.idade))))), conf.repetidos.length > 0 && /* @__PURE__ */ React21.createElement("div", { "data-testid": "lista-repetidos", style: { marginTop: 12 } }, /* @__PURE__ */ React21.createElement("div", { className: "conf-pes-tit", style: { color: "var(--amber)" } }, "Pesados 2x nesta data \xB7 ", conf.repetidos.length), conf.repetidos.map((g) => /* @__PURE__ */ React21.createElement("div", { key: g.brinco, className: "rep-lin" }, /* @__PURE__ */ React21.createElement("b", null, g.brinco), g.pesagens.map((p) => /* @__PURE__ */ React21.createElement("span", { key: p.id, className: "rep-peso" }, fmtKg(p.peso), /* @__PURE__ */ React21.createElement("button", { type: "button", className: "btn quiet sm", onClick: () => outroAnimal(p, g.brinco), "aria-label": `${fmtKg(p.peso)} do ${g.brinco} \xE9 de outro animal` }, /* @__PURE__ */ React21.createElement(X4, { size: 14 }), " outro animal")))))));
}

// src/telas/CriasPesar.jsx
var mesmo = (a, b) => String(a).trim() === String(b).trim() || /^\d+$/.test(String(a).trim()) && /^\d+$/.test(String(b).trim()) && Number(a) === Number(b);
var lerRascunho = () => {
  const r = lerLocal(CHAVE_RASCUNHO_PESAR, null);
  return r && Array.isArray(r.linhas) ? r : null;
};
function Pesar({ dados, hoje, crias, ownerMode, modoTeste, onGravarLote, onCorrigirPesagem }) {
  const rascunho0 = useRef9(lerRascunho());
  const [data, setData] = useState20(() => rascunho0.current && rascunho0.current.linhas.length && rascunho0.current.data || hoje);
  const [modo, setModo] = useState20(() => rascunho0.current && rascunho0.current.linhas.length && ownerMode && rascunho0.current.modo || "pesagem");
  const [brinco, setBrinco] = useState20("");
  const [pesoTxt, setPesoTxt] = useState20("");
  const [linhas, setLinhas] = useState20(() => rascunho0.current ? rascunho0.current.linhas.map((l) => ({ ...l, info: null })) : []);
  const [confDup, setConfDup] = useState20(null);
  const [gerandoPdf, setGerandoPdf] = useState20(false);
  const [erro, setErro] = useState20(null);
  const [resultado, setResultado] = useState20(null);
  const [gravando, setGravando] = useState20(false);
  const [travado, setTravado] = useState20(false);
  const [colar, setColar] = useState20("");
  const [semBrinco, setSemBrinco] = useState20(false);
  const [sinal, setSinal] = useState20("");
  const brincoRef = useRef9(null);
  const pesoRef = useRef9(null);
  const timer2 = useRef9(null);
  useEffect9(() => () => clearTimeout(timer2.current), []);
  useEffect9(() => {
    if (linhas.length) gravarNoCelular(CHAVE_RASCUNHO_PESAR, { data, modo, linhas: linhas.map(({ info, ...l }) => l), guardadoEm: (/* @__PURE__ */ new Date()).toISOString() });
    else apagarLocal(CHAVE_RASCUNHO_PESAR);
  }, [linhas, data, modo]);
  const infos = useMemo19(() => {
    const mapa = /* @__PURE__ */ new Map();
    linhas.forEach((l) => mapa.set(l.k, l.semBrinco ? { semBrinco: true, mesmaData: [] } : fichaAnimal(dados, l.brinco, data || hoje, crias)));
    return mapa;
  }, [linhas, dados, data, hoje, crias]);
  const infoDigitado = useMemo19(() => brinco.trim() ? fichaAnimal(dados, brinco, data || hoje, crias) : null, [brinco, dados, data, hoje, crias]);
  const doDia = useMemo19(() => data ? relatorioPesagemDia(dados, data, hoje) : null, [dados, data, hoje]);
  function preparar(b, p, jaNaLista) {
    const brincoTxt = String(b).trim();
    if (!brincoTxt) return { erro: "Digite o brinco do animal." };
    if (isNaN(p) || p <= 0) return { erro: `Digite o peso de ${brincoTxt}.` };
    const info = infoAnimalVenda(dados, brincoTxt, hoje, crias);
    if (!info.achado) return { erro: `N\xE3o achei o brinco ${brincoTxt}. Confira o n\xFAmero (cria ou novilha).` };
    if (info.jaMorto) return { erro: `O animal ${brincoTxt} morreu${info.mortoEm ? ` em ${formatarDataBR(info.mortoEm)}` : ""}.` };
    if (info.jaVendido) return { erro: `O animal ${brincoTxt} j\xE1 foi vendido${info.vendidoEm ? ` em ${formatarDataBR(info.vendidoEm)}` : ""}.` };
    const naLista = jaNaLista.find((l) => !l.semBrinco && mesmo(l.brinco, brincoTxt));
    if (naLista) return { erro: `O brinco ${brincoTxt} j\xE1 est\xE1 na lista com ${fmtKg(naLista.peso)}. Verifique a duplicidade.` };
    const linha = { k: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, brinco: info.brinco, peso: p };
    if (modo === "pesagem" && data) {
      const f = fichaAnimal(dados, info.brinco, data, crias);
      if (f.mesmaData.length) return { linha, mesmaData: f.mesmaData };
    }
    return { linha };
  }
  function limparDigitacao() {
    setBrinco("");
    setPesoTxt("");
    setSinal("");
    setSemBrinco(false);
    if (brincoRef.current) brincoRef.current.focus();
  }
  const linhaSemBrinco = (peso, sinalTxt) => ({ k: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, semBrinco: true, brinco: "SB", sinal: String(sinalTxt || "").trim(), peso });
  function adicionar() {
    if (semBrinco) {
      const p = numPeso(pesoTxt);
      if (isNaN(p) || p <= 0) {
        setErro({ texto: "Digite o peso do animal sem brinco." });
        return;
      }
      setErro(null);
      setResultado(null);
      setLinhas((ls) => [...ls, linhaSemBrinco(p, sinal)]);
      limparDigitacao();
      return;
    }
    const r = preparar(brinco, numPeso(pesoTxt), linhas);
    if (r.erro) {
      setErro({ texto: r.erro });
      return;
    }
    setErro(null);
    setResultado(null);
    if (r.mesmaData) {
      setConfDup({ linha: r.linha, mesmaData: r.mesmaData });
      return;
    }
    setLinhas((ls) => [...ls, r.linha]);
    limparDigitacao();
  }
  function confirmarDup(sim) {
    if (sim === "outro" && confDup) setLinhas((ls) => [...ls, linhaSemBrinco(confDup.linha.peso, `anotado como ${confDup.linha.brinco}`)]);
    else if (sim && confDup) setLinhas((ls) => [...ls, { ...confDup.linha, forcar: true }]);
    setConfDup(null);
    limparDigitacao();
  }
  async function pdfDoDia() {
    if (!doDia || gerandoPdf) return;
    setGerandoPdf(true);
    try {
      await baixarPDF(doDia, { arquivo: `pesagem-${data}.pdf` });
    } catch (e) {
      console.error("Erro ao gerar PDF", e);
      setErro({ texto: "N\xE3o consegui gerar o PDF agora. Abra o app uma vez com internet (para guardar o gerador de PDF no celular) e tente de novo." });
    }
    setGerandoPdf(false);
  }
  function adicionarColado() {
    const { itens: itens2, erros } = lerListaPesos(colar);
    const novas = [];
    const sobras = [...erros];
    const problemas = erros.map((t) => `N\xE3o entendi a linha "${t}". Use o brinco e o peso, por exemplo: 6532 245`);
    itens2.forEach((it) => {
      const r = preparar(it.brinco, it.peso, [...linhas, ...novas]);
      if (r.erro) {
        problemas.push(r.erro);
        sobras.push(`${it.brinco} ${it.peso}`);
        return;
      }
      if (r.mesmaData) {
        problemas.push(`${it.brinco} j\xE1 foi pesado em ${formatarDataBR(data)} com ${r.mesmaData.map((x) => fmtKg(x.peso)).join(" e ")}. Verifique a duplicidade (para lan\xE7ar mesmo assim, digite ele na linha de cima).`);
        sobras.push(`${it.brinco} ${it.peso}`);
        return;
      }
      novas.push(r.linha);
    });
    if (novas.length) setLinhas((ls) => [...ls, ...novas]);
    setResultado(null);
    setErro(problemas.length ? { texto: `${novas.length} animal(is) adicionado(s). N\xE3o entraram:`, itens: problemas } : null);
    setColar(sobras.join("\n"));
  }
  async function gravar() {
    if (gravando || travado || linhas.length === 0) return;
    if (!data) {
      setErro({ texto: "Escolha a data da pesagem." });
      return;
    }
    const normais = linhas.filter((l) => !l.semBrinco);
    const sbs = modo === "pesagem" ? linhas.filter((l) => l.semBrinco) : [];
    const itens2 = normais.map((l) => ({ tipo: modo, brincoCria: l.brinco, data, peso: l.peso, ...l.forcar && modo === "pesagem" ? { forcar: true } : {} }));
    const res = itens2.length ? aplicarLote(dados, itens2, { hoje }) : { estado: dados, aplicados: [], rejeitados: [], eventosParaGravar: [], matrizesParaGravar: [], tourosParaGravar: [] };
    const evSB = sbs.map((l) => pesagemSemBrinco(data, l.peso, l.sinal).evento);
    if (res.aplicados.length === 0 && evSB.length === 0) {
      setErro({ texto: "Nada foi gravado:", itens: res.rejeitados.map((r2) => `${itens2[r2.indice].brincoCria}: ${r2.motivo}`) });
      return;
    }
    const lote = {
      ...res,
      estado: { ...res.estado, eventos: [...res.estado.eventos, ...evSB] },
      eventosParaGravar: [...res.eventosParaGravar, ...evSB.map((e) => ({ tipo: "pesagem", evento: e }))]
    };
    const qtd = res.aplicados.length + evSB.length;
    setGravando(true);
    setErro(null);
    const r = await onGravarLote(lote, modo === "desmama" ? `desmama de ${qtd}` : `pesagem de ${qtd}`);
    setGravando(false);
    if (!r.ok) {
      setErro({ texto: r.msg });
      return;
    }
    const okK = /* @__PURE__ */ new Set([...res.aplicados.map((a) => normais[a.indice].k), ...sbs.map((l) => l.k)]);
    setLinhas((ls) => ls.filter((l) => !okK.has(l.k)));
    setResultado({
      qtd,
      semBrinco: evSB.length,
      novilhas: res.matrizesParaGravar.length,
      modo,
      offline: !!r.offline,
      rejeitados: res.rejeitados.map((x) => `${itens2[x.indice].brincoCria}: ${x.motivo}`)
    });
    setTravado(true);
    clearTimeout(timer2.current);
    timer2.current = setTimeout(() => setTravado(false), 1500);
  }
  const total = linhas.reduce((s2, l) => s2 + l.peso, 0);
  return /* @__PURE__ */ React22.createElement("section", { className: "sheet pad" }, /* @__PURE__ */ React22.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Pesar"), /* @__PURE__ */ React22.createElement("p", { className: "sub" }, "Escolha a data, digite o brinco e o peso de cada animal e grave tudo de uma vez. Serve para crias e para novilhas."), /* @__PURE__ */ React22.createElement("div", { className: "grid2" }, /* @__PURE__ */ React22.createElement("div", { className: "fld" }, /* @__PURE__ */ React22.createElement("label", { htmlFor: "pesar-data" }, "Data da pesagem"), /* @__PURE__ */ React22.createElement("input", { id: "pesar-data", type: "date", value: data, onChange: (e) => setData(e.target.value) })), ownerMode && /* @__PURE__ */ React22.createElement("div", { className: "fld", role: "group", "aria-label": "Tipo de pesagem" }, /* @__PURE__ */ React22.createElement("span", { className: "lbl", style: { display: "block", font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 6 } }, "O que \xE9 esta pesagem"), /* @__PURE__ */ React22.createElement("div", { className: "seg" }, /* @__PURE__ */ React22.createElement("button", { type: "button", "aria-pressed": modo === "pesagem", onClick: () => {
    setModo("pesagem");
    setResultado(null);
  } }, "S\xF3 pesar"), /* @__PURE__ */ React22.createElement("button", { type: "button", "aria-pressed": modo === "desmama", onClick: () => {
    setModo("desmama");
    setResultado(null);
  } }, "Desmama")))), modo === "desmama" && /* @__PURE__ */ React22.createElement(Aviso, { tipo: "info" }, 'Modo desmama: cada peso vira o peso da desmama. As f\xEAmeas passam para o lote de novilhas (destino "a definir").'), /* @__PURE__ */ React22.createElement("div", { className: "linha-add" }, semBrinco ? /* @__PURE__ */ React22.createElement("div", { className: "fld" }, /* @__PURE__ */ React22.createElement("label", { htmlFor: "pesar-sinal" }, "Sem brinco: sinal (cor, marca)"), /* @__PURE__ */ React22.createElement(
    "input",
    {
      id: "pesar-sinal",
      type: "text",
      autoComplete: "off",
      value: sinal,
      placeholder: "Ex.: branco, orelha cortada",
      onChange: (e) => {
        setSinal(e.target.value);
        setErro(null);
      },
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (pesoRef.current) pesoRef.current.focus();
        }
      }
    }
  )) : /* @__PURE__ */ React22.createElement("div", { className: "fld" }, /* @__PURE__ */ React22.createElement("label", { htmlFor: "pesar-brinco" }, "Brinco"), /* @__PURE__ */ React22.createElement(
    "input",
    {
      id: "pesar-brinco",
      ref: brincoRef,
      type: "text",
      inputMode: "numeric",
      autoComplete: "off",
      value: brinco,
      onChange: (e) => {
        setBrinco(e.target.value);
        setErro(null);
      },
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (pesoRef.current) pesoRef.current.focus();
        }
      }
    }
  ), /* @__PURE__ */ React22.createElement(SugestoesBrinco, { valor: brinco, onEscolher: (b) => {
    setBrinco(b);
    setErro(null);
    if (pesoRef.current) pesoRef.current.focus();
  } })), /* @__PURE__ */ React22.createElement("div", { className: "fld" }, /* @__PURE__ */ React22.createElement("label", { htmlFor: "pesar-peso" }, "Peso (kg)"), /* @__PURE__ */ React22.createElement(
    "input",
    {
      id: "pesar-peso",
      ref: pesoRef,
      type: "text",
      inputMode: "decimal",
      autoComplete: "off",
      value: pesoTxt,
      onChange: (e) => {
        setPesoTxt(e.target.value);
        setErro(null);
      },
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          adicionar();
        }
      }
    }
  )), /* @__PURE__ */ React22.createElement("button", { className: "btn", onClick: adicionar, "aria-label": "Adicionar \xE0 lista" }, /* @__PURE__ */ React22.createElement(Plus7, { size: 20 }))), modo === "pesagem" && /* @__PURE__ */ React22.createElement("button", { type: "button", className: `btn ${semBrinco ? "" : "quiet"} sm`, style: { marginTop: 6 }, "aria-pressed": semBrinco, onClick: () => {
    setSemBrinco((v) => !v);
    setErro(null);
  } }, /* @__PURE__ */ React22.createElement(TagIcon, { size: 15 }), " ", semBrinco ? "Animal sem brinco (tocar para voltar ao brinco)" : "Animal sem brinco"), /* @__PURE__ */ React22.createElement("div", { style: { minHeight: 8 } }, !semBrinco && /* @__PURE__ */ React22.createElement(FichaRapida, { ficha: infoDigitado, digitado: brinco })), confDup && /* @__PURE__ */ React22.createElement(Aviso, { tipo: "info" }, /* @__PURE__ */ React22.createElement("div", { "data-testid": "aviso-duplicado" }, /* @__PURE__ */ React22.createElement("b", null, confDup.linha.brinco), " j\xE1 foi pesado em ", formatarDataBR(data), " com ", confDup.mesmaData.map((x) => fmtKg(x.peso)).join(" e "), ". Verifique a duplicidade.", " ", "Se lan\xE7ar mesmo assim, ele fica com os dois pesos nesta data (", confDup.mesmaData.map((x) => fmtKg(x.peso)).join(", "), " e ", fmtKg(confDup.linha.peso), "), marcado como pesado 2x."), /* @__PURE__ */ React22.createElement("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React22.createElement("button", { className: "btn quiet sm", onClick: () => confirmarDup(false) }, "Cancelar"), /* @__PURE__ */ React22.createElement("button", { className: "btn sm", onClick: () => confirmarDup(true) }, "Lan\xE7ar mesmo assim"), /* @__PURE__ */ React22.createElement("button", { className: "btn ghost sm", onClick: () => confirmarDup("outro") }, "\xC9 outro animal (sem brinco)"))), erro && /* @__PURE__ */ React22.createElement(Aviso, null, erro.texto, erro.itens && /* @__PURE__ */ React22.createElement("ul", { style: { margin: "6px 0 0", paddingLeft: 18 } }, erro.itens.map((t, i) => /* @__PURE__ */ React22.createElement("li", { key: i }, t)))), /* @__PURE__ */ React22.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Na lista", /* @__PURE__ */ React22.createElement("small", null, linhas.length, " animal(is)", linhas.length ? ` \xB7 ${fmtKg(total)} no total` : "")), linhas.length === 0 ? /* @__PURE__ */ React22.createElement("p", { className: "sub" }, "Nenhum animal na lista ainda.") : /* @__PURE__ */ React22.createElement("div", { "data-testid": "lista-pesar" }, linhas.map((l) => {
    if (l.semBrinco) {
      return /* @__PURE__ */ React22.createElement("div", { className: "item-lin", key: l.k, "data-testid": "linha-SB" }, /* @__PURE__ */ React22.createElement("div", { className: "t" }, /* @__PURE__ */ React22.createElement("b", null, "SB ", /* @__PURE__ */ React22.createElement("span", { className: "tag2x", style: { background: "var(--late-bg)", color: "var(--late)" } }, "sem brinco")), /* @__PURE__ */ React22.createElement("span", null, l.sinal || "sem sinal anotado", " \xB7 fica na confer\xEAncia para ligar a um animal sem peso")), /* @__PURE__ */ React22.createElement("div", { className: "p" }, fmtKg(l.peso)), /* @__PURE__ */ React22.createElement("button", { className: "x-peq", onClick: () => setLinhas((ls) => ls.filter((x) => x.k !== l.k)), "aria-label": "Tirar o sem brinco da lista" }, /* @__PURE__ */ React22.createElement(Trash26, { size: 17 })));
    }
    const info = infos.get(l.k) || { pontos: [], mesmaData: [] };
    const aviso = info.achado ? avisoDePeso((info.pontos || []).filter((p) => p.data !== data), l.peso, data) : "Brinco n\xE3o encontrado.";
    const ant = info.pesoAnterior;
    const dif = ant ? l.peso - ant.peso : null;
    const outros = modo === "pesagem" ? info.mesmaData || [] : [];
    const desc = [info.sexo, info.idade ? info.idade.texto : "", info.maeBrinco ? `m\xE3e ${info.maeBrinco}` : ""].filter(Boolean).join(" \xB7 ");
    return /* @__PURE__ */ React22.createElement("div", { className: "item-lin", key: l.k, "data-testid": `linha-${l.brinco}` }, /* @__PURE__ */ React22.createElement("div", { className: "t" }, /* @__PURE__ */ React22.createElement("b", null, l.brinco, outros.length ? /* @__PURE__ */ React22.createElement("span", { className: "tag2x" }, outros.length + 1, "x") : null), /* @__PURE__ */ React22.createElement("span", null, desc, dif !== null ? ` \xB7 ${dif >= 0 ? "+" : ""}${fmtKg(dif)} desde ${formatarDataBR(ant.data)}` : " \xB7 primeira pesagem"), outros.length > 0 && /* @__PURE__ */ React22.createElement("span", { style: { color: "var(--amber)" } }, "J\xE1 pesado nesta data com ", outros.map((x) => fmtKg(x.peso)).join(" e "), ".", l.forcar ? " Vai gravar os dois pesos (2x)." : " Verifique a duplicidade.", !l.forcar && /* @__PURE__ */ React22.createElement("button", { className: "btn quiet sm", style: { marginLeft: 8, minHeight: 32 }, onClick: () => setLinhas((ls) => ls.map((x) => x.k === l.k ? { ...x, forcar: true } : x)) }, "Lan\xE7ar mesmo assim")), aviso && /* @__PURE__ */ React22.createElement("span", { style: { color: "var(--amber)" } }, aviso)), /* @__PURE__ */ React22.createElement("div", { className: "p" }, fmtKg(l.peso)), /* @__PURE__ */ React22.createElement("button", { className: "x-peq", onClick: () => setLinhas((ls) => ls.filter((x) => x.k !== l.k)), "aria-label": `Tirar ${l.brinco} da lista` }, /* @__PURE__ */ React22.createElement(Trash26, { size: 17 })));
  })), /* @__PURE__ */ React22.createElement("button", { className: "btn wide", style: { marginTop: 12 }, onClick: gravar, disabled: gravando || travado || linhas.length === 0 }, gravando ? /* @__PURE__ */ React22.createElement(Loader213, { size: 18, className: "spin" }) : /* @__PURE__ */ React22.createElement(Save11, { size: 18 }), gravando ? "Gravando..." : modo === "desmama" ? `Gravar ${linhas.length} desmama(s)` : `Gravar ${linhas.length} pesagem(ns)`), resultado && /* @__PURE__ */ React22.createElement(Aviso, { tipo: "ok" }, resultado.modo === "desmama" ? `${resultado.qtd} desmama(s) gravada(s)` : `${resultado.qtd} pesagem(ns) gravada(s)`, resultado.semBrinco ? ` (${resultado.semBrinco} sem brinco: ligue cada um a um animal na confer\xEAncia abaixo)` : "", resultado.novilhas > 0 ? `; ${resultado.novilhas} novilha(s) entraram no lote de novilhas` : "", ".", resultado.offline ? " Sem internet: ficou guardado neste celular e vai para a planilha quando a internet voltar." : "", modoTeste ? " (modo teste: s\xF3 na tela, nada foi para a planilha)" : "", resultado.rejeitados.length > 0 && /* @__PURE__ */ React22.createElement(React22.Fragment, null, /* @__PURE__ */ React22.createElement("div", { style: { marginTop: 6 } }, "N\xE3o gravadas (continuam na lista):"), /* @__PURE__ */ React22.createElement("ul", { style: { margin: "4px 0 0", paddingLeft: 18 } }, resultado.rejeitados.map((t, i) => /* @__PURE__ */ React22.createElement("li", { key: i }, t))))), /* @__PURE__ */ React22.createElement("div", { className: "sheet", style: { marginTop: 16, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", justifyContent: "space-between" } }, /* @__PURE__ */ React22.createElement("span", { style: { fontSize: 14 }, "data-testid": "resumo-dia" }, doDia && doDia.secoes[0].linhas.length ? /* @__PURE__ */ React22.createElement(React22.Fragment, null, "J\xE1 gravados em ", /* @__PURE__ */ React22.createElement("b", null, formatarDataBR(data)), ": ", doDia.resumo[0].valor, " pesagem(ns), m\xE9dia ", doDia.resumo[3].valor, doDia.resumo[6].valor !== "nenhum" ? /* @__PURE__ */ React22.createElement(React22.Fragment, null, ", ", /* @__PURE__ */ React22.createElement("b", { style: { color: "var(--amber)" } }, "2x: ", doDia.resumo[6].valor)) : null) : /* @__PURE__ */ React22.createElement(React22.Fragment, null, "Nada gravado em ", data ? formatarDataBR(data) : "esta data", " ainda.")), /* @__PURE__ */ React22.createElement("button", { className: "btn ghost sm", onClick: pdfDoDia, disabled: !doDia || !doDia.secoes[0].linhas.length || gerandoPdf }, gerandoPdf ? /* @__PURE__ */ React22.createElement(Loader213, { size: 16, className: "spin" }) : /* @__PURE__ */ React22.createElement(FileDown7, { size: 16 }), " PDF da pesagem")), modo === "pesagem" && data && doDia && doDia.secoes[0].linhas.length > 0 && /* @__PURE__ */ React22.createElement(ConferenciaPesagem, { dados, data, hoje, onCorrigirPesagem }), /* @__PURE__ */ React22.createElement("details", { className: "ferr noprint" }, /* @__PURE__ */ React22.createElement("summary", null, /* @__PURE__ */ React22.createElement(ClipboardPaste2, { size: 15, style: { marginRight: 8 } }), " Colar uma lista pronta"), /* @__PURE__ */ React22.createElement("div", { className: "in2", style: { display: "block" } }, /* @__PURE__ */ React22.createElement("p", { className: "sub" }, "Um animal por linha: o brinco e o peso (ex.: 6532 245). Depois toque em adicionar e confira a lista antes de gravar."), /* @__PURE__ */ React22.createElement("div", { className: "fld" }, /* @__PURE__ */ React22.createElement("label", { htmlFor: "pesar-colar" }, "Lista"), /* @__PURE__ */ React22.createElement("textarea", { id: "pesar-colar", style: { minHeight: 120 }, value: colar, onChange: (e) => setColar(e.target.value), placeholder: "6532 245\n6533 250,5", spellCheck: false })), /* @__PURE__ */ React22.createElement("button", { className: "btn quiet", onClick: adicionarColado, disabled: !colar.trim() }, "Adicionar \xE0 lista"))));
}

// src/telas/CriasParaVender.jsx
import React23, { useMemo as useMemo20, useState as useState21 } from "react";
import { ShoppingCart as ShoppingCart2, Save as Save12, FileDown as FileDown8, Loader2 as Loader214 } from "lucide-react";
var txt = (v) => v === null || v === void 0 ? "" : String(v);
function ParaVender({ crias, dados, onSalvarConfig, onVender, modoTeste, hoje }) {
  const cfg = useMemo20(() => configCompleta(dados.config), [dados.config]);
  const [metaPeso, setMetaPeso] = useState21(txt(cfg.metaPesoMacho));
  const [metaQtd, setMetaQtd] = useState21(txt(cfg.metaQtdMacho));
  const [pesoMatriz, setPesoMatriz] = useState21(txt(cfg.pesoMatriz));
  const [salvo, setSalvo] = useState21("");
  const [erro, setErro] = useState21("");
  const [valorKg, setValorKg] = useState21("");
  const [filtro, setFiltro] = useState21(cfg.metaPesoMacho ? "prontos" : "todos");
  const [marcados, setMarcados] = useState21(() => /* @__PURE__ */ new Set());
  const [gerando, setGerando] = useState21(false);
  const an = useMemo20(() => analiseMachos(crias, dados.config), [crias, dados.config]);
  function salvarMetas() {
    const mp = metaPeso.trim() === "" ? "" : numPeso(metaPeso);
    const mq = metaQtd.trim() === "" ? "" : numPeso(metaQtd);
    const pm = pesoMatriz.trim() === "" ? "" : numPeso(pesoMatriz);
    if ([mp, mq, pm].some((x) => x !== "" && (isNaN(x) || x <= 0))) {
      setErro("Use s\xF3 n\xFAmeros maiores que zero, ou deixe o campo em branco.");
      setSalvo("");
      return;
    }
    setErro("");
    onSalvarConfig({ metaPesoMacho: mp, metaQtdMacho: mq, pesoMatriz: pm === "" ? 280 : pm });
    setSalvo("Metas salvas.");
    if (mp !== "" && filtro === "todos") setFiltro("prontos");
  }
  const linhas = an.linhas.filter((l) => filtro === "prontos" ? l.pronto : filtro === "semPeso" ? l.cria.pesoAtual === null : true);
  const prontos = an.linhas.filter((l) => l.pronto);
  const vkg = numPeso(valorKg);
  function alternar(id) {
    setMarcados((s2) => {
      const n = new Set(s2);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }
  function marcarProntos() {
    setMarcados(new Set(prontos.map((l) => l.cria.id)));
  }
  const escolhidos = an.linhas.filter((l) => marcados.has(l.cria.id));
  const semNumero = escolhidos.filter((l) => !l.cria.brinco).length;
  const marc = useMemo20(() => resumoMarcados(escolhidos, an.cfg), [escolhidos, an.cfg]);
  const ROTULO_FILTRO = { prontos: "prontos", todos: "todos", semPeso: "sem peso" };
  async function gerarPDF() {
    if (gerando) return;
    setGerando(true);
    try {
      await baixarPDF(relatorioParaVender({ linhas, escolhidos, cfg: an.cfg, filtroRotulo: ROTULO_FILTRO[filtro], valorKg: vkg > 0 ? vkg : 0, hoje }), { paisagem: true, arquivo: `machos-para-vender-${hoje}.pdf` });
    } catch (e) {
      console.error(e);
      setErro("N\xE3o consegui gerar o PDF agora. Abra o app uma vez com internet e tente de novo.");
    }
    setGerando(false);
  }
  let projecao = null;
  if (an.cfg.metaPesoMacho && an.cfg.metaQtdMacho) {
    if (an.metaQtdAtingida) projecao = `A meta de ${an.cfg.metaQtdMacho} machos no peso j\xE1 foi atingida: h\xE1 ${an.prontos} prontos.`;
    else if (an.diasParaMetaQtd !== null) projecao = `No ritmo de ganho atual, a meta de ${an.cfg.metaQtdMacho} machos no peso de ${fmtKg(an.cfg.metaPesoMacho)} deve ser atingida em cerca de ${an.diasParaMetaQtd} dias (por volta de ${formatarDataBR(addDias(hoje, an.diasParaMetaQtd))}).`;
    else projecao = "Ainda n\xE3o d\xE1 para projetar quando a meta ser\xE1 atingida: faltam pesagens para calcular o ganho de peso.";
  }
  return /* @__PURE__ */ React23.createElement("section", { className: "sheet pad" }, /* @__PURE__ */ React23.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Para vender"), /* @__PURE__ */ React23.createElement("p", { className: "sub" }, "Defina o peso alvo e a quantidade para negociar. A tela mostra quais machos j\xE1 est\xE3o no peso e quando os outros devem chegar."), /* @__PURE__ */ React23.createElement("div", { className: "rapido" }, /* @__PURE__ */ React23.createElement("div", { className: "grid2" }, /* @__PURE__ */ React23.createElement("div", { className: "fld" }, /* @__PURE__ */ React23.createElement("label", { htmlFor: "meta-peso" }, "Peso alvo dos machos (kg)"), /* @__PURE__ */ React23.createElement("input", { id: "meta-peso", type: "text", inputMode: "decimal", value: metaPeso, onChange: (e) => {
    setMetaPeso(e.target.value);
    setSalvo("");
  }, placeholder: "ex.: 250" })), /* @__PURE__ */ React23.createElement("div", { className: "fld" }, /* @__PURE__ */ React23.createElement("label", { htmlFor: "meta-qtd" }, "Quantidade para negociar"), /* @__PURE__ */ React23.createElement("input", { id: "meta-qtd", type: "text", inputMode: "numeric", value: metaQtd, onChange: (e) => {
    setMetaQtd(e.target.value);
    setSalvo("");
  }, placeholder: "ex.: 30" }))), /* @__PURE__ */ React23.createElement("div", { className: "fld" }, /* @__PURE__ */ React23.createElement("label", { htmlFor: "meta-matriz" }, "Peso para a novilha virar matriz (kg)"), /* @__PURE__ */ React23.createElement("input", { id: "meta-matriz", type: "text", inputMode: "decimal", value: pesoMatriz, onChange: (e) => {
    setPesoMatriz(e.target.value);
    setSalvo("");
  } })), /* @__PURE__ */ React23.createElement("button", { className: "btn quiet", onClick: salvarMetas }, /* @__PURE__ */ React23.createElement(Save12, { size: 17 }), " Salvar metas"), salvo && /* @__PURE__ */ React23.createElement(Aviso, { tipo: "ok" }, salvo, modoTeste ? " (modo teste: s\xF3 na tela)" : ""), erro && /* @__PURE__ */ React23.createElement(Aviso, null, erro)), /* @__PURE__ */ React23.createElement(Kpis, { itens: [
    { rotulo: "Machos no rebanho", valor: an.total, sub: `${an.semPeso} sem pesagem` },
    { rotulo: "Peso m\xE9dio", valor: an.pesoMedio === null ? "\u2014" : fmtKg(an.pesoMedio), pequeno: true },
    { rotulo: an.cfg.metaPesoMacho ? `No peso (${fmtNum(an.cfg.metaPesoMacho, 0)} kg ou mais)` : "No peso alvo", valor: an.cfg.metaPesoMacho ? an.prontos : "\u2014", cor: an.prontos ? "var(--green)" : void 0, sub: an.cfg.metaQtdMacho ? `meta ${an.cfg.metaQtdMacho} \xB7 faltam ${an.faltamQtd}` : void 0 },
    { rotulo: "Chegam ao peso", valor: an.cfg.metaPesoMacho ? `${an.prox30} em 30d` : "\u2014", pequeno: true, sub: an.cfg.metaPesoMacho ? `${an.prox60} em 60 dias` : "defina o peso alvo" }
  ] }), !an.cfg.metaPesoMacho && /* @__PURE__ */ React23.createElement(Aviso, { tipo: "info" }, "Digite o peso alvo acima e salve para ver quais machos j\xE1 est\xE3o prontos."), projecao && /* @__PURE__ */ React23.createElement("p", { className: "sub", style: { marginTop: 10 } }, projecao), (an.prontos > 0 || escolhidos.length > 0) && /* @__PURE__ */ React23.createElement("div", { className: "rapido", style: { marginTop: 12 } }, /* @__PURE__ */ React23.createElement("div", { className: "grid2" }, /* @__PURE__ */ React23.createElement("div", { className: "fld" }, /* @__PURE__ */ React23.createElement("label", { htmlFor: "vkg-est" }, "Valor do kg para uma estimativa (R$)"), /* @__PURE__ */ React23.createElement("input", { id: "vkg-est", type: "text", inputMode: "decimal", value: valorKg, onChange: (e) => setValorKg(e.target.value), placeholder: "ex.: 12,50" })), /* @__PURE__ */ React23.createElement("div", { className: "fld" }, /* @__PURE__ */ React23.createElement("span", { className: "lbl", style: { display: "block", font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 6 } }, "Prontos hoje"), /* @__PURE__ */ React23.createElement("div", { style: { fontSize: 15, lineHeight: 1.4 } }, /* @__PURE__ */ React23.createElement("b", null, an.prontos), " animais \xB7 ", /* @__PURE__ */ React23.createElement("b", null, fmtKg(an.kgProntos)), " (m\xE9dia ", fmtKg(an.pesoMedioProntos), ")", vkg > 0 && /* @__PURE__ */ React23.createElement("div", null, "\u2248 ", /* @__PURE__ */ React23.createElement("b", null, fmtBRL(an.kgProntos * vkg)), " (estimativa)"))))), /* @__PURE__ */ React23.createElement("div", { className: "seg", style: { margin: "16px 0 10px" }, role: "group", "aria-label": "Quais machos mostrar" }, /* @__PURE__ */ React23.createElement("button", { "aria-pressed": filtro === "prontos", onClick: () => setFiltro("prontos") }, "Prontos ", an.prontos), /* @__PURE__ */ React23.createElement("button", { "aria-pressed": filtro === "todos", onClick: () => setFiltro("todos") }, "Todos ", an.total), /* @__PURE__ */ React23.createElement("button", { "aria-pressed": filtro === "semPeso", onClick: () => setFiltro("semPeso") }, "Sem peso ", an.semPeso)), escolhidos.length > 0 && /* @__PURE__ */ React23.createElement("div", { className: "sel-resumo", "data-testid": "vender-resumo", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React23.createElement("span", { className: "gr" }, /* @__PURE__ */ React23.createElement("small", null, "Marcados"), /* @__PURE__ */ React23.createElement("b", { "data-testid": "vender-qtd" }, marc.n)), /* @__PURE__ */ React23.createElement("span", { className: "gr" }, /* @__PURE__ */ React23.createElement("small", null, "Peso total"), /* @__PURE__ */ React23.createElement("b", { "data-testid": "vender-kg" }, fmtKg(marc.kg))), /* @__PURE__ */ React23.createElement("span", { className: "gr" }, /* @__PURE__ */ React23.createElement("small", null, "Peso m\xE9dio"), /* @__PURE__ */ React23.createElement("b", { "data-testid": "vender-media" }, marc.media === null ? "\u2014" : fmtKg(marc.media))), vkg > 0 && /* @__PURE__ */ React23.createElement("span", { className: "gr" }, /* @__PURE__ */ React23.createElement("small", null, "Estimativa"), /* @__PURE__ */ React23.createElement("b", { "data-testid": "vender-valor" }, fmtBRL(marc.kg * vkg))), /* @__PURE__ */ React23.createElement("span", { className: "meta", "data-testid": "vender-meta" }, marc.metaQtd ? marc.faltamQtd > 0 ? /* @__PURE__ */ React23.createElement("span", { className: "al" }, "Faltam ", marc.faltamQtd, " para a meta de ", marc.metaQtd, " animais.") : /* @__PURE__ */ React23.createElement("span", { className: "ok" }, "Meta de ", marc.metaQtd, " animais ", marc.passouQtd ? `passada em ${marc.passouQtd}` : "atingida", ".") : 'Sem meta de quantidade (defina acima em "Quantidade para negociar").', marc.semPeso > 0 && /* @__PURE__ */ React23.createElement(React23.Fragment, null, " ", marc.semPeso, " sem peso fora da soma."), marc.abaixoAlvo > 0 && /* @__PURE__ */ React23.createElement(React23.Fragment, null, " ", marc.abaixoAlvo, " abaixo do peso alvo de ", fmtKg(marc.metaPeso), "."))), /* @__PURE__ */ React23.createElement("div", { className: "sheet", style: { boxShadow: "none", borderRadius: 8 } }, /* @__PURE__ */ React23.createElement("div", { className: "bar-sum" }, /* @__PURE__ */ React23.createElement("span", null, linhas.length, " macho(s)"), /* @__PURE__ */ React23.createElement("span", null, escolhidos.length, " marcado(s)", escolhidos.length ? ` \xB7 ${fmtKg(marc.kg)}` : "")), linhas.length === 0 && /* @__PURE__ */ React23.createElement("div", { className: "empty" }, filtro === "prontos" ? "Nenhum macho no peso alvo ainda." : "Nenhum macho neste filtro."), linhas.map((l) => {
    const c = l.cria;
    const faltam = an.cfg.metaPesoMacho && c.pesoAtual !== null && !l.pronto ? an.cfg.metaPesoMacho - c.pesoAtual : null;
    const status = c.pesoAtual === null ? "sem pesagem" : l.pronto ? "no peso" : `faltam ${fmtNum(faltam, 1)} kg${l.dias ? ` \xB7 ~${l.dias} dias` : ""}`;
    return /* @__PURE__ */ React23.createElement("div", { className: "sel-row cols-vender", key: c.id }, /* @__PURE__ */ React23.createElement("input", { type: "checkbox", className: "chk", checked: marcados.has(c.id), onChange: () => alternar(c.id), "aria-label": `Marcar ${c.brinco || "cria sem n\xFAmero"}`, disabled: !c.brinco }), /* @__PURE__ */ React23.createElement("span", { className: "b", style: { font: "600 17px var(--mono)" } }, c.brinco || "\u2014"), /* @__PURE__ */ React23.createElement("span", { className: "two", style: { display: "flex", flexDirection: "column", lineHeight: 1.25, minWidth: 0 } }, /* @__PURE__ */ React23.createElement("b", { style: { fontWeight: 600, fontSize: 15 } }, fmtIdade(c.idadeDias)), /* @__PURE__ */ React23.createElement("span", { style: { color: l.pronto ? "var(--green)" : "var(--mut)" } }, "m\xE3e ", c.maeBrinco || "?", " \xB7 ", status)), /* @__PURE__ */ React23.createElement("span", { className: "r", style: { textAlign: "right", font: "600 15px var(--mono)" } }, c.pesoAtual === null ? "\u2014" : fmtKg(c.pesoAtual)), /* @__PURE__ */ React23.createElement("span", { className: "hide-s" }, /* @__PURE__ */ React23.createElement("span", { className: `pill ${l.pronto ? "pronto" : c.pesoAtual === null ? "fora" : "falta"}` }, l.pronto ? "pronto" : c.pesoAtual === null ? "sem peso" : "em ganho")), /* @__PURE__ */ React23.createElement("span", { className: "hide-s m mut" }, fmtGmd(c.gmd)));
  })), /* @__PURE__ */ React23.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 } }, /* @__PURE__ */ React23.createElement("button", { className: "btn quiet sm", onClick: marcarProntos, disabled: !prontos.length }, "Marcar todos os prontos"), /* @__PURE__ */ React23.createElement("button", { className: "btn quiet sm", onClick: () => setMarcados(/* @__PURE__ */ new Set()), disabled: !marcados.size }, "Limpar"), /* @__PURE__ */ React23.createElement("button", { className: "btn quiet sm", onClick: gerarPDF, disabled: gerando || !linhas.length, "data-testid": "pdf-vender" }, gerando ? /* @__PURE__ */ React23.createElement(Loader214, { size: 16, className: "spin" }) : /* @__PURE__ */ React23.createElement(FileDown8, { size: 16 }), " PDF", escolhidos.length ? " (com os marcados)" : ""), /* @__PURE__ */ React23.createElement("button", { className: "btn", style: { marginLeft: "auto" }, disabled: !escolhidos.length, onClick: () => onVender(escolhidos.filter((l) => l.cria.brinco).map((l) => l.cria.brinco)) }, /* @__PURE__ */ React23.createElement(ShoppingCart2, { size: 18 }), " Vender ", escolhidos.length ? `os ${escolhidos.length} marcados` : "marcados")), semNumero > 0 && /* @__PURE__ */ React23.createElement("p", { className: "sub" }, semNumero, " marcado(s) sem n\xFAmero de brinco ficam de fora da venda."));
}

// src/telas/CriasVendas.jsx
import React24, { useEffect as useEffect10, useMemo as useMemo21, useRef as useRef10, useState as useState22 } from "react";
import { Plus as Plus8, Trash2 as Trash27, ShoppingCart as ShoppingCart3, Loader2 as Loader215, ChevronDown, ChevronUp, Scale as Scale2, FileDown as FileDown9 } from "lucide-react";
var contador = 0;
var novaLinha = (extra) => ({ k: `l${Date.now()}-${++contador}`, brinco: "", tipoAnimal: "", peso: "", tipoManual: false, ...extra });
function LinhaVenda({ n, linha, dados, hoje, crias, onMudar, onTirar, onEnterPeso }) {
  const info = useMemo21(
    () => linha.brinco.trim() ? infoAnimalVenda(dados, linha.brinco, hoje, crias) : null,
    [linha.brinco, dados, hoje, crias]
  );
  const ruim = info && (!info.achado || info.jaVendido);
  let texto = "";
  if (info && info.achado && !info.jaVendido) {
    texto = `${info.descricao}${info.pesoUltimo ? ` \xB7 \xFAltimo peso ${fmtKg(info.pesoUltimo)} em ${formatarDataBR(info.pesoData)}` : " \xB7 sem pesagem"}`;
  } else if (info && info.achado && info.jaVendido) {
    texto = `Este animal j\xE1 foi vendido${info.vendidoEm ? ` em ${formatarDataBR(info.vendidoEm)}` : ""}.`;
  } else if (info && linha.brinco.trim().length >= 3) {
    texto = "N\xFAmero n\xE3o encontrado no sistema: a venda \xE9 registrada, mas sem dar baixa em ningu\xE9m.";
  }
  return /* @__PURE__ */ React24.createElement("div", { className: "vlin", "data-testid": "linha-venda" }, /* @__PURE__ */ React24.createElement("div", { className: "l1" }, /* @__PURE__ */ React24.createElement("div", { className: "fld f-b" }, /* @__PURE__ */ React24.createElement("label", { htmlFor: `v-b-${linha.k}` }, "N\xFAmero ", n), /* @__PURE__ */ React24.createElement(
    "input",
    {
      id: `v-b-${linha.k}`,
      type: "text",
      inputMode: "numeric",
      autoComplete: "off",
      autoFocus: !!linha.auto,
      value: linha.brinco,
      onChange: (e) => onMudar(linha.k, "brinco", e.target.value)
    }
  ), /* @__PURE__ */ React24.createElement(SugestoesBrinco, { valor: linha.brinco, onEscolher: (b) => onMudar(linha.k, "brinco", b) })), /* @__PURE__ */ React24.createElement("div", { className: "fld f-p" }, /* @__PURE__ */ React24.createElement("label", { htmlFor: `v-p-${linha.k}` }, "Peso (kg) ", n), /* @__PURE__ */ React24.createElement(
    "input",
    {
      id: `v-p-${linha.k}`,
      type: "text",
      inputMode: "decimal",
      autoComplete: "off",
      value: linha.peso,
      placeholder: info && info.achado && info.pesoUltimo ? String(info.pesoUltimo).replace(".", ",") : "",
      onChange: (e) => onMudar(linha.k, "peso", e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          onEnterPeso(linha.k);
        }
      }
    }
  )), /* @__PURE__ */ React24.createElement("button", { type: "button", className: "x-peq f-x", onClick: () => onTirar(linha.k), "aria-label": `Tirar a linha ${n}` }, /* @__PURE__ */ React24.createElement(Trash27, { size: 17 }))), /* @__PURE__ */ React24.createElement("div", { className: "l2" }, /* @__PURE__ */ React24.createElement("div", { className: "fld f-t" }, /* @__PURE__ */ React24.createElement("label", { htmlFor: `v-t-${linha.k}` }, "Tipo de animal ", n), /* @__PURE__ */ React24.createElement("select", { id: `v-t-${linha.k}`, value: linha.tipoAnimal, onChange: (e) => onMudar(linha.k, "tipoAnimal", e.target.value) }, /* @__PURE__ */ React24.createElement("option", { value: "" }, "Escolha o tipo"), TIPOS_ANIMAL_VENDA.map((t) => /* @__PURE__ */ React24.createElement("option", { key: t, value: t }, t))))), texto && /* @__PURE__ */ React24.createElement("div", { className: `info${ruim ? " ruim" : ""}` }, texto));
}
function Historico({ dados, crias }) {
  const vendas = useMemo21(() => listarVendas(dados), [dados]);
  const [abertas, setAbertas] = useState22(() => /* @__PURE__ */ new Set());
  const [gerando, setGerando] = useState22("");
  const criasPorId = useMemo21(() => new Map((crias || []).map((c) => [c.id, c])), [crias]);
  const matrizPorId = useMemo21(() => new Map(dados.matrizes.map((m) => [m.id, m])), [dados.matrizes]);
  async function pdf(chave2, rel, arquivo) {
    if (gerando) return;
    setGerando(chave2);
    try {
      await baixarPDF(rel, { paisagem: true, arquivo });
    } catch (e) {
      console.error(e);
    }
    setGerando("");
  }
  const alternar = (id) => setAbertas((s2) => {
    const n = new Set(s2);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    return n;
  });
  if (!vendas.length) return /* @__PURE__ */ React24.createElement("div", { className: "empty" }, "Nenhuma venda registrada ainda.");
  return /* @__PURE__ */ React24.createElement("div", { className: "sheet", "data-testid": "historico-vendas" }, /* @__PURE__ */ React24.createElement("div", { style: { display: "flex", justifyContent: "flex-end", padding: "8px 10px 0" } }, /* @__PURE__ */ React24.createElement("button", { type: "button", className: "btn quiet sm", onClick: () => pdf("todas", relatorioVendasLista({ vendas }), "vendas.pdf"), disabled: !!gerando, "data-testid": "pdf-vendas" }, gerando === "todas" ? /* @__PURE__ */ React24.createElement(Loader215, { size: 15, className: "spin" }) : /* @__PURE__ */ React24.createElement(FileDown9, { size: 15 }), " PDF das vendas")), vendas.map(({ venda, itens: itens2 }) => {
    const aberta = abertas.has(venda.id);
    const Seta = aberta ? ChevronUp : ChevronDown;
    return /* @__PURE__ */ React24.createElement("div", { className: "venda-hist", key: venda.id }, /* @__PURE__ */ React24.createElement("button", { type: "button", onClick: () => alternar(venda.id), "aria-expanded": aberta }, /* @__PURE__ */ React24.createElement("span", { className: "m mut", style: { fontSize: 13 } }, formatarDataBR(venda.data)), /* @__PURE__ */ React24.createElement("span", { style: { display: "flex", flexDirection: "column", lineHeight: 1.25, minWidth: 0 } }, /* @__PURE__ */ React24.createElement("b", { style: { fontWeight: 600, fontSize: 15 } }, venda.comprador || "Sem comprador"), /* @__PURE__ */ React24.createElement("span", { style: { fontSize: 13, color: "var(--mut)" } }, venda.animais || `${venda.qtd || "?"} animais`, venda.pesoTotal ? ` \xB7 ${fmtKg(Number(venda.pesoTotal))}` : "")), /* @__PURE__ */ React24.createElement("span", { style: { display: "flex", alignItems: "center", gap: 6, font: "600 15px var(--mono)" } }, venda.valorTotal ? fmtBRL(Number(venda.valorTotal)) : "\u2014", " ", /* @__PURE__ */ React24.createElement(Seta, { size: 16 }))), aberta && /* @__PURE__ */ React24.createElement("div", { className: "itens" }, itens2.length === 0 ? /* @__PURE__ */ React24.createElement("p", { className: "sub", style: { margin: 0 } }, "Venda antiga, sem a lista de animais.") : itens2.map((i) => /* @__PURE__ */ React24.createElement("div", { className: "item-lin", key: i.id }, /* @__PURE__ */ React24.createElement("div", { className: "t" }, /* @__PURE__ */ React24.createElement("b", null, i.brinco || "sem n\xFAmero"), /* @__PURE__ */ React24.createElement("span", null, i.tipoAnimal)), /* @__PURE__ */ React24.createElement("div", { className: "p" }, fmtKg(Number(i.peso))))), /* @__PURE__ */ React24.createElement("button", { type: "button", className: "btn quiet sm", style: { marginTop: 8 }, onClick: () => pdf(venda.id, relatorioVendaPorPeso({ venda, itens: itens2, criasPorId, matrizPorId }), `venda-${venda.data || venda.id}.pdf`), disabled: !!gerando, "data-testid": `pdf-venda-${venda.id}` }, gerando === venda.id ? /* @__PURE__ */ React24.createElement(Loader215, { size: 15, className: "spin" }) : /* @__PURE__ */ React24.createElement(FileDown9, { size: 15 }), " PDF desta venda"), venda.valorKg ? /* @__PURE__ */ React24.createElement("p", { className: "sub", style: { margin: "8px 0 0" } }, "Valor do kg: ", fmtBRL(Number(venda.valorKg)), venda.frete ? ` \xB7 frete ${fmtBRL(Number(venda.frete))}` : "") : null));
  }));
}
function Vendas({ dados, hoje, crias, preset, onVender, modoTeste }) {
  const [data, setData] = useState22(hoje);
  const [comprador, setComprador] = useState22("");
  const [valorKg, setValorKg] = useState22("");
  const [frete, setFrete] = useState22("");
  const [linhas, setLinhas] = useState22(() => [novaLinha()]);
  const [erros, setErros] = useState22([]);
  const [confirmando, setConfirmando] = useState22(null);
  const [gravando, setGravando] = useState22(false);
  const [erroGravar, setErroGravar] = useState22("");
  const [resultado, setResultado] = useState22("");
  const [travado, setTravado] = useState22(false);
  const timer2 = useRef10(null);
  useEffect10(() => () => clearTimeout(timer2.current), []);
  useEffect10(() => {
    if (!preset || !preset.brincos || !preset.brincos.length) return;
    setLinhas((atuais) => {
      const comConteudo = atuais.filter((l) => l.brinco.trim() || l.peso.trim());
      const ja = new Set(comConteudo.map((l) => l.brinco.trim()));
      const novas = preset.brincos.filter((b) => !ja.has(String(b).trim())).map((b) => {
        const info = infoAnimalVenda(dados, b, hoje, crias);
        return novaLinha({ brinco: String(b).trim(), tipoAnimal: info.achado && !info.jaVendido ? info.tipoSugerido : "" });
      });
      const todas = [...comConteudo, ...novas];
      return todas.length ? todas : [novaLinha()];
    });
    setErros([]);
    setResultado("");
  }, [preset && preset.n]);
  function mudarLinha(k, campo2, valor) {
    setLinhas((ls) => ls.map((l) => {
      if (l.k !== k) return l;
      const nova = { ...l, [campo2]: valor };
      if (campo2 === "tipoAnimal") nova.tipoManual = true;
      if (campo2 === "brinco" && !l.tipoManual) {
        const info = valor.trim() ? infoAnimalVenda(dados, valor, hoje, crias) : null;
        nova.tipoAnimal = info && info.achado && !info.jaVendido ? info.tipoSugerido : "";
      }
      return nova;
    }));
    setErros([]);
    setResultado("");
  }
  function tirarLinha(k) {
    setLinhas((ls) => {
      const r = ls.filter((l) => l.k !== k);
      return r.length ? r : [novaLinha()];
    });
  }
  function adicionarLinha() {
    setLinhas((ls) => [...ls, novaLinha({ auto: true })]);
  }
  function enterNoPeso(k) {
    setLinhas((ls) => {
      const ultima = ls[ls.length - 1];
      if (ultima && ultima.k === k && ultima.peso.trim()) return [...ls, novaLinha({ auto: true })];
      return ls;
    });
  }
  function preencherPesos() {
    setLinhas((ls) => ls.map((l) => {
      if (l.peso.trim() || !l.brinco.trim()) return l;
      const info = infoAnimalVenda(dados, l.brinco, hoje, crias);
      return info.achado && info.pesoUltimo ? { ...l, peso: String(info.pesoUltimo).replace(".", ",") } : l;
    }));
    setErros([]);
  }
  const itensForm = linhas.map((l) => ({ brinco: l.brinco, tipoAnimal: l.tipoAnimal, peso: l.peso }));
  const tot = useMemo21(() => totaisVenda(itensForm, valorKg, frete), [linhas, valorKg, frete]);
  const semPeso = linhas.filter((l) => l.brinco.trim() && !l.peso.trim()).length;
  function conferir() {
    if (travado || gravando) return;
    setResultado("");
    setErroGravar("");
    const form = { data, comprador, valorKg, frete, itens: itensForm };
    const v = validarVenda(dados, form, hoje);
    if (v.erros.length) {
      setErros(v.erros);
      return;
    }
    setErros([]);
    setConfirmando({ form, tot: totaisVenda(v.linhas.map((l) => ({ tipoAnimal: l.tipoAnimal, peso: l.peso })), valorKg, frete), avisos: v.avisos });
  }
  async function confirmar() {
    if (gravando || !confirmando) return;
    setGravando(true);
    setErroGravar("");
    const r = await onVender(confirmando.form);
    setGravando(false);
    if (!r.ok) {
      setErroGravar(r.msg);
      return;
    }
    setConfirmando(null);
    setResultado(r.msg);
    setLinhas([novaLinha()]);
    setComprador("");
    setValorKg("");
    setFrete("");
    setTravado(true);
    clearTimeout(timer2.current);
    timer2.current = setTimeout(() => setTravado(false), 1500);
  }
  return /* @__PURE__ */ React24.createElement("section", { className: "sheet pad" }, /* @__PURE__ */ React24.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Vender por peso"), /* @__PURE__ */ React24.createElement("p", { className: "sub" }, "Informe o comprador e o valor do kg. Embaixo, uma linha para cada animal: o n\xFAmero, o tipo e o peso. Pode vender tamb\xE9m vacas de descarte e vacas velhas. Cada animal vendido sai do rebanho."), /* @__PURE__ */ React24.createElement("div", { className: "grid2" }, /* @__PURE__ */ React24.createElement("div", { className: "fld" }, /* @__PURE__ */ React24.createElement("label", { htmlFor: "venda-data" }, "Data da venda"), /* @__PURE__ */ React24.createElement("input", { id: "venda-data", type: "date", value: data, onChange: (e) => {
    setData(e.target.value);
    setErros([]);
  } })), /* @__PURE__ */ React24.createElement("div", { className: "fld" }, /* @__PURE__ */ React24.createElement("label", { htmlFor: "venda-comprador" }, "Comprador"), /* @__PURE__ */ React24.createElement("input", { id: "venda-comprador", type: "text", autoComplete: "off", value: comprador, onChange: (e) => {
    setComprador(e.target.value);
    setErros([]);
  } })), /* @__PURE__ */ React24.createElement("div", { className: "fld" }, /* @__PURE__ */ React24.createElement("label", { htmlFor: "venda-valor" }, "Valor do kg (R$)"), /* @__PURE__ */ React24.createElement("input", { id: "venda-valor", type: "text", inputMode: "decimal", autoComplete: "off", value: valorKg, onChange: (e) => {
    setValorKg(e.target.value);
    setErros([]);
  }, placeholder: "ex.: 12,50" })), /* @__PURE__ */ React24.createElement("div", { className: "fld" }, /* @__PURE__ */ React24.createElement("label", { htmlFor: "venda-frete" }, "Frete (R$, se houver)"), /* @__PURE__ */ React24.createElement("input", { id: "venda-frete", type: "text", inputMode: "decimal", autoComplete: "off", value: frete, onChange: (e) => setFrete(e.target.value) }))), /* @__PURE__ */ React24.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Animais da venda", /* @__PURE__ */ React24.createElement("small", null, tot.qtd, " com peso")), linhas.map((l, i) => /* @__PURE__ */ React24.createElement(LinhaVenda, { key: l.k, n: i + 1, linha: l, dados, hoje, crias, onMudar: mudarLinha, onTirar: tirarLinha, onEnterPeso: enterNoPeso })), /* @__PURE__ */ React24.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React24.createElement("button", { type: "button", className: "btn quiet", onClick: adicionarLinha }, /* @__PURE__ */ React24.createElement(Plus8, { size: 18 }), " Adicionar animal"), semPeso > 0 && /* @__PURE__ */ React24.createElement("button", { type: "button", className: "btn quiet", onClick: preencherPesos }, /* @__PURE__ */ React24.createElement(Scale2, { size: 18 }), " Usar o \xFAltimo peso dos ", semPeso, " sem peso")), /* @__PURE__ */ React24.createElement("div", { className: "totais", "data-testid": "totais-venda" }, /* @__PURE__ */ React24.createElement("div", { className: "grande" }, tot.valor > 0 ? fmtBRL(tot.valor) : "R$ \u2014"), /* @__PURE__ */ React24.createElement("div", { style: { fontSize: 14.5, lineHeight: 1.5 } }, /* @__PURE__ */ React24.createElement("b", null, tot.qtd), " animal(is) \xB7 ", /* @__PURE__ */ React24.createElement("b", null, fmtKg(tot.kg)), tot.qtd ? ` (m\xE9dia ${fmtKg(tot.kgMedio)})` : "", tot.frete > 0 && /* @__PURE__ */ React24.createElement(React24.Fragment, null, " \xB7 frete ", fmtBRL(tot.frete), " \xB7 l\xEDquido ", /* @__PURE__ */ React24.createElement("b", null, fmtBRL(tot.liquido)))), tot.porTipo.length > 0 && /* @__PURE__ */ React24.createElement("div", { style: { fontSize: 13.5, color: "var(--mut)", marginTop: 4 } }, tot.porTipo.map((t) => `${t.qtd} ${t.tipo} (${fmtKg(t.kg)})`).join(" \xB7 "))), erros.length > 0 && /* @__PURE__ */ React24.createElement(Aviso, null, "Falta ajustar:", /* @__PURE__ */ React24.createElement("ul", { style: { margin: "6px 0 0", paddingLeft: 18 } }, erros.map((t, i) => /* @__PURE__ */ React24.createElement("li", { key: i }, t)))), resultado && /* @__PURE__ */ React24.createElement(Aviso, { tipo: "ok" }, resultado, modoTeste ? " (modo teste: s\xF3 na tela, nada foi para a planilha)" : ""), /* @__PURE__ */ React24.createElement("button", { className: "btn wide", onClick: conferir, disabled: travado || gravando }, /* @__PURE__ */ React24.createElement(ShoppingCart3, { size: 18 }), " Conferir e vender"), /* @__PURE__ */ React24.createElement("h3", { className: "h2", style: { fontSize: 18, marginTop: 28 } }, "Vendas anteriores"), /* @__PURE__ */ React24.createElement(Historico, { dados, crias }), confirmando && /* @__PURE__ */ React24.createElement(Modal, { titulo: "Confirmar a venda", onClose: () => {
    if (!gravando) {
      setConfirmando(null);
      setErroGravar("");
    }
  } }, /* @__PURE__ */ React24.createElement("div", { "data-testid": "confirmar-venda" }, /* @__PURE__ */ React24.createElement("p", { style: { margin: "0 0 6px", fontSize: 15.5, lineHeight: 1.5 } }, /* @__PURE__ */ React24.createElement("b", null, confirmando.tot.qtd), " animal(is) para ", /* @__PURE__ */ React24.createElement("b", null, confirmando.form.comprador.trim()), " em ", formatarDataBR(confirmando.form.data), "."), /* @__PURE__ */ React24.createElement("div", { className: "totais", style: { marginTop: 6 } }, /* @__PURE__ */ React24.createElement("div", { className: "grande" }, fmtBRL(confirmando.tot.valor)), /* @__PURE__ */ React24.createElement("div", { style: { fontSize: 14.5, lineHeight: 1.5 } }, fmtKg(confirmando.tot.kg), " (m\xE9dia ", fmtKg(confirmando.tot.kgMedio), ") a ", fmtBRL(numPeso(confirmando.form.valorKg)), " o kg", confirmando.tot.frete > 0 && /* @__PURE__ */ React24.createElement(React24.Fragment, null, " \xB7 frete ", fmtBRL(confirmando.tot.frete), " \xB7 l\xEDquido ", fmtBRL(confirmando.tot.liquido))), /* @__PURE__ */ React24.createElement("div", { style: { fontSize: 13.5, color: "var(--mut)", marginTop: 4 } }, confirmando.tot.porTipo.map((t) => `${t.qtd} ${t.tipo}`).join(" \xB7 "))), confirmando.avisos.length > 0 && /* @__PURE__ */ React24.createElement(Aviso, { tipo: "info" }, /* @__PURE__ */ React24.createElement("ul", { style: { margin: 0, paddingLeft: 18 } }, confirmando.avisos.map((t, i) => /* @__PURE__ */ React24.createElement("li", { key: i }, t)))), /* @__PURE__ */ React24.createElement("p", { className: "sub" }, "Os animais com n\xFAmero cadastrado saem do rebanho ao confirmar."), erroGravar && /* @__PURE__ */ React24.createElement(Aviso, null, erroGravar), /* @__PURE__ */ React24.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React24.createElement("button", { className: "btn", onClick: confirmar, disabled: gravando }, gravando ? /* @__PURE__ */ React24.createElement(Loader215, { size: 18, className: "spin" }) : /* @__PURE__ */ React24.createElement(ShoppingCart3, { size: 18 }), " ", gravando ? "Gravando..." : "Confirmar venda"), /* @__PURE__ */ React24.createElement("button", { className: "btn quiet", onClick: () => {
    setConfirmando(null);
    setErroGravar("");
  }, disabled: gravando }, "Voltar")))));
}

// src/telas/CriasNovilhas.jsx
import React25, { useMemo as useMemo22, useState as useState23 } from "react";
import { ShoppingCart as ShoppingCart4, FileDown as FileDown10, Loader2 as Loader216 } from "lucide-react";
var ROTULO_DESTINO = { "A definir": "A definir", Matriz: "Virar matriz", Venda: "Para venda" };
var FILTROS = [["aptas", "Aptas"], ["todas", "Todas"], ["A definir", "A definir"], ["Matriz", "Matriz"], ["Venda", "Venda"]];
function FichaNovilha({ n, cfg, onDestino, onVender, onFechar }) {
  const hist = [...n.pontos].reverse();
  const status = n.pesoAtual === null ? "sem pesagem" : n.apta ? `apta (${fmtNum(cfg.pesoMatriz, 0)} kg ou mais)` : `faltam ${fmtNum(n.faltam, 1)} kg${n.diasParaApta ? ` \xB7 ~${n.diasParaApta} dias` : ""}`;
  return /* @__PURE__ */ React25.createElement(Modal, { titulo: `Novilha ${n.brinco}`, onClose: onFechar, rotulo: `Novilha ${n.brinco}` }, /* @__PURE__ */ React25.createElement(Lead, { rotulo: "Nascimento", valor: n.nascData ? `${formatarDataBR(n.nascData)} \xB7 ${fmtIdade(n.idadeDias)}` : "\u2014" }), /* @__PURE__ */ React25.createElement(Lead, { rotulo: "\xDAltimo peso", valor: n.pesoAtual === null ? "sem pesagem" : `${fmtKg(n.pesoAtual)} em ${formatarDataBR(n.pesoData)}` }), /* @__PURE__ */ React25.createElement(Lead, { rotulo: "Ganho recente", valor: fmtGmd(n.gmd) }), /* @__PURE__ */ React25.createElement(Lead, { rotulo: "Para virar matriz", valor: status, cor: n.apta ? "var(--green)" : void 0 }), /* @__PURE__ */ React25.createElement(Lead, { rotulo: "Destino", valor: ROTULO_DESTINO[n.destino] || n.destino }), /* @__PURE__ */ React25.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Pesagens", /* @__PURE__ */ React25.createElement("small", null, n.pontos.length, " registro(s)")), hist.length === 0 ? /* @__PURE__ */ React25.createElement("p", { className: "sub" }, "Nenhuma pesagem ainda.") : /* @__PURE__ */ React25.createElement("ul", { className: "hist", "data-testid": "pesagens-novilha" }, hist.map((p) => /* @__PURE__ */ React25.createElement("li", { key: p.id }, /* @__PURE__ */ React25.createElement("span", null, fmtKg(p.peso), p.fonte !== "Pesagem" ? ` \xB7 ${p.fonte.toLowerCase()}` : ""), /* @__PURE__ */ React25.createElement("span", null, formatarDataBR(p.data))))), /* @__PURE__ */ React25.createElement("div", { className: "rapido", style: { marginTop: 14 } }, /* @__PURE__ */ React25.createElement("div", { className: "lbl", style: { font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 8 } }, "Destino desta novilha"), /* @__PURE__ */ React25.createElement("div", { className: "seg", role: "group", "aria-label": "Destino da novilha" }, DESTINOS_NOVILHA.map((d) => /* @__PURE__ */ React25.createElement("button", { key: d, type: "button", "aria-pressed": n.destino === d, onClick: () => onDestino([n], d) }, ROTULO_DESTINO[d])))), /* @__PURE__ */ React25.createElement("button", { className: "btn wide", onClick: () => onVender([n.brinco]) }, /* @__PURE__ */ React25.createElement(ShoppingCart4, { size: 18 }), " Vender esta novilha"));
}
function Novilhas({ dados, hoje, onSalvarMatriz, onVender }) {
  const cfg = useMemo22(() => configCompleta(dados.config), [dados.config]);
  const lista5 = useMemo22(() => listarNovilhas(dados, dados.config, hoje), [dados, hoje]);
  const [filtro, setFiltro] = useState23("todas");
  const [marcadas, setMarcadas] = useState23(() => /* @__PURE__ */ new Set());
  const [aberta, setAberta] = useState23(null);
  const [msg, setMsg] = useState23("");
  const [gerando, setGerando] = useState23(false);
  const aptas = lista5.filter((n) => n.apta);
  const pesadas = lista5.filter((n) => n.pesoAtual !== null);
  const pesoMedio = pesadas.length ? pesadas.reduce((s2, n) => s2 + n.pesoAtual, 0) / pesadas.length : null;
  const semPeso = lista5.length - pesadas.length;
  const mostradas = lista5.filter((n) => filtro === "todas" ? true : filtro === "aptas" ? n.apta : n.destino === filtro);
  const escolhidas = lista5.filter((n) => marcadas.has(n.matriz.id));
  const marc = totaisPeso(escolhidas);
  async function gerarPDF() {
    if (gerando) return;
    setGerando(true);
    try {
      await baixarPDF(relatorioNovilhasLista({ mostradas, escolhidas, cfg, filtroRotulo: (FILTROS.find((f) => f[0] === filtro) || [])[1], rotuloDestino: ROTULO_DESTINO, hoje }), { paisagem: true, arquivo: `novilhas-${hoje}.pdf` });
    } catch (e) {
      console.error(e);
      setMsg("N\xE3o consegui gerar o PDF agora. Abra o app uma vez com internet e tente de novo.");
    }
    setGerando(false);
  }
  const fichaAberta = aberta ? lista5.find((n) => n.matriz.id === aberta) || null : null;
  function alternar(id) {
    setMarcadas((s2) => {
      const x = new Set(s2);
      if (x.has(id)) x.delete(id);
      else x.add(id);
      return x;
    });
  }
  function marcarAptas() {
    setMarcadas(new Set(aptas.map((n) => n.matriz.id)));
  }
  function destinoPara(novilhas, destino) {
    const mudar = novilhas.filter((n) => n.destino !== destino);
    mudar.forEach((n) => onSalvarMatriz(definirDestinoNovilha(n.matriz, destino)));
    setMsg(mudar.length ? `${mudar.length} novilha(s) com destino "${ROTULO_DESTINO[destino]}": ${mudar.map((n) => n.brinco).join(", ")}.` : `Todas j\xE1 estavam com o destino "${ROTULO_DESTINO[destino]}".`);
    setMarcadas(/* @__PURE__ */ new Set());
  }
  function venderNovilhas(brincos) {
    setAberta(null);
    onVender(brincos.filter(Boolean));
  }
  return /* @__PURE__ */ React25.createElement("section", { className: "sheet pad" }, /* @__PURE__ */ React25.createElement("h2", { className: "h2", style: { marginTop: 0 } }, "Novilhas"), /* @__PURE__ */ React25.createElement("p", { className: "sub" }, "F\xEAmeas desmamadas em recria. A partir de ", fmtNum(cfg.pesoMatriz, 0), " kg a novilha est\xE1 apta a virar matriz. Voc\xEA decide o destino de cada uma. (Para mudar o peso de corte, use a aba Para vender.)"), /* @__PURE__ */ React25.createElement(Kpis, { itens: [
    { rotulo: "Novilhas no lote", valor: lista5.length, sub: `${semPeso} sem pesagem` },
    { rotulo: `Aptas (${fmtNum(cfg.pesoMatriz, 0)} kg ou mais)`, valor: aptas.length, cor: aptas.length ? "var(--green)" : void 0 },
    { rotulo: "Peso m\xE9dio", valor: pesoMedio === null ? "\u2014" : fmtKg(pesoMedio), pequeno: true },
    { rotulo: "Destino", valor: `${lista5.filter((n) => n.destino === "Matriz").length} matriz`, pequeno: true, sub: `${lista5.filter((n) => n.destino === "Venda").length} venda \xB7 ${lista5.filter((n) => n.destino === "A definir").length} a definir` }
  ] }), lista5.length === 0 && /* @__PURE__ */ React25.createElement(Aviso, { tipo: "info" }, "Ainda n\xE3o h\xE1 novilhas no lote. Elas entram aqui quando uma f\xEAmea \xE9 desmamada (aba Pesar, modo Desmama)."), lista5.length > 0 && /* @__PURE__ */ React25.createElement(React25.Fragment, null, /* @__PURE__ */ React25.createElement("div", { className: "seg", style: { margin: "16px 0 10px", flexWrap: "wrap" }, role: "group", "aria-label": "Quais novilhas mostrar" }, FILTROS.map(([id, rot]) => /* @__PURE__ */ React25.createElement("button", { key: id, type: "button", "aria-pressed": filtro === id, onClick: () => setFiltro(id), style: { minWidth: 86 } }, rot, " ", id === "aptas" ? aptas.length : id === "todas" ? lista5.length : lista5.filter((n) => n.destino === id).length))), escolhidas.length > 0 && /* @__PURE__ */ React25.createElement("div", { className: "sel-resumo", "data-testid": "novilhas-resumo", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React25.createElement("span", { className: "gr" }, /* @__PURE__ */ React25.createElement("small", null, "Marcadas"), /* @__PURE__ */ React25.createElement("b", { "data-testid": "novilhas-qtd" }, marc.n)), /* @__PURE__ */ React25.createElement("span", { className: "gr" }, /* @__PURE__ */ React25.createElement("small", null, "Peso total"), /* @__PURE__ */ React25.createElement("b", { "data-testid": "novilhas-kg" }, fmtKg(marc.kg))), /* @__PURE__ */ React25.createElement("span", { className: "gr" }, /* @__PURE__ */ React25.createElement("small", null, "Peso m\xE9dio"), /* @__PURE__ */ React25.createElement("b", null, marc.media === null ? "\u2014" : fmtKg(marc.media))), marc.semPeso > 0 && /* @__PURE__ */ React25.createElement("span", { className: "meta" }, marc.semPeso, " sem peso fora da soma.")), /* @__PURE__ */ React25.createElement("div", { className: "sheet", style: { boxShadow: "none", borderRadius: 8 } }, /* @__PURE__ */ React25.createElement("div", { className: "bar-sum" }, /* @__PURE__ */ React25.createElement("span", null, mostradas.length, " novilha(s)"), /* @__PURE__ */ React25.createElement("span", null, escolhidas.length, " marcada(s)", escolhidas.length ? ` \xB7 ${fmtKg(marc.kg)}` : "")), mostradas.length === 0 && /* @__PURE__ */ React25.createElement("div", { className: "empty" }, "Nenhuma novilha neste filtro."), mostradas.map((n) => {
    const status = n.pesoAtual === null ? "sem pesagem" : n.apta ? "apta para matriz" : `faltam ${fmtNum(n.faltam, 1)} kg${n.diasParaApta ? ` \xB7 ~${n.diasParaApta} dias` : ""}`;
    return /* @__PURE__ */ React25.createElement("div", { className: "sel-row cols-nov", key: n.matriz.id }, /* @__PURE__ */ React25.createElement("input", { type: "checkbox", className: "chk", checked: marcadas.has(n.matriz.id), onChange: () => alternar(n.matriz.id), "aria-label": `Marcar a novilha ${n.brinco}` }), /* @__PURE__ */ React25.createElement(
      "button",
      {
        type: "button",
        onClick: () => setAberta(n.matriz.id),
        "aria-label": `Abrir a novilha ${n.brinco}`,
        style: { background: "transparent", border: "none", textAlign: "left", font: "600 17px var(--mono)", minHeight: 48, padding: 0, color: "inherit" }
      },
      n.brinco
    ), /* @__PURE__ */ React25.createElement("span", { style: { display: "flex", flexDirection: "column", lineHeight: 1.25, minWidth: 0 } }, /* @__PURE__ */ React25.createElement("b", { style: { fontWeight: 600, fontSize: 15 } }, fmtIdade(n.idadeDias)), /* @__PURE__ */ React25.createElement("span", { style: { color: n.apta ? "var(--green)" : "var(--mut)" } }, ROTULO_DESTINO[n.destino] || n.destino, " \xB7 ", status)), /* @__PURE__ */ React25.createElement("span", { className: "r", style: { textAlign: "right", font: "600 15px var(--mono)" } }, n.pesoAtual === null ? "\u2014" : fmtKg(n.pesoAtual)), /* @__PURE__ */ React25.createElement("span", { className: "hide-s" }, /* @__PURE__ */ React25.createElement("span", { className: `pill ${n.apta ? "pronto" : n.pesoAtual === null ? "fora" : "falta"}` }, n.apta ? "apta" : n.pesoAtual === null ? "sem peso" : "em ganho")), /* @__PURE__ */ React25.createElement("span", { className: "hide-s m mut" }, fmtGmd(n.gmd)));
  })), /* @__PURE__ */ React25.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 } }, /* @__PURE__ */ React25.createElement("button", { type: "button", className: "btn quiet sm", onClick: marcarAptas, disabled: !aptas.length }, "Marcar as aptas"), /* @__PURE__ */ React25.createElement("button", { type: "button", className: "btn quiet sm", onClick: () => setMarcadas(/* @__PURE__ */ new Set()), disabled: !marcadas.size }, "Limpar"), /* @__PURE__ */ React25.createElement("button", { type: "button", className: "btn quiet sm", onClick: gerarPDF, disabled: gerando || !mostradas.length, "data-testid": "pdf-novilhas" }, gerando ? /* @__PURE__ */ React25.createElement(Loader216, { size: 16, className: "spin" }) : /* @__PURE__ */ React25.createElement(FileDown10, { size: 16 }), " PDF", escolhidas.length ? " (com as marcadas)" : "")), /* @__PURE__ */ React25.createElement("div", { className: "rapido", style: { marginTop: 12 } }, /* @__PURE__ */ React25.createElement("div", { className: "lbl", style: { font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 8 } }, "Destino das ", escolhidas.length, " marcada(s)"), /* @__PURE__ */ React25.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, DESTINOS_NOVILHA.map((d) => /* @__PURE__ */ React25.createElement("button", { key: d, type: "button", className: "btn quiet", disabled: !escolhidas.length, onClick: () => destinoPara(escolhidas, d) }, ROTULO_DESTINO[d])), /* @__PURE__ */ React25.createElement("button", { type: "button", className: "btn", disabled: !escolhidas.length, onClick: () => venderNovilhas(escolhidas.map((n) => n.brinco)) }, /* @__PURE__ */ React25.createElement(ShoppingCart4, { size: 18 }), " Vender marcadas")))), msg && /* @__PURE__ */ React25.createElement(Aviso, { tipo: "ok", onClose: () => setMsg("") }, msg), fichaAberta && /* @__PURE__ */ React25.createElement(FichaNovilha, { n: fichaAberta, cfg, onDestino: destinoPara, onVender: venderNovilhas, onFechar: () => setAberta(null) }));
}

// src/telas/NascimentosAno.jsx
import React26, { useMemo as useMemo23, useState as useState24 } from "react";
import { FileDown as FileDown11, Loader2 as Loader217 } from "lucide-react";
var LETRAS = "JFMAMJJASOND";
function NascimentosAno({ dados, hoje }) {
  const { ix } = useFicha();
  const anos = useMemo23(() => [...new Set(dados.eventos.filter((e) => e.tipo === "nascimento").map((e) => (e.data || "").slice(0, 4)).filter(Boolean))].sort().reverse(), [dados.eventos]);
  const [ano, setAno] = useState24(() => anos.includes(String(hoje).slice(0, 4)) ? String(hoje).slice(0, 4) : anos[0] || "");
  const [falta, setFalta] = useState24(false);
  const [gerando, setGerando] = useState24(false);
  const doAno = useMemo23(() => dados.eventos.filter((e) => e.tipo === "nascimento" && (e.data || "").startsWith(ano)).sort((a, b) => b.data.localeCompare(a.data)), [dados.eventos, ano]);
  const faltando = (e) => !e.sexo || !e.matrizId && !(situacaoHistorica(e) || {}).maeFora || !String(e.brincoBezerro ?? "").trim();
  const M = doAno.filter((e) => e.sexo === "Macho").length;
  const F = doAno.filter((e) => e.sexo === "F\xEAmea").length;
  const nat = doAno.filter((e) => e.resultadoParto === "Natimorto").length;
  const vivos = ix ? doAno.map((e) => ix.criaPorId.get(e.id)).filter((c) => c && c.situacao !== "vendido" && c.situacao !== "morto").length : 0;
  const porMes = Array.from({ length: 12 }, (_, i) => doAno.filter((e) => Number(e.data.slice(5, 7)) === i + 1).length);
  const mx = Math.max(1, ...porMes);
  const pct4 = (n) => doAno.length ? `${Math.round(n / doAno.length * 100)}%` : "";
  const lista5 = (falta ? doAno.filter(faltando) : doAno).map((e) => ix && ix.criaPorId.get(e.id) ? chaveDaCria(ix.criaPorId.get(e.id)) : null).filter(Boolean);
  const nFalta = doAno.filter(faltando).length;
  async function gerarPDF() {
    if (gerando || !ix) return;
    setGerando(true);
    try {
      const crias = (falta ? doAno.filter(faltando) : doAno).map((e) => ix.criaPorId.get(e.id)).filter(Boolean);
      await baixarPDF(relatorioCrias2(crias, { titulo: `Nascimentos de ${ano}`, subtitulo: `Fazenda Ibira\xE7u \xB7 ${formatarDataBR(hoje)}${falta ? " \xB7 s\xF3 com dado faltando" : ""} \xB7 ${M} machos, ${F} f\xEAmeas, ${nat} natimorto(s)`, secaoTitulo: `Crias nascidas em ${ano}` }), { paisagem: true, arquivo: `nascimentos-${ano}.pdf` });
    } catch (e) {
      console.error(e);
    }
    setGerando(false);
  }
  return /* @__PURE__ */ React26.createElement("div", { "data-testid": "nascimentos-ano" }, /* @__PURE__ */ React26.createElement("div", { className: "fx-chips" }, anos.map((a) => /* @__PURE__ */ React26.createElement("button", { key: a, className: `fx-cp${ano === a ? " on" : ""}`, "aria-pressed": ano === a, onClick: () => setAno(a) }, a))), /* @__PURE__ */ React26.createElement("div", { className: "fx-resumo" }, /* @__PURE__ */ React26.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React26.createElement("small", null, "Nascimentos ", ano), /* @__PURE__ */ React26.createElement("b", null, doAno.length)), /* @__PURE__ */ React26.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React26.createElement("small", null, "Machos"), /* @__PURE__ */ React26.createElement("b", null, M), /* @__PURE__ */ React26.createElement("i", null, pct4(M))), /* @__PURE__ */ React26.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React26.createElement("small", null, "F\xEAmeas"), /* @__PURE__ */ React26.createElement("b", null, F), /* @__PURE__ */ React26.createElement("i", null, pct4(F))), /* @__PURE__ */ React26.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React26.createElement("small", null, "Natimortos"), /* @__PURE__ */ React26.createElement("b", null, nat)), /* @__PURE__ */ React26.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React26.createElement("small", null, "Ainda na fazenda"), /* @__PURE__ */ React26.createElement("b", null, vivos))), /* @__PURE__ */ React26.createElement("section", { className: "fx-card", style: { marginBottom: 12 } }, /* @__PURE__ */ React26.createElement("h3", null, "Nascimentos por m\xEAs"), /* @__PURE__ */ React26.createElement("div", { className: "fx-meses" }, porMes.map((n, i) => /* @__PURE__ */ React26.createElement("div", { key: i }, /* @__PURE__ */ React26.createElement("span", null, n || ""), /* @__PURE__ */ React26.createElement("div", { style: { height: Math.max(3, n / mx * 62), background: n ? "var(--amber)" : "var(--line2)" } }), /* @__PURE__ */ React26.createElement("small", null, LETRAS[i]))))), /* @__PURE__ */ React26.createElement("div", { className: "fx-chips" }, /* @__PURE__ */ React26.createElement("button", { className: `fx-cp${!falta ? " on" : ""}`, onClick: () => setFalta(false) }, "Todos", /* @__PURE__ */ React26.createElement("b", null, doAno.length)), /* @__PURE__ */ React26.createElement("button", { className: `fx-cp${falta ? " on" : ""}`, onClick: () => setFalta(true) }, "Faltando dados", /* @__PURE__ */ React26.createElement("b", null, nFalta)), /* @__PURE__ */ React26.createElement("button", { className: "btn quiet sm", style: { marginLeft: "auto" }, onClick: gerarPDF, disabled: gerando || !doAno.length, "data-testid": "pdf-nascimentos" }, gerando ? /* @__PURE__ */ React26.createElement(Loader217, { size: 15, className: "spin" }) : /* @__PURE__ */ React26.createElement(FileDown11, { size: 15 }), " PDF com peso")), /* @__PURE__ */ React26.createElement(ListaAnimais, { chaves: lista5, semPdf: true, titulo: `Nascimentos ${ano}`, hoje, vazio: falta ? "Nenhum nascimento com dado faltando." : "Nenhum nascimento neste ano." }));
}

// src/telas/Crias.jsx
function Crias({
  dados,
  hoje,
  ownerMode,
  modoTeste,
  onLancar,
  onGravarLote,
  onVender,
  onSalvarMatriz,
  onSalvarConfig,
  onRegistrarMorte,
  onEditarNascimento,
  onEditarMorte,
  onAnularMorte,
  onCorrigirPesagem
}) {
  const [aba, setAba] = useState25("nascimentos");
  const [vendaPreset, setVendaPreset] = useState25(null);
  const [vendasAberta, setVendasAberta] = useState25(false);
  const crias = useMemo24(() => listarCrias(dados, hoje), [dados, hoje]);
  const abas = [
    { id: "nascimentos", label: "Nascimentos" },
    { id: "lista", label: "Crias" },
    { id: "pesar", label: "Pesar" },
    ...ownerMode ? [{ id: "vender", label: "Para vender" }, { id: "novilhas", label: "Novilhas" }, { id: "vendas", label: "Vendas" }] : []
  ];
  useEffect11(() => {
    if (!abas.some((a) => a.id === aba)) setAba("nascimentos");
    if (!ownerMode) setVendasAberta(false);
  }, [ownerMode]);
  function irParaVenda(brincos) {
    setVendaPreset({ brincos, n: Date.now() });
    setVendasAberta(true);
    setAba("vendas");
  }
  function mudarAba(id) {
    if (id === "vendas") setVendasAberta(true);
    setAba(id);
  }
  return /* @__PURE__ */ React27.createElement("div", { className: "wrap" }, /* @__PURE__ */ React27.createElement("div", { className: "head" }, /* @__PURE__ */ React27.createElement("div", null, /* @__PURE__ */ React27.createElement("small", null, "Nascimentos e crias"), /* @__PURE__ */ React27.createElement("h1", null, "Nascimentos"))), /* @__PURE__ */ React27.createElement(IndexTabs, { tabs: abas, value: aba, onChange: mudarAba, rotulo: "Nascimentos" }), /* @__PURE__ */ React27.createElement("p", { className: "sub", style: { marginTop: -4 } }, "O lan\xE7amento do parto continua em Lan\xE7ar."), aba === "nascimentos" && /* @__PURE__ */ React27.createElement(NascimentosAno, { dados, hoje }), aba === "lista" && /* @__PURE__ */ React27.createElement(
    ListaCrias,
    {
      crias,
      dados,
      hoje,
      ownerMode,
      modoTeste,
      onLancar,
      onVender: irParaVenda,
      onSalvarMatriz,
      onRegistrarMorte,
      onEditarNascimento,
      onEditarMorte,
      onAnularMorte
    }
  ), aba === "pesar" && /* @__PURE__ */ React27.createElement(Pesar, { dados, hoje, crias, ownerMode, modoTeste, onGravarLote, onCorrigirPesagem }), aba === "vender" && ownerMode && /* @__PURE__ */ React27.createElement(ParaVender, { crias, dados, hoje, onSalvarConfig, onVender: irParaVenda, modoTeste }), aba === "novilhas" && ownerMode && /* @__PURE__ */ React27.createElement(Novilhas, { dados, hoje, onSalvarMatriz, onVender: irParaVenda }), ownerMode && vendasAberta && /* @__PURE__ */ React27.createElement("div", { hidden: aba !== "vendas" }, /* @__PURE__ */ React27.createElement(Vendas, { dados, hoje, crias, preset: vendaPreset, onVender, modoTeste })));
}

// src/telas/Rebanho.jsx
import React29, { useEffect as useEffect12, useMemo as useMemo25, useState as useState27 } from "react";
import { Search as Search9, Lock as Lock2, Save as Save14, Plus as Plus10 } from "lucide-react";

// src/telas/Touros.jsx
import React28, { useState as useState26 } from "react";
import { Plus as Plus9, Save as Save13 } from "lucide-react";
var CAMPOS_SEMEN = [
  ["fornecedor", "Central / fornecedor"],
  ["codigoCentral", "C\xF3digo do touro na central"],
  ["partida", "Partida (lote da palheta)"],
  ["tipoSemen", "Tipo de s\xEAmen", TIPOS_SEMEN],
  ["doses", "Doses compradas", "num"],
  ["ajusteDoses", "Ajuste de doses (perdidas: use negativo)", "num"],
  ["dataCompra", "Data da compra", "date"],
  ["custoDose", "Custo por dose (R$)", "num", true],
  ["notaFiscal", "Nota fiscal", "txt", true],
  ["botijao", "Botij\xE3o"],
  ["caneca", "Caneca"],
  ["facilidadeParto", "Bom para novilha (parto f\xE1cil)?", ["Sim", "N\xE3o", "N\xE3o sei"]],
  ["registro", "Registro geneal\xF3gico (RGD)"],
  ["deps", "DEPs / avalia\xE7\xE3o gen\xE9tica (resumo ou link do cat\xE1logo)"]
];
var CAMPOS_VIVO = [
  ["brinco", "Brinco / n\xFAmero"],
  ["dataNascimento", "Data de nascimento", "date"],
  ["origem", "Origem", ORIGENS_TOURO],
  ["vendedor", "Comprado de"],
  ["dataCompra", "Data da compra", "date"],
  ["valorCompra", "Valor da compra (R$)", "num", true],
  ["registro", "Registro geneal\xF3gico (RGD)"],
  ["pai", "Pai"],
  ["mae", "M\xE3e"],
  ["lote", "Lote / pasto onde est\xE1"],
  ["pesoAtual", "Peso (kg)", "num"],
  ["andrologicoData", "Exame androl\xF3gico: data", "date"],
  ["andrologicoResultado", "Resultado do exame", ["Apto", "Apto com restri\xE7\xE3o", "Inapto"]],
  ["circEscrotal", "Circunfer\xEAncia escrotal (cm)", "num"],
  ["andrologicoVet", "Veterin\xE1rio do exame"]
];
function FormTouro({ inicial: inicial2, onSalvar, onFechar }) {
  const [f, setF] = useState26(() => ({ tipo: "", situacao: "Ativo", ...inicial2 || {} }));
  const [erro, setErro] = useState26("");
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const campos = f.tipo === "S\xEAmen" ? CAMPOS_SEMEN : f.tipo === "Touro vivo" ? CAMPOS_VIVO : [];
  function salvar2() {
    const e = validarTouro(f);
    if (e.length) {
      setErro(e.join(" "));
      return;
    }
    onSalvar(prepararTouro(f, inicial2 && inicial2.id ? inicial2 : null));
  }
  return /* @__PURE__ */ React28.createElement(Modal, { titulo: inicial2 && inicial2.id ? `Alterar ${inicial2.nome}` : "Cadastrar touro ou s\xEAmen", onClose: onFechar }, /* @__PURE__ */ React28.createElement("div", { "data-testid": "form-touro" }, /* @__PURE__ */ React28.createElement(Rotulo, null, "\xC9 s\xEAmen ou touro vivo?"), /* @__PURE__ */ React28.createElement("div", { className: "seg", style: { marginBottom: 12 } }, TIPOS_TOURO.map((t) => /* @__PURE__ */ React28.createElement("button", { key: t, type: "button", "aria-pressed": f.tipo === t, onClick: () => set("tipo", t) }, t))), /* @__PURE__ */ React28.createElement("div", { className: "grid2" }, /* @__PURE__ */ React28.createElement("div", { className: "fld" }, /* @__PURE__ */ React28.createElement("label", { htmlFor: "tr-nome" }, "Nome *"), /* @__PURE__ */ React28.createElement("input", { id: "tr-nome", value: f.nome || "", onChange: (e) => set("nome", e.target.value) })), /* @__PURE__ */ React28.createElement("div", { className: "fld" }, /* @__PURE__ */ React28.createElement("label", { htmlFor: "tr-raca" }, "Ra\xE7a"), /* @__PURE__ */ React28.createElement("input", { id: "tr-raca", value: f.raca || "", onChange: (e) => set("raca", e.target.value) })), campos.map(([k, rot, tipo]) => /* @__PURE__ */ React28.createElement("div", { className: "fld", key: k }, /* @__PURE__ */ React28.createElement("label", { htmlFor: `tr-${k}` }, rot), Array.isArray(tipo) ? /* @__PURE__ */ React28.createElement("select", { id: `tr-${k}`, value: f[k] || "", onChange: (e) => set(k, e.target.value) }, /* @__PURE__ */ React28.createElement("option", { value: "" }, "\u2014"), tipo.map((o) => /* @__PURE__ */ React28.createElement("option", { key: o }, o))) : /* @__PURE__ */ React28.createElement("input", { id: `tr-${k}`, type: tipo === "date" ? "date" : "text", inputMode: tipo === "num" ? "decimal" : void 0, value: f[k] ?? "", onChange: (e) => set(k, e.target.value) }))), f.tipo && /* @__PURE__ */ React28.createElement("div", { className: "fld" }, /* @__PURE__ */ React28.createElement("label", { htmlFor: "tr-sit" }, "Situa\xE7\xE3o"), /* @__PURE__ */ React28.createElement("select", { id: "tr-sit", value: f.situacao || "Ativo", onChange: (e) => set("situacao", e.target.value) }, /* @__PURE__ */ React28.createElement("option", null, "Ativo"), /* @__PURE__ */ React28.createElement("option", null, "Inativo"))), f.situacao === "Inativo" && /* @__PURE__ */ React28.createElement(React28.Fragment, null, /* @__PURE__ */ React28.createElement("div", { className: "fld" }, /* @__PURE__ */ React28.createElement("label", { htmlFor: "tr-saida" }, "Data da sa\xEDda"), /* @__PURE__ */ React28.createElement("input", { id: "tr-saida", type: "date", value: f.dataSaida || "", onChange: (e) => set("dataSaida", e.target.value) })), /* @__PURE__ */ React28.createElement("div", { className: "fld" }, /* @__PURE__ */ React28.createElement("label", { htmlFor: "tr-mot" }, "Motivo da sa\xEDda"), /* @__PURE__ */ React28.createElement("input", { id: "tr-mot", value: f.motivoSaida || "", onChange: (e) => set("motivoSaida", e.target.value) })))), /* @__PURE__ */ React28.createElement("div", { className: "fld" }, /* @__PURE__ */ React28.createElement("label", { htmlFor: "tr-obs" }, "Observa\xE7\xF5es"), /* @__PURE__ */ React28.createElement("input", { id: "tr-obs", value: f.observacoes || "", onChange: (e) => set("observacoes", e.target.value) })), erro && /* @__PURE__ */ React28.createElement(Aviso, null, erro), /* @__PURE__ */ React28.createElement("button", { className: "btn wide", onClick: salvar2 }, /* @__PURE__ */ React28.createElement(Save13, { size: 18 }), " Salvar")));
}
function Ficha2({ t, dados, ownerMode, onAlterar, onFechar }) {
  const hoje = todayISO();
  const e = estoqueSemen(t, dados.eventos);
  const filhos = dados.eventos.filter((x) => x.tipo === "iatf" && x.touroId === t.id).length;
  const campos = (t.tipo === "Touro vivo" ? CAMPOS_VIVO : CAMPOS_SEMEN).filter(([, , , dinheiro]) => ownerMode || !dinheiro);
  return /* @__PURE__ */ React28.createElement(Modal, { titulo: t.nome, onClose: onFechar }, /* @__PURE__ */ React28.createElement(Lead, { rotulo: "Tipo", valor: t.tipo || "n\xE3o informado" }), /* @__PURE__ */ React28.createElement(Lead, { rotulo: "Ra\xE7a", valor: t.raca || "\u2014" }), /* @__PURE__ */ React28.createElement(Lead, { rotulo: "Situa\xE7\xE3o", valor: t.situacao || "Ativo" }), t.tipo !== "Touro vivo" && /* @__PURE__ */ React28.createElement(Lead, { rotulo: "Doses", valor: `${e.restantes} restam (${e.usadas} usadas de ${e.compradas}${e.ajuste ? `, ajuste ${e.ajuste}` : ""})` }), t.tipo === "Touro vivo" && t.dataNascimento && /* @__PURE__ */ React28.createElement(Lead, { rotulo: "Idade", valor: (idadeMesesDias(t.dataNascimento, hoje) || {}).texto || "\u2014" }), t.tipo === "Touro vivo" && /* @__PURE__ */ React28.createElement(Lead, { rotulo: "Androl\xF3gico", valor: t.andrologicoData ? `${formatarDataBR(t.andrologicoData)} ${t.andrologicoResultado || ""}${andrologicoVencido(t, hoje) ? " (vencido)" : ""}` : "sem exame", cor: andrologicoVencido(t, hoje) ? "var(--late)" : void 0 }), campos.filter(([k]) => t[k] !== void 0 && t[k] !== "" && !["dataNascimento", "andrologicoData", "andrologicoResultado"].includes(k)).map(([k, rot, tipo]) => /* @__PURE__ */ React28.createElement(Lead, { key: k, rotulo: rot, valor: tipo === "date" ? formatarDataBR(t[k]) : String(t[k]) })), filhos > 0 && /* @__PURE__ */ React28.createElement(Lead, { rotulo: "Insemina\xE7\xF5es com ele", valor: filhos }), t.observacoes && /* @__PURE__ */ React28.createElement("p", { className: "sub" }, t.observacoes), ownerMode && /* @__PURE__ */ React28.createElement("button", { className: "btn wide", style: { marginTop: 14 }, onClick: onAlterar }, "Alterar cadastro"));
}
function Touros({ dados, ownerMode, onSalvarTouro }) {
  const [tipo, setTipo] = useState26("todos");
  const [aberto, setAberto] = useState26(null);
  const [editando, setEditando] = useState26(null);
  const [msg, setMsg] = useState26("");
  const hoje = todayISO();
  const lista5 = dados.touros.filter((t2) => !ehBoi(t2)).filter((t2) => tipo === "todos" || (tipo === "vivo" ? t2.tipo === "Touro vivo" : t2.tipo !== "Touro vivo")).sort((a, b) => (a.situacao === "Inativo") - (b.situacao === "Inativo") || String(a.nome).localeCompare(String(b.nome), "pt-BR"));
  const t = aberto ? dados.touros.find((x) => x.id === aberto) : null;
  return /* @__PURE__ */ React28.createElement("section", { "data-testid": "touros" }, /* @__PURE__ */ React28.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 10 } }, /* @__PURE__ */ React28.createElement("div", { className: "pills", style: { margin: 0 } }, [["todos", "Todos"], ["semen", "S\xEAmen"], ["vivo", "Touros vivos"]].map(([id, r]) => /* @__PURE__ */ React28.createElement("button", { key: id, "aria-pressed": tipo === id, onClick: () => setTipo(id) }, r))), ownerMode && /* @__PURE__ */ React28.createElement("button", { className: "btn sm", onClick: () => setEditando({}) }, /* @__PURE__ */ React28.createElement(Plus9, { size: 15 }), " Cadastrar touro ou s\xEAmen")), msg && /* @__PURE__ */ React28.createElement(Aviso, { tipo: "ok", onClose: () => setMsg("") }, msg), /* @__PURE__ */ React28.createElement("div", { className: "sheet" }, lista5.length === 0 && /* @__PURE__ */ React28.createElement("div", { className: "empty" }, "Nenhum cadastrado aqui.", ownerMode ? ' Use "Cadastrar touro ou s\xEAmen".' : ""), lista5.map((x) => {
    const e = estoqueSemen(x, dados.eventos);
    const venc = andrologicoVencido(x, hoje);
    return /* @__PURE__ */ React28.createElement("button", { key: x.id, className: "led-r", style: { "--cols": "minmax(0,1fr) auto", minHeight: 62, opacity: x.situacao === "Inativo" ? 0.55 : 1 }, onClick: () => setAberto(x.id), "aria-label": `Abrir ${x.nome}` }, /* @__PURE__ */ React28.createElement("span", { className: "two" }, /* @__PURE__ */ React28.createElement("b", null, x.nome), /* @__PURE__ */ React28.createElement("span", null, [x.tipo || "tipo n\xE3o informado", x.raca, x.tipo === "Touro vivo" ? x.brinco && `brinco ${x.brinco}` : x.fornecedor, x.partida && `partida ${x.partida}`].filter(Boolean).join(" \xB7 ")), venc && /* @__PURE__ */ React28.createElement("span", { className: "late" }, "Exame androl\xF3gico ", x.andrologicoData ? "vencido" : "n\xE3o registrado")), x.tipo !== "Touro vivo" && e.compradas > 0 && /* @__PURE__ */ React28.createElement("span", { className: "r", style: { color: e.restantes <= 0 ? "var(--late)" : e.restantes <= 5 ? "var(--amber)" : "var(--green)" } }, e.restantes, " dose(s)", ownerMode && /* @__PURE__ */ React28.createElement("div", { style: { font: "500 11.5px var(--body)", color: "var(--mut)" } }, e.usadas, " de ", e.compradas, x.custoDose ? ` \xB7 ${fmtBRL(parseFloat(x.custoDose))}` : "")));
  })), t && !editando && /* @__PURE__ */ React28.createElement(Ficha2, { t, dados, ownerMode, onFechar: () => setAberto(null), onAlterar: () => setEditando(t) }), editando && ownerMode && /* @__PURE__ */ React28.createElement(FormTouro, { inicial: editando, onFechar: () => setEditando(null), onSalvar: (novo) => {
    onSalvarTouro(novo);
    setEditando(null);
    setAberto(null);
    setMsg(`${novo.nome} salvo.`);
  } }));
}

// src/telas/Rebanho.jsx
function VacinasDaVaca({ m, dados }) {
  const aps = (aplicacoesPorAnimal(dados).get(m.id) || []).slice().reverse();
  const prots = protocolosDoAnimal(dados, m.id);
  const sit = situacaoVacinaVaca(dados, m);
  return /* @__PURE__ */ React29.createElement(React29.Fragment, null, sit.texto && /* @__PURE__ */ React29.createElement("div", { style: { margin: "6px 0" } }, /* @__PURE__ */ React29.createElement("span", { className: `vac-tag ${sit.nivel}` }, sit.texto)), prots.length > 0 && /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Protocolos", valor: prots.slice(0, 3).map((p) => p.nome).join(", ") }), aps.length > 0 && /* @__PURE__ */ React29.createElement(React29.Fragment, null, /* @__PURE__ */ React29.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Vacinas e medicamentos", /* @__PURE__ */ React29.createElement("small", null, aps.length)), /* @__PURE__ */ React29.createElement("ul", { className: "hist", "data-testid": "vacinas-vaca" }, aps.slice(0, 12).map((a, i) => /* @__PURE__ */ React29.createElement("li", { key: i }, /* @__PURE__ */ React29.createElement("span", null, a.tipo, a.produto ? ` \xB7 ${a.produto}` : "", a.etapa ? ` (${a.etapa})` : ""), /* @__PURE__ */ React29.createElement("span", null, formatarDataBR(a.data)))))));
}
function ModalMatriz({ m, dados, ownerMode, onSalvar, onFechar, editarDireto }) {
  const [edit, setEdit] = useState27(!!editarDireto);
  const [form, setForm] = useState27({ ...m });
  const hist = useMemo25(
    () => dados.eventos.filter((e) => e.matrizId === m.id || e.tipo === "manejo" && String(e.presentes || "").split(",").includes(m.id)).sort((a, b) => (b.data || "").localeCompare(a.data || "")),
    [dados.eventos, m.id]
  );
  const partos = dados.eventos.filter((e) => e.tipo === "nascimento" && e.matrizId === m.id).length;
  const ult = ultimoPartoDe(m.id, dados.eventos);
  const cria = numeroCriaUltimoParto(m.id, dados.eventos);
  const toque = ultimosToques(dados.eventos).get(m.id);
  function salvar2() {
    if (!String(form.brinco || "").trim()) return;
    onSalvar({
      ...m,
      brinco: String(form.brinco).trim(),
      categoria: form.categoria,
      raca: form.raca || "",
      lote: padronizarLote(form.lote, dados.matrizes.filter((x) => x.id !== m.id)),
      dataNascimento: form.dataNascimento || "",
      partosAnteriores: parseInt(form.partosAnteriores, 10) || 0,
      status: form.status
    });
    onFechar();
  }
  return /* @__PURE__ */ React29.createElement(Modal, { titulo: `Matriz ${m.brinco}`, onClose: onFechar, rotulo: `Matriz ${m.brinco}` }, !edit ? /* @__PURE__ */ React29.createElement(React29.Fragment, null, /* @__PURE__ */ React29.createElement("div", { style: { marginBottom: 6 } }, /* @__PURE__ */ React29.createElement(Tag, { status: m.status })), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Categoria", valor: m.categoria || "\u2014" }), m.destino && /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Destino da novilha", valor: m.destino === "Matriz" ? "virar matriz" : m.destino === "Venda" ? "venda" : "a definir" }), m.status === "Vendida" && /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Baixa", valor: `Vendida${m.dataBaixa ? ` em ${formatarDataBR(m.dataBaixa)}` : ""}`, cor: "var(--mut)" }), m.status === "Morta" && /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Baixa", valor: `${m.motivoBaixa || "Morta"}${m.dataBaixa ? ` em ${formatarDataBR(m.dataBaixa)}` : ""}`, cor: "var(--late)" }), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Ra\xE7a", valor: m.raca || "\u2014" }), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Lote / piquete", valor: m.lote || "\u2014" }), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Nascimento", valor: m.dataNascimento ? formatarDataBR(m.dataNascimento) : "\u2014" }), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Partos na fazenda", valor: partos }), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "Partos antes de entrar", valor: m.partosAnteriores || 0 }), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "\xDAltimo parto", valor: ult ? `${formatarDataBR(ult)}${cria ? ` (cria ${cria})` : ""}` : "\u2014" }), /* @__PURE__ */ React29.createElement(Lead, { rotulo: "\xDAltimo toque", valor: toque ? rotuloToque(toque) : "nenhum lan\xE7ado" }), /* @__PURE__ */ React29.createElement(VacinasDaVaca, { m, dados }), /* @__PURE__ */ React29.createElement("h3", { className: "h2", style: { fontSize: 18 } }, "Hist\xF3rico", /* @__PURE__ */ React29.createElement("small", null, hist.length, " lan\xE7amento(s)")), hist.length === 0 ? /* @__PURE__ */ React29.createElement("p", { className: "sub" }, "Nada lan\xE7ado para esta vaca ainda.") : /* @__PURE__ */ React29.createElement("ul", { className: "hist", "data-testid": "historico" }, hist.map((e) => /* @__PURE__ */ React29.createElement("li", { key: e.id }, /* @__PURE__ */ React29.createElement("span", null, descreverEvento(e, dados).replace(/ · (mãe|vaca) \S+/, "").replace(/ · \d+ animal\(is\)/, "")), /* @__PURE__ */ React29.createElement("span", null, formatarDataBR(e.data))))), (m.status === "Vendida" || m.status === "Morta") && !ownerMode ? /* @__PURE__ */ React29.createElement("p", { className: "sub", style: { marginTop: 16 } }, m.status === "Morta" ? "Animal morto: o cadastro fica guardado s\xF3 para consulta. Para corrigir a morte, use Lan\xE7ar > Morte (com a senha)." : "Animal vendido: o cadastro fica guardado s\xF3 para consulta.") : ownerMode ? /* @__PURE__ */ React29.createElement("button", { className: "btn wide", style: { marginTop: 16 }, onClick: () => setEdit(true) }, "Alterar cadastro") : /* @__PURE__ */ React29.createElement("p", { className: "sub", style: { marginTop: 16, display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ React29.createElement(Lock2, { size: 15, style: { flex: "none" } }), " S\xF3 o propriet\xE1rio altera o cadastro. Use o cadeado e a senha.")) : /* @__PURE__ */ React29.createElement(React29.Fragment, null, CAMPOS_EDICAO_MATRIZ.map((c) => /* @__PURE__ */ React29.createElement(Campo, { key: c.key, campo: c, value: form[c.key], onChange: (k, v) => setForm((f) => ({ ...f, [k]: v })), matrizes: [], touros: [] })), /* @__PURE__ */ React29.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React29.createElement("button", { className: "btn", style: { flex: 1 }, onClick: salvar2 }, /* @__PURE__ */ React29.createElement(Save14, { size: 17 }), " Salvar altera\xE7\xF5es"), /* @__PURE__ */ React29.createElement("button", { className: "btn quiet", onClick: () => setEdit(false) }, "Cancelar"))));
}
function ModalBoi({ boi, dados, onSalvar, onFechar }) {
  const novo = !boi;
  const [f, setF] = useState27(() => boi ? { ...boi, categoria: categoriaBoi(boi) } : { categoria: "Boi", brinco: "", raca: "", origem: "Comprado", dataCompra: todayISO(), pesoAtual: "", vendedor: "", valorCompra: "", lote: "", observacoes: "", dataNascimento: "" });
  const [erro, setErro] = useState27("");
  const set = (k, v) => {
    setF((x) => ({ ...x, [k]: v }));
    setErro("");
  };
  function salvar2() {
    const b = String(f.brinco || "").trim();
    if (!b) return setErro("Informe o brinco.");
    const repetido = boisDe(dados).some((x) => x.id !== (boi && boi.id) && String(x.brinco).trim() === b && boiAtivo(x));
    if (repetido) return setErro(`J\xE1 existe um boi com o brinco ${b} na fazenda.`);
    const agora = (/* @__PURE__ */ new Date()).toISOString();
    const t = {
      ...boi || { id: `boi-${novoId()}`, createdAt: agora, doses: "", custoDose: "" },
      tipo: TIPO_BOI,
      nome: `${f.categoria} ${b}`,
      brinco: b,
      raca: f.raca || "",
      origem: f.origem || "",
      dataCompra: f.dataCompra || "",
      pesoAtual: f.pesoAtual || "",
      vendedor: f.vendedor || "",
      valorCompra: f.valorCompra || "",
      lote: f.lote || "",
      observacoes: f.observacoes || "",
      dataNascimento: f.dataNascimento || "",
      dataSaida: f.dataSaida || "",
      motivoSaida: f.motivoSaida || "",
      situacao: f.dataSaida ? "Saiu" : "Ativo",
      atualizadoEm: agora
    };
    const msg = onSalvar(t);
    if (msg) return setErro(msg);
    onFechar();
  }
  const lotes = opcoesAtuais("lotes", "");
  const racas = opcoesAtuais("racas", "");
  const inp = (k, rot, tipo = "text", extra) => /* @__PURE__ */ React29.createElement("div", { className: "fld" }, /* @__PURE__ */ React29.createElement("label", { htmlFor: `boi-${k}` }, rot), /* @__PURE__ */ React29.createElement("input", { id: `boi-${k}`, type: tipo, inputMode: tipo === "number" ? "decimal" : void 0, value: f[k] || "", onChange: (e) => set(k, e.target.value), ...extra }));
  return /* @__PURE__ */ React29.createElement(Modal, { titulo: novo ? "Cadastrar boi" : `Boi ${boi.brinco}`, onClose: onFechar }, /* @__PURE__ */ React29.createElement("div", { className: "fld", role: "group", "aria-label": "Categoria" }, /* @__PURE__ */ React29.createElement("span", { className: "lbl", style: { display: "block", font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 6 } }, "Categoria"), /* @__PURE__ */ React29.createElement("div", { className: "seg" }, CATEGORIAS_BOI.map((c) => /* @__PURE__ */ React29.createElement("button", { key: c, type: "button", "aria-pressed": f.categoria === c, onClick: () => set("categoria", c) }, c)))), inp("brinco", "Brinco *", "text", { inputMode: "numeric", autoFocus: novo }), inp("raca", "Ra\xE7a", "text", { list: "boi-racas" }), /* @__PURE__ */ React29.createElement("datalist", { id: "boi-racas" }, racas.map((x) => /* @__PURE__ */ React29.createElement("option", { key: x, value: x }))), /* @__PURE__ */ React29.createElement("div", { className: "fld", role: "group", "aria-label": "Origem" }, /* @__PURE__ */ React29.createElement("span", { className: "lbl", style: { display: "block", font: "600 11.5px var(--mono)", letterSpacing: ".07em", textTransform: "uppercase", color: "var(--mut)", marginBottom: 6 } }, "Origem"), /* @__PURE__ */ React29.createElement("div", { className: "seg" }, ["Comprado", "Nascido na fazenda"].map((c) => /* @__PURE__ */ React29.createElement("button", { key: c, type: "button", "aria-pressed": f.origem === c, onClick: () => set("origem", c) }, c)))), inp("dataCompra", f.origem === "Nascido na fazenda" ? "Data de entrada no lote" : "Data de entrada (compra)", "date"), inp("dataNascimento", "Nascimento (se souber)", "date"), inp("pesoAtual", "Peso de entrada (kg)", "number"), f.origem === "Comprado" && inp("vendedor", "Vendedor"), f.origem === "Comprado" && inp("valorCompra", "Valor da compra (R$)", "number"), inp("lote", "Lote / pasto", "text", { list: "boi-lotes" }), /* @__PURE__ */ React29.createElement("datalist", { id: "boi-lotes" }, lotes.map((x) => /* @__PURE__ */ React29.createElement("option", { key: x, value: x }))), inp("observacoes", "Observa\xE7\xE3o"), !novo && /* @__PURE__ */ React29.createElement(React29.Fragment, null, inp("dataSaida", "Sa\xEDda (venda, morte) em", "date"), f.dataSaida && inp("motivoSaida", "Motivo da sa\xEDda")), erro && /* @__PURE__ */ React29.createElement(Aviso, null, erro), /* @__PURE__ */ React29.createElement("button", { className: "btn wide", onClick: salvar2 }, /* @__PURE__ */ React29.createElement(Save14, { size: 17 }), " ", novo ? "Cadastrar" : "Salvar altera\xE7\xF5es"));
}
var STATUS_MATRIZ = [["todos", "Todas"], ["Cheia", "Cheias"], ["Vazia", "Vazias"], ["Descarte", "Descarte"], ["Vendida", "Vendidas"], ["Morta", "Mortas"]];
function Rebanho({ dados, hoje, ownerMode, onSalvarTouro, onNovasMatrizes }) {
  const { ix, abrir } = useFicha();
  const [aba, setAba] = useState27("todos");
  const [busca, setBusca] = useState27("");
  const [reb, setReb] = useState27("todos");
  const [stat, setStat] = useState27("todos");
  const [fc, setFc] = useState27("fazenda");
  const [sexo, setSexo] = useState27("");
  const [ano, setAno] = useState27(String(hoje).slice(0, 4));
  const [boiAberto, setBoiAberto] = useState27(null);
  const [verSaiu, setVerSaiu] = useState27(false);
  useEffect12(() => setBusca(""), [aba]);
  const plantel = useMemo25(() => dados.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta"), [dados.matrizes]);
  const vacas = plantel.filter((m) => m.categoria !== "Novilha");
  const novs = plantel.filter((m) => m.categoria === "Novilha");
  const bezerros = ix ? ix.crias.filter(naFazenda) : [];
  const confirmar = ix ? ix.crias.filter((c) => !c.novilha && c.situacao === "confirmar") : [];
  const touros = (dados.touros || []).filter((t) => String(t.tipo || "").toLowerCase() !== "boi");
  const bois = boisDe(dados);
  const boisAtivos = bois.filter(boiAtivo);
  const q = busca.trim();
  const fb = (b) => !q || temBrinco(b, q);
  const ordem = (a, b) => String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true });
  const anos = useMemo25(() => ix ? [...new Set(ix.crias.map((c) => (c.nascData || "").slice(0, 4)).filter(Boolean))].sort().reverse() : [], [ix]);
  let chaves = [];
  if (aba === "todos") {
    if (reb === "todos" || reb === "vacas") chaves.push(...vacas.filter((m) => fb(m.brinco)).sort(ordem).map((m) => `m:${m.id}`));
    if (reb === "todos" || reb === "novilhas") chaves.push(...novs.filter((m) => fb(m.brinco)).sort(ordem).map((m) => `m:${m.id}`));
    if (reb === "todos" || reb === "bezerros") chaves.push(...bezerros.filter((c) => fb(c.brinco)).map((c) => `c:${c.id}`));
    if (reb === "todos" || reb === "bois") chaves.push(...boisAtivos.filter((t) => fb(t.brinco)).sort(ordem).map((t) => `t:${t.id}`));
    if (reb === "todos" || reb === "touros") chaves.push(...touros.filter((t) => fb(t.brinco) || String(t.nome || "").toLowerCase().includes(q.toLowerCase())).map((t) => `t:${t.id}`));
  } else if (aba === "matrizes") {
    chaves = dados.matrizes.filter((m) => (stat === "todos" ? m.status !== "Vendida" && m.status !== "Morta" : m.status === stat) && fb(m.brinco)).sort(ordem).map((m) => `m:${m.id}`);
  } else if (aba === "crias" && ix) {
    let l = ix.crias.filter((c) => !c.novilha || fc === "todas");
    if (fc === "fazenda") l = l.filter((c) => c.situacao === "mamando" || c.situacao === "desmamado");
    if (fc === "confirmar") l = l.filter((c) => c.situacao === "confirmar");
    if (fc === "vendidas") l = l.filter((c) => c.situacao === "vendido");
    if (fc === "mortas") l = l.filter((c) => c.situacao === "morto");
    if (sexo) l = l.filter((c) => c.sexo === sexo);
    if (ano && fc !== "fazenda") l = l.filter((c) => (c.nascData || "").startsWith(ano));
    chaves = l.filter((c) => fb(c.brinco)).map((c) => c.novilha ? `m:${c.novilha.id}` : `c:${c.id}`);
  } else if (aba === "bois") {
    chaves = (verSaiu ? bois : boisAtivos).filter((t) => fb(t.brinco)).sort(ordem).map((t) => `t:${t.id}`);
  }
  const brincoDaChave = (k) => {
    const id = k.slice(2);
    if (k[0] === "m") {
      const m = ix && ix.matPorId.get(id);
      return m ? m.brinco : "";
    }
    if (k[0] === "c") {
      const c = ix && ix.criaPorId.get(id);
      return c ? c.brinco : "";
    }
    const t = (dados.touros || []).find((x) => x.id === id);
    return t ? t.brinco : "";
  };
  if (q) chaves = porRelevancia(chaves, q, brincoDaChave);
  const contar = (s2) => dados.matrizes.filter((m) => m.status === s2).length;
  const REB_ROT = { todos: "Todos", vacas: "Vacas", novilhas: "Novilhas", bezerros: "Bezerros(as) na fazenda", bois: "Bois", touros: "Touros" };
  const tituloLista = aba === "todos" ? `Rebanho \xB7 ${REB_ROT[reb]}` : aba === "matrizes" ? `Matrizes \xB7 ${(STATUS_MATRIZ.find((x) => x[0] === stat) || [])[1] || ""}` : aba === "crias" ? "Crias" : "Bois";
  const contaSexo = (c) => ix.crias.filter((x) => (!x.novilha || fc === "todas") && (fc === "fazenda" ? x.situacao === "mamando" || x.situacao === "desmamado" : fc === "confirmar" ? x.situacao === "confirmar" : fc === "vendidas" ? x.situacao === "vendido" : fc === "mortas" ? x.situacao === "morto" : true) && (!ano || fc === "fazenda" || (x.nascData || "").startsWith(ano)) && (!c || x.sexo === c)).length;
  const Chip2 = ({ on, onClick, children }) => /* @__PURE__ */ React29.createElement("button", { className: `fx-cp${on ? " on" : ""}`, "aria-pressed": on, onClick }, children);
  return /* @__PURE__ */ React29.createElement("div", { className: "wrap" }, /* @__PURE__ */ React29.createElement("div", { className: "head" }, /* @__PURE__ */ React29.createElement("div", null, /* @__PURE__ */ React29.createElement("small", null, "Livro do rebanho"), /* @__PURE__ */ React29.createElement("h1", null, "Rebanho"))), /* @__PURE__ */ React29.createElement("p", { className: "sub", style: { marginTop: -6 } }, "Todos os animais da fazenda. Toque em qualquer um para abrir a ficha."), /* @__PURE__ */ React29.createElement("div", { className: "fx-resumo", "data-testid": "resumo-rebanho" }, /* @__PURE__ */ React29.createElement("button", { className: "fx-kpi", onClick: () => {
    setAba("todos");
    setReb("vacas");
  } }, /* @__PURE__ */ React29.createElement("small", null, "Vacas"), /* @__PURE__ */ React29.createElement("b", null, vacas.length), /* @__PURE__ */ React29.createElement("i", null, vacas.filter((m) => m.status === "Cheia").length, " cheias")), /* @__PURE__ */ React29.createElement("button", { className: "fx-kpi", onClick: () => {
    setAba("todos");
    setReb("novilhas");
  } }, /* @__PURE__ */ React29.createElement("small", null, "Novilhas"), /* @__PURE__ */ React29.createElement("b", null, novs.length)), /* @__PURE__ */ React29.createElement("button", { className: "fx-kpi", onClick: () => {
    setAba("todos");
    setReb("bezerros");
  } }, /* @__PURE__ */ React29.createElement("small", null, "Bezerros(as) na fazenda"), /* @__PURE__ */ React29.createElement("b", null, bezerros.length), /* @__PURE__ */ React29.createElement("i", null, bezerros.filter((c) => c.sexo === "Macho").length, "M \xB7 ", bezerros.filter((c) => c.sexo === "F\xEAmea").length, "F")), /* @__PURE__ */ React29.createElement("button", { className: "fx-kpi", onClick: () => setAba("bois") }, /* @__PURE__ */ React29.createElement("small", null, "Bois"), /* @__PURE__ */ React29.createElement("b", null, boisAtivos.length)), /* @__PURE__ */ React29.createElement("button", { className: "fx-kpi", onClick: () => setAba("touros") }, /* @__PURE__ */ React29.createElement("small", null, "Touros / s\xEAmen"), /* @__PURE__ */ React29.createElement("b", null, touros.length)), confirmar.length > 0 && /* @__PURE__ */ React29.createElement("button", { className: "fx-kpi", onClick: () => {
    setAba("crias");
    setFc("confirmar");
  } }, /* @__PURE__ */ React29.createElement("small", null, "Crias a confirmar"), /* @__PURE__ */ React29.createElement("b", { style: { color: "var(--amber)" } }, confirmar.length))), /* @__PURE__ */ React29.createElement(
    IndexTabs,
    {
      rotulo: "Rebanho",
      value: aba,
      onChange: setAba,
      tabs: [
        { id: "todos", label: "Todos", count: plantel.length + bezerros.length + boisAtivos.length + touros.length },
        { id: "matrizes", label: "Matrizes", count: plantel.length },
        { id: "crias", label: "Crias", count: ix ? ix.crias.length : 0 },
        { id: "touros", label: "Touros", count: touros.length },
        { id: "bois", label: "Bois", count: boisAtivos.length }
      ]
    }
  ), aba !== "touros" && /* @__PURE__ */ React29.createElement("label", { className: "search fx-search" }, /* @__PURE__ */ React29.createElement(Search9, null), /* @__PURE__ */ React29.createElement("input", { placeholder: "Filtrar pelo brinco (do 2\xBA n\xFAmero em diante acha tamb\xE9m o meio)", "aria-label": "Filtrar pelo brinco", inputMode: "numeric", value: busca, onChange: (e) => setBusca(e.target.value) })), aba === "todos" && /* @__PURE__ */ React29.createElement("div", { className: "fx-chips" }, [["todos", "Todos"], ["vacas", "Vacas", vacas.length], ["novilhas", "Novilhas", novs.length], ["bezerros", "Bezerros(as)", bezerros.length], ["bois", "Bois", boisAtivos.length], ["touros", "Touros", touros.length]].map(([v, t, n]) => /* @__PURE__ */ React29.createElement(Chip2, { key: v, on: reb === v, onClick: () => setReb(v) }, t, n !== void 0 && /* @__PURE__ */ React29.createElement("b", null, n)))), aba === "matrizes" && /* @__PURE__ */ React29.createElement("div", { className: "fx-chips" }, STATUS_MATRIZ.filter(([v]) => v === "todos" || contar(v) > 0 || v === "Descarte").map(([v, t]) => /* @__PURE__ */ React29.createElement(Chip2, { key: v, on: stat === v, onClick: () => setStat(v) }, t, v !== "todos" && /* @__PURE__ */ React29.createElement("b", null, contar(v))))), aba === "crias" && /* @__PURE__ */ React29.createElement(React29.Fragment, null, /* @__PURE__ */ React29.createElement("div", { className: "fx-chips" }, [["fazenda", "Na fazenda", ix.crias.filter(naFazenda).length], ["confirmar", "A confirmar", confirmar.length], ["vendidas", "Vendidas", ix.crias.filter((c) => !c.novilha && c.situacao === "vendido").length], ["mortas", "Mortas", ix.crias.filter((c) => !c.novilha && c.situacao === "morto").length], ["todas", "Todas", ix.crias.length]].map(([v, t, n]) => /* @__PURE__ */ React29.createElement(Chip2, { key: v, on: fc === v, onClick: () => setFc(v) }, t, /* @__PURE__ */ React29.createElement("b", null, n)))), /* @__PURE__ */ React29.createElement("div", { className: "fx-chips" }, [["", "Machos e f\xEAmeas"], ["Macho", "Machos"], ["F\xEAmea", "F\xEAmeas"]].map(([v, t]) => /* @__PURE__ */ React29.createElement(Chip2, { key: v, on: sexo === v, onClick: () => setSexo(v) }, t, /* @__PURE__ */ React29.createElement("b", null, contaSexo(v)))), fc !== "fazenda" && anos.map((a) => /* @__PURE__ */ React29.createElement(Chip2, { key: a, on: ano === a, onClick: () => setAno(ano === a ? "" : a) }, a)))), aba === "bois" && /* @__PURE__ */ React29.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 } }, ownerMode && /* @__PURE__ */ React29.createElement("button", { className: "btn", onClick: () => setBoiAberto("novo"), "data-testid": "cadastrar-boi" }, /* @__PURE__ */ React29.createElement(Plus10, { size: 17 }), " Cadastrar boi"), bois.length > boisAtivos.length && /* @__PURE__ */ React29.createElement(Chip2, { on: verSaiu, onClick: () => setVerSaiu(!verSaiu) }, "Mostrar os que sa\xEDram")), aba === "touros" ? /* @__PURE__ */ React29.createElement(Touros, { dados, ownerMode, onSalvarTouro }) : /* @__PURE__ */ React29.createElement(ListaAnimais, { colunasManejo: true, chaves, titulo: tituloLista, subtitulo: `Fazenda Ibira\xE7u \xB7 ${formatarDataBR(hoje)}${q ? ` \xB7 brinco come\xE7ando com ${q}` : ""}`, arquivo: `rebanho-${aba}`, hoje, vazio: aba === "bois" ? ownerMode ? 'Nenhum boi cadastrado ainda. Toque em "Cadastrar boi".' : "Nenhum boi cadastrado ainda." : void 0 }), !ownerMode && /* @__PURE__ */ React29.createElement("p", { className: "sub", style: { marginTop: 14, display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ React29.createElement(Lock2, { size: 15, style: { flex: "none" } }), " Modo funcion\xE1rio: aqui voc\xEA consulta. Alterar cadastro \xE9 s\xF3 com a senha do propriet\xE1rio."), boiAberto && /* @__PURE__ */ React29.createElement(ModalBoi, { boi: boiAberto === "novo" ? null : boiAberto, dados, onSalvar: onSalvarTouro, onFechar: () => setBoiAberto(null) }));
}

// src/telas/Painel.jsx
import React30, { useMemo as useMemo26, useState as useState28 } from "react";
import { Download, RefreshCw, FileDown as FileDown12, Loader2 as Loader218, CheckCircle2 } from "lucide-react";

// src/painel.js
var eTouro = (t) => String(t.tipo || "").toLowerCase() !== "boi";
function composicaoRebanho(dados, crias) {
  const plantel = dados.matrizes.filter((m) => m.status !== "Vendida" && m.status !== "Morta");
  const vacas = plantel.filter((m) => m.categoria !== "Novilha");
  const novilhas = plantel.filter((m) => m.categoria === "Novilha");
  const bezerros = crias.filter(naFazenda);
  const bois = boisDe(dados).filter(boiAtivo);
  const touros = (dados.touros || []).filter(eTouro);
  const idx = indicePesos(dados.eventos);
  let kg2 = 0;
  let comPeso = 0;
  const soma = (p) => {
    const x = p && Number(p.peso);
    if (x > 0) {
      kg2 += x;
      comPeso += 1;
    }
  };
  vacas.concat(novilhas).forEach((m) => soma(ultimoPesoDaMatriz(idx, m)));
  bezerros.forEach((c) => soma(c.pesoAtual === null || c.pesoAtual === void 0 ? null : { peso: c.pesoAtual }));
  bois.forEach((t) => soma(ultimoPesoBoi(dados, t)));
  const total = vacas.length + novilhas.length + bezerros.length + bois.length + touros.length;
  return {
    total,
    vacas: vacas.length,
    vacasCheias: vacas.filter((m) => m.status === "Cheia").length,
    vacasVazias: vacas.filter((m) => m.status === "Vazia").length,
    novilhas: novilhas.length,
    bezerros: bezerros.length,
    bezM: bezerros.filter((c) => c.sexo === "Macho").length,
    bezF: bezerros.filter((c) => c.sexo === "F\xEAmea").length,
    bois: bois.length,
    touros: touros.length,
    kg: kg2,
    comPeso,
    semPeso: Math.max(0, vacas.length + novilhas.length + bezerros.length + bois.length - comPeso)
  };
}
function agendaPartos(dados, hoje, meses3 = 6) {
  const cheias = linhasPrevisao(dados.matrizes, dados.eventos, "Cheia", hoje, "");
  const futuras = cheias.filter((l) => l.dias !== null && l.dias >= 0);
  let [a, m] = String(hoje).slice(0, 7).split("-").map(Number);
  const lista5 = [];
  for (let i = 0; i < meses3; i += 1) {
    lista5.push(`${a}-${String(m).padStart(2, "0")}`);
    m += 1;
    if (m > 12) {
      m = 1;
      a += 1;
    }
  }
  return {
    proximos: futuras.slice(0, 8).map((l) => ({ id: l.matriz.id, brinco: l.matriz.brinco, previsao: l.previsao, dias: l.dias, lote: l.matriz.lote || "" })),
    porMes: lista5.map((ym) => [ym, futuras.filter((l) => l.previsao.startsWith(ym)).length]),
    depois: futuras.filter((l) => !lista5.includes(l.previsao.slice(0, 7))).length,
    atrasadas: cheias.filter((l) => l.dias !== null && l.dias < 0).length,
    semPrevisao: cheias.filter((l) => l.dias === null).length,
    em7: futuras.filter((l) => l.dias <= 7).length,
    em30: futuras.filter((l) => l.dias <= 30).length,
    cheias: cheias.length
  };
}
function vendasDoAno(eventosAno) {
  const itens2 = eventosAno.filter((e) => e.tipo === "vendaitem");
  let kg2 = 0;
  let kgComValor = 0;
  let valorComPeso = 0;
  itens2.forEach((e) => {
    const p = Number(e.peso);
    const v = Number(e.valor);
    if (p > 0) {
      kg2 += p;
      if (v > 0) {
        kgComValor += p;
        valorComPeso += v;
      }
    }
  });
  return { n: itens2.length, kg: kg2, precoKg: kgComValor > 0 ? valorComPeso / kgComValor : null };
}
function resumoPainel(dados, ano, hoje) {
  const evsAno = filtrarPorAno(dados.eventos, ano);
  const k = calcularKPIs(dados.matrizes, evsAno);
  const crias = listarCrias(dados, hoje);
  const ativas = crias.filter((c) => c.ativa);
  const naFaz = crias.filter(naFazenda);
  const rebanho = composicaoRebanho(dados, crias);
  const agenda = agendaPartos(dados, hoje);
  const machos = analiseMachos(crias, dados.config);
  const novilhas = listarNovilhas(dados, dados.config, hoje);
  const plantel = dados.matrizes.filter(noPlantel);
  const brincos = {};
  plantel.forEach((m) => {
    brincos[m.brinco] = (brincos[m.brinco] || 0) + 1;
  });
  let vacinas = 0;
  try {
    vacinas = pendenciasVacinas(dados, dados.config, hoje).filter((p) => p.nivel !== "futura").length;
  } catch (e) {
    vacinas = 0;
  }
  const nascIncompletos = evsAno.filter((e) => e.tipo === "nascimento" && (!e.matrizId || !e.sexo || !String(e.brincoBezerro ?? "").trim())).length;
  const semRacaLote = plantel.filter((m) => m.status !== "Descarte" && (!m.raca || !m.lote)).length;
  const semPesoCrias = naFaz.filter((c) => c.pesoAtual === null).length;
  const orfas = ativas.filter((c) => c.orfa).length;
  const aConfirmar = crias.filter((c) => !c.novilha && c.situacao === "confirmar").length;
  const duplicados = Object.values(brincos).filter((n) => n > 1).length;
  const rot = rotuloAno(ano);
  const pendencias = [
    agenda.atrasadas > 0 && { id: "atrasadas", rotulo: "Previs\xF5es de parto j\xE1 vencidas (conferir se pariram)", valor: agenda.atrasadas, destino: "parto", cor: "late" },
    vacinas > 0 && { id: "vacinas", rotulo: "Vacinas pendentes ou atrasadas", valor: vacinas, destino: "manejo", cor: "amber" },
    orfas > 0 && { id: "orfas", rotulo: "Crias \xF3rf\xE3s (a m\xE3e morreu) ainda mamando", valor: orfas, destino: "crias", cor: "amber" },
    aConfirmar > 0 && { id: "confirmar", rotulo: "Crias com a situa\xE7\xE3o a confirmar", valor: aConfirmar, destino: "rebanho", cor: "amber" },
    agenda.semPrevisao > 0 && { id: "semPrev", rotulo: "Cheias sem previs\xE3o calculada", valor: agenda.semPrevisao, destino: "parto" },
    nascIncompletos > 0 && { id: "incompletos", rotulo: `Nascimentos de ${rot} com m\xE3e, sexo ou brinco faltando (corrigir em Lan\xE7ar)`, valor: nascIncompletos, destino: "lancar" },
    semPesoCrias > 0 && { id: "semPeso", rotulo: "Bezerros(as) na fazenda ainda sem nenhuma pesagem", valor: semPesoCrias, destino: "crias" },
    semRacaLote > 0 && { id: "semRacaLote", rotulo: "Matrizes sem ra\xE7a ou lote no cadastro", valor: semRacaLote, destino: "rebanho" },
    duplicados > 0 && { id: "duplicados", rotulo: "Brincos repetidos no cadastro", valor: duplicados, destino: null, cor: "late" }
  ].filter(Boolean);
  const porMesNasc = {};
  evsAno.filter((e) => e.tipo === "nascimento" && e.data).forEach((e) => {
    const kk = e.data.slice(0, 7);
    porMesNasc[kk] = (porMesNasc[kk] || 0) + 1;
  });
  return {
    ano,
    rot,
    hoje,
    k,
    evsAno,
    rebanho,
    agenda,
    pendencias,
    crias: {
      ativas: naFaz.length,
      machos: naFaz.filter((c) => c.sexo === "Macho").length,
      femeas: naFaz.filter((c) => c.sexo === "F\xEAmea").length,
      semPeso: semPesoCrias,
      orfas,
      prontos: machos.prontos,
      cfgMachos: machos.cfg,
      novilhasAptas: novilhas.filter((n) => n.apta).length,
      novilhasTotal: novilhas.length
    },
    nascPorMes: Object.entries(porMesNasc).sort().slice(-12),
    vendas: vendasDoAno(evsAno)
  };
}
var pct = (n, t) => t ? `${(n / t * 100).toFixed(0)}%` : "0%";
function relatorioPainel(r, { dono = false } = {}) {
  const { rebanho: b, agenda: a, k, crias: c } = r;
  const ativos2 = k.cheias + k.vazias;
  const secoes = [
    {
      titulo: "Rebanho hoje",
      colunas: [{ k: "grupo", label: "Grupo" }, { k: "qtd", label: "Quantidade", align: "right", mono: true }, { k: "det", label: "Detalhe", quebra: true }],
      linhas: [
        { grupo: "Vacas", qtd: b.vacas, det: `${b.vacasCheias} cheias \xB7 ${b.vacasVazias} vazias` },
        { grupo: "Novilhas", qtd: b.novilhas, det: "" },
        { grupo: "Bezerros(as) na fazenda", qtd: b.bezerros, det: `${b.bezM} machos \xB7 ${b.bezF} f\xEAmeas` },
        { grupo: "Bois", qtd: b.bois, det: "" },
        { grupo: "Touros / s\xEAmen", qtd: b.touros, det: "" },
        { grupo: "Total", qtd: b.total, det: b.comPeso ? `${fmtKg(b.kg)} anotados em ${b.comPeso} animais com peso` : "" }
      ]
    },
    {
      titulo: `Matrizes (${k.total})`,
      colunas: [{ k: "situ", label: "Situa\xE7\xE3o" }, { k: "qtd", label: "Quantidade", align: "right", mono: true }, { k: "pc", label: "% das ativas", align: "right", mono: true }],
      linhas: [
        { situ: "Cheias", qtd: k.cheias, pc: pct(k.cheias, ativos2) },
        { situ: "Vazias", qtd: k.vazias, pc: pct(k.vazias, ativos2) },
        { situ: "Descarte", qtd: k.descartes, pc: "" },
        { situ: "Novilhas em recria", qtd: k.emRecria, pc: "" }
      ]
    },
    {
      titulo: "Pr\xF3ximos partos",
      nota: a.proximos.length ? `${a.em7} nos pr\xF3ximos 7 dias \xB7 ${a.em30} nos pr\xF3ximos 30 dias` : "Nenhuma cheia com previs\xE3o daqui para frente.",
      colunas: [{ k: "brinco", label: "Brinco", mono: true, largura: 20 }, { k: "lote", label: "Lote" }, { k: "prev", label: "Previs\xE3o", mono: true }, { k: "dias", label: "Falta", align: "right", mono: true }],
      linhas: a.proximos.map((p) => ({ brinco: p.brinco, lote: p.lote, prev: formatarDataBR(p.previsao), dias: p.dias === 0 ? "hoje" : `${p.dias} dias` }))
    },
    {
      titulo: "Partos previstos por m\xEAs",
      colunas: [{ k: "mes", label: "M\xEAs" }, { k: "qtd", label: "Partos", align: "right", mono: true }],
      linhas: a.porMes.map(([ym, n]) => ({ mes: mesCurto(ym), qtd: n })).concat(a.depois ? [{ mes: "Depois disso", qtd: a.depois }] : [])
    },
    {
      titulo: `Crias e novilhas`,
      colunas: [{ k: "item", label: "Indicador" }, { k: "qtd", label: "Valor", align: "right", mono: true }, { k: "det", label: "Detalhe", quebra: true }],
      linhas: [
        { item: "Bezerros(as) na fazenda", qtd: c.ativas, det: `${c.machos} machos \xB7 ${c.femeas} f\xEAmeas` },
        { item: c.cfgMachos.metaPesoMacho ? `Machos com ${c.cfgMachos.metaPesoMacho} kg ou mais` : "Machos no peso alvo", qtd: c.cfgMachos.metaPesoMacho ? c.prontos : "\u2014", det: c.cfgMachos.metaQtdMacho ? `meta ${c.cfgMachos.metaQtdMacho}` : "" },
        { item: "Novilhas aptas", qtd: c.novilhasAptas, det: c.novilhasTotal ? `de ${c.novilhasTotal} no lote` : "" },
        { item: "Bezerros(as) sem pesagem", qtd: c.semPeso, det: "" }
      ]
    },
    {
      titulo: `Movimento de ${r.rot}`,
      colunas: [{ k: "item", label: "Indicador" }, { k: "qtd", label: "Valor", align: "right", mono: true }, { k: "det", label: "Detalhe", quebra: true }],
      linhas: [
        { item: "Nascimentos", qtd: k.nascimentos + k.natimortos, det: `${k.machos} machos \xB7 ${k.femeas} f\xEAmeas` },
        { item: "IATF / coberturas", qtd: k.iatfs, det: "" },
        { item: "Toques", qtd: k.diagnosticos, det: k.diagnosticos ? `${k.taxaPrenhez.toFixed(0)}% prenhes` : "" },
        { item: "Desmamas", qtd: k.desmamas, det: k.desmamas ? `peso m\xE9dio ${k.pesoMedioDesmama.toFixed(0)} kg` : "" },
        { item: "Mortes", qtd: k.mortes, det: k.mortes ? `${k.mortesCrias} crias \xB7 ${k.mortes - k.mortesCrias} outros` : "" },
        { item: "Perda ao nascer (natimortos)", qtd: k.natimortos, det: `${k.taxaPerda.toFixed(0)}%` }
      ]
    },
    {
      titulo: "A conferir",
      nota: r.pendencias.length ? "" : "Nada pendente. Tudo em ordem.",
      colunas: [{ k: "item", label: "O que", quebra: true }, { k: "qtd", label: "Quantos", align: "right", mono: true }],
      linhas: r.pendencias.map((p) => ({ item: p.rotulo, qtd: p.valor }))
    }
  ];
  if (dono) {
    secoes.push({
      titulo: `Dinheiro de ${r.rot}`,
      colunas: [{ k: "item", label: "Indicador" }, { k: "valor", label: "Valor", align: "right", mono: true }, { k: "det", label: "Detalhe", quebra: true }],
      linhas: [
        { item: "Vendas", valor: fmtBRL(k.receitaTotal), det: r.vendas.n ? `${r.vendas.n} animais${r.vendas.kg ? ` \xB7 ${fmtKg(r.vendas.kg)}` : ""}` : "" },
        { item: "Pre\xE7o m\xE9dio por kg", valor: r.vendas.precoKg ? fmtBRL(r.vendas.precoKg) : "\u2014", det: "" },
        { item: "Custos", valor: fmtBRL(k.custoTotal), det: "IATF, toque, insumo e frete" },
        { item: "Custo por bezerro", valor: fmtBRL(k.custoPorBezerro), det: "" },
        { item: "Margem", valor: fmtBRL(k.margem), det: "" }
      ]
    });
  }
  return {
    titulo: "Painel da fazenda",
    subtitulo: `Fazenda Ibira\xE7u \xB7 ${r.rot} \xB7 situa\xE7\xE3o em ${formatarDataBR(r.hoje)}${dono ? "" : " \xB7 vers\xE3o do funcion\xE1rio"}`,
    resumo: [
      { rotulo: "Animais na fazenda", valor: b.total },
      { rotulo: "Matrizes", valor: k.total },
      { rotulo: "Cheias", valor: k.cheias },
      { rotulo: "Vazias", valor: k.vazias },
      { rotulo: "Partos em 30 dias", valor: a.em30 },
      { rotulo: "A conferir", valor: r.pendencias.length }
    ],
    secoes
  };
}

// src/telas/Painel.jsx
var COR = { late: "var(--late)", amber: "var(--amber)" };
function Painel({ anoSel, dados, ano, hoje, go, ownerMode, onExcel, onSync, onRecarregar, modoTeste, sincronizando }) {
  const { abrir } = useFicha();
  const [confirmar, setConfirmar] = useState28(false);
  const [gerando, setGerando] = useState28(false);
  const [erroPdf, setErroPdf] = useState28("");
  const r = useMemo26(() => resumoPainel(dados, ano, hoje), [dados, ano, hoje]);
  const { k, rebanho: b, agenda: a, crias: c, rot } = r;
  const maxMes = Math.max(1, ...r.nascPorMes.map(([, n]) => n));
  const maxPrev = Math.max(1, ...a.porMes.map(([, n]) => n));
  const recentes = useMemo26(
    () => [...dados.eventos].sort((x, y) => (y.createdAt || "").localeCompare(x.createdAt || "")).slice(0, 8),
    [dados.eventos]
  );
  const ativos2 = k.cheias + k.vazias;
  const pc = (n) => ativos2 ? n / ativos2 * 100 : 0;
  async function pdf() {
    setGerando(true);
    setErroPdf("");
    try {
      await baixarPDF(relatorioPainel(r, { dono: !!ownerMode }));
    } catch (e) {
      console.error(e);
      setErroPdf("N\xE3o consegui gerar o PDF agora. Tente de novo.");
    }
    setGerando(false);
  }
  return /* @__PURE__ */ React30.createElement("div", { className: "wrap", "data-testid": "painel" }, /* @__PURE__ */ React30.createElement("div", { className: "head" }, /* @__PURE__ */ React30.createElement("div", null, /* @__PURE__ */ React30.createElement("small", null, ownerMode ? "Propriet\xE1rio" : "Funcion\xE1rio \xB7 s\xF3 leitura", " \xB7 ", rot), /* @__PURE__ */ React30.createElement("h1", null, "Painel")), /* @__PURE__ */ React30.createElement("div", { className: "acts noprint" }, anoSel, /* @__PURE__ */ React30.createElement("button", { className: "btn ghost sm", onClick: pdf, disabled: gerando, "data-testid": "painel-pdf" }, gerando ? /* @__PURE__ */ React30.createElement(Loader218, { size: 16, className: "spin" }) : /* @__PURE__ */ React30.createElement(FileDown12, { size: 16 }), " PDF do painel"), ownerMode && /* @__PURE__ */ React30.createElement("button", { className: "btn ghost sm", onClick: onExcel }, /* @__PURE__ */ React30.createElement(Download, { size: 16 }), " Excel de ", rot))), erroPdf && /* @__PURE__ */ React30.createElement(Aviso, { tipo: "warn" }, erroPdf), /* @__PURE__ */ React30.createElement("div", { className: "panel", "data-testid": "painel-atencao", style: { marginTop: 4 } }, /* @__PURE__ */ React30.createElement("h3", { style: { marginTop: 0 } }, "Aten\xE7\xE3o hoje"), r.pendencias.length === 0 ? /* @__PURE__ */ React30.createElement("p", { className: "sub", style: { display: "flex", gap: 8, alignItems: "center", margin: 0 } }, /* @__PURE__ */ React30.createElement(CheckCircle2, { size: 18, style: { color: "var(--green)" } }), " Nada pendente. Tudo em ordem.") : r.pendencias.map((p) => /* @__PURE__ */ React30.createElement(Lead, { key: p.id, rotulo: p.rotulo, valor: p.valor, onClick: p.destino ? () => go(p.destino) : void 0, cor: COR[p.cor] }))), /* @__PURE__ */ React30.createElement("h2", { className: "h2", style: { marginTop: 4 } }, "Rebanho hoje", /* @__PURE__ */ React30.createElement("small", null, formatarDataBR(hoje))), /* @__PURE__ */ React30.createElement("div", { "data-testid": "painel-composicao" }, /* @__PURE__ */ React30.createElement(Kpis, { itens: [
    { rotulo: "Animais na fazenda", valor: b.total, sub: b.comPeso ? `${fmtKg(b.kg)} anotados em ${b.comPeso} animais` : "nenhum peso anotado" },
    { rotulo: "Vacas", valor: b.vacas, sub: `${b.vacasCheias} cheias \xB7 ${b.vacasVazias} vazias` },
    { rotulo: "Novilhas", valor: b.novilhas },
    { rotulo: "Bezerros(as)", valor: b.bezerros, sub: `${b.bezM} machos \xB7 ${b.bezF} f\xEAmeas` },
    { rotulo: "Bois", valor: b.bois },
    { rotulo: "Touros / s\xEAmen", valor: b.touros }
  ] })), /* @__PURE__ */ React30.createElement("h2", { className: "h2" }, "Matrizes", /* @__PURE__ */ React30.createElement("small", null, k.total, " no plantel")), /* @__PURE__ */ React30.createElement(Kpis, { itens: [
    { rotulo: "Cheias", valor: k.cheias, cor: "var(--green)", sub: `${pc(k.cheias).toFixed(0)}% das ativas` },
    { rotulo: "Vazias", valor: k.vazias, cor: "var(--amber)", sub: `${pc(k.vazias).toFixed(0)}% das ativas` },
    { rotulo: "Descarte", valor: k.descartes, cor: "var(--late)" },
    { rotulo: "Novilhas em recria", valor: k.emRecria }
  ] }), /* @__PURE__ */ React30.createElement("div", { className: "panel", style: { marginTop: 12 } }, /* @__PURE__ */ React30.createElement("div", { className: "sbar", role: "img", "aria-label": `${k.cheias} cheias, ${k.vazias} vazias, ${k.descartes} em descarte` }, /* @__PURE__ */ React30.createElement("i", { style: { width: `${k.total ? k.cheias / k.total * 100 : 0}%`, background: "var(--green)" } }), /* @__PURE__ */ React30.createElement("i", { style: { width: `${k.total ? k.vazias / k.total * 100 : 0}%`, background: "var(--amber)" } }), /* @__PURE__ */ React30.createElement("i", { style: { width: `${k.total ? k.descartes / k.total * 100 : 0}%`, background: "var(--late)" } })), /* @__PURE__ */ React30.createElement("div", { className: "legend" }, /* @__PURE__ */ React30.createElement("span", { style: { "--c": "var(--green)" } }, "Cheias"), /* @__PURE__ */ React30.createElement("span", { style: { "--c": "var(--amber)" } }, "Vazias"), /* @__PURE__ */ React30.createElement("span", { style: { "--c": "var(--late)" } }, "Descarte"))), /* @__PURE__ */ React30.createElement("h2", { className: "h2" }, "Agenda de partos", /* @__PURE__ */ React30.createElement("small", null, a.cheias, " cheias")), /* @__PURE__ */ React30.createElement("div", { className: "cols2", "data-testid": "painel-agenda" }, /* @__PURE__ */ React30.createElement("div", { className: "panel" }, /* @__PURE__ */ React30.createElement("h3", null, "Pr\xF3ximos partos"), a.proximos.length === 0 ? /* @__PURE__ */ React30.createElement("p", { className: "sub" }, "Nenhuma cheia com previs\xE3o daqui para frente.") : /* @__PURE__ */ React30.createElement("div", { className: "sheet", style: { marginBottom: 8 } }, a.proximos.map((p) => /* @__PURE__ */ React30.createElement("button", { key: p.id, className: "led-r", style: { "--cols": "auto 1fr auto", minHeight: 44, width: "100%", textAlign: "left", background: "none", border: 0, color: "inherit", font: "inherit", cursor: "pointer" }, onClick: () => abrir(`m:${p.id}`), "data-testid": `proximo-parto-${p.brinco}`, "aria-label": `Abrir a ficha da vaca ${p.brinco}` }, /* @__PURE__ */ React30.createElement("b", { className: "m" }, p.brinco), /* @__PURE__ */ React30.createElement("span", { className: "m mut" }, formatarDataBR(p.previsao)), /* @__PURE__ */ React30.createElement("span", { className: "m", style: { color: p.dias <= 7 ? "var(--amber)" : void 0 } }, p.dias === 0 ? "hoje" : p.dias === 1 ? "amanh\xE3" : `em ${p.dias} dias`)))), /* @__PURE__ */ React30.createElement(Lead, { rotulo: "Nos pr\xF3ximos 7 dias", valor: a.em7, onClick: () => go("parto") }), /* @__PURE__ */ React30.createElement(Lead, { rotulo: "Nos pr\xF3ximos 30 dias", valor: a.em30, onClick: () => go("parto") })), /* @__PURE__ */ React30.createElement("div", { className: "panel" }, /* @__PURE__ */ React30.createElement("h3", null, "Partos previstos por m\xEAs"), /* @__PURE__ */ React30.createElement("div", { className: "mbars", role: "img", "aria-label": "Partos previstos por m\xEAs" }, a.porMes.map(([mes, n]) => /* @__PURE__ */ React30.createElement("div", { className: "c", key: mes }, /* @__PURE__ */ React30.createElement("b", null, n), /* @__PURE__ */ React30.createElement("i", { style: { height: `${n / maxPrev * 100}%`, background: "var(--green)" } }), /* @__PURE__ */ React30.createElement("span", null, mesCurto(mes))))), a.depois > 0 && /* @__PURE__ */ React30.createElement(Lead, { rotulo: "Depois desses meses", valor: a.depois }))), /* @__PURE__ */ React30.createElement("h2", { className: "h2" }, "Crias e novilhas", /* @__PURE__ */ React30.createElement("small", null, "hoje")), /* @__PURE__ */ React30.createElement(Kpis, { itens: [
    { rotulo: "Bezerros(as) na fazenda", valor: c.ativas, sub: `${c.machos} machos \xB7 ${c.femeas} f\xEAmeas` },
    { rotulo: c.cfgMachos.metaPesoMacho ? `Machos com ${c.cfgMachos.metaPesoMacho} kg ou mais` : "Machos no peso alvo", valor: c.cfgMachos.metaPesoMacho ? c.prontos : "\u2014", cor: c.prontos ? "var(--green)" : void 0, sub: c.cfgMachos.metaQtdMacho ? `meta ${c.cfgMachos.metaQtdMacho}` : ownerMode ? "defina a meta em Crias" : "" },
    { rotulo: `Novilhas aptas (${c.novilhasTotal ? "de " + c.novilhasTotal : "nenhuma no lote"})`, valor: c.novilhasAptas, cor: c.novilhasAptas ? "var(--green)" : void 0 },
    { rotulo: "Sem pesagem", valor: c.semPeso, cor: c.semPeso ? "var(--amber)" : void 0, sub: "bezerros(as) na fazenda" }
  ] }), /* @__PURE__ */ React30.createElement("h2", { className: "h2" }, "Movimento de ", rot), /* @__PURE__ */ React30.createElement(Kpis, { itens: [
    { rotulo: "Nascimentos", valor: k.nascimentos + k.natimortos, sub: `${k.machos} machos \xB7 ${k.femeas} f\xEAmeas` },
    { rotulo: "IATF / coberturas", valor: k.iatfs },
    { rotulo: "Toques", valor: k.diagnosticos, sub: k.diagnosticos ? `${k.taxaPrenhez.toFixed(0)}% prenhes` : "nenhum no per\xEDodo" },
    { rotulo: "Desmamas", valor: k.desmamas, sub: k.desmamas ? `peso m\xE9dio ${k.pesoMedioDesmama.toFixed(0)} kg` : "nenhuma no per\xEDodo" },
    { rotulo: "Mortes", valor: k.mortes, cor: k.mortes ? "var(--late)" : void 0, sub: k.mortes ? `${k.mortesCrias} crias \xB7 ${k.mortes - k.mortesCrias} outros` : "nenhuma no per\xEDodo" }
  ] }), /* @__PURE__ */ React30.createElement("div", { className: "panel", style: { marginTop: 16 } }, /* @__PURE__ */ React30.createElement("h3", null, "Nascimentos por m\xEAs"), r.nascPorMes.length === 0 ? /* @__PURE__ */ React30.createElement("p", { className: "sub" }, "Nenhum nascimento lan\xE7ado em ", rot, ".") : /* @__PURE__ */ React30.createElement("div", { className: "mbars", role: "img", "aria-label": "Nascimentos por m\xEAs" }, r.nascPorMes.map(([mes, n]) => /* @__PURE__ */ React30.createElement("div", { className: "c", key: mes }, /* @__PURE__ */ React30.createElement("b", null, n), /* @__PURE__ */ React30.createElement("i", { style: { height: `${n / maxMes * 100}%` } }), /* @__PURE__ */ React30.createElement("span", null, mesCurto(mes))))), /* @__PURE__ */ React30.createElement(Lead, { rotulo: "Perda ao nascer (natimortos)", valor: `${k.taxaPerda.toFixed(0)}% \xB7 ${k.natimortos}`, cor: k.taxaPerda > 5 ? "var(--late)" : void 0 })), ownerMode && /* @__PURE__ */ React30.createElement(React30.Fragment, null, /* @__PURE__ */ React30.createElement("h2", { className: "h2", "data-testid": "painel-dinheiro" }, "Dinheiro de ", rot), /* @__PURE__ */ React30.createElement(Kpis, { itens: [
    { rotulo: "Vendas", valor: fmtBRL(k.receitaTotal), pequeno: true, sub: r.vendas.n ? `${r.vendas.n} animais${r.vendas.kg ? ` \xB7 ${fmtKg(r.vendas.kg)}` : ""}` : void 0 },
    { rotulo: "Pre\xE7o m\xE9dio por kg", valor: r.vendas.precoKg ? fmtBRL(r.vendas.precoKg) : "\u2014", pequeno: true, sub: r.vendas.precoKg ? "itens vendidos com peso" : "sem venda por peso" },
    { rotulo: "Custos", valor: fmtBRL(k.custoTotal), pequeno: true, sub: "IATF, toque, insumo e frete" },
    { rotulo: "Custo por bezerro", valor: fmtBRL(k.custoPorBezerro), pequeno: true, cor: "var(--amber)" },
    { rotulo: "Margem", valor: fmtBRL(k.margem), pequeno: true, cor: k.margem >= 0 ? "var(--green)" : "var(--late)" }
  ] }), k.receitaTotal === 0 && k.custoTotal === 0 && /* @__PURE__ */ React30.createElement("p", { className: "sub", style: { marginTop: 8 } }, "Ainda n\xE3o h\xE1 vendas ou custos lan\xE7ados em ", rot, ".")), /* @__PURE__ */ React30.createElement("h2", { className: "h2" }, "Atividade recente"), /* @__PURE__ */ React30.createElement("div", { className: "sheet" }, recentes.length === 0 ? /* @__PURE__ */ React30.createElement("div", { className: "empty" }, "Nada lan\xE7ado ainda.") : recentes.map((e) => /* @__PURE__ */ React30.createElement("div", { className: "led-r", key: e.id, style: { "--cols": "1fr auto", minHeight: 48 } }, /* @__PURE__ */ React30.createElement("span", { style: { fontSize: 14.5 } }, descreverEvento(e, dados, { semValores: !ownerMode })), /* @__PURE__ */ React30.createElement("span", { className: "m mut" }, formatarDataBR(e.data))))), /* @__PURE__ */ React30.createElement("details", { className: "ferr noprint" }, /* @__PURE__ */ React30.createElement("summary", null, "Ferramentas avan\xE7adas"), /* @__PURE__ */ React30.createElement("div", { className: "in2" }, /* @__PURE__ */ React30.createElement("button", { className: "btn quiet sm", onClick: onRecarregar }, /* @__PURE__ */ React30.createElement(RefreshCw, { size: 15 }), " Recarregar dados da planilha"), ownerMode && /* @__PURE__ */ React30.createElement("button", { className: "btn quiet sm", onClick: () => setConfirmar(true), disabled: sincronizando }, /* @__PURE__ */ React30.createElement(RefreshCw, { size: 15 }), " Sincronizar planilha agora")), ownerMode && confirmar && /* @__PURE__ */ React30.createElement(Aviso, { tipo: "info" }, "Isso regrava a planilha inteira com o que est\xE1 na tela (nada se perde; atualiza f\xF3rmulas, formata\xE7\xE3o e a aba Resumo). ", modoTeste ? "No modo teste n\xE3o faz nada de verdade." : "Pode levar alguns segundos.", /* @__PURE__ */ React30.createElement("div", { style: { marginTop: 8, display: "flex", gap: 8 } }, /* @__PURE__ */ React30.createElement("button", { className: "btn sm", onClick: async () => {
    setConfirmar(false);
    await onSync();
  } }, "Confirmar"), /* @__PURE__ */ React30.createElement("button", { className: "btn quiet sm", onClick: () => setConfirmar(false) }, "Cancelar")))));
}

// src/telas/Relatorios.jsx
import React31, { useMemo as useMemo27, useState as useState29 } from "react";
import { Printer, Download as Download2, FileDown as FileDown13, Loader2 as Loader219 } from "lucide-react";

// src/inventario.js
var CATS_INV = [
  { id: "mamando", nome: "Mamando" },
  { id: "desmamado", nome: "Desmamados" },
  { id: "novilha", nome: "Novilhas" },
  { id: "vaca", nome: "Vacas" },
  { id: "touro", nome: "Touros" },
  { id: "boi", nome: "Bois" }
];
var RESULTADOS = { brinco: "Conferido", mae: "Conferido pela m\xE3e", nao: "N\xE3o conferido" };
var ordemBrinco7 = (a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true });
var semAoPe = (l) => String(l || "").replace(" (ao p\xE9)", "");
var meses2 = (nasc, hoje) => {
  const x = nasc ? idadeMesesDias(nasc, hoje) : null;
  return x ? x.meses : null;
};
function categoriaInv(l) {
  if (l.cria) {
    if (l.status === "Mamando") return "mamando";
    if (l.status === "Desmamado") return "desmamado";
    return l.cat === "novilhas" ? "novilha" : l.cat === "bois" ? "boi" : "desmamado";
  }
  if (l.cat === "novilhas") return "novilha";
  if (l.cat === "vacas") return "vaca";
  if (l.cat === "touros") return "touro";
  return "boi";
}
function ultimosPesos(ix) {
  const out = /* @__PURE__ */ new Map();
  (ix.dados.eventos || []).forEach((e) => {
    if (e.tipo !== "pesagem" || e.anulada || !(Number(e.peso) > 0)) return;
    const k = e.criaId ? `c:${e.criaId}` : e.matrizId ? `m:${e.matrizId}` : "";
    if (!k) return;
    const a = out.get(k);
    if (!a || String(e.data) > a.data) out.set(k, { data: String(e.data).slice(0, 10), peso: Number(e.peso) });
  });
  return out;
}
function analisarInventario(ix, opcoes2) {
  const an = analisarConferencia(ix, opcoes2);
  const hoje = ix.hoje;
  const i = opcoes2 && opcoes2.rodada != null ? opcoes2.rodada : an.atual;
  const rod = an.rodadas[i];
  const naRod = (d) => d >= rod.inicio && (!rod.fim || d < rod.fim);
  const pesos = ultimosPesos(ix);
  const toques = ultimosToques(ix.dados.eventos);
  const porK = new Map(an.linhas.map((l) => [l.k, l]));
  const aoPe = /* @__PURE__ */ new Map();
  ix.crias.forEach((c) => {
    if (c.novilha || c.situacao !== "mamando" || !c.matrizId) return;
    const k = `m:${c.matrizId}`;
    const a = aoPe.get(k);
    if (!a || String(c.nascData) > String(a.nascData)) aoPe.set(k, c);
  });
  const out = an.linhas.map((l) => {
    const cat = categoriaInv(l);
    const m = l.matriz;
    const c = l.cria;
    const vRod = (an.vistos.get(l.k) || []).filter((v) => naRod(v.data));
    const vMan = vRod.filter((v) => v.manejo);
    const lotesConf = [...new Set(vMan.map((v) => v.lote).filter(Boolean))];
    let resultado = vRod.length ? "brinco" : "nao";
    let viaMae = null;
    if (resultado === "nao" && cat === "mamando" && c && c.matrizId) {
      const mae = porK.get(`m:${c.matrizId}`);
      const vMae = mae ? (an.vistos.get(mae.k) || []).filter((v) => naRod(v.data) && v.manejo) : [];
      if (vMae.length) {
        resultado = "mae";
        viaMae = vMae[0];
      }
    }
    const conf = vMan[0] || viaMae || vRod[0] || null;
    const loteSistema = semAoPe(l.lote);
    const loteConferido = vMan[0] && vMan[0].lote || viaMae && viaMae.lote || "";
    const nasc = m ? m.dataNascimento || (ix.criaDaMatriz.get(m.id) || {}).nascData || "" : c ? c.nascData || "" : "";
    const prev = m && m.status === "Cheia" ? previsaoPartoInfo(m.id, ix.dados.eventos) : null;
    const partos = m ? ix.partos.get(m.id) || [] : [];
    const cAoPe = m ? aoPe.get(l.k) : null;
    const peso = c && c.pesoAtual && c.pesoData && c.pesoData !== c.nascData ? { peso: c.pesoAtual, data: c.pesoData } : pesos.get(l.k) || (m && ix.ultimoPeso ? ix.ultimoPeso(m.brinco) : null) || null;
    const notas = vMan.map((v) => v.nota).filter(Boolean);
    const pend = vMan.find((v) => v.mudar === "pendente");
    const idade = meses2(nasc, hoje);
    return {
      bezerraVelha: !!(c && c.sexo === "F\xEAmea" && idade !== null && idade >= 12 && (l.status === "Mamando" || l.status === "Desmamado")),
      k: l.k,
      brinco: l.brinco,
      cat,
      catNome: (CATS_INV.find((x) => x.id === cat) || {}).nome,
      rot: l.rot,
      status: l.status,
      sexo: c ? c.sexo === "F\xEAmea" ? "F" : "M" : m ? "F" : "M",
      raca: m ? m.raca || "" : c ? racaDoHistorico(c.nasc) || c.nasc && c.nasc.raca || "" : "",
      nasc,
      idadeMeses: meses2(nasc, hoje),
      mae: c ? c.maeBrinco || "" : "",
      maeK: c && c.matrizId ? `m:${c.matrizId}` : "",
      criaAoPe: cAoPe ? { brinco: cAoPe.brinco || "s/ n\xBA", k: `c:${cAoPe.id}`, nasc: cAoPe.nascData } : null,
      previsao: prev && prev.data ? prev.data : "",
      nPartos: partos.length,
      ultimoParto: partos[0] ? partos[0].data : "",
      toque: m ? toques.get(m.id) || null : null,
      // v11.5: último toque (com a data)
      peso: peso && peso.peso ? peso : null,
      loteSistema,
      loteConferido,
      lotesConf,
      // bezerro mamando acompanha a mãe: a divergência de lote fica só na mãe
      loteDif: !!(cat !== "mamando" && loteConferido && !mesmoLote(loteSistema, loteConferido)),
      semLote: !loteSistema,
      duplo: lotesConf.length > 1,
      resultado,
      conf,
      notas,
      motivos: l.motivos,
      suspeita: resultado === "nao" && l.motivos.length > 0,
      ultimoVisto: l.ultimo || null,
      diasSemVer: l.diasSemVer,
      rodadasVistas: l.rodadas.map((x) => !!x),
      // v11.5: qualquer registro, de qualquer data
      ultimoAntes: !vRod.length && l.ultimo ? l.ultimo : null,
      confirmada: !!l.confirmada,
      faltouTodas: an.rodadas.length > 1 && l.faltouTodas,
      pendencia: pend && m ? { manejoId: pend.id, animal: m.id } : null,
      novilhaQuePariu: !!(m && m.categoria === "Novilha" && partos.length > 0)
    };
  });
  out.sort((a, b) => CATS_INV.findIndex((x) => x.id === a.cat) - CATS_INV.findIndex((x) => x.id === b.cat) || ordemBrinco7(a.brinco, b.brinco));
  return { ...an, rodada: rod, iRodada: i, animais: out };
}
function resumoInventario(inv) {
  const conta = (ls) => ({
    total: ls.filter((l) => !l.confirmada).length,
    aConfirmar: ls.filter((l) => l.confirmada).length,
    brinco: ls.filter((l) => l.resultado === "brinco").length,
    mae: ls.filter((l) => l.resultado === "mae").length,
    nao: ls.filter((l) => l.resultado === "nao").length,
    loteDif: ls.filter((l) => l.loteDif).length
  });
  const porCat = CATS_INV.map((c) => ({ ...c, ...conta(inv.animais.filter((l) => l.cat === c.id)) })).filter((c) => c.total + c.aConfirmar > 0);
  const tot = conta(inv.animais);
  return {
    ...tot,
    porCat,
    vivos: tot.brinco + tot.mae,
    semCadastro: inv.semCadastro.length,
    fora: inv.fora.length,
    duplos: inv.animais.filter((l) => l.duplo).length,
    suspeitas: inv.animais.filter((l) => l.suspeita).length,
    pendLote: inv.animais.filter((l) => l.pendencia && l.loteDif).length,
    novilhasQuePariram: inv.animais.filter((l) => l.novilhaQuePariu).length
  };
}
function lotesInventario(inv) {
  const conf = /* @__PURE__ */ new Map();
  inv.animais.forEach((l) => {
    if (!l.loteConferido) return;
    const k = padronizarLote(l.loteConferido, []);
    if (!conf.has(k)) conf.set(k, { lote: l.loteConferido, n: 0, igual: 0, dif: 0, porCat: {}, de: {}, semCad: 0, fora: 0 });
    const x = conf.get(k);
    x.n++;
    if (l.cat === "mamando") x.aoPe = (x.aoPe || 0) + 1;
    else if (l.loteDif) {
      x.dif++;
      const de = l.loteSistema || "(sem lote)";
      x.de[de] = (x.de[de] || 0) + 1;
    } else x.igual++;
    x.porCat[l.catNome] = (x.porCat[l.catNome] || 0) + 1;
  });
  const extra = (lt, campo2) => {
    if (!lt) return;
    const k = padronizarLote(lt, []);
    if (!conf.has(k)) conf.set(k, { lote: lt, n: 0, igual: 0, dif: 0, porCat: {}, de: {}, semCad: 0, fora: 0 });
    conf.get(k)[campo2]++;
  };
  inv.semCadastro.forEach((x) => extra(x.lote, "semCad"));
  inv.fora.forEach((x) => extra(x.lote, "fora"));
  const sis = /* @__PURE__ */ new Map();
  inv.animais.forEach((l) => {
    if (l.confirmada) return;
    const lt = l.loteSistema || "(sem lote)";
    if (!sis.has(lt)) sis.set(lt, { lote: lt, n: 0, conferidos: 0, nao: 0 });
    const x = sis.get(lt);
    x.n++;
    if (l.resultado === "nao") x.nao++;
    else x.conferidos++;
  });
  return {
    conferidos: [...conf.values()].sort((a, b) => b.n + b.semCad + b.fora - (a.n + a.semCad + a.fora)),
    sistema: [...sis.values()].sort((a, b) => b.n - a.n)
  };
}

// src/naoPassaram.js
var br3 = (d) => d ? formatarDataBR(d) : "";
var ordemBrinco8 = (a, b) => String(a).localeCompare(String(b), "pt-BR", { numeric: true });
var pct2 = (a, b) => b ? `${Math.round(a / b * 100)}%` : "\u2014";
var colunas = (pares) => pares.map(([k, label, extra]) => ({ k, label, ...extra || {} }));
var txtVisto = (v) => v ? `${br3(v.data)} \xB7 ${String(v.fonte).replace("(Prenhe)", "(Cheia)")}${v.lote ? ` \xB7 lote ${v.lote}` : ""}` : "nunca aparece em registro";
function oQueFazer(l, hoje) {
  const base = "Se saiu da fazenda: lan\xE7ar venda ou morte. Se est\xE1: anotar o brinco no pr\xF3ximo manejo.";
  if (l.cat === "vaca" || l.cat === "novilha") {
    if (l.status === "Descarte") return `Marcada para descarte e n\xE3o passou: ver se j\xE1 saiu. ${base}`;
    if (l.status === "Cheia" && l.previsao && l.previsao < hoje) return `Previs\xE3o de parto venceu em ${br3(l.previsao)}: pode ter parido sem lan\xE7ar. Procurar a vaca com bezerro. ${base}`;
    if (l.status === "Cheia" && l.previsao) return `Cheia, parto previsto para ${br3(l.previsao)}: procurar na maternidade. ${base}`;
    if (l.ultimoParto && diasEntre(l.ultimoParto, hoje) <= 90) return `Pariu em ${br3(l.ultimoParto)}: procurar com a cria ao p\xE9. ${base}`;
    if (l.motivos.length) return `J\xE1 era suspeita (${l.motivos.join("; ")}). ${base}`;
    return `Procurar no pasto. ${base}`;
  }
  if (l.cat === "mamando") {
    return l.maeNaoPassou ? `M\xE3e${l.mae ? ` ${l.mae}` : ""} tamb\xE9m n\xE3o passou: procurar as duas. Se a cria morreu, lan\xE7ar a morte.` : `M\xE3e${l.mae ? ` ${l.mae}` : ""} apareceu em registro da rodada, mas a cria n\xE3o: ver se continua ao p\xE9. Se morreu, lan\xE7ar a morte.`;
  }
  if (l.cat === "desmamado") return `Procurar. ${base}`;
  if (l.cat === "touro") return `Touro vivo no cadastro: ver se est\xE1 no pasto. Se saiu, dar a sa\xEDda em Rebanho > Touros.`;
  return `Boi no cadastro: ver se est\xE1 no pasto. Se foi vendido ou morreu, dar a sa\xEDda em Rebanho > Bois.`;
}
function linhaDe(l, ix, toques, hoje) {
  const m = l.k.startsWith("m:") ? ix.matPorId.get(l.k.slice(2)) : null;
  const t = m ? toques.get(m.id) : null;
  const serv = m ? ultimoServico(ix.dados, m.id).texto : "";
  const v = l.ultimoVisto;
  return {
    k: l.k,
    cat: l.cat,
    brinco: l.brinco,
    categoria: [l.rot, l.raca].filter(Boolean).join(" \xB7 ") || "\u2014",
    lote: l.loteSistema || (l.cat === "mamando" ? "(ao p\xE9 da m\xE3e)" : "sem lote"),
    situacao: l.status || "\u2014",
    dataToque: t ? br3(t.data) : m ? "sem toque" : "",
    toque: t ? `${resultadoToqueDg(t)}${antesDoParto(t, l.ultimoParto)}` : "",
    previsao: l.previsao ? br3(l.previsao) : "",
    ultimoParto: l.ultimoParto ? br3(l.ultimoParto) : m ? "sem parto" : "",
    partos: m ? l.nPartos + (parseInt(m.partosAnteriores, 10) || 0) : "",
    criaAoPe: l.criaAoPe ? `${l.criaAoPe.brinco} (${br3(l.criaAoPe.nasc)})` : "",
    servico: serv || (m ? "\u2014" : ""),
    mae: l.mae ? `${l.mae}${l.maeNaoPassou ? " (tamb\xE9m n\xE3o passou)" : ""}` : "",
    nascimento: l.nasc ? `${br3(l.nasc)}${l.idadeMeses !== null ? ` \xB7 ${l.idadeMeses} m` : ""}` : "",
    peso: l.peso ? `${String(l.peso.peso).replace(".", ",")} kg${l.peso.data ? ` (${br3(l.peso.data)})` : ""}` : "",
    visto: txtVisto(v),
    diasSemVer: l.diasSemVer === null || l.diasSemVer === void 0 ? "" : l.diasSemVer,
    rodadas: l.rodadasVistas.length > 1 ? `${l.rodadasVistas.filter((x) => !x).length} de ${l.rodadasVistas.length}` : "",
    suspeita: l.motivos.join("; "),
    acao: oQueFazer(l, hoje),
    anotacao: " ",
    // em branco, para escrever no PDF impresso
    _l: l
  };
}
var COL_VACA = colunas([
  ["brinco", "Brinco", { mono: true }],
  ["categoria", "Categoria", { quebra: true }],
  ["lote", "Lote no sistema", { quebra: true }],
  ["situacao", "Situa\xE7\xE3o"],
  ["dataToque", "Data do toque", { mono: true }],
  ["toque", "Resultado do toque"],
  ["previsao", "Previs\xE3o de parto", { mono: true }],
  ["ultimoParto", "\xDAltimo parto", { mono: true }],
  ["partos", "Partos", { align: "right", mono: true }],
  ["servico", "\xDAltimo servi\xE7o", { quebra: true }],
  ["visto", "\xDAltima vez que apareceu", { quebra: true }],
  ["diasSemVer", "Dias sem ver", { align: "right", mono: true }],
  ["rodadas", "Rodadas sem passar", { align: "right" }],
  ["acao", "O que fazer", { quebra: true, largura: 48 }],
  ["anotacao", "Anota\xE7\xE3o do curral", { quebra: true, largura: 32 }]
]);
var COL_CRIA = colunas([
  ["brinco", "Brinco", { mono: true }],
  ["categoria", "Categoria", { quebra: true }],
  ["lote", "Lote (o da m\xE3e)", { quebra: true }],
  ["situacao", "Situa\xE7\xE3o"],
  ["nascimento", "Nascimento", { mono: true }],
  ["mae", "M\xE3e", { quebra: true }],
  ["peso", "\xDAltimo peso", { quebra: true }],
  ["visto", "\xDAltima vez que apareceu", { quebra: true }],
  ["diasSemVer", "Dias sem ver", { align: "right", mono: true }],
  ["rodadas", "Rodadas sem passar", { align: "right" }],
  ["acao", "O que fazer", { quebra: true, largura: 55 }],
  ["anotacao", "Anota\xE7\xE3o do curral", { quebra: true, largura: 36 }]
]);
var COL_TOURO = colunas([
  ["brinco", "Brinco", { mono: true }],
  ["categoria", "Tipo", { quebra: true }],
  ["lote", "Lote no sistema", { quebra: true }],
  ["situacao", "Situa\xE7\xE3o"],
  ["peso", "\xDAltimo peso", { quebra: true }],
  ["visto", "\xDAltima vez que apareceu", { quebra: true }],
  ["diasSemVer", "Dias sem ver", { align: "right", mono: true }],
  ["rodadas", "Rodadas sem passar", { align: "right" }],
  ["acao", "O que fazer", { quebra: true, largura: 60 }],
  ["anotacao", "Anota\xE7\xE3o do curral", { quebra: true, largura: 40 }]
]);
var COLS_SEC = { vaca: COL_VACA, novilha: COL_VACA, mamando: COL_CRIA, desmamado: COL_CRIA, touro: COL_TOURO, boi: COL_TOURO };
function relatorioNaoPassaram(ix, opcoes2) {
  const op = opcoes2 || {};
  const hoje = ix.hoje || todayISO();
  const inv = analisarInventario(ix, { rodada: op.rodada });
  const rod = inv.rodada;
  const multi = inv.rodadas.length > 1;
  const toques = ultimosToques(ix.dados.eventos);
  const noSis = inv.animais.filter((l) => !l.confirmada);
  const porK = new Map(inv.animais.map((l) => [l.k, l]));
  inv.animais.forEach((l) => {
    if (l.cat === "mamando" && l.maeK) {
      const mae = porK.get(l.maeK);
      l.maeNaoPassou = !!(mae && mae.resultado === "nao");
    }
  });
  let faltam = inv.animais.filter((l) => l.resultado === "nao");
  if (op.cat) faltam = faltam.filter((l) => l.cat === op.cat);
  if (op.lote) faltam = faltam.filter((l) => l.loteSistema === op.lote);
  const linhas = faltam.map((l) => linhaDe(l, ix, toques, hoje)).sort((a, b) => ordemBrinco8(a.brinco, b.brinco));
  const nao = noSis.filter((l) => l.resultado === "nao").length;
  const passaram = noSis.length - nao;
  const filtroTxt = [op.cat ? (CATS_INV.find((c) => c.id === op.cat) || {}).nome : "", op.lote ? `lote ${op.lote}` : ""].filter(Boolean).join(" \xB7 ");
  const porCat = CATS_INV.map((c) => {
    const ls = noSis.filter((l) => l.cat === c.id);
    return { nome: c.nome, total: ls.length, passaram: ls.filter((l) => l.resultado !== "nao").length, nao: ls.filter((l) => l.resultado === "nao").length };
  }).filter((c) => c.total > 0);
  const lotes = /* @__PURE__ */ new Map();
  noSis.forEach((l) => {
    const k = l.loteSistema || (l.cat === "mamando" ? "(ao p\xE9 da m\xE3e)" : "sem lote");
    if (!lotes.has(k)) lotes.set(k, { lote: k, total: 0, nao: 0, cats: {} });
    const x = lotes.get(k);
    x.total++;
    if (l.resultado === "nao") {
      x.nao++;
      x.cats[l.catNome] = (x.cats[l.catNome] || 0) + 1;
    }
  });
  const secoes = [
    {
      titulo: "Resumo por categoria",
      colunas: colunas([["nome", "Categoria"], ["total", "No sistema", { align: "right", mono: true }], ["passaram", "Passaram", { align: "right", mono: true }], ["nao", "N\xE3o passaram", { align: "right", mono: true }], ["pct", "% que faltou", { align: "right", mono: true }]]),
      linhas: [...porCat.map((c) => ({ ...c, pct: pct2(c.nao, c.total) })), { nome: "Total", total: noSis.length, passaram, nao, pct: pct2(nao, noSis.length) }]
    },
    {
      titulo: "Resumo por lote no sistema",
      nota: "Lote do cadastro. Bezerro mamando fica com o lote da m\xE3e.",
      colunas: colunas([["lote", "Lote"], ["total", "No sistema", { align: "right", mono: true }], ["nao", "N\xE3o passaram", { align: "right", mono: true }], ["cats", "Quem faltou", { quebra: true }]]),
      linhas: [...lotes.values()].sort((a, b) => b.nao - a.nao || ordemBrinco8(a.lote, b.lote)).map((x) => ({ lote: x.lote, total: x.total, nao: x.nao, cats: Object.entries(x.cats).map(([k, n]) => `${k} ${n}`).join(" \xB7 ") }))
    }
  ];
  const sus = linhas.filter((r) => r._l.suspeita);
  if (sus.length) {
    secoes.push({
      titulo: "Mais suspeitos (j\xE1 pesavam contra na Produtividade)",
      nota: "N\xE3o passaram e j\xE1 tinham sinal de problema: nunca pariu, vazia h\xE1 muito tempo, previs\xE3o de parto vencida. S\xE3o os primeiros candidatos a venda ou morte sem lan\xE7amento.",
      fonte: 7.5,
      colunas: colunas([["brinco", "Brinco", { mono: true }], ["categoria", "Categoria", { quebra: true }], ["lote", "Lote no sistema", { quebra: true }], ["situacao", "Situa\xE7\xE3o"], ["dataToque", "Data do toque", { mono: true }], ["toque", "Resultado do toque"], ["ultimoParto", "\xDAltimo parto", { mono: true }], ["suspeita", "Por que \xE9 suspeita", { quebra: true }], ["visto", "\xDAltima vez que apareceu", { quebra: true }], ["anotacao", "Anota\xE7\xE3o do curral", { quebra: true, largura: 40 }]]),
      linhas: sus
    });
  }
  CATS_INV.forEach((c) => {
    const ls = linhas.filter((r) => r.cat === c.id);
    if (!ls.length) return;
    secoes.push({
      titulo: `${c.nome} que n\xE3o passaram`,
      nota: c.id === "mamando" ? "Bezerros mamando s\xF3 ficam aqui quando nem o brinco deles nem o da m\xE3e passou no curral." : c.id === "vaca" || c.id === "novilha" ? 'Data e resultado do toque s\xE3o do \xFAltimo toque lan\xE7ado para a vaca. A coluna "Anota\xE7\xE3o do curral" fica em branco para voc\xEA escrever no PDF impresso.' : void 0,
      fonte: 7.5,
      colunas: multi ? COLS_SEC[c.id] : COLS_SEC[c.id].filter((x) => x.k !== "rodadas"),
      linhas: ls
    });
  });
  const peloMae = op.cat && op.cat !== "mamando" || op.lote ? [] : inv.animais.filter((l) => l.resultado === "mae").sort((a, b) => ordemBrinco8(a.brinco, b.brinco));
  if (peloMae.length) {
    secoes.push({
      titulo: "Bezerros contados s\xF3 pela m\xE3e (brinco n\xE3o anotado)",
      nota: 'N\xE3o est\xE3o em "n\xE3o passaram": a m\xE3e passou no curral. Mas o brinco do bezerro n\xE3o foi anotado em nenhum manejo da rodada.',
      colunas: colunas([["brinco", "Brinco", { mono: true }], ["mae", "M\xE3e", { mono: true }], ["nascimento", "Nascimento", { mono: true }], ["quando", "M\xE3e passou em", { quebra: true }]]),
      linhas: peloMae.map((l) => ({ brinco: l.brinco, mae: l.mae, nascimento: l.nasc ? `${br3(l.nasc)}${l.idadeMeses !== null ? ` \xB7 ${l.idadeMeses} m` : ""}` : "", quando: l.conf ? `${br3(l.conf.data)} \xB7 ${l.conf.fonte}` : "" }))
    });
  }
  return {
    titulo: `Animais que n\xE3o passaram no curral${filtroTxt ? ` \xB7 ${filtroTxt}` : ""}`,
    subtitulo: `${rod.nome}: desde ${br3(rod.inicio)}${rod.fim ? ` at\xE9 ${br3(rod.fim)}` : ""} \xB7 gerado em ${br3(hoje)}`,
    resumo: [
      { rotulo: "No sistema", valor: noSis.length },
      { rotulo: "Passaram", valor: `${passaram} (${pct2(passaram, noSis.length)})` },
      { rotulo: "N\xE3o passaram", valor: nao },
      { rotulo: "Suspeitos", valor: inv.animais.filter((l) => l.suspeita).length },
      ...inv.rodadas.length > 1 ? [{ rotulo: "Faltaram em todas as rodadas", valor: inv.animais.filter((l) => l.faltouTodas).length }] : []
    ],
    secoes: secoes.map((s2) => ({ ...s2, linhas: s2.linhas.map(({ _l, k, cat, ...r }) => r) })),
    paisagem: true
  };
}

// src/telas/Relatorios.jsx
function Relatorios({ anoSel, dados, ano, hoje, ownerMode, onExcel, onExcelRelatorio }) {
  const lista5 = RELATORIOS_APP.filter((r) => ownerMode || r.todos);
  const [aba, setAba] = useState29(lista5[0].id);
  const [tipoPlan, setTipoPlan] = useState29("matrizes");
  const [gerando, setGerando] = useState29(false);
  const [erroPdf, setErroPdf] = useState29("");
  const abas = [...lista5.map((r) => ({ id: r.id, label: r.curto })), ...ownerMode ? [{ id: "planilha", label: "Planilha" }] : []];
  const def = lista5.find((r) => r.id === aba) || (aba === "planilha" ? null : lista5[0]);
  const rel = useMemo27(() => {
    if (!def) return null;
    if (def.id === "curral") return relatorioNaoPassaram(indiceRebanho(dados, hoje), {});
    return montarRelatorioApp(def.id, dados, ano, hoje, { dono: ownerMode });
  }, [def && def.id, dados, ano, hoje, ownerMode]);
  const evsAno = useMemo27(() => filtrarPorAno(dados.eventos, ano), [dados.eventos, ano]);
  const linhasPlan = useMemo27(
    () => aba === "planilha" && ownerMode ? linhasPlanilha(tipoPlan, { matrizes: dados.matrizes, touros: dados.touros, eventos: evsAno, todosEventos: dados.eventos }) : [],
    [aba, tipoPlan, dados, evsAno, ownerMode]
  );
  async function pdf() {
    if (!rel || gerando) return;
    setGerando(true);
    setErroPdf("");
    try {
      await baixarPDF({ ...rel, subtitulo: rel.subtitulo || (def.porAno ? `Ano de gest\xE3o: ${rotuloAno(ano)}` : "Situa\xE7\xE3o de hoje") }, { paisagem: !!rel.paisagem });
    } catch (e) {
      console.error(e);
      setErroPdf("N\xE3o consegui gerar o PDF agora. Abra o app uma vez com internet e tente de novo.");
    }
    setGerando(false);
  }
  return /* @__PURE__ */ React31.createElement("div", { className: "wrap" }, /* @__PURE__ */ React31.createElement("div", { className: "head" }, /* @__PURE__ */ React31.createElement("div", null, /* @__PURE__ */ React31.createElement("small", null, ownerMode ? "Propriet\xE1rio" : "Funcion\xE1rio", " \xB7 ", rotuloAno(ano)), /* @__PURE__ */ React31.createElement("h1", null, aba === "planilha" ? "Planilha" : "Relat\xF3rios")), /* @__PURE__ */ React31.createElement("div", { className: "acts noprint" }, anoSel, def && /* @__PURE__ */ React31.createElement("button", { className: "btn sm", onClick: pdf, disabled: gerando }, gerando ? /* @__PURE__ */ React31.createElement(Loader219, { size: 16, className: "spin" }) : /* @__PURE__ */ React31.createElement(FileDown13, { size: 16 }), " PDF"), def && /* @__PURE__ */ React31.createElement("button", { className: "btn quiet sm", onClick: () => window.print() }, /* @__PURE__ */ React31.createElement(Printer, { size: 16 }), " Imprimir"), def && ownerMode && /* @__PURE__ */ React31.createElement("button", { className: "btn ghost sm", onClick: () => onExcelRelatorio(rel) }, /* @__PURE__ */ React31.createElement(Download2, { size: 16 }), " Excel"), aba === "planilha" && ownerMode && /* @__PURE__ */ React31.createElement("button", { className: "btn ghost sm", onClick: onExcel }, /* @__PURE__ */ React31.createElement(Download2, { size: 16 }), " Excel completo de ", rotuloAno(ano)))), erroPdf && /* @__PURE__ */ React31.createElement("p", { className: "late", role: "alert" }, erroPdf), /* @__PURE__ */ React31.createElement(IndexTabs, { tabs: abas, value: aba, onChange: setAba, rotulo: "Relat\xF3rios" }), /* @__PURE__ */ React31.createElement("div", { className: "sheet pad" }, def && rel && /* @__PURE__ */ React31.createElement(React31.Fragment, null, /* @__PURE__ */ React31.createElement("h2", { className: "h2", style: { marginTop: 0 } }, rel.titulo), rel.subtitulo && /* @__PURE__ */ React31.createElement("p", { className: "sub" }, rel.subtitulo), !def.porAno && /* @__PURE__ */ React31.createElement("p", { className: "sub" }, "Este relat\xF3rio mostra a situa\xE7\xE3o de hoje e n\xE3o muda com o ano escolhido."), /* @__PURE__ */ React31.createElement(Kpis, { itens: rel.resumo.map((r) => ({ rotulo: r.rotulo, valor: r.valor })) }), rel.secoes.map((s2) => /* @__PURE__ */ React31.createElement(SecaoRelatorio, { key: s2.titulo, secao: s2 }))), aba === "planilha" && ownerMode && /* @__PURE__ */ React31.createElement(React31.Fragment, null, /* @__PURE__ */ React31.createElement("p", { className: "sub" }, "Os dados brutos de cada aba, como est\xE3o na planilha. Os lan\xE7amentos mostram s\xF3 ", rotuloAno(ano), "; matrizes e touros aparecem inteiros."), /* @__PURE__ */ React31.createElement("div", { className: "seg", style: { flexWrap: "wrap", marginBottom: 14 }, role: "group", "aria-label": "Aba da planilha" }, ABAS_EXCEL.map(([nome, tipo]) => /* @__PURE__ */ React31.createElement("button", { key: tipo, "aria-pressed": tipoPlan === tipo, onClick: () => setTipoPlan(tipo), style: { flex: "0 0 auto", minHeight: 40, fontSize: 13 } }, nome))), /* @__PURE__ */ React31.createElement(TabelaLinhas, { rows: linhasPlan }))));
}

// src/telas/Cadastros.jsx
import React32, { useState as useState30 } from "react";
import { Plus as Plus11, X as X5, RotateCcw } from "lucide-react";
function Lista2({ def, dados, onSalvar }) {
  const itens2 = itensCadastro(dados, def.id, valoresUsados(dados, def.id));
  const [novo, setNovo] = useState30("");
  const [aberto, setAberto] = useState30(false);
  const ativos2 = itens2.filter((x) => x.ativo);
  const inativos = itens2.filter((x) => !x.ativo);
  function salvar2(lista5) {
    return onSalvar(cadastrosParaSalvar(dados, def.id, lista5));
  }
  function adicionar() {
    const v = novo.trim();
    if (!v) return;
    const ja = itens2.find((x) => x.v.toLowerCase() === v.toLowerCase());
    salvar2(ja ? itens2.map((x) => x === ja ? { ...x, ativo: true } : x) : [...itens2, { v, ativo: true, salvo: true }]);
    setNovo("");
  }
  const alternar = (it) => salvar2(itens2.map((x) => x === it ? { ...x, ativo: !x.ativo } : x));
  return /* @__PURE__ */ React32.createElement("section", { className: "fx-card fx-cad", "data-testid": `cad-${def.id}` }, /* @__PURE__ */ React32.createElement("h3", null, def.titulo, /* @__PURE__ */ React32.createElement("span", null, ativos2.length)), /* @__PURE__ */ React32.createElement("p", null, def.desc), /* @__PURE__ */ React32.createElement("div", { className: "vals" }, ativos2.map((x) => /* @__PURE__ */ React32.createElement("span", { className: "v", key: x.v }, x.v, /* @__PURE__ */ React32.createElement("button", { "aria-label": `Desativar ${x.v}`, title: "Desativar (some das op\xE7\xF5es)", onClick: () => alternar(x) }, /* @__PURE__ */ React32.createElement(X5, { size: 13 })))), !aberto ? /* @__PURE__ */ React32.createElement("button", { className: "v add", onClick: () => setAberto(true) }, /* @__PURE__ */ React32.createElement(Plus11, { size: 13 }), " adicionar") : /* @__PURE__ */ React32.createElement("span", { className: "v add", style: { padding: "0 4px 0 10px" } }, /* @__PURE__ */ React32.createElement("input", { autoFocus: true, value: novo, onChange: (e) => setNovo(e.target.value), onKeyDown: (e) => {
    if (e.key === "Enter") adicionar();
    if (e.key === "Escape") setAberto(false);
  }, placeholder: "Novo item", "aria-label": `Novo item em ${def.titulo}` }), /* @__PURE__ */ React32.createElement("button", { onClick: adicionar, "aria-label": "Adicionar" }, /* @__PURE__ */ React32.createElement(Plus11, { size: 14 })))), inativos.length > 0 && /* @__PURE__ */ React32.createElement("div", { className: "vals", style: { marginTop: 8 } }, /* @__PURE__ */ React32.createElement("small", { className: "mut", style: { width: "100%" } }, "Desativados (n\xE3o aparecem nas op\xE7\xF5es):"), inativos.map((x) => /* @__PURE__ */ React32.createElement("span", { className: "v off", key: x.v }, x.v, /* @__PURE__ */ React32.createElement("button", { "aria-label": `Reativar ${x.v}`, title: "Reativar", onClick: () => alternar(x) }, /* @__PURE__ */ React32.createElement(RotateCcw, { size: 12 }))))));
}
function Cadastros({ dados, onSalvarCadastros, scriptAntigo }) {
  const [msg, setMsg] = useState30(null);
  function salvar2(json3) {
    const r = onSalvarCadastros(json3);
    setMsg(r ? { tipo: "erro", t: r } : null);
  }
  return /* @__PURE__ */ React32.createElement("div", { className: "wrap" }, /* @__PURE__ */ React32.createElement("div", { className: "head" }, /* @__PURE__ */ React32.createElement("div", null, /* @__PURE__ */ React32.createElement("small", null, "S\xF3 o propriet\xE1rio"), /* @__PURE__ */ React32.createElement("h1", null, "Cadastros"))), /* @__PURE__ */ React32.createElement("p", { className: "sub", style: { marginTop: -6 } }, "As listas que aparecem nos campos do app. Toque no \xD7 para desativar um item (ele some das op\xE7\xF5es, mas o que j\xE1 foi lan\xE7ado continua igual). Os itens j\xE1 usados nos lan\xE7amentos aparecem aqui sozinhos."), scriptAntigo && /* @__PURE__ */ React32.createElement(Aviso, null, "Para gravar os cadastros a planilha precisa do script 15. Implante a vers\xE3o nova do script (fonte/Code_v15.gs). Enquanto isso as mudan\xE7as ficam s\xF3 na tela."), msg && /* @__PURE__ */ React32.createElement(Aviso, { onClose: () => setMsg(null) }, msg.t), LISTAS_CADASTRO.map((d) => /* @__PURE__ */ React32.createElement(Lista2, { key: d.id, def: d, dados, onSalvar: salvar2 })));
}

// src/telas/Inventario.jsx
import React33, { useMemo as useMemo28, useState as useState31 } from "react";
import { Search as Search10, FileDown as FileDown14, Loader2 as Loader220, CheckCircle2 as CheckCircle22 } from "lucide-react";

// src/ferramentas/novilhas12m.js
function planoNovilhas12m(dados, hoje, agora) {
  const ix = indiceRebanho(dados, hoje);
  const inv = analisarInventario(ix);
  const porK = new Map(inv.animais.map((l) => [l.k, l]));
  const vistasConfirmar = new Set(inv.confirmadas.map((c) => c.id));
  const now = agora || (/* @__PURE__ */ new Date()).toISOString();
  const out = { matrizes: [], pulados: [], porSituacao: {} };
  ix.crias.forEach((c) => {
    if (c.novilha || c.sexo !== "F\xEAmea" || !c.nascData || diasEntre(c.nascData, hoje) <= 365) return;
    const naFazenda2 = c.situacao === "mamando" || c.situacao === "desmamado" || c.situacao === "confirmar" && vistasConfirmar.has(c.id);
    if (!naFazenda2) return;
    const brinco = String(c.brinco || "").trim();
    if (!brinco) {
      out.pulados.push({ brinco: "s/ n\xBA", nasc: c.nascData, motivo: "sem brinco" });
      return;
    }
    const dup = dados.matrizes.find((m) => String(m.brinco).trim() === brinco && m.status !== "Vendida" && m.status !== "Morta");
    if (dup) {
      out.pulados.push({ brinco, nasc: c.nascData, motivo: `j\xE1 existe matriz ativa ${dup.brinco} (${dup.categoria})` });
      return;
    }
    const l = porK.get(`c:${c.id}`);
    const lote = padronizarLote(l && l.loteConferido || "NOVILHAS", dados.matrizes);
    out.porSituacao[c.situacao] = (out.porSituacao[c.situacao] || 0) + 1;
    out.matrizes.push({
      id: idNovilha(c.id),
      brinco: /^\d+$/.test(brinco) ? Number(brinco) : brinco,
      categoria: "Novilha",
      raca: racaDoHistorico(c.nasc) || "",
      lote,
      dataNascimento: c.nascData,
      partosAnteriores: 0,
      status: "Vazia",
      destino: "",
      dataBaixa: "",
      motivoBaixa: "",
      createdAt: now,
      _info: `${c.situacao} \xB7 ${Math.floor(diasEntre(c.nascData, hoje) / 30.44)} m \xB7 m\xE3e ${c.maeBrinco || "?"}`
    });
  });
  return out;
}

// src/telas/Inventario.jsx
var ordemBr = (a, b) => String(a.brinco).localeCompare(String(b.brinco), "pt-BR", { numeric: true });
var br4 = (d) => d ? formatarDataBR(d) : "";
var pct3 = (a, b) => b ? `${Math.round(a / b * 100)}%` : "\u2014";
var COR_RES = { brinco: "var(--green)", mae: "var(--blue, #6aa5d8)", nao: "var(--amber)" };
var txtCat = (l) => [l.rot, l.sexo === "F" ? "f\xEAmea" : "macho", l.raca].filter(Boolean).join(" \xB7 ");
var txtNasc = (l) => l.nasc ? `${br4(l.nasc)}${l.idadeMeses !== null ? ` \xB7 ${l.idadeMeses} m` : ""}` : "";
var txtFam = (l) => l.mae ? `m\xE3e ${l.mae}` : l.criaAoPe ? `cria ao p\xE9 ${l.criaAoPe.brinco}` : "";
var txtSit = (l) => {
  if (l.cat === "vaca" || l.cat === "novilha") {
    const p = l.previsao ? `previs\xE3o ${br4(l.previsao)}` : l.ultimoParto ? `\xFAlt. parto ${br4(l.ultimoParto)}` : "sem parto";
    return [l.status, p, l.toque ? `toque ${rotuloToque(l.toque)}${antesDoParto(l.toque, l.ultimoParto)}` : "sem toque", l.cat === "novilha" && l.peso ? `${l.peso.peso} kg` : ""].filter(Boolean).join(" \xB7 ");
  }
  return [l.status, l.peso ? `${l.peso.peso} kg em ${br4(l.peso.data)}` : ""].filter(Boolean).join(" \xB7 ");
};
var txtConf = (l) => l.resultado === "brinco" && l.conf ? `${br4(l.conf.data)} \xB7 ${l.conf.fonte}` : l.resultado === "mae" && l.conf ? `${br4(l.conf.data)} \xB7 pela m\xE3e ${l.mae}` : l.ultimoAntes ? `n\xE3o \xB7 antes ${br4(l.ultimoAntes.data)}` : "n\xE3o";
function ConfirmarNaFazenda({ ix, lista: lista5, onConfirmar }) {
  const femeas = lista5.filter((s2) => s2.sexo === "F\xEAmea");
  const [marc, setMarc] = useState31(() => new Set(femeas.map((s2) => s2.id)));
  const [lote, setLote] = useState31((femeas.find((s2) => s2.lote) || {}).lote || "NOVILHAS");
  const [msg, setMsg] = useState31("");
  const lotes = [...new Set(ix.dados.matrizes.map((m) => m.lote).filter(Boolean).concat(lista5.map((s2) => s2.lote).filter(Boolean)))].sort();
  if (!femeas.length) return null;
  const alt = (id) => setMarc((m) => {
    const n = new Set(m);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    return n;
  });
  function confirmar() {
    const r = confirmarNaFazenda(ix, [...marc], lote);
    if (r.matrizes.length) onConfirmar(r.matrizes);
    setMsg(`${r.matrizes.length} novilha(s) confirmada(s) no lote ${lote}.${r.pulados.length ? ` Ficaram de fora: ${r.pulados.map((p) => `${p.brinco} (${p.motivo})`).join(", ")}.` : ""}`);
  }
  return /* @__PURE__ */ React33.createElement("div", { className: "fx-card", style: { marginTop: 10, background: "var(--s2)" }, "data-testid": "confirmar-fazenda" }, /* @__PURE__ */ React33.createElement("p", { className: "sub", style: { marginTop: 0 } }, "As marcadas viram ", /* @__PURE__ */ React33.createElement("b", null, "Novilha"), " no cadastro, ligadas ao nascimento (m\xE3e, data e ra\xE7a do hist\xF3rico)."), /* @__PURE__ */ React33.createElement("div", { className: "fx-chips" }, femeas.map((s2) => /* @__PURE__ */ React33.createElement("label", { key: s2.id, className: `fx-cp${marc.has(s2.id) ? " on" : ""}`, style: { display: "inline-flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React33.createElement("input", { type: "checkbox", checked: marc.has(s2.id), onChange: () => alt(s2.id), "aria-label": `Confirmar ${s2.brinco}` }), s2.brinco))), /* @__PURE__ */ React33.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React33.createElement("label", { className: "sub", style: { margin: 0 } }, "Lote ", /* @__PURE__ */ React33.createElement("input", { className: "fx-cp", style: { minWidth: 140 }, list: "inv-lotes", value: lote, onChange: (e) => setLote(e.target.value), "aria-label": "Lote das novilhas confirmadas" })), /* @__PURE__ */ React33.createElement("datalist", { id: "inv-lotes" }, lotes.map((x) => /* @__PURE__ */ React33.createElement("option", { key: x, value: x }))), /* @__PURE__ */ React33.createElement("button", { className: "btn sm", onClick: confirmar, disabled: !marc.size || !lote.trim(), "data-testid": "confirmar-fazenda-sim" }, /* @__PURE__ */ React33.createElement(CheckCircle22, { size: 16 }), " Confirmar ", marc.size, " na fazenda")), msg && /* @__PURE__ */ React33.createElement("p", { className: "sub", style: { color: "var(--green)" }, "data-testid": "confirmar-fazenda-msg" }, msg));
}
function AplicarLotes({ lista: lista5, onDecidir }) {
  const comPend = lista5.filter((l) => l.pendencia);
  const [marc, setMarc] = useState31(() => new Set(comPend.map((l) => l.k)));
  const [msg, setMsg] = useState31("");
  if (!comPend.length) return null;
  const todos = marc.size === comPend.length;
  function aplicar(sim) {
    const dec = comPend.filter((l) => marc.has(l.k)).map((l) => ({ ...l.pendencia, aprovar: sim }));
    setMsg(onDecidir(dec) || "");
  }
  return /* @__PURE__ */ React33.createElement("div", { className: "fx-card", style: { marginTop: 10, background: "var(--s2)" }, "data-testid": "aplicar-lotes" }, /* @__PURE__ */ React33.createElement("p", { className: "sub", style: { marginTop: 0 } }, comPend.length, " matriz(es) t\xEAm a mudan\xE7a de lote esperando voc\xEA nos manejos. Marcadas: ", /* @__PURE__ */ React33.createElement("b", null, marc.size), ".", " ", /* @__PURE__ */ React33.createElement("button", { className: "link", onClick: () => setMarc(todos ? /* @__PURE__ */ new Set() : new Set(comPend.map((l) => l.k))) }, todos ? "desmarcar todas" : "marcar todas")), /* @__PURE__ */ React33.createElement("div", { className: "fx-chips", style: { maxHeight: 180, overflow: "auto" } }, comPend.map((l) => /* @__PURE__ */ React33.createElement("label", { key: l.k, className: `fx-cp${marc.has(l.k) ? " on" : ""}`, style: { display: "inline-flex", alignItems: "center", gap: 6 }, title: `${l.loteSistema || "sem lote"} \u2192 ${l.loteConferido}` }, /* @__PURE__ */ React33.createElement("input", { type: "checkbox", checked: marc.has(l.k), "aria-label": `Aplicar lote em ${l.brinco}`, onChange: () => setMarc((m) => {
    const n = new Set(m);
    if (n.has(l.k)) n.delete(l.k);
    else n.add(l.k);
    return n;
  }) }), l.brinco))), /* @__PURE__ */ React33.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ React33.createElement("button", { className: "btn sm", disabled: !marc.size, onClick: () => aplicar(true), "data-testid": "aplicar-lotes-sim" }, /* @__PURE__ */ React33.createElement(CheckCircle22, { size: 16 }), " Mudar ", marc.size, " para o lote conferido"), /* @__PURE__ */ React33.createElement("button", { className: "btn sm quiet", disabled: !marc.size, onClick: () => aplicar(false) }, "Manter no lote atual")), msg && /* @__PURE__ */ React33.createElement("p", { className: "sub", style: { color: "var(--green)" }, "data-testid": "aplicar-lotes-msg" }, msg));
}
function Inventario({ hoje, ownerMode, onDecidirLote, onConfirmarNovilhas }) {
  const { ix, abrir } = useFicha();
  const [iR, setIR] = useState31(null);
  const inv = useMemo28(() => ix ? analisarInventario(ix, { rodada: iR }) : null, [ix, iR]);
  const [aba, setAba] = useState31("resumo");
  const [res, setRes] = useState31("");
  const [cat, setCat] = useState31("");
  const [lote, setLote] = useState31("");
  const [tipoLote, setTipoLote] = useState31("sistema");
  const [extra, setExtra] = useState31("");
  const [busca, setBusca] = useState31("");
  const [gerando, setGerando] = useState31("");
  const [catF, setCatF] = useState31("");
  const [loteF, setLoteF] = useState31("");
  const relNao = useMemo28(() => ix && aba === "faltam" ? relatorioNaoPassaram(ix, { rodada: iR, cat: catF, lote: loteF }) : null, [ix, aba, iR, catF, loteF]);
  if (!inv) return null;
  const r = resumoInventario(inv);
  const L = lotesInventario(inv);
  const nSoc = (inv.emSociedade || []).length;
  const socios = [...new Set((inv.emSociedade || []).map((x) => x.socio).filter(Boolean))].join(", ") || "sociedade";
  const rod = inv.rodada;
  const periodo = `${rod.nome}: desde ${br4(rod.inicio)}${rod.fim ? ` at\xE9 ${br4(rod.fim)}` : ""}`;
  const divTotal = r.loteDif + r.duplos + r.semCadastro + r.fora + inv.confirmadas.length + r.novilhasQuePariram + inv.animais.filter((l) => l.bezerraVelha).length;
  const verAnimais = (o) => {
    setRes(o.res ?? "");
    setCat(o.cat ?? "");
    setExtra(o.extra ?? "");
    setLote("");
    setBusca("");
    setAba("animais");
  };
  const q = busca.trim();
  const lotesOpc = [...new Set(inv.animais.map((l) => tipoLote === "sistema" ? l.loteSistema : l.loteConferido).filter(Boolean))].sort();
  let lista5 = inv.animais;
  if (res) lista5 = lista5.filter((l) => l.resultado === res);
  if (cat) lista5 = lista5.filter((l) => l.cat === cat);
  if (lote) lista5 = lista5.filter((l) => (tipoLote === "sistema" ? l.loteSistema : l.loteConferido) === lote);
  if (extra === "loteDif") lista5 = lista5.filter((l) => l.loteDif);
  if (extra === "suspeita") lista5 = lista5.filter((l) => l.suspeita);
  if (extra === "duplo") lista5 = lista5.filter((l) => l.duplo);
  if (extra === "todas") lista5 = lista5.filter((l) => l.faltouTodas);
  if (extra === "obs") lista5 = lista5.filter((l) => l.notas.length);
  if (q) {
    lista5 = lista5.filter((l) => temBrinco(l.brinco, q) || temBrinco(l.mae, q) || l.criaAoPe && temBrinco(l.criaAoPe.brinco, q));
    lista5 = porRelevancia(lista5, q, (l) => [l.brinco, l.mae, l.criaAoPe ? l.criaAoPe.brinco : ""]);
  }
  const nomeLista = [
    res ? RESULTADOS[res] : "Todos os animais",
    cat ? (CATS_INV.find((c) => c.id === cat) || {}).nome : "",
    lote ? `lote ${tipoLote === "sistema" ? "no sistema" : "conferido"} ${lote}` : "",
    { loteDif: "lote diferente", suspeita: "suspeitas", duplo: "passou em dois lotes", todas: "faltaram em todas as rodadas", obs: "com observa\xE7\xE3o" }[extra] || ""
  ].filter(Boolean).join(" \xB7 ");
  const COLS2 = [
    { k: "brinco", label: "Brinco" },
    { k: "cat", label: "Categoria" },
    { k: "ls", label: "Lote no sistema" },
    { k: "lc", label: "Lote conferido" },
    { k: "conf", label: "Conferido" },
    { k: "nasc", label: "Nascimento" },
    { k: "fam", label: "M\xE3e / cria" },
    { k: "sit", label: "Situa\xE7\xE3o" },
    { k: "obs", label: "Obs." }
  ];
  const linhaPDF2 = (l) => ({ brinco: l.brinco, cat: txtCat(l), nasc: txtNasc(l), fam: txtFam(l), sit: txtSit(l), ls: l.loteSistema || "\u2014", lc: l.loteConferido ? `${l.loteConferido}${l.loteDif ? " (\u2260)" : ""}` : "\u2014", conf: txtConf(l), obs: [...l.notas, ...l.motivos].join("; ") });
  const resumoPDF = [
    { rotulo: "No sistema", valor: r.total },
    { rotulo: "Conferidos vivos", valor: `${r.vivos} (${pct3(r.vivos, r.total)})` },
    { rotulo: "Pelo brinco / pela m\xE3e", valor: `${r.brinco} / ${r.mae}` },
    { rotulo: "N\xE3o conferidos", valor: r.nao }
  ];
  async function pdf(tipo) {
    setGerando(tipo);
    try {
      if (tipo === "lista") {
        await baixarPDF({ titulo: `Invent\xE1rio \xB7 ${nomeLista}`, subtitulo: `Fazenda Ibira\xE7u \xB7 ${periodo} \xB7 ${lista5.length} animal(is) \xB7 gerado em ${br4(hoje)}`, resumo: resumoPDF, secoes: [{ titulo: nomeLista, colunas: COLS2, linhas: lista5.map(linhaPDF2) }] }, { paisagem: true, arquivo: `inventario-lista-${hoje}.pdf` });
      } else if (tipo === "faltam") {
        await baixarPDF(relNao, { paisagem: true, arquivo: `nao-passaram-no-curral-${hoje}.pdf` });
      } else if (tipo === "completo") {
        await baixarPDF({
          titulo: "Invent\xE1rio do rebanho",
          subtitulo: `Fazenda Ibira\xE7u \xB7 ${periodo} \xB7 gerado em ${br4(hoje)}`,
          resumo: resumoPDF,
          secoes: [
            {
              titulo: "Resumo por categoria",
              colunas: [{ k: "n", label: "Categoria" }, { k: "t", label: "No sistema", align: "right" }, { k: "b", label: "Pelo brinco", align: "right" }, { k: "m", label: "Pela m\xE3e", align: "right" }, { k: "x", label: "N\xE3o conferidos", align: "right" }, { k: "p", label: "% conferido", align: "right" }, { k: "d", label: "Lote diferente", align: "right" }],
              linhas: [...r.porCat.map((c) => ({ n: `${c.nome}${c.aConfirmar ? ` (+${c.aConfirmar} a confirmar)` : ""}`, t: c.total, b: c.brinco, m: c.mae, x: c.nao, p: pct3(c.brinco + c.mae, c.total + c.aConfirmar), d: c.loteDif })), { n: "Total", t: r.total, b: r.brinco, m: r.mae, x: r.nao, p: pct3(r.vivos, r.total + r.aConfirmar), d: r.loteDif }]
            },
            ...CATS_INV.map((c) => ({ c, ls: inv.animais.filter((l) => l.cat === c.id) })).filter((x) => x.ls.length).map((x) => ({ titulo: x.c.nome, colunas: COLS2, linhas: x.ls.map(linhaPDF2) }))
          ]
        }, { paisagem: true, arquivo: `inventario-completo-${hoje}.pdf` });
      } else {
        await baixarPDF({
          titulo: "Invent\xE1rio \xB7 diverg\xEAncias para acertar",
          subtitulo: `Fazenda Ibira\xE7u \xB7 ${periodo} \xB7 gerado em ${br4(hoje)}`,
          resumo: resumoPDF,
          secoes: [
            { titulo: "Lote do sistema diferente do lote conferido", colunas: COLS2, linhas: inv.animais.filter((l) => l.loteDif).map(linhaPDF2) },
            { titulo: "Passaram em dois lotes", colunas: COLS2, linhas: inv.animais.filter((l) => l.duplo).map((l) => ({ ...linhaPDF2(l), lc: l.lotesConf.join(" e ") })) },
            { titulo: "Brincos anotados sem cadastro", colunas: [{ k: "brinco", label: "Brinco" }, { k: "data", label: "Data" }, { k: "lote", label: "Lote" }, { k: "manejo", label: "Manejo" }, { k: "nota", label: "Observa\xE7\xE3o" }], linhas: inv.semCadastro.map((s2) => ({ ...s2, data: br4(s2.data) })) },
            { titulo: "Passaram no curral mas est\xE3o fora do rebanho no sistema", colunas: [{ k: "brinco", label: "Brinco" }, { k: "rot", label: "Animal" }, { k: "situacao", label: "No sistema" }, { k: "data", label: "Visto em" }], linhas: inv.fora.map((s2) => ({ ...s2, data: br4(s2.data) })) },
            { titulo: "Crias a confirmar que passaram no curral", colunas: [{ k: "brinco", label: "Brinco" }, { k: "rot", label: "Animal" }, { k: "mae", label: "M\xE3e" }, { k: "nasc", label: "Nascimento" }, { k: "lote", label: "Lote conferido" }], linhas: inv.confirmadas.map((s2) => ({ ...s2, nasc: br4(s2.nasc) })) },
            { titulo: "Novilhas que j\xE1 pariram (categoria a corrigir)", colunas: COLS2, linhas: inv.animais.filter((l) => l.novilhaQuePariu).map(linhaPDF2) },
            { titulo: "N\xE3o conferidos", colunas: COLS2, linhas: inv.animais.filter((l) => l.resultado === "nao").map(linhaPDF2) }
          ].filter((s2) => s2.linhas.length)
        }, { paisagem: true, arquivo: `inventario-divergencias-${hoje}.pdf` });
      }
    } catch (e) {
      console.error(e);
    }
    setGerando("");
  }
  const BotaoPDF = ({ tipo, children, quiet }) => /* @__PURE__ */ React33.createElement("button", { className: `btn sm${quiet ? " quiet" : ""}`, onClick: () => pdf(tipo), disabled: !!gerando, "data-testid": `inv-pdf-${tipo}` }, gerando === tipo ? /* @__PURE__ */ React33.createElement(Loader220, { size: 16, className: "spin" }) : /* @__PURE__ */ React33.createElement(FileDown14, { size: 16 }), " ", children);
  const Chip2 = ({ on, onClick, children, testid }) => /* @__PURE__ */ React33.createElement("button", { className: `fx-cp${on ? " on" : ""}`, "aria-pressed": on, onClick, "data-testid": testid }, children);
  return /* @__PURE__ */ React33.createElement("div", { className: "wrap", "data-testid": "inventario" }, /* @__PURE__ */ React33.createElement("div", { className: "head" }, /* @__PURE__ */ React33.createElement("div", null, /* @__PURE__ */ React33.createElement("small", null, "Rebanho vivo x sistema"), /* @__PURE__ */ React33.createElement("h1", null, "Invent\xE1rio"))), /* @__PURE__ */ React33.createElement("p", { className: "sub pd-lead" }, /* @__PURE__ */ React33.createElement("b", null, periodo), ". Dos ", /* @__PURE__ */ React33.createElement("b", null, r.total + r.aConfirmar), " animais (", r.total, " no sistema", r.aConfirmar ? ` + ${r.aConfirmar} a confirmar que passou` : "", "), ", /* @__PURE__ */ React33.createElement("b", null, r.vivos), " foram conferidos vivos (", pct3(r.vivos, r.total + r.aConfirmar), "): ", r.brinco, " pelo brinco e ", r.mae, " bezerros pela m\xE3e.", " ", "Faltam ", /* @__PURE__ */ React33.createElement("b", null, r.nao), ". A data da confer\xEAncia \xE9 a data do manejo.", nSoc > 0 && /* @__PURE__ */ React33.createElement(React33.Fragment, null, " ", " ", /* @__PURE__ */ React33.createElement("b", { "data-testid": "inv-em-sociedade" }, nSoc), " animal(is) est\xE3o com o s\xF3cio (", socios, ") e ficam fora desta conta.")), inv.rodadas.length > 1 && /* @__PURE__ */ React33.createElement("div", { className: "fx-chips" }, inv.rodadas.map((x, i) => /* @__PURE__ */ React33.createElement(Chip2, { key: x.n, on: inv.iRodada === i, onClick: () => setIR(i), testid: `rodada-${x.n}` }, x.nome, " \xB7 ", br4(x.inicio)))), /* @__PURE__ */ React33.createElement(IndexTabs, { rotulo: "Invent\xE1rio", value: aba, onChange: setAba, tabs: [
    { id: "resumo", label: "Resumo" },
    { id: "animais", label: "Animais", count: inv.animais.length },
    { id: "lotes", label: "Lotes", count: L.conferidos.length },
    { id: "faltam", label: "N\xE3o passaram", count: r.nao },
    { id: "divergencias", label: "Diverg\xEAncias", count: divTotal }
  ] }), aba === "resumo" && /* @__PURE__ */ React33.createElement("div", { style: { marginTop: 14 }, "data-testid": "inv-resumo" }, /* @__PURE__ */ React33.createElement("div", { className: "fx-resumo" }, /* @__PURE__ */ React33.createElement("button", { className: "fx-kpi", onClick: () => verAnimais({}) }, /* @__PURE__ */ React33.createElement("small", null, "No sistema"), /* @__PURE__ */ React33.createElement("b", null, r.total), r.aConfirmar ? /* @__PURE__ */ React33.createElement("i", null, "+", r.aConfirmar, " a confirmar") : null), /* @__PURE__ */ React33.createElement("button", { className: "fx-kpi", onClick: () => verAnimais({ res: "brinco" }) }, /* @__PURE__ */ React33.createElement("small", null, "Conferidos pelo brinco"), /* @__PURE__ */ React33.createElement("b", { style: { color: "var(--green)" } }, r.brinco)), /* @__PURE__ */ React33.createElement("button", { className: "fx-kpi", onClick: () => verAnimais({ res: "mae" }) }, /* @__PURE__ */ React33.createElement("small", null, "Bezerros pela m\xE3e"), /* @__PURE__ */ React33.createElement("b", { style: { color: COR_RES.mae } }, r.mae), /* @__PURE__ */ React33.createElement("i", null, "ao p\xE9, sem brinco anotado")), /* @__PURE__ */ React33.createElement("button", { className: "fx-kpi", onClick: () => verAnimais({ res: "nao" }), "data-testid": "kpi-nao" }, /* @__PURE__ */ React33.createElement("small", null, "N\xE3o conferidos"), /* @__PURE__ */ React33.createElement("b", { style: { color: "var(--amber)" } }, r.nao), /* @__PURE__ */ React33.createElement("i", null, r.suspeitas, " suspeitas")), /* @__PURE__ */ React33.createElement("button", { className: "fx-kpi", onClick: () => verAnimais({ extra: "loteDif" }) }, /* @__PURE__ */ React33.createElement("small", null, "Lote diferente"), /* @__PURE__ */ React33.createElement("b", { style: { color: "var(--late)" } }, r.loteDif), /* @__PURE__ */ React33.createElement("i", null, "sistema x curral")), /* @__PURE__ */ React33.createElement("button", { className: "fx-kpi", onClick: () => setAba("divergencias") }, /* @__PURE__ */ React33.createElement("small", null, "Sem cadastro"), /* @__PURE__ */ React33.createElement("b", { style: { color: "var(--late)" } }, r.semCadastro), /* @__PURE__ */ React33.createElement("i", null, "brincos anotados")), nSoc > 0 && /* @__PURE__ */ React33.createElement("div", { className: "fx-kpi", "data-testid": "kpi-sociedade", style: { cursor: "default" } }, /* @__PURE__ */ React33.createElement("small", null, "Em sociedade"), /* @__PURE__ */ React33.createElement("b", null, nSoc), /* @__PURE__ */ React33.createElement("i", null, "com o s\xF3cio, fora da conta"))), /* @__PURE__ */ React33.createElement("div", { className: "pd-tabela-box", style: { maxHeight: "none" } }, /* @__PURE__ */ React33.createElement("table", { className: "pd-tabela", "data-testid": "inv-tabela-cat" }, /* @__PURE__ */ React33.createElement("thead", null, /* @__PURE__ */ React33.createElement("tr", null, /* @__PURE__ */ React33.createElement("th", { className: "nn" }, "N\xBA"), /* @__PURE__ */ React33.createElement("th", null, "Categoria"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "No sistema"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Pelo brinco"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Pela m\xE3e"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "N\xE3o conferidos"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "% conferido"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Lote diferente"))), /* @__PURE__ */ React33.createElement("tbody", null, r.porCat.map((c, n) => /* @__PURE__ */ React33.createElement("tr", { key: c.id, onClick: () => verAnimais({ cat: c.id }), "data-testid": `inv-cat-${c.id}` }, /* @__PURE__ */ React33.createElement("td", { className: "nn" }, n + 1), /* @__PURE__ */ React33.createElement("td", null, /* @__PURE__ */ React33.createElement("b", null, c.nome), c.aConfirmar ? /* @__PURE__ */ React33.createElement("small", null, "+", c.aConfirmar, " a confirmar que passaram") : null), /* @__PURE__ */ React33.createElement("td", { className: "num" }, c.total), /* @__PURE__ */ React33.createElement("td", { className: "num", style: { color: "var(--green)" } }, c.brinco), /* @__PURE__ */ React33.createElement("td", { className: "num" }, c.mae || ""), /* @__PURE__ */ React33.createElement("td", { className: "num", style: { color: c.nao ? "var(--amber)" : void 0 } }, c.nao), /* @__PURE__ */ React33.createElement("td", { className: "num" }, pct3(c.brinco + c.mae, c.total + c.aConfirmar)), /* @__PURE__ */ React33.createElement("td", { className: "num" }, c.loteDif || ""))), /* @__PURE__ */ React33.createElement("tr", { style: { cursor: "default" } }, /* @__PURE__ */ React33.createElement("td", { className: "nn" }), /* @__PURE__ */ React33.createElement("td", null, /* @__PURE__ */ React33.createElement("b", null, "Total")), /* @__PURE__ */ React33.createElement("td", { className: "num" }, /* @__PURE__ */ React33.createElement("b", null, r.total)), /* @__PURE__ */ React33.createElement("td", { className: "num" }, /* @__PURE__ */ React33.createElement("b", null, r.brinco)), /* @__PURE__ */ React33.createElement("td", { className: "num" }, /* @__PURE__ */ React33.createElement("b", null, r.mae)), /* @__PURE__ */ React33.createElement("td", { className: "num" }, /* @__PURE__ */ React33.createElement("b", null, r.nao)), /* @__PURE__ */ React33.createElement("td", { className: "num" }, /* @__PURE__ */ React33.createElement("b", null, pct3(r.vivos, r.total + r.aConfirmar))), /* @__PURE__ */ React33.createElement("td", { className: "num" }, /* @__PURE__ */ React33.createElement("b", null, r.loteDif)))))), /* @__PURE__ */ React33.createElement("div", { className: "pd-pdf", style: { marginTop: 12 } }, /* @__PURE__ */ React33.createElement(BotaoPDF, { tipo: "completo" }, "PDF do invent\xE1rio completo"), /* @__PURE__ */ React33.createElement(BotaoPDF, { tipo: "divergencias", quiet: true }, "PDF das diverg\xEAncias")), /* @__PURE__ */ React33.createElement("details", { className: "pd-defs" }, /* @__PURE__ */ React33.createElement("summary", null, "Como o invent\xE1rio conta"), /* @__PURE__ */ React33.createElement("ul", null, /* @__PURE__ */ React33.createElement("li", null, /* @__PURE__ */ React33.createElement("b", null, "No sistema"), ': matrizes n\xE3o vendidas nem mortas (descarte entra), crias mamando e desmamadas, touros vivos e bois. Crias do hist\xF3rico "a confirmar" s\xF3 entram quando passam no curral.'), /* @__PURE__ */ React33.createElement("li", null, /* @__PURE__ */ React33.createElement("b", null, "Conferido pelo brinco"), ": o n\xFAmero aparece num manejo, toque, IATF, pesagem, desmama ou parto da rodada."), /* @__PURE__ */ React33.createElement("li", null, /* @__PURE__ */ React33.createElement("b", null, "Pela m\xE3e"), ": bezerro mamando sem o brinco anotado, mas a m\xE3e passou no curral. Conta como vivo, mas vale anotar o brinco no pr\xF3ximo manejo."), /* @__PURE__ */ React33.createElement("li", null, /* @__PURE__ */ React33.createElement("b", null, "Lote conferido"), ": o lote do \xFAltimo manejo da rodada em que o animal passou. O bezerro mamando fica com o lote da m\xE3e."), /* @__PURE__ */ React33.createElement("li", null, /* @__PURE__ */ React33.createElement("b", null, "Em sociedade"), ": animal que est\xE1 com o s\xF3cio (gado a meia) n\xE3o est\xE1 na fazenda: sai da conta. Quando voltar, entra de novo."), /* @__PURE__ */ React33.createElement("li", null, /* @__PURE__ */ React33.createElement("b", null, "Rodadas"), ": a primeira come\xE7a em ", br4(inv.inicio), ". Cada toque geral abre a seguinte.")))), aba === "animais" && /* @__PURE__ */ React33.createElement("div", { style: { marginTop: 14 }, "data-testid": "inv-animais" }, /* @__PURE__ */ React33.createElement("div", { className: "fx-chips" }, /* @__PURE__ */ React33.createElement(Chip2, { on: !res, onClick: () => setRes("") }, "Todos", /* @__PURE__ */ React33.createElement("b", null, r.total + r.aConfirmar)), /* @__PURE__ */ React33.createElement(Chip2, { on: res === "brinco", onClick: () => setRes("brinco"), testid: "inv-f-brinco" }, "Conferidos", /* @__PURE__ */ React33.createElement("b", null, r.brinco)), /* @__PURE__ */ React33.createElement(Chip2, { on: res === "mae", onClick: () => setRes("mae"), testid: "inv-f-mae" }, "Pela m\xE3e", /* @__PURE__ */ React33.createElement("b", null, r.mae)), /* @__PURE__ */ React33.createElement(Chip2, { on: res === "nao", onClick: () => setRes("nao"), testid: "inv-f-nao" }, "N\xE3o conferidos", /* @__PURE__ */ React33.createElement("b", null, r.nao))), /* @__PURE__ */ React33.createElement("div", { className: "fx-chips" }, /* @__PURE__ */ React33.createElement(Chip2, { on: !extra, onClick: () => setExtra("") }, "Sem destaque"), /* @__PURE__ */ React33.createElement(Chip2, { on: extra === "loteDif", onClick: () => setExtra("loteDif"), testid: "inv-f-lotedif" }, "Lote diferente", /* @__PURE__ */ React33.createElement("b", null, r.loteDif)), /* @__PURE__ */ React33.createElement(Chip2, { on: extra === "suspeita", onClick: () => setExtra("suspeita") }, "Suspeitas", /* @__PURE__ */ React33.createElement("b", null, r.suspeitas)), r.duplos > 0 && /* @__PURE__ */ React33.createElement(Chip2, { on: extra === "duplo", onClick: () => setExtra("duplo") }, "Dois lotes", /* @__PURE__ */ React33.createElement("b", null, r.duplos)), /* @__PURE__ */ React33.createElement(Chip2, { on: extra === "obs", onClick: () => setExtra("obs") }, "Com observa\xE7\xE3o"), inv.rodadas.length > 1 && /* @__PURE__ */ React33.createElement(Chip2, { on: extra === "todas", onClick: () => setExtra("todas") }, "Faltaram em todas")), /* @__PURE__ */ React33.createElement("div", { className: "fx-chips" }, /* @__PURE__ */ React33.createElement("select", { className: "fx-cp", value: cat, onChange: (e) => setCat(e.target.value), "aria-label": "Categoria", "data-testid": "inv-cat" }, /* @__PURE__ */ React33.createElement("option", { value: "" }, "Todas as categorias"), CATS_INV.map((c) => /* @__PURE__ */ React33.createElement("option", { key: c.id, value: c.id }, c.nome))), /* @__PURE__ */ React33.createElement("select", { className: "fx-cp", value: tipoLote, onChange: (e) => {
    setTipoLote(e.target.value);
    setLote("");
  }, "aria-label": "Qual lote" }, /* @__PURE__ */ React33.createElement("option", { value: "sistema" }, "Lote no sistema"), /* @__PURE__ */ React33.createElement("option", { value: "conferido" }, "Lote conferido")), /* @__PURE__ */ React33.createElement("select", { className: "fx-cp", value: lote, onChange: (e) => setLote(e.target.value), "aria-label": "Lote", "data-testid": "inv-lote" }, /* @__PURE__ */ React33.createElement("option", { value: "" }, "Todos os lotes"), lotesOpc.map((x) => /* @__PURE__ */ React33.createElement("option", { key: x, value: x }, x)))), /* @__PURE__ */ React33.createElement("label", { className: "search fx-search" }, /* @__PURE__ */ React33.createElement(Search10, null), /* @__PURE__ */ React33.createElement("input", { placeholder: "Buscar brinco (animal, m\xE3e ou cria)", "aria-label": "Buscar brinco no invent\xE1rio", inputMode: "numeric", value: busca, onChange: (e) => setBusca(e.target.value) })), /* @__PURE__ */ React33.createElement("div", { className: "pd-pdf" }, /* @__PURE__ */ React33.createElement(BotaoPDF, { tipo: "lista" }, "PDF desta lista (", lista5.length, ")")), /* @__PURE__ */ React33.createElement("div", { className: "pd-tabela-box" }, /* @__PURE__ */ React33.createElement("table", { className: "pd-tabela inv-tabela", "data-testid": "inv-tabela" }, /* @__PURE__ */ React33.createElement("thead", null, /* @__PURE__ */ React33.createElement("tr", null, /* @__PURE__ */ React33.createElement("th", { className: "nn" }, "N\xBA"), /* @__PURE__ */ React33.createElement("th", null, "Brinco"), /* @__PURE__ */ React33.createElement("th", null, "Categoria"), /* @__PURE__ */ React33.createElement("th", null, "Lote no sistema"), /* @__PURE__ */ React33.createElement("th", null, "Lote conferido"), /* @__PURE__ */ React33.createElement("th", null, "Conferido"), /* @__PURE__ */ React33.createElement("th", null, "Nascimento"), /* @__PURE__ */ React33.createElement("th", null, "M\xE3e / cria"), /* @__PURE__ */ React33.createElement("th", null, "Situa\xE7\xE3o"), /* @__PURE__ */ React33.createElement("th", null, "Obs."))), /* @__PURE__ */ React33.createElement("tbody", null, lista5.length === 0 && /* @__PURE__ */ React33.createElement("tr", null, /* @__PURE__ */ React33.createElement("td", { colSpan: 10, className: "mut" }, "Nenhum animal com esse filtro.")), lista5.map((l, n) => /* @__PURE__ */ React33.createElement("tr", { key: l.k, onClick: () => abrir(l.k), "data-testid": `inv-${l.brinco}` }, /* @__PURE__ */ React33.createElement("td", { className: "nn" }, n + 1), /* @__PURE__ */ React33.createElement("td", { className: "br" }, l.brinco, /* @__PURE__ */ React33.createElement("small", { style: { color: COR_RES[l.resultado] } }, RESULTADOS[l.resultado])), /* @__PURE__ */ React33.createElement("td", null, l.rot, /* @__PURE__ */ React33.createElement("small", null, [l.sexo === "F" ? "f\xEAmea" : "macho", l.raca].filter(Boolean).join(" \xB7 "))), /* @__PURE__ */ React33.createElement("td", null, l.loteSistema || /* @__PURE__ */ React33.createElement("span", { className: "mut" }, "sem lote")), /* @__PURE__ */ React33.createElement("td", null, l.loteConferido ? /* @__PURE__ */ React33.createElement("span", { style: { color: l.loteDif ? "var(--late)" : "var(--green)" } }, l.loteConferido) : /* @__PURE__ */ React33.createElement("span", { className: "mut" }, "\u2014"), l.duplo && /* @__PURE__ */ React33.createElement("small", { className: "late" }, "tamb\xE9m em ", l.lotesConf.filter((x) => x !== l.loteConferido).join(", "))), /* @__PURE__ */ React33.createElement("td", null, l.resultado !== "nao" && l.conf ? /* @__PURE__ */ React33.createElement(React33.Fragment, null, br4(l.conf.data), /* @__PURE__ */ React33.createElement("small", null, l.resultado === "mae" ? `pela m\xE3e ${l.mae}` : l.conf.fonte)) : /* @__PURE__ */ React33.createElement("span", { className: "mut" }, l.ultimoAntes ? `antes: ${br4(l.ultimoAntes.data)}` : "nunca")), /* @__PURE__ */ React33.createElement("td", null, l.nasc ? br4(l.nasc) : /* @__PURE__ */ React33.createElement("span", { className: "mut" }, "\u2014"), l.idadeMeses !== null && /* @__PURE__ */ React33.createElement("small", null, l.idadeMeses, " meses")), /* @__PURE__ */ React33.createElement("td", null, l.mae ? /* @__PURE__ */ React33.createElement(React33.Fragment, null, "m\xE3e ", l.mae) : l.criaAoPe ? /* @__PURE__ */ React33.createElement(React33.Fragment, null, "cria ", l.criaAoPe.brinco, /* @__PURE__ */ React33.createElement("small", null, "ao p\xE9, ", br4(l.criaAoPe.nasc))) : /* @__PURE__ */ React33.createElement("span", { className: "mut" }, "\u2014")), /* @__PURE__ */ React33.createElement("td", null, l.status, /* @__PURE__ */ React33.createElement("small", null, txtSit(l).split(" \xB7 ").slice(1).join(" \xB7 "))), /* @__PURE__ */ React33.createElement("td", { className: "acao" }, [...l.notas, ...l.motivos].join("; ") || (l.confirmada ? "a confirmar: est\xE1 na fazenda" : "")))))))), aba === "lotes" && /* @__PURE__ */ React33.createElement("div", { style: { marginTop: 14 }, "data-testid": "inv-lotes" }, /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Os lotes do sistema ainda usam os nomes antigos. Abaixo, cada lote do curral com quantos animais passaram e de qual lote do sistema eles vieram."), /* @__PURE__ */ React33.createElement("div", { className: "pd-tabela-box", style: { maxHeight: "none", marginBottom: 14 } }, /* @__PURE__ */ React33.createElement("table", { className: "pd-tabela" }, /* @__PURE__ */ React33.createElement("thead", null, /* @__PURE__ */ React33.createElement("tr", null, /* @__PURE__ */ React33.createElement("th", { className: "nn" }, "N\xBA"), /* @__PURE__ */ React33.createElement("th", null, "Lote conferido"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Passaram"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Mesmo lote no sistema"), /* @__PURE__ */ React33.createElement("th", null, "No sistema est\xE3o em"), /* @__PURE__ */ React33.createElement("th", null, "Categorias"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Sem cadastro"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Fora do rebanho"))), /* @__PURE__ */ React33.createElement("tbody", null, L.conferidos.map((x, n) => /* @__PURE__ */ React33.createElement("tr", { key: x.lote, onClick: () => {
    verAnimais({});
    setTipoLote("conferido");
    setLote(x.lote);
  } }, /* @__PURE__ */ React33.createElement("td", { className: "nn" }, n + 1), /* @__PURE__ */ React33.createElement("td", null, /* @__PURE__ */ React33.createElement("b", null, x.lote), x.aoPe ? /* @__PURE__ */ React33.createElement("small", null, x.aoPe, " bezerro(s) ao p\xE9") : null), /* @__PURE__ */ React33.createElement("td", { className: "num" }, x.n), /* @__PURE__ */ React33.createElement("td", { className: "num", style: { color: x.igual && !x.dif ? "var(--green)" : void 0 } }, x.igual, x.n - (x.aoPe || 0) ? /* @__PURE__ */ React33.createElement("small", null, "de ", x.n - (x.aoPe || 0)) : null), /* @__PURE__ */ React33.createElement("td", null, Object.entries(x.de).sort((a, b) => b[1] - a[1]).map(([k, n2]) => `${k} (${n2})`).join(", ") || "\u2014"), /* @__PURE__ */ React33.createElement("td", { className: "acao" }, Object.entries(x.porCat).map(([k, n2]) => `${k} ${n2}`).join(" \xB7 ")), /* @__PURE__ */ React33.createElement("td", { className: "num", style: { color: x.semCad ? "var(--late)" : void 0 } }, x.semCad || ""), /* @__PURE__ */ React33.createElement("td", { className: "num", style: { color: x.fora ? "var(--late)" : void 0 } }, x.fora || "")))))), /* @__PURE__ */ React33.createElement("div", { className: "pd-tabela-box", style: { maxHeight: "none" } }, /* @__PURE__ */ React33.createElement("table", { className: "pd-tabela" }, /* @__PURE__ */ React33.createElement("thead", null, /* @__PURE__ */ React33.createElement("tr", null, /* @__PURE__ */ React33.createElement("th", { className: "nn" }, "N\xBA"), /* @__PURE__ */ React33.createElement("th", null, "Lote no sistema"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Animais"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "Conferidos"), /* @__PURE__ */ React33.createElement("th", { className: "num" }, "N\xE3o conferidos"))), /* @__PURE__ */ React33.createElement("tbody", null, L.sistema.map((x, n) => /* @__PURE__ */ React33.createElement("tr", { key: x.lote, onClick: () => {
    verAnimais({ res: "nao" });
    setTipoLote("sistema");
    setLote(x.lote === "(sem lote)" ? "" : x.lote);
  } }, /* @__PURE__ */ React33.createElement("td", { className: "nn" }, n + 1), /* @__PURE__ */ React33.createElement("td", null, /* @__PURE__ */ React33.createElement("b", null, x.lote)), /* @__PURE__ */ React33.createElement("td", { className: "num" }, x.n), /* @__PURE__ */ React33.createElement("td", { className: "num" }, x.conferidos), /* @__PURE__ */ React33.createElement("td", { className: "num", style: { color: x.nao ? "var(--amber)" : void 0 } }, x.nao))))))), aba === "faltam" && relNao && /* @__PURE__ */ React33.createElement("div", { style: { marginTop: 14 }, "data-testid": "inv-faltam" }, /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Tudo que o sistema sabe de cada animal que ", /* @__PURE__ */ React33.createElement("b", null, "n\xE3o apareceu"), " em nenhum manejo, toque, IATF, pesagem, desmama ou parto da rodada: toque (com a data), previs\xE3o de parto, \xFAltimo parto, \xFAltima vez que apareceu e o que fazer. Use para acertar o cadastro. O mesmo relat\xF3rio est\xE1 em Relat\xF3rios > Curral."), /* @__PURE__ */ React33.createElement("div", { className: "fx-chips" }, /* @__PURE__ */ React33.createElement("select", { className: "fx-cp", value: catF, onChange: (e) => setCatF(e.target.value), "aria-label": "Categoria", "data-testid": "faltam-cat" }, /* @__PURE__ */ React33.createElement("option", { value: "" }, "Todas as categorias"), CATS_INV.map((c) => /* @__PURE__ */ React33.createElement("option", { key: c.id, value: c.id }, c.nome))), /* @__PURE__ */ React33.createElement("select", { className: "fx-cp", value: loteF, onChange: (e) => setLoteF(e.target.value), "aria-label": "Lote no sistema", "data-testid": "faltam-lote" }, /* @__PURE__ */ React33.createElement("option", { value: "" }, "Todos os lotes"), [...new Set(inv.animais.filter((l) => l.resultado === "nao").map((l) => l.loteSistema).filter(Boolean))].sort().map((x) => /* @__PURE__ */ React33.createElement("option", { key: x, value: x }, x)))), /* @__PURE__ */ React33.createElement("div", { className: "pd-pdf" }, /* @__PURE__ */ React33.createElement(BotaoPDF, { tipo: "faltam" }, "PDF dos que n\xE3o passaram")), /* @__PURE__ */ React33.createElement(Kpis, { itens: relNao.resumo.map((x) => ({ rotulo: x.rotulo, valor: x.valor })) }), relNao.secoes.map((sec) => /* @__PURE__ */ React33.createElement(SecaoRelatorio, { key: sec.titulo, secao: sec }))), aba === "divergencias" && /* @__PURE__ */ React33.createElement("div", { style: { marginTop: 14 }, "data-testid": "inv-divergencias" }, /* @__PURE__ */ React33.createElement("div", { className: "pd-pdf" }, /* @__PURE__ */ React33.createElement(BotaoPDF, { tipo: "divergencias" }, "PDF das diverg\xEAncias")), /* @__PURE__ */ React33.createElement("section", { className: "fx-card", style: { marginBottom: 12 } }, /* @__PURE__ */ React33.createElement("h3", null, "Lote diferente (", r.loteDif, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Passaram no curral num lote, e no sistema est\xE3o em outro. ", /* @__PURE__ */ React33.createElement("button", { className: "link", onClick: () => verAnimais({ extra: "loteDif" }) }, "Ver a lista")), ownerMode && onDecidirLote ? /* @__PURE__ */ React33.createElement(AplicarLotes, { key: r.pendLote, lista: inv.animais.filter((l) => l.loteDif), onDecidir: onDecidirLote }) : r.pendLote > 0 && /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "O propriet\xE1rio aplica o lote conferido aqui, com a senha.")), r.duplos > 0 && /* @__PURE__ */ React33.createElement("section", { className: "fx-card", style: { marginBottom: 12 } }, /* @__PURE__ */ React33.createElement("h3", null, "Passaram em dois lotes (", r.duplos, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Ou mudaram de lote entre um manejo e outro, ou o brinco foi anotado errado."), inv.animais.filter((l) => l.duplo).sort(ordemBr).map((l, n) => /* @__PURE__ */ React33.createElement("button", { key: l.k, className: "fx-li fx-li-n", onClick: () => abrir(l.k) }, /* @__PURE__ */ React33.createElement("span", { className: "fx-n" }, n + 1), /* @__PURE__ */ React33.createElement("span", { className: "fx-bb" }, l.brinco, /* @__PURE__ */ React33.createElement("small", null, l.rot)), /* @__PURE__ */ React33.createElement("span", { className: "fx-two" }, /* @__PURE__ */ React33.createElement("b", null, l.lotesConf.join(" e ")), /* @__PURE__ */ React33.createElement("span", null, "no sistema: ", l.loteSistema || "sem lote"))))), inv.semCadastro.length > 0 && /* @__PURE__ */ React33.createElement("section", { className: "fx-card", style: { marginBottom: 12 }, "data-testid": "inv-semcad" }, /* @__PURE__ */ React33.createElement("h3", null, "Brincos sem cadastro (", inv.semCadastro.length, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Anotados no curral, mas n\xE3o existem no sistema. Cadastre em Lan\xE7ar > Nova Matriz (ou Rebanho > Bois) ou corrija o n\xFAmero no manejo."), /* @__PURE__ */ React33.createElement("div", { className: "pd-tabela-box", style: { maxHeight: "none" } }, /* @__PURE__ */ React33.createElement("table", { className: "pd-tabela" }, /* @__PURE__ */ React33.createElement("thead", null, /* @__PURE__ */ React33.createElement("tr", null, /* @__PURE__ */ React33.createElement("th", { className: "nn" }, "N\xBA"), /* @__PURE__ */ React33.createElement("th", null, "Brinco"), /* @__PURE__ */ React33.createElement("th", null, "Data"), /* @__PURE__ */ React33.createElement("th", null, "Lote"), /* @__PURE__ */ React33.createElement("th", null, "Observa\xE7\xE3o"))), /* @__PURE__ */ React33.createElement("tbody", null, inv.semCadastro.map((s2, i) => /* @__PURE__ */ React33.createElement("tr", { key: i, style: { cursor: "default" } }, /* @__PURE__ */ React33.createElement("td", { className: "nn" }, i + 1), /* @__PURE__ */ React33.createElement("td", { className: "br" }, s2.brinco), /* @__PURE__ */ React33.createElement("td", null, br4(s2.data)), /* @__PURE__ */ React33.createElement("td", null, s2.lote), /* @__PURE__ */ React33.createElement("td", { className: "acao" }, [s2.nota, s2.repetido ? "n\xFAmero repetido no cadastro" : ""].filter(Boolean).join("; ")))))))), inv.fora.length > 0 && /* @__PURE__ */ React33.createElement("section", { className: "fx-card", style: { marginBottom: 12 } }, /* @__PURE__ */ React33.createElement("h3", null, "Passaram no curral mas est\xE3o fora do rebanho (", inv.fora.length, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "No sistema est\xE3o como vendidos ou mortos. Confira se a baixa est\xE1 certa."), inv.fora.map((s2, n) => /* @__PURE__ */ React33.createElement("button", { key: s2.k, className: "fx-li fx-li-n", onClick: () => abrir(s2.k) }, /* @__PURE__ */ React33.createElement("span", { className: "fx-n" }, n + 1), /* @__PURE__ */ React33.createElement("span", { className: "fx-bb" }, s2.brinco, /* @__PURE__ */ React33.createElement("small", null, s2.rot)), /* @__PURE__ */ React33.createElement("span", { className: "fx-two" }, /* @__PURE__ */ React33.createElement("b", null, s2.situacao), /* @__PURE__ */ React33.createElement("span", null, "visto em ", br4(s2.data), " \xB7 ", s2.manejo))))), inv.confirmadas.length > 0 && /* @__PURE__ */ React33.createElement("section", { className: "fx-card", style: { marginBottom: 12 } }, /* @__PURE__ */ React33.createElement("h3", null, 'Crias "a confirmar" que passaram (', inv.confirmadas.length, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Do hist\xF3rico da planilha, com situa\xE7\xE3o em aberto. Passaram no curral: est\xE3o na fazenda."), ownerMode && onConfirmarNovilhas ? /* @__PURE__ */ React33.createElement(ConfirmarNaFazenda, { key: inv.confirmadas.map((s2) => s2.id).join(), ix, lista: inv.confirmadas, onConfirmar: onConfirmarNovilhas }) : /* @__PURE__ */ React33.createElement("div", { className: "fx-chips" }, inv.confirmadas.map((s2) => /* @__PURE__ */ React33.createElement("button", { key: s2.k, className: "fx-pill p-green", style: { border: "none", cursor: "pointer" }, onClick: () => abrir(s2.k) }, s2.brinco))), inv.confirmadas.some((s2) => s2.sexo !== "F\xEAmea") && /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Machos: cadastre em Rebanho > Bois.")), inv.animais.some((l) => l.bezerraVelha) && /* @__PURE__ */ React33.createElement("section", { className: "fx-card", style: { marginBottom: 12 }, "data-testid": "inv-bezerras-velhas" }, /* @__PURE__ */ React33.createElement("h3", null, "F\xEAmeas com mais de 12 meses ainda como bezerra (", inv.animais.filter((l) => l.bezerraVelha).length, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Regra da fazenda: com mais de 12 meses, a f\xEAmea na fazenda \xE9 novilha. ", inv.animais.filter((l) => l.bezerraVelha).sort(ordemBr).map((l) => l.brinco).join(", ")), ownerMode && onConfirmarNovilhas && /* @__PURE__ */ React33.createElement("button", { className: "btn sm", "data-testid": "passar-novilhas", onClick: () => {
    const p = planoNovilhas12m(ix.dados, hoje);
    if (p.matrizes.length) onConfirmarNovilhas(p.matrizes.map(({ _info, ...m }) => m));
  } }, /* @__PURE__ */ React33.createElement(CheckCircle22, { size: 16 }), " Passar para novilha")), r.novilhasQuePariram > 0 && /* @__PURE__ */ React33.createElement("section", { className: "fx-card", style: { marginBottom: 12 }, "data-testid": "inv-novilhas-pariram" }, /* @__PURE__ */ React33.createElement("h3", null, "Novilhas que j\xE1 pariram (", r.novilhasQuePariram, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "Est\xE3o como Novilha no cadastro, mas t\xEAm parto registrado. Pela ficha, troque a categoria (prim\xEDpara ou vaca)."), inv.animais.filter((l) => l.novilhaQuePariu).sort(ordemBr).map((l, n) => /* @__PURE__ */ React33.createElement("button", { key: l.k, className: "fx-li fx-li-n", onClick: () => abrir(l.k) }, /* @__PURE__ */ React33.createElement("span", { className: "fx-n" }, n + 1), /* @__PURE__ */ React33.createElement("span", { className: "fx-bb" }, l.brinco, /* @__PURE__ */ React33.createElement("small", null, l.rot)), /* @__PURE__ */ React33.createElement("span", { className: "fx-two" }, /* @__PURE__ */ React33.createElement("b", null, l.nPartos, " parto(s), \xFAltimo em ", br4(l.ultimoParto)), /* @__PURE__ */ React33.createElement("span", null, "lote conferido: ", l.loteConferido || "\u2014"))))), /* @__PURE__ */ React33.createElement("section", { className: "fx-card" }, /* @__PURE__ */ React33.createElement("h3", null, "N\xE3o conferidos (", r.nao, ")"), /* @__PURE__ */ React33.createElement("p", { className: "sub" }, "N\xE3o apareceram em nada da rodada. ", r.suspeitas, " j\xE1 pesavam contra na Produtividade. ", /* @__PURE__ */ React33.createElement("button", { className: "link", onClick: () => verAnimais({ res: "nao" }) }, "Ver a lista"), " \xB7 ", /* @__PURE__ */ React33.createElement("button", { className: "link", onClick: () => setAba("faltam") }, "Relat\xF3rio detalhado")))));
}

// src/telas/Sociedade.jsx
import React34, { useMemo as useMemo29, useState as useState32 } from "react";
import { Plus as Plus12, FileDown as FileDown15, Loader2 as Loader221, Pencil as Pencil4, LogOut, Lock as Lock3 } from "lucide-react";
var br5 = (d) => d ? formatarDataBR(d) : "\u2014";
var kg = (n) => n === null || n === void 0 ? "\u2014" : `${fmtNum(n, 1)} kg`;
var rs = (n) => n === null || n === void 0 ? "\u2014" : fmtBRL(n);
var COR_SIT = { "Com o s\xF3cio": "var(--amber)", Voltou: "var(--green)", Vendido: "var(--blue, #6aa5d8)", Morto: "var(--late)" };
function Msg({ r, onClose }) {
  if (!r) return null;
  return /* @__PURE__ */ React34.createElement(Aviso, { tipo: r.ok ? "ok" : void 0, onClose }, r.msg);
}
function FormSociedade({ s: s2, hoje, onSalvar, onFechar }) {
  const [socio, setSocio] = useState32(s2 ? s2.socio : "");
  const [data, setData] = useState32(s2 ? s2.data : hoje);
  const [perc, setPerc] = useState32(s2 ? String(s2.percSocio) : "");
  const [percFaz, setPercFaz] = useState32(s2 ? String(s2.percFazenda) : "");
  const [regra, setRegra] = useState32(s2 ? s2.regra : "");
  const [obs, setObs] = useState32(s2 ? s2.obs : "");
  const [dataFim, setDataFim] = useState32(s2 ? s2.dataFim : "");
  const [r, setR] = useState32(null);
  const lerN = (v) => String(v).trim() === "" ? NaN : Number(String(v).replace(",", "."));
  const p = lerN(perc);
  const pf = lerN(percFaz);
  const okPerc = Number.isFinite(p) && p >= 0 && p <= 100;
  const soma100 = okPerc && Number.isFinite(pf) && Math.abs(p + pf - 100) < 5e-3;
  const resto = (v) => {
    const n = lerN(v);
    return Number.isFinite(n) && n >= 0 && n <= 100 ? String(Math.round((100 - n) * 100) / 100).replace(".", ",") : "";
  };
  function salvar2() {
    if (!okPerc) {
      setR({ ok: false, msg: "Digite a % do s\xF3cio (de 0 a 100)." });
      return;
    }
    if (!soma100) {
      setR({ ok: false, msg: `As duas porcentagens precisam somar 100 (agora somam ${Number.isFinite(pf) ? Math.round((p + pf) * 100) / 100 : "?"}).` });
      return;
    }
    const res = s2 ? onSalvar(planoAtualizarSociedade({ eventos: s2._eventos }, s2.id, { socio, data, percSocio: perc, regra, observacoes: obs, dataFim, status: dataFim ? "Encerrada" : "Em andamento" }), "sociedade") : onSalvar(planoNovaSociedade({ socio, data, percSocio: perc, regra, observacoes: obs }), "nova sociedade");
    setR(res);
    if (res.ok) onFechar(res);
  }
  return /* @__PURE__ */ React34.createElement(Modal, { titulo: s2 ? `Sociedade com ${s2.socio}` : "Nova sociedade (gado a meia)", onClose: () => onFechar(null) }, /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-socio" }, "S\xF3cio"), /* @__PURE__ */ React34.createElement("input", { id: "soc-socio", value: socio, onChange: (e) => setSocio(e.target.value), placeholder: "Ex.: Edvan", "data-testid": "soc-socio" })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-data" }, "Data de in\xEDcio (sa\xEDda dos animais)"), /* @__PURE__ */ React34.createElement("input", { id: "soc-data", type: "date", value: data, onChange: (e) => setData(e.target.value), "data-testid": "soc-data" })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-perc" }, "% do rendimento: s\xF3cio"), /* @__PURE__ */ React34.createElement("input", { id: "soc-perc", inputMode: "decimal", value: perc, placeholder: "Digite, ex.: 70", onChange: (e) => {
    setPerc(e.target.value);
    setPercFaz(resto(e.target.value));
  }, "data-testid": "soc-perc" })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-perc-faz" }, "% do rendimento: fazenda"), /* @__PURE__ */ React34.createElement("input", { id: "soc-perc-faz", inputMode: "decimal", value: percFaz, placeholder: "Digite, ex.: 30", onChange: (e) => {
    setPercFaz(e.target.value);
    setPerc(resto(e.target.value));
  }, "data-testid": "soc-perc-faz" }), /* @__PURE__ */ React34.createElement("div", { className: "hint" }, soma100 ? `${p}% ${socio || "s\xF3cio"} e ${pf}% fazenda sobre o rendimento (peso final menos peso de sa\xEDda).` : "Digite uma das duas e a outra se completa (a soma tem que dar 100). Cada sociedade tem a sua.")), s2 && /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-fim" }, "Data final"), /* @__PURE__ */ React34.createElement("input", { id: "soc-fim", type: "date", value: dataFim, onChange: (e) => setDataFim(e.target.value), "data-testid": "soc-fim" }), /* @__PURE__ */ React34.createElement("div", { className: "hint" }, "Deixe em branco enquanto n\xE3o for combinada a venda e o peso.")), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-regra" }, "Combinado (opcional)"), /* @__PURE__ */ React34.createElement("textarea", { id: "soc-regra", style: { minHeight: 80 }, value: regra, onChange: (e) => setRegra(e.target.value), placeholder: "Em branco: o app escreve o padr\xE3o (rendimento = peso final menos sa\xEDda; sem data final)." })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-obs" }, "Observa\xE7\xF5es"), /* @__PURE__ */ React34.createElement("textarea", { id: "soc-obs", style: { minHeight: 60 }, value: obs, onChange: (e) => setObs(e.target.value) })), /* @__PURE__ */ React34.createElement(Msg, { r, onClose: () => setR(null) }), /* @__PURE__ */ React34.createElement("button", { className: "btn wide", onClick: salvar2, "data-testid": "soc-salvar" }, s2 ? "Salvar" : "Criar sociedade"));
}
function IncluirAnimais({ s: s2, ix, an, onGravar, onFechar }) {
  const [texto, setTexto] = useState32("");
  const [linhas, setLinhas] = useState32(null);
  const [r, setR] = useState32(null);
  const rotCand = (c) => [c.rot, c.situacao, c.lote, c.nasc ? `nasc. ${br5(c.nasc)}` : "", c.passou ? `passou no curral em ${br5(c.passou)}` : ""].filter(Boolean).join(" \xB7 ");
  function conferir() {
    const l = lerListaAnimais(texto).map((x) => {
      const cands = candidatosPorBrinco(ix, x.brinco, an.vistos, an.inicio);
      const auto = ligacaoAutomatica(cands);
      return { ...x, cands, sel: auto ? cands.indexOf(auto) : -1, aviso: auto ? "" : motivoSemLigacao(cands) };
    });
    setLinhas(l);
    setR(null);
  }
  function incluir() {
    const ls = linhas.map((x) => ({ brinco: x.brinco, peso: x.peso, obs: x.obs, cand: x.sel >= 0 ? { criaId: x.cands[x.sel].criaId, matrizId: x.cands[x.sel].matrizId } : null }));
    const res = onGravar(planoAdicionarAnimais({ eventos: ix.dados.eventos }, s2.id, ls), `sociedade: ${ls.length} animais`);
    setR(res);
    if (res.ok) onFechar(res);
  }
  const erros = linhas ? linhas.filter((x) => x.erro).length : 0;
  return /* @__PURE__ */ React34.createElement(Modal, { titulo: `Incluir animais \xB7 ${s2.socio}`, onClose: () => onFechar(null) }, !linhas ? /* @__PURE__ */ React34.createElement(React34.Fragment, null, /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "soc-lista" }, "Lista da folha: um animal por linha, brinco e peso de sa\xEDda"), /* @__PURE__ */ React34.createElement("textarea", { id: "soc-lista", value: texto, onChange: (e) => setTexto(e.target.value), placeholder: "5022 - 162\n5002 - 194\n5018 - 155 - preta", "data-testid": "soc-lista" }), /* @__PURE__ */ React34.createElement("div", { className: "hint" }, "Pode copiar do jeito que est\xE1 no papel. Brinco com h\xEDfen (50-02) vale como 5002. O que vier depois do peso vira observa\xE7\xE3o.")), /* @__PURE__ */ React34.createElement("button", { className: "btn wide", onClick: conferir, disabled: !texto.trim(), "data-testid": "soc-conferir" }, "Conferir lista")) : /* @__PURE__ */ React34.createElement(React34.Fragment, null, /* @__PURE__ */ React34.createElement("p", { className: "sub", style: { marginTop: 0 } }, linhas.length, " linha(s). Em cada animal, escolha com qual cadastro ligar. ", /* @__PURE__ */ React34.createElement("b", null, "Sem liga\xE7\xE3o"), " \xE9 para o animal que n\xE3o est\xE1 no sistema ou que tem o mesmo n\xFAmero de outro animal (o do cadastro fica como est\xE1)."), erros > 0 && /* @__PURE__ */ React34.createElement(Aviso, null, erros, " linha(s) sem brinco ou peso v\xE1lido. Volte e corrija a lista."), /* @__PURE__ */ React34.createElement("div", { className: "pd-tabela-box", style: { maxHeight: 360 } }, /* @__PURE__ */ React34.createElement("table", { className: "pd-tabela", "data-testid": "soc-previa" }, /* @__PURE__ */ React34.createElement("thead", null, /* @__PURE__ */ React34.createElement("tr", null, /* @__PURE__ */ React34.createElement("th", { className: "nn" }, "N\xBA"), /* @__PURE__ */ React34.createElement("th", null, "Brinco"), /* @__PURE__ */ React34.createElement("th", { className: "num" }, "Sa\xEDda"), /* @__PURE__ */ React34.createElement("th", null, "Ligar com"), /* @__PURE__ */ React34.createElement("th", null, "Obs."))), /* @__PURE__ */ React34.createElement("tbody", null, linhas.map((x, i) => /* @__PURE__ */ React34.createElement("tr", { key: i, style: { cursor: "default" }, "data-testid": `soc-linha-${x.brinco}` }, /* @__PURE__ */ React34.createElement("td", { className: "nn" }, i + 1), /* @__PURE__ */ React34.createElement("td", null, /* @__PURE__ */ React34.createElement("b", null, x.brinco || "?")), /* @__PURE__ */ React34.createElement("td", { className: "num" }, x.peso || "?"), /* @__PURE__ */ React34.createElement("td", null, /* @__PURE__ */ React34.createElement("select", { value: x.sel, "aria-label": `Ligar o ${x.brinco}`, onChange: (e) => setLinhas(linhas.map((y, j) => j === i ? { ...y, sel: Number(e.target.value) } : y)), style: { maxWidth: 280 } }, /* @__PURE__ */ React34.createElement("option", { value: -1 }, "Sem liga\xE7\xE3o"), x.cands.map((c, j) => /* @__PURE__ */ React34.createElement("option", { key: c.k, value: j }, rotCand(c)))), x.sel < 0 && x.aviso && /* @__PURE__ */ React34.createElement("small", { className: "mut", style: { display: "block" } }, x.aviso)), /* @__PURE__ */ React34.createElement("td", null, x.obs)))))), /* @__PURE__ */ React34.createElement(Msg, { r, onClose: () => setR(null) }), /* @__PURE__ */ React34.createElement("div", { style: { display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" } }, /* @__PURE__ */ React34.createElement("button", { className: "btn quiet", onClick: () => setLinhas(null) }, "Voltar"), /* @__PURE__ */ React34.createElement("button", { className: "btn", style: { flex: 1 }, onClick: incluir, disabled: erros > 0, "data-testid": "soc-incluir" }, "Incluir ", linhas.length, " animal(is)"))));
}
function DarSaida({ s: s2, ix, hoje, onGravar, onFechar }) {
  const [sit, setSit] = useState32("Vendido");
  const [data, setData] = useState32(hoje);
  const [comprador, setComprador] = useState32("");
  const [vkg, setVkg] = useState32("");
  const [texto, setTexto] = useState32("");
  const [r, setR] = useState32(null);
  const abertos = s2.itens.filter((i) => i.situacao === SIT_COM_SOCIO);
  function gravar() {
    const linhas = lerListaAnimais(texto).map((x) => ({ brinco: x.brinco, pesoFinal: x.peso }));
    const res = onGravar(planoDarSaida(ix, s2.id, { situacao: sit, data, comprador, valorKg: vkg, hoje }, linhas), `sociedade: sa\xEDda (${sit})`);
    setR(res);
    if (res.ok) onFechar(res);
  }
  return /* @__PURE__ */ React34.createElement(Modal, { titulo: `Dar sa\xEDda \xB7 ${s2.socio}`, onClose: () => onFechar(null) }, /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "sd-sit" }, "O que aconteceu"), /* @__PURE__ */ React34.createElement("select", { id: "sd-sit", value: sit, onChange: (e) => setSit(e.target.value), "data-testid": "saida-sit" }, /* @__PURE__ */ React34.createElement("option", { value: "Vendido" }, "Vendido"), /* @__PURE__ */ React34.createElement("option", { value: "Voltou" }, "Voltou para a fazenda"), /* @__PURE__ */ React34.createElement("option", { value: "Morto" }, "Morreu"))), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "sd-data" }, "Data"), /* @__PURE__ */ React34.createElement("input", { id: "sd-data", type: "date", value: data, onChange: (e) => setData(e.target.value), "data-testid": "saida-data" })), sit === "Vendido" && /* @__PURE__ */ React34.createElement(React34.Fragment, null, /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "sd-comp" }, "Comprador"), /* @__PURE__ */ React34.createElement("input", { id: "sd-comp", value: comprador, onChange: (e) => setComprador(e.target.value), "data-testid": "saida-comprador" })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "sd-vkg" }, "Valor por kg (R$)"), /* @__PURE__ */ React34.createElement("input", { id: "sd-vkg", inputMode: "decimal", value: vkg, onChange: (e) => setVkg(e.target.value), placeholder: "Ex.: 9,50", "data-testid": "saida-vkg" }))), sit === "Voltou" && /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "sd-vkg" }, "Valor por kg do acerto (R$, opcional)"), /* @__PURE__ */ React34.createElement("input", { id: "sd-vkg", inputMode: "decimal", value: vkg, onChange: (e) => setVkg(e.target.value), placeholder: "Para calcular em R$ a parte do s\xF3cio", "data-testid": "saida-vkg" })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "sd-lista" }, sit === "Morto" ? "Brincos (peso \xE9 opcional)" : "Brinco e peso final, um por linha"), /* @__PURE__ */ React34.createElement("textarea", { id: "sd-lista", value: texto, onChange: (e) => setTexto(e.target.value), placeholder: "5022 - 230\n5002 - 241", "data-testid": "saida-lista" }), /* @__PURE__ */ React34.createElement("div", { className: "hint" }, "Ainda com o s\xF3cio: ", abertos.length, ".", " ", /* @__PURE__ */ React34.createElement("button", { type: "button", className: "chip", style: { display: "inline-flex" }, onClick: () => setTexto(abertos.map((i) => `${i.brinco} - `).join("\n")), "data-testid": "saida-todos" }, "Colocar todos os brincos na lista")), sit === "Vendido" && /* @__PURE__ */ React34.createElement("div", { className: "hint" }, "Vendido d\xE1 baixa no cadastro dos animais ligados. Os sem liga\xE7\xE3o s\xF3 ficam registrados aqui.")), /* @__PURE__ */ React34.createElement(Msg, { r, onClose: () => setR(null) }), /* @__PURE__ */ React34.createElement("button", { className: "btn wide", onClick: gravar, disabled: !texto.trim(), "data-testid": "saida-gravar" }, "Gravar sa\xEDda"));
}
function EditarItem({ item, ix, onGravar, onFechar }) {
  const [f, setF] = useState32({
    brinco: item.brinco,
    pesoSaida: String(item.pesoSaida ?? ""),
    situacao: item.situacao,
    dataFim: item.dataFim,
    pesoFinal: item.pesoFinal === null ? "" : String(item.pesoFinal),
    comprador: item.comprador,
    valorKg: item.valorKg === null ? "" : String(item.valorKg),
    observacoes: item.obs
  });
  const [r, setR] = useState32(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  function salvar2() {
    const campos = {};
    Object.keys(f).forEach((k) => {
      const antes = k === "observacoes" ? item.obs : item[k] === null || item[k] === void 0 ? "" : String(item[k]);
      if (String(f[k]) !== antes) campos[k] = f[k];
    });
    if (!Object.keys(campos).length) {
      onFechar(null);
      return;
    }
    if ("valorKg" in campos || "pesoFinal" in campos) campos.valor = "";
    const res = onGravar(planoAtualizarItem({ eventos: ix.dados.eventos }, item.id, campos), `sociedade: animal ${item.brinco}`);
    setR(res);
    if (res.ok) onFechar(res);
  }
  return /* @__PURE__ */ React34.createElement(Modal, { titulo: `Animal ${item.brinco}`, onClose: () => onFechar(null) }, /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-brinco" }, "Brinco"), /* @__PURE__ */ React34.createElement("input", { id: "ei-brinco", value: f.brinco, onChange: set("brinco") })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-saida" }, "Peso de sa\xEDda (kg)"), /* @__PURE__ */ React34.createElement("input", { id: "ei-saida", inputMode: "decimal", value: f.pesoSaida, onChange: set("pesoSaida"), "data-testid": "item-peso-saida" })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-sit" }, "Situa\xE7\xE3o"), /* @__PURE__ */ React34.createElement("select", { id: "ei-sit", value: f.situacao, onChange: set("situacao") }, SITUACOES_ITEM.map((x) => /* @__PURE__ */ React34.createElement("option", { key: x }, x))), /* @__PURE__ */ React34.createElement("div", { className: "hint" }, 'Para vender dando baixa no cadastro, use "Dar sa\xEDda". Aqui voc\xEA s\xF3 corrige o registro da sociedade.')), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-fim" }, "Data de sa\xEDda da sociedade (volta, venda ou morte)"), /* @__PURE__ */ React34.createElement("input", { id: "ei-fim", type: "date", value: f.dataFim, onChange: set("dataFim") })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-pf" }, "Peso final (kg)"), /* @__PURE__ */ React34.createElement("input", { id: "ei-pf", inputMode: "decimal", value: f.pesoFinal, onChange: set("pesoFinal"), "data-testid": "item-peso-final" })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-comp" }, "Comprador"), /* @__PURE__ */ React34.createElement("input", { id: "ei-comp", value: f.comprador, onChange: set("comprador") })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-vkg" }, "Valor por kg (R$)"), /* @__PURE__ */ React34.createElement("input", { id: "ei-vkg", inputMode: "decimal", value: f.valorKg, onChange: set("valorKg") })), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "ei-obs" }, "Observa\xE7\xF5es"), /* @__PURE__ */ React34.createElement("textarea", { id: "ei-obs", style: { minHeight: 60 }, value: f.observacoes, onChange: set("observacoes") })), /* @__PURE__ */ React34.createElement(Msg, { r, onClose: () => setR(null) }), /* @__PURE__ */ React34.createElement("button", { className: "btn wide", onClick: salvar2, "data-testid": "item-salvar" }, "Salvar"));
}
function Encerrar({ s: s2, ix, hoje, onGravar, onFechar }) {
  const [data, setData] = useState32(hoje);
  const [r, setR] = useState32(null);
  const abertos = s2.totais.comSocio;
  function gravar() {
    const p = planoEncerrar({ eventos: ix.dados.eventos }, s2.id, data);
    const res = onGravar(p, "sociedade encerrada");
    setR(res);
    if (res.ok) onFechar(res);
  }
  return /* @__PURE__ */ React34.createElement(Modal, { titulo: `Encerrar a sociedade com ${s2.socio}`, onClose: () => onFechar(null) }, /* @__PURE__ */ React34.createElement("p", { className: "sub", style: { marginTop: 0 } }, 'Encerrar marca a data final e a situa\xE7\xE3o "Encerrada". Os animais e os n\xFAmeros continuam no relat\xF3rio.'), abertos > 0 && /* @__PURE__ */ React34.createElement(Aviso, null, "Ainda h\xE1 ", abertos, " animal(is) com o s\xF3cio. D\xEA sa\xEDda neles antes (voltou, vendido ou morto), ou encerre assim mesmo."), /* @__PURE__ */ React34.createElement("div", { className: "fld" }, /* @__PURE__ */ React34.createElement("label", { htmlFor: "en-data" }, "Data final"), /* @__PURE__ */ React34.createElement("input", { id: "en-data", type: "date", value: data, onChange: (e) => setData(e.target.value), "data-testid": "encerrar-data" })), /* @__PURE__ */ React34.createElement(Msg, { r, onClose: () => setR(null) }), /* @__PURE__ */ React34.createElement("button", { className: "btn wide", onClick: gravar, "data-testid": "encerrar-gravar" }, "Encerrar sociedade"));
}
function Sociedade({ dados, hoje, ownerMode, scriptAntigo, onGravar }) {
  const ix = useMemo29(() => indiceRebanho(dados, hoje), [dados, hoje]);
  const socs = useMemo29(() => listarSociedades(dados), [dados]);
  const [selId, setSelId] = useState32(null);
  const [modal, setModal] = useState32(null);
  const [msg, setMsg] = useState32(null);
  const [gerando, setGerando] = useState32(false);
  const an = useMemo29(() => modal && modal.tipo === "animais" ? analisarConferencia(ix) : null, [modal, ix]);
  const s2 = socs.find((x) => x.id === selId) || socs[0] || null;
  const matPorId = useMemo29(() => new Map(dados.matrizes.map((m) => [m.id, m])), [dados.matrizes]);
  if (!ownerMode) {
    return /* @__PURE__ */ React34.createElement("div", { className: "wrap" }, /* @__PURE__ */ React34.createElement("div", { className: "head" }, /* @__PURE__ */ React34.createElement("div", null, /* @__PURE__ */ React34.createElement("small", null, "S\xF3 o propriet\xE1rio"), /* @__PURE__ */ React34.createElement("h1", null, "Sociedade"))), /* @__PURE__ */ React34.createElement("p", { className: "sub" }, /* @__PURE__ */ React34.createElement(Lock3, { size: 14 }), " Entre como propriet\xE1rio para ver e lan\xE7ar as sociedades."));
  }
  const ligacao = (i) => {
    if (i.matrizId) {
      const m = matPorId.get(i.matrizId);
      return m ? `${m.categoria || "Matriz"}${m.lote ? ` \xB7 ${m.lote}` : ""}` : "cadastro";
    }
    if (i.criaId) {
      const c = ix.criaPorId.get(i.criaId);
      return c ? c.situacao === "confirmar" ? "cria a confirmar" : `cria \xB7 ${c.situacao}` : "cria";
    }
    return "sem liga\xE7\xE3o";
  };
  const gravar = (plano, rotulo) => {
    const res = onGravar(plano, rotulo);
    setMsg(res);
    return res;
  };
  const fechar = (res) => {
    setModal(null);
    if (res && res.ok) setMsg(res);
  };
  const T = s2 ? s2.totais : null;
  async function pdf() {
    setGerando(true);
    try {
      await baixarPDF({
        titulo: `Sociedade com ${s2.socio}`,
        subtitulo: `In\xEDcio em ${br5(s2.data)} \xB7 ${textoDivisao(s2)} \xB7 ${s2.dataFim ? `encerrada em ${br5(s2.dataFim)}` : "sem data final (fecha quando combinar a venda e o peso)"} \xB7 gerado em ${br5(hoje)}`,
        resumo: [
          { rotulo: "Animais", valor: `${T.qtd} (${T.comSocio} com o s\xF3cio, ${T.porSituacao.Voltou} voltaram, ${T.vendidos} vendidos, ${T.porSituacao.Morto} mortos)` },
          { rotulo: "Peso de sa\xEDda", valor: kg(T.pesoSaida) },
          { rotulo: "Peso final (dos que t\xEAm)", valor: kg(T.pesoFinal) },
          { rotulo: "Rendimento (final menos sa\xEDda)", valor: `${kg(T.ganho)} (${fmtNum(T.ganhoArrobas, 1)} @)` },
          { rotulo: `Parte do ${s2.socio} (${fmtNum(s2.percSocio, 1)}%)`, valor: kg(T.socioKg) },
          { rotulo: `Parte da fazenda (${fmtNum(s2.percFazenda, 1)}%)`, valor: kg(T.fazendaKg) },
          { rotulo: "Vendido", valor: rs(T.valorVendido) },
          { rotulo: `Parte do ${s2.socio} na venda`, valor: rs(T.socioValor) }
        ],
        secoes: [{
          titulo: "Animais",
          colunas: [{ k: "brinco", label: "Brinco" }, { k: "lig", label: "No sistema" }, { k: "saida", label: "Sa\xEDda (kg)", align: "right" }, { k: "sit", label: "Situa\xE7\xE3o" }, { k: "final", label: "Final (kg)", align: "right" }, { k: "ganho", label: "Rendimento (kg)", align: "right" }, { k: "socio", label: `${s2.socio} (kg)`, align: "right" }, { k: "faz", label: "Fazenda (kg)", align: "right" }, { k: "val", label: "Venda (R$)", align: "right" }, { k: "obs", label: "Obs." }],
          linhas: s2.itens.map((i) => ({ brinco: i.brinco, lig: ligacao(i), saida: i.pesoSaida, sit: i.situacao === "Vendido" ? `Vendido ${br5(i.dataFim)}` : i.situacao === "Voltou" ? `Voltou ${br5(i.dataFim)}` : i.situacao, final: i.pesoFinal, ganho: i.ganho, socio: i.socioKg, faz: i.fazendaKg, val: i.valor !== null ? fmtNum(i.valor, 2) : "", obs: [i.comprador, i.obs].filter(Boolean).join(" \xB7 ") }))
        }]
      }, { paisagem: true, arquivo: `sociedade-${String(s2.socio).toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${hoje}.pdf` });
    } finally {
      setGerando(false);
    }
  }
  return /* @__PURE__ */ React34.createElement("div", { className: "wrap", "data-testid": "sociedade" }, /* @__PURE__ */ React34.createElement("div", { className: "head" }, /* @__PURE__ */ React34.createElement("div", null, /* @__PURE__ */ React34.createElement("small", null, "Gado a meia"), /* @__PURE__ */ React34.createElement("h1", null, "Sociedade")), /* @__PURE__ */ React34.createElement("div", { className: "acts" }, /* @__PURE__ */ React34.createElement("button", { className: "btn sm", onClick: () => setModal({ tipo: "nova" }), "data-testid": "soc-nova" }, /* @__PURE__ */ React34.createElement(Plus12, { size: 16 }), " Nova sociedade"))), scriptAntigo && /* @__PURE__ */ React34.createElement(Aviso, null, "Para gravar sociedades a planilha precisa do script 16. Implante a vers\xE3o nova do script (fonte/Code_v16.gs). Enquanto isso o app n\xE3o deixa lan\xE7ar (para n\xE3o parecer gravado)."), /* @__PURE__ */ React34.createElement(Msg, { r: msg, onClose: () => setMsg(null) }), !s2 && /* @__PURE__ */ React34.createElement("p", { className: "sub", "data-testid": "soc-vazio" }, 'Nenhuma sociedade ainda. Toque em "Nova sociedade" para registrar os animais que est\xE3o com um s\xF3cio (s\xF3cio, data de in\xEDcio, % de cada um e a lista com o peso de sa\xEDda).'), socs.length > 1 && /* @__PURE__ */ React34.createElement("div", { className: "fx-chips" }, socs.map((x) => /* @__PURE__ */ React34.createElement("button", { key: x.id, className: `fx-cp${s2 && s2.id === x.id ? " on" : ""}`, onClick: () => setSelId(x.id) }, x.socio, " \xB7 ", br5(x.data)))), s2 && /* @__PURE__ */ React34.createElement(React34.Fragment, null, /* @__PURE__ */ React34.createElement("section", { className: "fx-card", style: { marginBottom: 12 }, "data-testid": "soc-cabecalho" }, /* @__PURE__ */ React34.createElement("h3", null, s2.socio, /* @__PURE__ */ React34.createElement("span", null, s2.status)), /* @__PURE__ */ React34.createElement("dl", { className: "fx-dl" }, /* @__PURE__ */ React34.createElement("dt", null, "In\xEDcio"), /* @__PURE__ */ React34.createElement("dd", { "data-testid": "soc-inicio" }, br5(s2.data)), /* @__PURE__ */ React34.createElement("dt", null, "Data final"), /* @__PURE__ */ React34.createElement("dd", null, s2.dataFim ? br5(s2.dataFim) : "sem data final: fecha quando combinar a venda e o peso"), /* @__PURE__ */ React34.createElement("dt", null, "Divis\xE3o do rendimento"), /* @__PURE__ */ React34.createElement("dd", { "data-testid": "soc-divisao" }, textoDivisao(s2)), /* @__PURE__ */ React34.createElement("dt", null, "Regra"), /* @__PURE__ */ React34.createElement("dd", null, s2.regra || "\u2014"), s2.obs && /* @__PURE__ */ React34.createElement(React34.Fragment, null, /* @__PURE__ */ React34.createElement("dt", null, "Observa\xE7\xF5es"), /* @__PURE__ */ React34.createElement("dd", null, s2.obs))), /* @__PURE__ */ React34.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 } }, /* @__PURE__ */ React34.createElement("button", { className: "btn sm", onClick: () => setModal({ tipo: "animais" }), "data-testid": "soc-add" }, /* @__PURE__ */ React34.createElement(Plus12, { size: 16 }), " Incluir animais"), /* @__PURE__ */ React34.createElement("button", { className: "btn sm quiet", onClick: () => setModal({ tipo: "saida" }), disabled: !T.comSocio, "data-testid": "soc-saida" }, /* @__PURE__ */ React34.createElement(LogOut, { size: 16 }), " Dar sa\xEDda"), /* @__PURE__ */ React34.createElement("button", { className: "btn sm quiet", onClick: () => setModal({ tipo: "editar" }), "data-testid": "soc-editar" }, /* @__PURE__ */ React34.createElement(Pencil4, { size: 16 }), " Editar"), s2.status !== "Encerrada" && /* @__PURE__ */ React34.createElement("button", { className: "btn sm quiet", onClick: () => setModal({ tipo: "encerrar" }), "data-testid": "soc-encerrar" }, "Encerrar"), /* @__PURE__ */ React34.createElement("button", { className: "btn sm quiet", onClick: pdf, disabled: gerando || !T.qtd, "data-testid": "soc-pdf" }, gerando ? /* @__PURE__ */ React34.createElement(Loader221, { size: 16, className: "spin" }) : /* @__PURE__ */ React34.createElement(FileDown15, { size: 16 }), " PDF"))), /* @__PURE__ */ React34.createElement("div", { className: "fx-resumo", "data-testid": "soc-kpis" }, /* @__PURE__ */ React34.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React34.createElement("small", null, "Animais"), /* @__PURE__ */ React34.createElement("b", { "data-testid": "soc-qtd" }, T.qtd), /* @__PURE__ */ React34.createElement("i", null, T.ligados, " ligados ao cadastro \xB7 ", T.semLigacao, " sem liga\xE7\xE3o")), /* @__PURE__ */ React34.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React34.createElement("small", null, "Com o s\xF3cio"), /* @__PURE__ */ React34.createElement("b", { style: { color: "var(--amber)" }, "data-testid": "soc-com" }, T.comSocio), /* @__PURE__ */ React34.createElement("i", null, T.porSituacao.Voltou, " voltaram \xB7 ", T.vendidos, " vendidos", T.porSituacao.Morto ? ` \xB7 ${T.porSituacao.Morto} mortos` : "")), /* @__PURE__ */ React34.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React34.createElement("small", null, "Peso de sa\xEDda"), /* @__PURE__ */ React34.createElement("b", { "data-testid": "soc-peso-saida" }, kg(T.pesoSaida)), /* @__PURE__ */ React34.createElement("i", null, fmtNum(T.pesoSaida / 15, 1), " @")), /* @__PURE__ */ React34.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React34.createElement("small", null, "Rendimento"), /* @__PURE__ */ React34.createElement("b", { "data-testid": "soc-rend" }, T.comPesoFinal ? kg(T.ganho) : "\u2014"), /* @__PURE__ */ React34.createElement("i", null, T.comPesoFinal ? `${fmtNum(T.ganhoArrobas, 1)} @ em ${T.comPesoFinal} animal(is)` : "ainda sem peso final")), /* @__PURE__ */ React34.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React34.createElement("small", null, "Parte do ", s2.socio, " (", fmtNum(s2.percSocio, 1), "%)"), /* @__PURE__ */ React34.createElement("b", { "data-testid": "soc-parte-socio" }, T.comPesoFinal ? kg(T.socioKg) : "\u2014"), T.vendidos ? /* @__PURE__ */ React34.createElement("i", null, rs(T.socioValor)) : null), /* @__PURE__ */ React34.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React34.createElement("small", null, "Parte da fazenda (", fmtNum(s2.percFazenda, 1), "%)"), /* @__PURE__ */ React34.createElement("b", { "data-testid": "soc-parte-fazenda" }, T.comPesoFinal ? kg(T.fazendaKg) : "\u2014"), T.vendidos ? /* @__PURE__ */ React34.createElement("i", null, rs(T.fazendaValor)) : null), T.vendidos > 0 && /* @__PURE__ */ React34.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React34.createElement("small", null, "Vendido"), /* @__PURE__ */ React34.createElement("b", { "data-testid": "soc-vendido" }, rs(T.valorVendido)), /* @__PURE__ */ React34.createElement("i", null, T.vendidos, " animal(is)"))), /* @__PURE__ */ React34.createElement("div", { className: "pd-tabela-box", style: { maxHeight: "none", marginTop: 12 } }, /* @__PURE__ */ React34.createElement("table", { className: "pd-tabela", "data-testid": "soc-tabela" }, /* @__PURE__ */ React34.createElement("thead", null, /* @__PURE__ */ React34.createElement("tr", null, /* @__PURE__ */ React34.createElement("th", { className: "nn" }, "N\xBA"), /* @__PURE__ */ React34.createElement("th", null, "Brinco"), /* @__PURE__ */ React34.createElement("th", null, "No sistema"), /* @__PURE__ */ React34.createElement("th", { className: "num" }, "Sa\xEDda"), /* @__PURE__ */ React34.createElement("th", null, "Situa\xE7\xE3o"), /* @__PURE__ */ React34.createElement("th", { className: "num" }, "Final"), /* @__PURE__ */ React34.createElement("th", { className: "num" }, "Rendimento"), /* @__PURE__ */ React34.createElement("th", { className: "num" }, s2.socio), /* @__PURE__ */ React34.createElement("th", { className: "num" }, "Fazenda"), /* @__PURE__ */ React34.createElement("th", { className: "num" }, "Venda"), /* @__PURE__ */ React34.createElement("th", null, "Obs."))), /* @__PURE__ */ React34.createElement("tbody", null, s2.itens.map((i, n) => /* @__PURE__ */ React34.createElement("tr", { key: i.id, onClick: () => setModal({ tipo: "item", item: i }), "data-testid": `soc-item-${i.brinco}` }, /* @__PURE__ */ React34.createElement("td", { className: "nn" }, n + 1), /* @__PURE__ */ React34.createElement("td", null, /* @__PURE__ */ React34.createElement("b", null, i.brinco)), /* @__PURE__ */ React34.createElement("td", null, /* @__PURE__ */ React34.createElement("small", null, ligacao(i))), /* @__PURE__ */ React34.createElement("td", { className: "num" }, i.pesoSaida !== null ? fmtNum(i.pesoSaida, 1) : "\u2014"), /* @__PURE__ */ React34.createElement("td", null, /* @__PURE__ */ React34.createElement("span", { style: { color: COR_SIT[i.situacao] } }, i.situacao), i.dataFim ? /* @__PURE__ */ React34.createElement("small", null, " ", br5(i.dataFim)) : null), /* @__PURE__ */ React34.createElement("td", { className: "num" }, i.pesoFinal !== null ? fmtNum(i.pesoFinal, 1) : ""), /* @__PURE__ */ React34.createElement("td", { className: "num", style: { color: i.perdeu ? "var(--late)" : void 0 } }, i.ganho !== null ? fmtNum(i.ganho, 1) : ""), /* @__PURE__ */ React34.createElement("td", { className: "num" }, i.socioKg !== null ? fmtNum(i.socioKg, 1) : ""), /* @__PURE__ */ React34.createElement("td", { className: "num" }, i.fazendaKg !== null ? fmtNum(i.fazendaKg, 1) : ""), /* @__PURE__ */ React34.createElement("td", { className: "num" }, i.valor !== null && i.situacao === "Vendido" ? fmtNum(i.valor, 2) : ""), /* @__PURE__ */ React34.createElement("td", null, /* @__PURE__ */ React34.createElement("small", null, [i.comprador, i.obs].filter(Boolean).join(" \xB7 "))))), !s2.itens.length && /* @__PURE__ */ React34.createElement("tr", { style: { cursor: "default" } }, /* @__PURE__ */ React34.createElement("td", { colSpan: 11 }, 'Nenhum animal ainda. Toque em "Incluir animais" e cole a lista da folha.'))))), /* @__PURE__ */ React34.createElement("details", { className: "pd-defs" }, /* @__PURE__ */ React34.createElement("summary", null, "Como a sociedade conta"), /* @__PURE__ */ React34.createElement("ul", null, /* @__PURE__ */ React34.createElement("li", null, /* @__PURE__ */ React34.createElement("b", null, "Rendimento"), " de cada animal: peso final menos peso de sa\xEDda. O total soma s\xF3 os animais que j\xE1 t\xEAm peso final."), /* @__PURE__ */ React34.createElement("li", null, /* @__PURE__ */ React34.createElement("b", null, "Divis\xE3o"), ": ", textoDivisao(s2), " do rendimento (em kg e em @). Em R$ usa o valor por kg da venda (ou do acerto, quando o animal volta)."), /* @__PURE__ */ React34.createElement("li", null, /* @__PURE__ */ React34.createElement("b", null, "Com o s\xF3cio"), ' n\xE3o est\xE1 na fazenda: sai da conta do Invent\xE1rio e n\xE3o aparece em "n\xE3o passaram". Quando volta, entra de novo.'), /* @__PURE__ */ React34.createElement("li", null, /* @__PURE__ */ React34.createElement("b", null, "Vendido"), " d\xE1 baixa no cadastro dos animais ligados. Animal sem liga\xE7\xE3o (n\xE3o est\xE1 no sistema ou o n\xFAmero \xE9 de outro animal) s\xF3 fica registrado aqui."), /* @__PURE__ */ React34.createElement("li", null, "N\xE3o h\xE1 data final: a sociedade fecha quando for combinada a venda e o peso.")))), modal && modal.tipo === "nova" && /* @__PURE__ */ React34.createElement(FormSociedade, { hoje, onSalvar: gravar, onFechar: (res) => {
    fechar(res);
    if (res && res.ok && res.id) setSelId(res.id);
  } }), modal && modal.tipo === "editar" && s2 && /* @__PURE__ */ React34.createElement(FormSociedade, { s: { ...s2, _eventos: dados.eventos }, hoje, onSalvar: gravar, onFechar: fechar }), modal && modal.tipo === "animais" && s2 && an && /* @__PURE__ */ React34.createElement(IncluirAnimais, { s: s2, ix, an, onGravar: gravar, onFechar: fechar }), modal && modal.tipo === "saida" && s2 && /* @__PURE__ */ React34.createElement(DarSaida, { s: s2, ix, hoje, onGravar: gravar, onFechar: fechar }), modal && modal.tipo === "item" && s2 && /* @__PURE__ */ React34.createElement(EditarItem, { item: modal.item, ix, onGravar: gravar, onFechar: fechar }), modal && modal.tipo === "encerrar" && s2 && /* @__PURE__ */ React34.createElement(Encerrar, { s: s2, ix, hoje, onGravar: gravar, onFechar: fechar }));
}

// src/telas/Produtividade.jsx
import React35, { useMemo as useMemo30, useState as useState33, useEffect as useEffect13 } from "react";
import { Search as Search11, FileDown as FileDown16, Loader2 as Loader222 } from "lucide-react";
var br6 = (d) => d ? formatarDataBR(d) : "";
var virgula = (v) => String(v).replace(".", ",");
var COLS_PDF = [
  { k: "brinco", label: "Brinco" },
  { k: "sit", label: "Situa\xE7\xE3o" },
  { k: "toque", label: "Situa\xE7\xE3o no sistema / lote" },
  { k: "dtoque", label: "\xDAltimo toque (data e resultado)" },
  { k: "partos", label: "Partos", align: "right" },
  { k: "meses", label: "Meses sem parir", align: "right" },
  { k: "iep", label: "Intervalo (meses)", align: "right" },
  { k: "prev", label: "Previs\xE3o" },
  { k: "datas", label: "Datas dos partos" },
  { k: "crias", label: "Crias" },
  { k: "acao", label: "O que fazer" }
];
var linhaPDF = (l) => ({
  brinco: l.brinco,
  sit: GRUPOS_PROD[l.ordem].nome + (l.semEmprenhar ? `
${l.mesesSemParir} meses sem emprenhar` : ""),
  toque: [l.status, l.lote].filter(Boolean).join(" \xB7 "),
  dtoque: l.toque ? `${br6(l.toque.data)}
${resultadoToqueDg(l.toque)}${antesDoParto(l.toque, l.ultimoParto)}` : "sem toque",
  partos: `${l.nPartos}${l.antes ? ` (+${l.antes} antes)` : ""}`,
  meses: l.mesesSemParir ?? "",
  iep: l.iepMeses !== null ? virgula(l.iepMeses) : "",
  prev: l.previsao ? `${br6(l.previsao)}${l.previsaoVencida ? `
venceu h\xE1 ${l.previsaoVencida} d` : ""}` : "",
  datas: l.partos.map((p) => br6(p.data)).join("\n"),
  crias: l.partos.map((p) => p.resultadoParto === "Natimorto" ? "natim." : p.brincoBezerro || "s/ n\xBA").join("\n"),
  acao: l.acao
});
var COLS = [
  { k: "brinco", t: "Brinco" },
  { k: "ordem", t: "Situa\xE7\xE3o" },
  { k: "nPartos", t: "Partos", num: true },
  { k: "mesesSemParir", t: "Meses sem parir", num: true },
  { k: "iepMeses", t: "Intervalo m\xE9dio", num: true },
  { k: "previsao", t: "Previs\xE3o" }
];
function Produtividade({ dados, hoje, filtroInicial }) {
  const { ix, abrir } = useFicha();
  const linhas = useMemo30(() => analisarMatrizes(dados, hoje, ix ? ix.criaDaMatriz : null), [dados, hoje, ix]);
  const r = useMemo30(() => resumoProdutividade(linhas), [linhas]);
  const [filtro, setFiltro] = useState33(filtroInicial || "");
  const [busca, setBusca] = useState33("");
  const [sort, setSort] = useState33({ k: "ordem", dir: 1 });
  useEffect13(() => {
    if (filtroInicial) setFiltro(filtroInicial.split(":")[0]);
  }, [filtroInicial]);
  const q = busca.trim();
  let lista5 = linhas.filter((l) => !filtro || (filtro === "seis" ? l.semEmprenhar : filtro === "vencida" ? l.previsaoVencida > 0 : l.grupo === filtro)).filter((l) => !q || temBrinco(l.brinco, q) || l.partos.some((p) => temBrinco(p.brincoBezerro, q)));
  lista5 = lista5.slice().sort((a, b) => {
    const k = sort.k;
    const va = a[k];
    const vb = b[k];
    if (k === "ordem") return (va - vb) * sort.dir || (b.diasSemParir ?? -1) - (a.diasSemParir ?? -1);
    const vazio2 = (v) => v === null || v === void 0 || v === "";
    if (vazio2(va) && vazio2(vb)) return 0;
    if (vazio2(va)) return 1;
    if (vazio2(vb)) return -1;
    if (typeof va === "number") return (va - vb) * sort.dir;
    return String(va).localeCompare(String(vb), "pt-BR", { numeric: true }) * sort.dir;
  });
  const maxG = Math.max(1, ...r.porGrupo.map((g) => g.n));
  const [gerando, setGerando] = useState33("");
  const nomeFiltro = (f) => f === "seis" ? `Mais de ${MESES_SEM_EMPRENHAR} meses sem emprenhar` : f === "vencida" ? "Cheias com previs\xE3o vencida" : (GRUPOS_PROD.find((g) => g.id === f) || {}).nome || "Todas as matrizes";
  const resumoPDF = [
    { rotulo: "Vacas no plantel (sem novilhas)", valor: r.vacas },
    { rotulo: "Pariram nos \xFAltimos 12 meses", valor: `${r.pariram12m} (${Math.round(r.pct12m * 100)}%)` },
    { rotulo: "Intervalo m\xE9dio entre partos", valor: r.iepMedio !== null ? `${virgula(r.iepMedio)} meses (meta 12)` : "\u2014" },
    { rotulo: `Mais de ${MESES_SEM_EMPRENHAR} meses sem emprenhar`, valor: r.semEmprenhar },
    { rotulo: "Candidatas a descarte", valor: r.descarte },
    { rotulo: "Cheias com previs\xE3o vencida", valor: r.previsaoVencida }
  ];
  async function gerarPDF(tipo) {
    setGerando(tipo);
    try {
      const data = br6(hoje);
      if (tipo === "lista") {
        await baixarPDF({
          titulo: `Produtividade das matrizes \xB7 ${nomeFiltro(filtro)}`,
          subtitulo: `Fazenda Ibira\xE7u \xB7 ${data}${q ? ` \xB7 busca "${q}"` : ""} \xB7 ${lista5.length} matriz(es)`,
          resumo: resumoPDF,
          secoes: [{ titulo: nomeFiltro(filtro), colunas: COLS_PDF, linhas: lista5.map(linhaPDF) }]
        }, { paisagem: true, arquivo: `produtividade-${filtro || "todas"}-${hoje}.pdf` });
      } else {
        const secoes = [
          { titulo: `Mais de ${MESES_SEM_EMPRENHAR} meses sem emprenhar`, nota: "Vazias com o \xFAltimo parto h\xE1 mais de 6 meses. Vaca que pariu e ainda n\xE3o passou por toque aparece como vazia: o toque confirma.", colunas: COLS_PDF, linhas: linhas.filter((l) => l.semEmprenhar).sort((a, b) => b.diasSemParir - a.diasSemParir).map(linhaPDF) },
          ...GRUPOS_PROD.map((g) => ({ g, ls: linhas.filter((l) => l.grupo === g.id) })).filter((x) => x.ls.length).map(({ g, ls }) => ({
            titulo: g.nome,
            colunas: COLS_PDF,
            linhas: ls.sort((a, b) => (b.diasSemParir ?? -1) - (a.diasSemParir ?? -1) || a.brinco.localeCompare(b.brinco, "pt-BR", { numeric: true })).map(linhaPDF)
          }))
        ];
        await baixarPDF({ titulo: "Produtividade das matrizes", subtitulo: `Fazenda Ibira\xE7u \xB7 ${data} \xB7 meta: um bezerro por vaca por ano`, resumo: resumoPDF, secoes }, { paisagem: true, arquivo: `produtividade-completa-${hoje}.pdf` });
      }
    } catch (e) {
      console.error(e);
    }
    setGerando("");
  }
  const ordenar = (k) => setSort((s2) => ({ k, dir: s2.k === k ? -s2.dir : 1 }));
  const Chip2 = ({ id, children, cor }) => /* @__PURE__ */ React35.createElement("button", { className: `fx-cp${filtro === id ? " on" : ""}`, "aria-pressed": filtro === id, onClick: () => setFiltro(id) }, cor && /* @__PURE__ */ React35.createElement("span", { className: "pd-dot", style: { background: `var(--${cor})` } }), children);
  const corVar = { bad: "late", warn: "amber", ok: "green", mut: "mut" };
  return /* @__PURE__ */ React35.createElement("div", { className: "wrap", "data-testid": "produtividade" }, /* @__PURE__ */ React35.createElement("div", { className: "head" }, /* @__PURE__ */ React35.createElement("div", null, /* @__PURE__ */ React35.createElement("small", null, "Matrizes"), /* @__PURE__ */ React35.createElement("h1", null, "Produtividade"))), /* @__PURE__ */ React35.createElement("p", { className: "sub pd-lead" }, "Meta: cada vaca d\xE1 um bezerro por ano. Hoje ", /* @__PURE__ */ React35.createElement("b", null, Math.round(r.pct12m * 100), "%"), " das vacas pariram nos \xFAltimos 12 meses, o intervalo m\xE9dio entre partos \xE9 de ", /* @__PURE__ */ React35.createElement("b", null, r.iepMedio !== null ? virgula(r.iepMedio) : "\u2014", " meses"), " e ", /* @__PURE__ */ React35.createElement("b", null, r.descarte), " vacas s\xE3o candidatas a descarte."), /* @__PURE__ */ React35.createElement("div", { className: "fx-resumo" }, /* @__PURE__ */ React35.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React35.createElement("small", null, "Vacas no plantel"), /* @__PURE__ */ React35.createElement("b", null, r.vacas), /* @__PURE__ */ React35.createElement("i", null, "sem novilhas")), /* @__PURE__ */ React35.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React35.createElement("small", null, "Pariram em 12 meses"), /* @__PURE__ */ React35.createElement("b", { style: { color: "var(--green)" } }, r.pariram12m), /* @__PURE__ */ React35.createElement("i", null, Math.round(r.pct12m * 100), "%")), /* @__PURE__ */ React35.createElement("div", { className: "fx-kpi" }, /* @__PURE__ */ React35.createElement("small", null, "Intervalo m\xE9dio entre partos"), /* @__PURE__ */ React35.createElement("b", { style: { color: "var(--amber)" } }, r.iepMedio !== null ? virgula(r.iepMedio) : "\u2014"), /* @__PURE__ */ React35.createElement("i", null, "meses (meta 12)")), /* @__PURE__ */ React35.createElement("button", { className: "fx-kpi", onClick: () => setFiltro("seis"), "data-testid": "kpi-seis" }, /* @__PURE__ */ React35.createElement("small", null, "Mais de ", MESES_SEM_EMPRENHAR, " meses sem emprenhar"), /* @__PURE__ */ React35.createElement("b", { style: { color: "var(--late)" } }, r.semEmprenhar)), /* @__PURE__ */ React35.createElement("button", { className: "fx-kpi", onClick: () => setFiltro("nunca") }, /* @__PURE__ */ React35.createElement("small", null, "Candidatas a descarte"), /* @__PURE__ */ React35.createElement("b", { style: { color: "var(--late)" } }, r.descarte)), /* @__PURE__ */ React35.createElement("button", { className: "fx-kpi", onClick: () => setFiltro("vencida") }, /* @__PURE__ */ React35.createElement("small", null, "Cheias com previs\xE3o vencida"), /* @__PURE__ */ React35.createElement("b", { style: { color: "var(--amber)" } }, r.previsaoVencida))), /* @__PURE__ */ React35.createElement("section", { className: "fx-card", style: { marginBottom: 14 } }, /* @__PURE__ */ React35.createElement("h3", null, "Onde est\xE1 cada matriz"), /* @__PURE__ */ React35.createElement("div", { className: "pd-barras" }, r.porGrupo.filter((g) => g.n > 0 || g.id !== "descarte").map((g) => /* @__PURE__ */ React35.createElement("button", { key: g.id, className: "pd-barra", onClick: () => setFiltro(g.id), "aria-label": `${g.nome}: ${g.n}` }, /* @__PURE__ */ React35.createElement("span", { className: "nome" }, g.nome), /* @__PURE__ */ React35.createElement("span", { className: "trilho" }, /* @__PURE__ */ React35.createElement("span", { style: { width: `${g.n / maxG * 100}%`, background: `var(--${corVar[g.cor]})` } })), /* @__PURE__ */ React35.createElement("b", null, g.n))))), /* @__PURE__ */ React35.createElement("div", { className: "fx-chips" }, /* @__PURE__ */ React35.createElement(Chip2, { id: "" }, "Todas", /* @__PURE__ */ React35.createElement("b", null, linhas.length)), /* @__PURE__ */ React35.createElement(Chip2, { id: "seis", cor: "late" }, "Mais de ", MESES_SEM_EMPRENHAR, " meses sem emprenhar", /* @__PURE__ */ React35.createElement("b", null, r.semEmprenhar)), r.previsaoVencida > 0 && /* @__PURE__ */ React35.createElement(Chip2, { id: "vencida", cor: "amber" }, "Previs\xE3o vencida", /* @__PURE__ */ React35.createElement("b", null, r.previsaoVencida)), r.porGrupo.filter((g) => g.n > 0).map((g) => /* @__PURE__ */ React35.createElement(Chip2, { key: g.id, id: g.id, cor: corVar[g.cor] }, g.nome, /* @__PURE__ */ React35.createElement("b", null, g.n)))), /* @__PURE__ */ React35.createElement("div", { className: "pd-pdf" }, /* @__PURE__ */ React35.createElement("button", { className: "btn sm", onClick: () => gerarPDF("lista"), disabled: !!gerando, "data-testid": "pdf-lista" }, gerando === "lista" ? /* @__PURE__ */ React35.createElement(Loader222, { size: 16, className: "spin" }) : /* @__PURE__ */ React35.createElement(FileDown16, { size: 16 }), " PDF: ", nomeFiltro(filtro)), /* @__PURE__ */ React35.createElement("button", { className: "btn sm quiet", onClick: () => gerarPDF("tudo"), disabled: !!gerando, "data-testid": "pdf-tudo" }, gerando === "tudo" ? /* @__PURE__ */ React35.createElement(Loader222, { size: 16, className: "spin" }) : /* @__PURE__ */ React35.createElement(FileDown16, { size: 16 }), " PDF completo (todos os estudos)")), /* @__PURE__ */ React35.createElement("label", { className: "search fx-search" }, /* @__PURE__ */ React35.createElement(Search11, null), /* @__PURE__ */ React35.createElement("input", { placeholder: "Buscar brinco da vaca ou da cria", "aria-label": "Buscar brinco da vaca ou da cria", inputMode: "numeric", value: busca, onChange: (e) => setBusca(e.target.value) })), /* @__PURE__ */ React35.createElement("div", { className: "pd-tabela-box" }, /* @__PURE__ */ React35.createElement("table", { className: "pd-tabela", "data-testid": "tabela-produtividade" }, /* @__PURE__ */ React35.createElement("thead", null, /* @__PURE__ */ React35.createElement("tr", null, /* @__PURE__ */ React35.createElement("th", { className: "nn" }, "N\xBA"), COLS.map((c) => /* @__PURE__ */ React35.createElement("th", { key: c.k, className: c.num ? "num" : "", "aria-sort": sort.k === c.k ? sort.dir > 0 ? "ascending" : "descending" : void 0 }, /* @__PURE__ */ React35.createElement("button", { onClick: () => ordenar(c.k) }, c.t))), /* @__PURE__ */ React35.createElement("th", null, "\xDAltimo toque"), /* @__PURE__ */ React35.createElement("th", null, "Datas dos partos"), /* @__PURE__ */ React35.createElement("th", null, "Crias"), /* @__PURE__ */ React35.createElement("th", null, "O que fazer"))), /* @__PURE__ */ React35.createElement("tbody", null, lista5.length === 0 && /* @__PURE__ */ React35.createElement("tr", null, /* @__PURE__ */ React35.createElement("td", { colSpan: 11, className: "mut" }, "Nenhuma matriz com esse filtro.")), lista5.map((l, n) => {
    const g = GRUPOS_PROD[l.ordem];
    return /* @__PURE__ */ React35.createElement("tr", { key: l.id, onClick: () => abrir(`m:${l.id}`), "data-testid": `prod-${l.brinco}` }, /* @__PURE__ */ React35.createElement("td", { className: "nn" }, n + 1), /* @__PURE__ */ React35.createElement("td", { className: "br" }, l.brinco, /* @__PURE__ */ React35.createElement("small", null, l.status, l.lote ? ` \xB7 ${l.lote}` : "")), /* @__PURE__ */ React35.createElement("td", null, /* @__PURE__ */ React35.createElement("span", { className: `fx-pill p-${{ bad: "late", warn: "amber", ok: "green", mut: "gray" }[g.cor]}` }, g.nome), l.semEmprenhar && /* @__PURE__ */ React35.createElement("small", { className: "late" }, l.mesesSemParir, " meses sem emprenhar")), /* @__PURE__ */ React35.createElement("td", { className: "num" }, l.nPartos, l.antes ? /* @__PURE__ */ React35.createElement("small", null, "+", l.antes, " antes") : null), /* @__PURE__ */ React35.createElement("td", { className: "num" }, l.mesesSemParir ?? ""), /* @__PURE__ */ React35.createElement("td", { className: "num" }, l.iepMeses !== null ? virgula(l.iepMeses) : ""), /* @__PURE__ */ React35.createElement("td", null, br6(l.previsao), l.previsaoVencida ? /* @__PURE__ */ React35.createElement("small", { className: "late" }, "venceu h\xE1 ", l.previsaoVencida, " d") : null), /* @__PURE__ */ React35.createElement("td", { "data-testid": "prod-toque" }, l.toque ? /* @__PURE__ */ React35.createElement(React35.Fragment, null, br6(l.toque.data), /* @__PURE__ */ React35.createElement("small", null, resultadoToqueDg(l.toque), antesDoParto(l.toque, l.ultimoParto))) : /* @__PURE__ */ React35.createElement("span", { className: "mut" }, "sem toque")), /* @__PURE__ */ React35.createElement("td", { className: "lista" }, l.partos.map((p) => /* @__PURE__ */ React35.createElement("span", { key: p.id }, br6(p.data)))), /* @__PURE__ */ React35.createElement("td", { className: "lista" }, l.partos.map((p) => /* @__PURE__ */ React35.createElement("span", { key: p.id, className: p.brincoBezerro ? "" : "mut" }, p.resultadoParto === "Natimorto" ? "natim." : p.brincoBezerro || "s/ n\xBA"))), /* @__PURE__ */ React35.createElement("td", { className: "acao" }, l.acao));
  })))), /* @__PURE__ */ React35.createElement("details", { className: "pd-defs" }, /* @__PURE__ */ React35.createElement("summary", null, "Como cada situa\xE7\xE3o \xE9 definida"), /* @__PURE__ */ React35.createElement("ul", null, /* @__PURE__ */ React35.createElement("li", null, /* @__PURE__ */ React35.createElement("b", null, "Em dia"), ": pariu nos \xFAltimos 13 meses (um bezerro por ano, com um m\xEAs de folga)."), /* @__PURE__ */ React35.createElement("li", null, /* @__PURE__ */ React35.createElement("b", null, "Mais de ", MESES_SEM_EMPRENHAR, " meses sem emprenhar"), ": est\xE1 vazia e o \xFAltimo parto foi h\xE1 mais de ", MESES_SEM_EMPRENHAR, " meses. Vaca que pariu e ainda n\xE3o passou por toque aparece como vazia: o toque confirma."), /* @__PURE__ */ React35.createElement("li", null, /* @__PURE__ */ React35.createElement("b", null, "Prenhe, mas atrasada"), ": cheia, mas o \xFAltimo parto foi h\xE1 mais de 13 meses (ou nunca pariu)."), /* @__PURE__ */ React35.createElement("li", null, /* @__PURE__ */ React35.createElement("b", null, "Vazia h\xE1 13 a 24 meses"), ": perdeu uma pari\xE7\xE3o. ", /* @__PURE__ */ React35.createElement("b", null, "Vazia h\xE1 mais de 2 anos"), " e ", /* @__PURE__ */ React35.createElement("b", null, "Vaca que nunca pariu"), ": candidatas a descarte."), /* @__PURE__ */ React35.createElement("li", null, /* @__PURE__ */ React35.createElement("b", null, "Novilha passada da idade"), ": 30 meses ou mais sem parir. ", /* @__PURE__ */ React35.createElement("b", null, "Novilha jovem"), ": menos de 30 meses ou idade n\xE3o informada."), /* @__PURE__ */ React35.createElement("li", null, "Intervalo m\xE9dio: m\xE9dia dos intervalos entre partos de cada vaca com dois partos ou mais. Partos antes de 2022 ou antes de a vaca entrar na fazenda n\xE3o t\xEAm data e n\xE3o entram na conta."))));
}

// src/app.jsx
var OWNER_PIN = typeof __PIN_TESTE__ !== "undefined" ? __PIN_TESTE__ : "1537";
var VAZIO = { matrizes: [], touros: [], eventos: [], config: {}, protocolos: [] };
function BotaoBusca() {
  const { buscar: buscar2 } = useFicha();
  return /* @__PURE__ */ React36.createElement("button", { className: "chip fx-buscar", onClick: () => buscar2(""), "aria-label": "Buscar animal pelo brinco", "data-testid": "buscar-animal" }, /* @__PURE__ */ React36.createElement(Search12, { size: 17 }), /* @__PURE__ */ React36.createElement("span", null, "Buscar animal"));
}
function Marca() {
  return /* @__PURE__ */ React36.createElement("div", { className: "brand" }, /* @__PURE__ */ React36.createElement("small", null, "Fazenda Ibira\xE7u"), /* @__PURE__ */ React36.createElement("b", null, "Gest\xE3o da Pecu\xE1ria"));
}
function SeletorAno({ ano, anos, onChange }) {
  return /* @__PURE__ */ React36.createElement("label", { className: "chip", title: "Ano de gest\xE3o" }, /* @__PURE__ */ React36.createElement("span", { className: "sr" }, "Ano de gest\xE3o"), /* @__PURE__ */ React36.createElement("span", { "aria-hidden": "true" }, "ANO"), /* @__PURE__ */ React36.createElement("select", { "aria-label": "Ano de gest\xE3o", value: String(ano), onChange: (e) => onChange(e.target.value === "todos" ? "todos" : Number(e.target.value)) }, anos.map((a) => /* @__PURE__ */ React36.createElement("option", { key: a, value: a }, a)), /* @__PURE__ */ React36.createElement("option", { value: "todos" }, "Todos")), /* @__PURE__ */ React36.createElement(ChevronDown2, { size: 14, "aria-hidden": "true" }));
}
function quandoTxt(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${p(d.getDate())}/${p(d.getMonth() + 1)} \xE0s ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function ChipFila({ est, onClick }) {
  if (!est.pendentes) return null;
  if (est.semInternet) {
    return /* @__PURE__ */ React36.createElement("button", { className: "chip fila-off", onClick, "data-testid": "chip-fila" }, /* @__PURE__ */ React36.createElement(CloudOff, { size: 14 }), " ", est.pendentes, " no celular");
  }
  if (est.erroPlanilha) {
    return /* @__PURE__ */ React36.createElement("button", { className: "chip fila-erro", onClick, "data-testid": "chip-fila" }, /* @__PURE__ */ React36.createElement(AlertTriangle2, { size: 14 }), " erro ao gravar");
  }
  return /* @__PURE__ */ React36.createElement("button", { className: "chip", onClick, "data-testid": "chip-fila" }, /* @__PURE__ */ React36.createElement(Loader223, { size: 14, className: "spin" }), " gravando ", est.pendentes);
}
function GestaoPecuaria() {
  const [tab, setTab] = useState34("lancar");
  const [dados, setDados] = useState34(VAZIO);
  const dadosRef = useRef11(VAZIO);
  const [loading, setLoading] = useState34(true);
  const [aviso, setAviso] = useState34(null);
  const [versaoScript, setVersaoScript] = useState34(null);
  const [ownerMode, setOwnerMode] = useState34(false);
  const [pinAberto, setPinAberto] = useState34(false);
  const [pin, setPin] = useState34("");
  const [pinErro, setPinErro] = useState34(false);
  const [hoje, setHoje] = useState34(todayISO());
  const [ano, setAno] = useState34(() => anoDe(todayISO()));
  const [filaEst, setFilaEst] = useState34(estadoFila());
  const [filaAberta, setFilaAberta] = useState34(false);
  const [descartarUid, setDescartarUid] = useState34(null);
  const [sincronizando, setSincronizando] = useState34(false);
  const [preset, setPreset] = useState34(null);
  const [editMatriz, setEditMatriz] = useState34(null);
  const [editBoi, setEditBoi] = useState34(null);
  const [novoProt, setNovoProt] = useState34(null);
  const [prodFiltro, setProdFiltro] = useState34("");
  const [atualizadoEm, setAtualizadoEm] = useState34(null);
  const [doCelular, setDoCelular] = useState34(false);
  const versaoRef = useRef11(null);
  const timerCopia = useRef11(null);
  const pendentes = filaEst.pendentes;
  useEffect14(() => assinarFila(setFilaEst), []);
  useEffect14(() => {
    const agora = () => {
      if (dadosRef.current !== VAZIO) {
        clearTimeout(timerCopia.current);
        guardarCopia();
      }
    };
    const vis = () => {
      if (document.visibilityState === "hidden") agora();
    };
    window.addEventListener("pagehide", agora);
    document.addEventListener("visibilitychange", vis);
    return () => {
      window.removeEventListener("pagehide", agora);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  function commit(novo) {
    dadosRef.current = novo;
    setDados(novo);
    clearTimeout(timerCopia.current);
    timerCopia.current = setTimeout(guardarCopia, 400);
  }
  function guardarCopia(quando) {
    const anterior = lerLocal(CHAVE_DADOS, null);
    gravarNoCelular(CHAVE_DADOS, {
      dados: dadosRef.current,
      versao: versaoRef.current,
      atualizadoEm: quando || anterior && anterior.atualizadoEm || null,
      guardadoEm: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  function definirVersao(v) {
    versaoRef.current = v;
    setVersaoScript(v);
  }
  useEffect14(() => {
    const f = () => setHoje(todayISO());
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);
  useEffect14(() => {
    carregar();
  }, []);
  async function carregar() {
    setAviso(null);
    const copia = lerLocal(CHAVE_DADOS, null);
    const temCopia = !!(copia && copia.dados && Array.isArray(copia.dados.matrizes));
    if (temCopia && dadosRef.current === VAZIO) {
      const comFila = aplicarPendentesTudo({ protocolos: [], ...copia.dados }, estadoFila().itens);
      dadosRef.current = comFila;
      setDados(comFila);
      definirVersao(copia.versao || null);
      setAtualizadoEm(copia.atualizadoEm || null);
      setDoCelular(true);
      setLoading(false);
    } else if (!temCopia && dadosRef.current === VAZIO) {
      setLoading(true);
    }
    const inicio = Date.now();
    try {
      await enviar();
      const data = await lerTudo();
      const extra = [...enviadosDesde(inicio), ...estadoFila().itens];
      const novos = aplicarPendentesTudo(normalizarTudo(data), extra);
      const v = Number(data.versao) || 0;
      definirVersao(v);
      commit(novos);
      const agora = (/* @__PURE__ */ new Date()).toISOString();
      setAtualizadoEm(agora);
      setDoCelular(false);
      clearTimeout(timerCopia.current);
      guardarCopia(agora);
      if (v < VERSAO_MINIMA_SCRIPT) {
        if (MODO_TESTE) {
          setAviso({ tipo: "info", texto: `Modo teste: a planilha ainda est\xE1 na vers\xE3o ${v || "antiga"} do script. As telas novas j\xE1 funcionam aqui; protocolos, manejos e touros s\xF3 ser\xE3o gravados depois que o script v${VERSAO_MINIMA_SCRIPT} for publicado.` });
        } else {
          setAviso({ tipo: "erro", texto: `ATEN\xC7\xC3O: o script da planilha est\xE1 desatualizado (vers\xE3o ${v || "antiga"}). O que voc\xEA lan\xE7ar aparece na tela, mas N\xC3O est\xE1 sendo gravado na planilha. Avise o respons\xE1vel pelo sistema.` });
        }
      }
    } catch (e) {
      console.error("Erro ao carregar dados da planilha", e);
      const copiaAgora = lerLocal(CHAVE_DADOS, null);
      if (copiaAgora && copiaAgora.dados) {
        setDoCelular(true);
        setAviso({
          tipo: "info",
          texto: `Sem internet agora. Voc\xEA est\xE1 vendo os dados guardados neste celular${copiaAgora.atualizadoEm ? ` (planilha lida em ${quandoTxt(copiaAgora.atualizadoEm)})` : ""}. Pode lan\xE7ar normalmente: fica guardado aqui e vai para a planilha quando a internet voltar.`
        });
      } else {
        setAviso({ tipo: "erro", texto: "N\xE3o consegui falar com a planilha agora e este celular ainda n\xE3o tem os dados guardados. Abra o app uma vez com internet." });
      }
    }
    setLoading(false);
  }
  const semInternet = () => typeof navigator !== "undefined" && navigator.onLine === false;
  const NOTA_FILA = " Sem internet: ficou guardado neste celular e vai para a planilha quando a internet voltar.";
  const notaFila = () => semInternet() ? NOTA_FILA : "";
  function salvarLancamento(tipo, form) {
    const antes = dadosRef.current;
    const r = aplicarLancamento(antes, tipo, form);
    commit(r.estado);
    enfileirar([
      ...r.eventosNovos.map((e) => ({ action: "appendEvento", tipo: e.tipo, evento: e })),
      ...r.matrizesAlteradas.map((m) => ({ action: "upsertMatriz", matriz: m })),
      ...r.tourosNovos.map((t) => ({ action: "appendTouro", touro: t }))
    ], tipo === "cadastro" ? "nova matriz" : tipo === "touro" ? "touro" : `lan\xE7amento: ${tipo}`);
    if (tipo === "cadastro") return `Matriz ${r.matrizesAlteradas[0].brinco} cadastrada.${notaFila()}`;
    if (tipo === "touro") return `Touro ${r.tourosNovos[0].nome} cadastrado.${notaFila()}`;
    const mudou = r.matrizesAlteradas.map((m) => {
      const a = antes.matrizes.find((x) => x.id === m.id);
      const partes = [];
      if (a && a.status !== m.status) partes.push(`${a.status} \u2192 ${m.status}`);
      if (a && a.categoria !== m.categoria) partes.push(`${a.categoria} \u2192 ${m.categoria}`);
      return partes.length ? `${m.brinco}: ${partes.join(", ")}` : "";
    }).filter(Boolean);
    return `Salvo: ${descreverEvento(r.eventosNovos[0], r.estado)}.${mudou.length ? ` Atualizado: ${mudou.join("; ")}.` : ""}${notaFila()}`;
  }
  function salvarMatriz(m) {
    const d = dadosRef.current;
    commit({ ...d, matrizes: d.matrizes.map((x) => x.id === m.id ? m : x) });
    enfileirar([{ action: "upsertMatriz", matriz: m }], `matriz ${m.brinco}`);
  }
  function alterarSituacaoCria(p) {
    if (p.mudancas.eventos.length || p.mudancas.matrizes.length) {
      const d = dadosRef.current;
      const novas = p.mudancas.matrizes.filter((m) => !d.matrizes.some((x) => x.id === m.id));
      if (novas.length) salvarNovasMatrizes(novas);
      const resto = { eventos: p.mudancas.eventos, matrizes: p.mudancas.matrizes.filter((m) => !novas.includes(m)) };
      if (resto.eventos.length || resto.matrizes.length) gravarCorrecao({ mudancas: resto }, "situa\xE7\xE3o da cria");
    }
    for (const t of p.touros || []) {
      const e = salvarTouro(t);
      if (e) return e;
    }
    return p.resumo + notaFila();
  }
  function salvarNovasMatrizes(lista5) {
    const d = dadosRef.current;
    const ids4 = new Set(lista5.map((m) => m.id));
    commit({ ...d, matrizes: [...d.matrizes.filter((x) => !ids4.has(x.id)), ...lista5] });
    enfileirar(lista5.map((m) => ({ action: "upsertMatriz", matriz: m })), `${lista5.length} novilha(s) confirmada(s)`);
  }
  function reativarAnimal(p) {
    gravarCorrecao({ mudancas: p.mudancas }, "reativar animal");
    return p.resumo + notaFila();
  }
  function salvarConfig(parcial) {
    const d = dadosRef.current;
    commit({ ...d, config: { ...d.config || {}, ...parcial } });
    enfileirar([{ action: "setConfig", config: parcial }], "metas");
  }
  function salvarCadastros(json3) {
    const d = dadosRef.current;
    commit({ ...d, config: { ...d.config || {}, cadastros: json3 } });
    if (scriptAntes(15)) return "A planilha ainda n\xE3o aceita cadastros (precisa do script 15). A mudan\xE7a ficou s\xF3 na tela at\xE9 implantar o script novo.";
    enfileirar([{ action: "setConfig", config: { cadastros: json3 } }], "cadastros");
    return null;
  }
  const scriptAntes = (v) => !MODO_TESTE && versaoScript !== null && (versaoScript || 0) < v;
  const MSG_SCRIPT_12 = "O script da planilha est\xE1 desatualizado e n\xE3o aceita protocolos, manejos e touros. Avise o respons\xE1vel pelo sistema.";
  const MSG_SCRIPT_13 = "A planilha ainda n\xE3o aceita o manejo geral (precisa do script 13). Avise o propriet\xE1rio.";
  const MSG_SCRIPT_14 = "Para excluir manejo a planilha precisa do script 14. Implante a vers\xE3o nova do script e tente de novo.";
  const MSG_SCRIPT_18 = "Para excluir animal a planilha precisa do script 18 (arquivo Code_v18.gs). Implante a vers\xE3o nova do script e tente de novo. Nada foi exclu\xEDdo.";
  const MSG_SCRIPT_17 = "Para excluir pesagem a planilha precisa do script 17 (arquivo Code_v17.gs). Implante a vers\xE3o nova do script e tente de novo. Nada foi exclu\xEDdo.";
  const MSG_SCRIPT_16 = "A planilha ainda n\xE3o aceita sociedade (precisa do script 16). Implante a vers\xE3o nova do script (Code_v16.gs) e tente de novo. Nada foi lan\xE7ado.";
  function salvarProtocolo(p) {
    if (scriptAntes(12)) return MSG_SCRIPT_12;
    const d = dadosRef.current;
    const lista5 = d.protocolos || [];
    commit({ ...d, protocolos: lista5.some((x) => x.id === p.id) ? lista5.map((x) => x.id === p.id ? p : x) : [...lista5, p] });
    enfileirar([{ action: "upsertProtocolos", protocolos: [protocoloParaPlanilha(p)] }], `protocolo ${p.nome}`);
    return `Protocolo "${p.nome}" salvo.${notaFila()}`;
  }
  function salvarTouro(t) {
    if (scriptAntes(12)) return MSG_SCRIPT_12;
    const d = dadosRef.current;
    commit({ ...d, touros: d.touros.some((x) => x.id === t.id) ? d.touros.map((x) => x.id === t.id ? t : x) : [...d.touros, t] });
    enfileirar([{ action: "upsertTouros", touros: [t] }], `touro ${t.nome}`);
    return null;
  }
  async function gravarManejo(res, rotulo) {
    if (scriptAntes(12)) return { ok: false, msg: MSG_SCRIPT_12 };
    if (scriptAntes(13) && res.eventosParaGravar.some((x) => x.tipo === "manejo" && x.evento.etapa === "Geral")) return { ok: false, msg: MSG_SCRIPT_13 };
    return gravarLote(res, rotulo);
  }
  function decidirMudancaLote(decisoes) {
    if (scriptAntes(13)) return MSG_SCRIPT_13;
    const r = decidirLote(dadosRef.current, decisoes);
    if (!r.mudancas.eventos.length) return "Nada para confirmar.";
    gravarCorrecao(r, "confirma\xE7\xE3o de lote");
    return [r.aprovadas ? `${r.aprovadas} animal(is) mudado(s) de lote.` : "", r.recusadas ? `${r.recusadas} continua(m) no lote de antes.` : ""].filter(Boolean).join(" ") + notaFila();
  }
  function efetivarObservacoes(decisoes) {
    if (scriptAntes(13)) return MSG_SCRIPT_13;
    const r = efetivarNotas(dadosRef.current, decisoes);
    if (!r.mudancas.eventos.length || !r.n) return "Nada para marcar.";
    gravarCorrecao(r, "observa\xE7\xF5es efetivadas");
    const feitas = (decisoes || []).filter((d) => d.feito).length;
    return (feitas ? `${r.n} observa\xE7\xE3o(\xF5es) marcada(s) como efetivada(s).` : `${r.n} observa\xE7\xE3o(\xF5es) voltou(aram) para a lista.`) + notaFila();
  }
  function corrigirManejoGeral(mudancas2, rotulo) {
    if (scriptAntes(13)) return { ok: false, msg: MSG_SCRIPT_13 };
    if (!mudancas2 || !mudancas2.eventos.length && !mudancas2.matrizes.length) return { ok: false, msg: "Nada foi alterado." };
    gravarCorrecao({ mudancas: mudancas2 }, rotulo || "edi\xE7\xE3o de manejo");
    return { ok: true, offline: semInternet(), msg: "" };
  }
  async function excluirManejo(id) {
    if (!ownerMode) return { ok: false, msg: "S\xF3 o propriet\xE1rio exclui manejo." };
    if (scriptAntes(14)) return { ok: false, msg: MSG_SCRIPT_14 };
    const r = excluirManejoGeral(dadosRef.current, id);
    if (r.erro) return { ok: false, msg: r.erro };
    gravarCorrecao(r, "manejo exclu\xEDdo");
    return { ok: true, msg: `Manejo exclu\xEDdo (${formatarDataBR(r.resumo.data)}, lote ${r.resumo.lote}, ${r.resumo.descricao}).${MODO_TESTE ? " (modo teste: s\xF3 na tela)" : " A planilha guarda uma c\xF3pia na aba Excluidos."}${notaFila()}` };
  }
  function postsDeLote(eventos, matrizes, touros) {
    const posts = [];
    for (let i = 0; i < eventos.length; i += 40) posts.push({ action: "appendEventos", itens: eventos.slice(i, i + 40) });
    if (matrizes.length) posts.push({ action: "upsertMatrizes", matrizes });
    (touros || []).forEach((t) => posts.push({ action: "appendTouro", touro: t }));
    return posts;
  }
  async function registrarVenda(form) {
    if (scriptAntes(9)) return { ok: false, msg: "O script da planilha est\xE1 desatualizado e n\xE3o aceita vendas. Avise o respons\xE1vel pelo sistema." };
    const r = aplicarVenda(dadosRef.current, form, { hoje });
    if (r.erro) return { ok: false, msg: r.erro };
    commit(r.estado);
    enfileirar(postsDeLote(r.eventosNovos.map((e) => ({ tipo: e.tipo, evento: e })), r.matrizesAlteradas), "venda");
    const baixas = r.itens.filter((i) => i.criaId || i.matrizId).length;
    return {
      ok: true,
      msg: `Venda gravada: ${r.totais.qtd} animal(is), ${fmtKg(r.totais.kg)}, ${fmtBRL(r.totais.valor)}.${baixas ? ` ${baixas} sa\xEDram do rebanho.` : ""}${r.avisos.length ? ` Aten\xE7\xE3o: ${r.avisos.join(" ")}` : ""}${notaFila()}`
    };
  }
  async function gravarLote(res, rotulo) {
    if (scriptAntes(9)) return { ok: false, msg: "O script da planilha est\xE1 desatualizado e n\xE3o aceita lote. Avise o respons\xE1vel pelo sistema." };
    if (scriptAntes(10) && res.eventosParaGravar.some((x) => x.tipo === "morte")) {
      return { ok: false, msg: "O script da planilha est\xE1 desatualizado e n\xE3o aceita mortes. Avise o respons\xE1vel pelo sistema." };
    }
    commit(res.estado);
    enfileirar(postsDeLote(res.eventosParaGravar, res.matrizesParaGravar, res.tourosParaGravar), rotulo || "lote");
    return { ok: true, offline: semInternet(), msg: `Gravados ${res.eventosParaGravar.length} lan\xE7amento(s) e ${res.matrizesParaGravar.length} matriz(es) atualizada(s).${notaFila()}` };
  }
  const MSG_SCRIPT_MORTE = "O script da planilha est\xE1 desatualizado e n\xE3o aceita mortes. Avise o respons\xE1vel pelo sistema.";
  async function registrarMorte(form) {
    if (scriptAntes(10)) return { ok: false, msg: MSG_SCRIPT_MORTE };
    const v = validarMorte(dadosRef.current, form, hoje);
    if (v.erros.length) return { ok: false, msg: v.erros.join(" ") };
    const r = aplicarLancamento(dadosRef.current, "morte", form);
    const ev = r.eventosNovos[0];
    commit(r.estado);
    enfileirar([
      { action: "appendEvento", tipo: "morte", evento: ev },
      ...r.matrizesAlteradas.length ? [{ action: "upsertMatrizes", matrizes: r.matrizesAlteradas }] : []
    ], `morte ${ev.brinco || ""}`.trim());
    const morta = r.matrizesAlteradas[0];
    const orfas = morta ? listarCrias(r.estado, hoje).filter((c) => c.orfa && c.matrizId === morta.id) : [];
    const partes = [`Morte registrada: ${descreverEvento(ev, r.estado)}.`];
    if (morta) partes.push(`A matriz ${morta.brinco} saiu da lista de vacas.`);
    if (orfas.length) partes.push(`Aten\xE7\xE3o: ${orfas.length === 1 ? "a cria" : "as crias"} ${orfas.map((c) => c.brinco || "sem n\xFAmero").join(", ")} ficou(aram) \xF3rf\xE3(s). Os funcion\xE1rios continuam criando.`);
    if (v.avisos.length) partes.push(v.avisos.join(" "));
    return { ok: true, msg: partes.join(" ") + notaFila() };
  }
  function gravarSociedade(plano, rotulo) {
    if (!plano || plano.erro) return { ok: false, msg: plano && plano.erro || "Nada para gravar." };
    if (!ownerMode) return { ok: false, msg: "S\xF3 o propriet\xE1rio lan\xE7a sociedade." };
    if (scriptAntes(16)) return { ok: false, msg: MSG_SCRIPT_16 };
    const novos = plano.eventosNovos || [];
    const mud = plano.mudancas || { eventos: [], matrizes: [] };
    const d = dadosRef.current;
    commit(aplicarMudancasNoEstado({ ...d, eventos: [...d.eventos, ...novos] }, mud));
    const posts = [...postsDeLote(novos.map((e) => ({ tipo: e.tipo, evento: e })), []), ...postsDeMudancas(mud)];
    if (posts.length) enfileirar(posts, rotulo || "sociedade");
    const avisos = (plano.avisos || []).length ? ` ${plano.avisos.join(" ")}` : "";
    return { ok: true, msg: `${plano.resumo || "Sociedade gravada."}${avisos}${MODO_TESTE ? " (modo teste: s\xF3 na tela)" : ""}${notaFila()}`, id: novos.length ? novos[0].id : void 0 };
  }
  function gravarCorrecao(r, rotulo) {
    commit(aplicarMudancasNoEstado(dadosRef.current, r.mudancas));
    enfileirar(postsDeMudancas(r.mudancas), rotulo);
    return null;
  }
  function corrigirPesagem(mudancas2, rotulo) {
    if (!mudancas2 || !mudancas2.eventos || !mudancas2.eventos.length) return "Nada para corrigir.";
    gravarCorrecao({ mudancas: mudancas2 }, rotulo || "confer\xEAncia da pesagem");
    return null;
  }
  async function editarPesagemFicha(id, campos) {
    if (!ownerMode) return { ok: false, msg: "S\xF3 o propriet\xE1rio corrige pesagem." };
    const e = dadosRef.current.eventos.find((x) => x.id === id && x.tipo === "pesagem");
    if (!e) return { ok: false, msg: "N\xE3o achei essa pesagem." };
    const peso = numPeso(campos.peso);
    if (!(peso > 0 && peso <= 1500)) return { ok: false, msg: "Peso inv\xE1lido. Use s\xF3 n\xFAmeros, por exemplo 245 ou 245,5." };
    const data = String(campos.data || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return { ok: false, msg: "Data inv\xE1lida." };
    if (data > hoje) return { ok: false, msg: "A data n\xE3o pode ser depois de hoje." };
    if (String(e.data).slice(0, 10) === data && numPeso(e.peso) === peso) return { ok: false, msg: "Nada foi alterado." };
    gravarCorrecao({ mudancas: { eventos: [{ tipo: "pesagem", id, campos: { peso, data } }], matrizes: [] } }, "pesagem corrigida");
    return { ok: true, msg: `Pesagem corrigida: ${peso} kg em ${formatarDataBR(data)} (antes ${numPeso(e.peso)} kg em ${formatarDataBR(String(e.data).slice(0, 10))}).${MODO_TESTE ? " (modo teste: s\xF3 na tela)" : ""}${notaFila()}` };
  }
  async function excluirPesagemFicha(id) {
    if (!ownerMode) return { ok: false, msg: "S\xF3 o propriet\xE1rio exclui pesagem." };
    if (scriptAntes(17)) return { ok: false, msg: MSG_SCRIPT_17 };
    const e = dadosRef.current.eventos.find((x) => x.id === id && x.tipo === "pesagem");
    if (!e) return { ok: false, msg: "N\xE3o achei essa pesagem." };
    gravarCorrecao({ mudancas: { eventos: [], matrizes: [], excluir: [{ tipo: "pesagem", id }] } }, "pesagem exclu\xEDda");
    return { ok: true, msg: `Pesagem exclu\xEDda (${numPeso(e.peso)} kg em ${formatarDataBR(String(e.data).slice(0, 10))}).${MODO_TESTE ? " (modo teste: s\xF3 na tela)" : " A planilha guarda uma c\xF3pia na aba Excluidos."}${notaFila()}` };
  }
  async function excluirAnimalFicha(k) {
    if (!ownerMode) return { ok: false, msg: "S\xF3 o propriet\xE1rio exclui animal." };
    if (scriptAntes(18)) return { ok: false, msg: MSG_SCRIPT_18 };
    const plano = planoExcluirAnimal(dadosRef.current, k);
    if (plano.erro) return { ok: false, msg: plano.erro };
    if (!plano.ok) return { ok: false, msg: `N\xE3o d\xE1 para excluir: ainda tem ${plano.bloqueios.join(", ")}. Para tirar do rebanho use a baixa (Alterar situa\xE7\xE3o).` };
    gravarCorrecao({ mudancas: plano.mudancas }, "animal exclu\xEDdo");
    return { ok: true, msg: `Exclu\xEDdo: ${resumoExclusaoAnimal(plano)}.${MODO_TESTE ? " (modo teste: s\xF3 na tela)" : " A planilha guarda uma c\xF3pia na aba Excluidos."}${notaFila()}${plano.avisos.length ? ` ${plano.avisos.join(" ")}` : ""}` };
  }
  async function corrigirNascimento(id, campos) {
    const r = editarNascimento(dadosRef.current, id, campos);
    if (r.erro) return { ok: false, msg: r.erro };
    if (scriptAntes(10) && r.mudancas.eventos.some((m) => m.tipo === "morte")) return { ok: false, msg: MSG_SCRIPT_MORTE };
    gravarCorrecao(r, "corre\xE7\xE3o de nascimento");
    const ligados = r.mudancas.eventos.length - 1 + r.mudancas.matrizes.length;
    const partes = [`Nascimento corrigido: ${descreverEvento(r.evento, dadosRef.current)}.`];
    if (ligados > 0) partes.push(`Tamb\xE9m acertei ${ligados} registro(s) ligados a essa cria.`);
    if (r.avisos.length) partes.push(`Aten\xE7\xE3o: ${r.avisos.join(" ")}`);
    return { ok: true, msg: partes.join(" ") + notaFila() };
  }
  async function corrigirMorte(id, campos) {
    if (scriptAntes(10)) return { ok: false, msg: MSG_SCRIPT_MORTE };
    const r = editarMorte(dadosRef.current, id, campos, hoje);
    if (r.erro) return { ok: false, msg: r.erro };
    gravarCorrecao(r, "corre\xE7\xE3o de morte");
    return { ok: true, msg: `Morte corrigida: ${descreverEvento(r.evento, dadosRef.current)}.${notaFila()}` };
  }
  async function anularUmaMorte(id) {
    if (scriptAntes(10)) return { ok: false, msg: MSG_SCRIPT_MORTE };
    const r = anularMorte(dadosRef.current, id);
    if (r.erro) return { ok: false, msg: r.erro };
    gravarCorrecao(r, "anula\xE7\xE3o de morte");
    const m = r.mudancas.matrizes[0];
    return { ok: true, msg: `Morte anulada.${m ? ` A matriz ${m.brinco} voltou a ${m.status}.` : " O animal voltou a contar no rebanho."}${notaFila()}` };
  }
  async function sincronizarTudo() {
    if (pendentes > 0 || doCelular) {
      setAviso({ tipo: "erro", texto: 'Antes de sincronizar, \xE9 preciso internet e nenhum lan\xE7amento esperando na fila. Toque em "Recarregar dados" com internet e tente de novo.' });
      return;
    }
    setSincronizando(true);
    const d = dadosRef.current;
    const a = anoDe(hoje);
    const resumo = buildResumoRows(calcularKPIs(d.matrizes, filtrarPorAno(d.eventos, a)), a);
    try {
      await postar({ action: "syncAll", matrizes: d.matrizes, touros: d.touros, eventos: d.eventos, protocolos: (d.protocolos || []).map(protocoloParaPlanilha), resumo });
      setAviso({ tipo: "ok", texto: `Planilha sincronizada${MODO_TESTE ? " (modo teste: simulado)" : ""}. A aba Resumo mostra o ano ${a}.` });
    } catch (e) {
      setAviso({ tipo: "erro", texto: `N\xE3o consegui sincronizar: ${e.message}.` });
    }
    setSincronizando(false);
  }
  function tentarEntrar() {
    if (pin === OWNER_PIN) {
      setOwnerMode(true);
      setPinAberto(false);
      setPin("");
      setPinErro(false);
      setTab("painel");
    } else {
      setPinErro(true);
    }
  }
  function sairDoModoDono() {
    setOwnerMode(false);
    if (tab === "cadastros" || tab === "sociedade") setTab("lancar");
  }
  function mudarTab(t) {
    setPreset(null);
    setNovoProt(null);
    setTab(t);
  }
  function lancarDaVaca(tipo, matrizId) {
    setPreset({ tipo, matrizId, n: Date.now() });
    setTab("lancar");
  }
  const anos = useMemo31(() => anosDisponiveis(dados.eventos, hoje), [dados.eventos, hoje]);
  const itensNav = [
    { id: "painel", label: "Painel", Icon: LayoutDashboard },
    // v11.12: o funcionário também vê (só leitura, sem dinheiro)
    { id: "lancar", label: "Lan\xE7ar", Icon: Plus13 },
    { id: "manejo", label: "Manejo", Icon: Syringe2 },
    { id: "parto", label: "Diagn\xF3stico", curto: "Diagn\xF3st.", micro: "Diagn.", Icon: ClipboardCheck2 },
    { id: "crias", label: "Nascimentos", curto: "Nascim.", Icon: Baby },
    { id: "rebanho", label: "Rebanho", Icon: List },
    { id: "inventario", label: "Invent\xE1rio", curto: "Invent.", micro: "Invent.", Icon: ClipboardList2 },
    ownerMode && { id: "sociedade", label: "Sociedade", curto: "Socied.", micro: "Socied.", Icon: Handshake },
    { id: "produtividade", label: "Produtividade", curto: "Produtiv.", micro: "Produt.", Icon: TrendingUp },
    { id: "relatorios", label: "Relat\xF3rios", curto: "Relat\xF3r.", micro: "Relat.", Icon: FileText }
  ].filter(Boolean);
  const anoSel = /* @__PURE__ */ React36.createElement(SeletorAno, { ano, anos, onChange: setAno });
  const botaoCad = ownerMode ? /* @__PURE__ */ React36.createElement("button", { className: `chip lock${tab === "cadastros" ? " on" : ""}`, onClick: () => mudarTab("cadastros"), "aria-label": "Cadastros", title: "Cadastros (listas do app)", "data-testid": "abrir-cadastros" }, /* @__PURE__ */ React36.createElement(Settings, { size: 17 })) : null;
  const botaoDono = ownerMode ? /* @__PURE__ */ React36.createElement("button", { className: "chip on", onClick: sairDoModoDono, "aria-label": "Sair do modo propriet\xE1rio", title: "Voltar para o modo funcion\xE1rio" }, /* @__PURE__ */ React36.createElement(Unlock, { size: 15 }), " DONO") : /* @__PURE__ */ React36.createElement("button", { className: "chip lock", onClick: () => {
    setPinAberto(true);
    setPin("");
    setPinErro(false);
  }, "aria-label": "Entrar como propriet\xE1rio", title: "Entrar como propriet\xE1rio" }, /* @__PURE__ */ React36.createElement(Lock4, { size: 16 }));
  if (loading) {
    return /* @__PURE__ */ React36.createElement("div", { className: "app" }, /* @__PURE__ */ React36.createElement("style", null, CSS), /* @__PURE__ */ React36.createElement("div", { className: "main" }, /* @__PURE__ */ React36.createElement("div", { className: "loading" }, /* @__PURE__ */ React36.createElement(Loader223, { size: 20, className: "spin" }), " Abrindo o livro do rebanho...")));
  }
  definirDadosCadastro(dados);
  return /* @__PURE__ */ React36.createElement(
    FichaProvider,
    {
      dados,
      hoje,
      ownerMode,
      onEditarPesagem: editarPesagemFicha,
      onExcluirPesagem: excluirPesagemFicha,
      onExcluirAnimal: excluirAnimalFicha,
      onEditarMatriz: (m) => setEditMatriz(m),
      onEditarBoi: (t) => setEditBoi(t),
      onSalvarMatriz: salvarMatriz,
      onCorrigirNascimento: corrigirNascimento,
      onSalvarTouro: salvarTouro,
      onAlterarSituacao: alterarSituacaoCria,
      onReativar: reativarAnimal
    },
    /* @__PURE__ */ React36.createElement("div", { className: "app" }, /* @__PURE__ */ React36.createElement("style", null, CSS), /* @__PURE__ */ React36.createElement("aside", { className: "side" }, /* @__PURE__ */ React36.createElement(Marca, null), /* @__PURE__ */ React36.createElement("nav", { "aria-label": "Telas" }, itensNav.map(({ id, label, Icon }) => /* @__PURE__ */ React36.createElement("button", { key: id, "aria-current": tab === id ? "page" : void 0, onClick: () => mudarTab(id) }, /* @__PURE__ */ React36.createElement(Icon, null), " ", label))), /* @__PURE__ */ React36.createElement("div", { className: "foot" }, /* @__PURE__ */ React36.createElement(BotaoBusca, null), botaoCad, botaoDono)), /* @__PURE__ */ React36.createElement("div", { className: "main" }, MODO_TESTE && /* @__PURE__ */ React36.createElement("div", { className: "banner-teste", role: "status" }, /* @__PURE__ */ React36.createElement("b", null, "MODO TESTE"), /* @__PURE__ */ React36.createElement("span", null, "L\xEA os dados reais da planilha, mas N\xC3O grava nada nela. O que voc\xEA lan\xE7ar aqui some ao recarregar com internet."), /* @__PURE__ */ React36.createElement("button", { onClick: carregar }, "Recarregar dados")), /* @__PURE__ */ React36.createElement("header", { className: "topbar" }, /* @__PURE__ */ React36.createElement("div", { className: "in" }, /* @__PURE__ */ React36.createElement(Marca, null), /* @__PURE__ */ React36.createElement(ChipFila, { est: filaEst, onClick: () => setFilaAberta(true) }), /* @__PURE__ */ React36.createElement(BotaoBusca, null), botaoCad, botaoDono)), pendentes > 0 && /* @__PURE__ */ React36.createElement("span", { className: "sr", role: "status" }, filaEst.semInternet ? `${pendentes} lan\xE7amento(s) guardado(s) no celular esperando internet` : "Gravando na planilha"), pendentes > 0 && /* @__PURE__ */ React36.createElement("div", { className: "lado-fila" }, /* @__PURE__ */ React36.createElement(ChipFila, { est: filaEst, onClick: () => setFilaAberta(true) })), aviso && /* @__PURE__ */ React36.createElement("div", { className: "wrap" }, /* @__PURE__ */ React36.createElement(Aviso, { tipo: aviso.tipo === "erro" ? void 0 : aviso.tipo, onClose: () => setAviso(null) }, aviso.texto)), tab === "lancar" && /* @__PURE__ */ React36.createElement(
      Lancar,
      {
        dados,
        hoje,
        ownerMode,
        preset,
        onSalvar: salvarLancamento,
        onGravarLote: gravarLote,
        modoTeste: MODO_TESTE,
        onRegistrarMorte: registrarMorte,
        onEditarNascimento: corrigirNascimento,
        onEditarMorte: corrigirMorte,
        onAnularMorte: anularUmaMorte
      }
    ), tab === "manejo" && /* @__PURE__ */ React36.createElement(Manejo, { key: novoProt ? novoProt.n : "m", novoProtocolo: novoProt, dados, hoje, ownerMode, modoTeste: MODO_TESTE, onGravarLote: gravarManejo, onSalvarProtocolo: salvarProtocolo, onSalvarConfig: salvarConfig, scriptAntes13: scriptAntes(13), onDecidirLote: decidirMudancaLote, onEfetivarNotas: efetivarObservacoes, onCorrigirManejo: corrigirManejoGeral, onExcluirManejo: excluirManejo }), tab === "parto" && /* @__PURE__ */ React36.createElement(
      Parto,
      {
        dados,
        hoje,
        ownerMode,
        modoTeste: MODO_TESTE,
        onLancar: lancarDaVaca,
        onGravarLote: gravarManejo,
        onMontarProtocolo: (ids4) => {
          setNovoProt({ tipo: "IATF", animais: ids4, nome: "", n: Date.now() });
          setTab("manejo");
        },
        onAbrirProdutividade: (f) => {
          setProdFiltro(`${f}:${Date.now()}`);
          setTab("produtividade");
        }
      }
    ), tab === "inventario" && /* @__PURE__ */ React36.createElement(Inventario, { hoje, ownerMode, onDecidirLote: decidirMudancaLote, onConfirmarNovilhas: salvarNovasMatrizes }), tab === "produtividade" && /* @__PURE__ */ React36.createElement(Produtividade, { dados, hoje, filtroInicial: prodFiltro }), tab === "sociedade" && ownerMode && /* @__PURE__ */ React36.createElement(Sociedade, { dados, hoje, ownerMode, scriptAntigo: scriptAntes(16), onGravar: gravarSociedade }), tab === "cadastros" && ownerMode && /* @__PURE__ */ React36.createElement(Cadastros, { dados, onSalvarCadastros: salvarCadastros, scriptAntigo: scriptAntes(15) }), tab === "crias" && /* @__PURE__ */ React36.createElement(
      Crias,
      {
        dados,
        hoje,
        ownerMode,
        modoTeste: MODO_TESTE,
        onLancar: salvarLancamento,
        onGravarLote: gravarLote,
        onVender: registrarVenda,
        onSalvarMatriz: salvarMatriz,
        onSalvarConfig: salvarConfig,
        onRegistrarMorte: registrarMorte,
        onEditarNascimento: corrigirNascimento,
        onEditarMorte: corrigirMorte,
        onAnularMorte: anularUmaMorte,
        onCorrigirPesagem: corrigirPesagem
      }
    ), tab === "rebanho" && /* @__PURE__ */ React36.createElement(Rebanho, { dados, hoje, ownerMode, onSalvarMatriz: salvarMatriz, onSalvarTouro: salvarTouro, onNovasMatrizes: salvarNovasMatrizes }), tab === "painel" && /* @__PURE__ */ React36.createElement(
      Painel,
      {
        anoSel,
        dados,
        ano,
        hoje,
        go: mudarTab,
        ownerMode,
        modoTeste: MODO_TESTE,
        sincronizando,
        onExcel: () => exportarExcel(dadosRef.current, ano, hoje),
        onSync: sincronizarTudo,
        onRecarregar: carregar
      }
    ), tab === "relatorios" && /* @__PURE__ */ React36.createElement(
      Relatorios,
      {
        anoSel,
        dados,
        ano,
        hoje,
        ownerMode,
        onExcel: () => exportarExcel(dadosRef.current, ano, hoje),
        onExcelRelatorio: (rel) => exportarRelatorioExcel(rel, ano, hoje)
      }
    ), /* @__PURE__ */ React36.createElement("div", { className: "foot-note" }, "Fazenda Ibira\xE7u \xB7 app ", VERSAO_APP, " \xB7 planilha ", versaoScript ? `v${versaoScript}` : "vers\xE3o antiga", MODO_TESTE ? " \xB7 TESTE" : "", atualizadoEm ? ` \xB7 dados de ${quandoTxt(atualizadoEm)}${doCelular ? " (guardados no celular)" : ""}` : "")), /* @__PURE__ */ React36.createElement("nav", { className: `bnav${itensNav.length > 5 ? " mini" : ""}${itensNav.length > 8 ? " micro" : ""}`, "aria-label": "Telas (celular)" }, itensNav.map(({ id, label, curto, micro, Icon }) => /* @__PURE__ */ React36.createElement("button", { key: id, "aria-current": tab === id ? "page" : void 0, "aria-label": label, onClick: () => mudarTab(id) }, /* @__PURE__ */ React36.createElement(Icon, null), " ", itensNav.length > 8 ? micro || curto || label : itensNav.length > 6 && curto ? curto : label))), filaAberta && /* @__PURE__ */ React36.createElement(Modal, { titulo: "Lan\xE7amentos guardados no celular", onClose: () => {
      setFilaAberta(false);
      setDescartarUid(null);
    } }, filaEst.pendentes === 0 ? /* @__PURE__ */ React36.createElement("p", { className: "sub", style: { marginTop: 0 } }, "Tudo j\xE1 chegou na planilha. Nada esperando.") : /* @__PURE__ */ React36.createElement(React36.Fragment, null, /* @__PURE__ */ React36.createElement("p", { className: "sub", style: { marginTop: 0 } }, filaEst.semInternet ? "Sem internet. Estes lan\xE7amentos est\xE3o guardados neste celular e v\xE3o sozinhos para a planilha quando a internet voltar. N\xE3o feche o app pela metade de um lan\xE7amento, mas pode fechar e abrir \xE0 vontade: nada se perde." : filaEst.erroPlanilha ? `A planilha recusou um lan\xE7amento: ${filaEst.erroPlanilha}. Os outros esperam na fila, na ordem.` : "Enviando para a planilha..."), /* @__PURE__ */ React36.createElement("div", { className: "sheet", "data-testid": "lista-fila" }, filaEst.itens.map((it) => /* @__PURE__ */ React36.createElement("div", { className: "led-r", key: it.uid, style: { "--cols": ownerMode ? "1fr auto auto" : "1fr auto", minHeight: 48 } }, /* @__PURE__ */ React36.createElement("span", { style: { fontSize: 14 } }, it.rotulo || it.payload.action, it.erro ? /* @__PURE__ */ React36.createElement("small", { style: { display: "block", color: it.rede ? "var(--amber)" : "var(--late)" } }, it.rede ? "esperando internet" : it.erro) : null), /* @__PURE__ */ React36.createElement("span", { className: "m mut" }, quandoTxt(it.criadoEm)), ownerMode && (descartarUid === it.uid ? /* @__PURE__ */ React36.createElement("button", { className: "btn sm", style: { background: "var(--late)" }, onClick: () => {
      descartar(it.uid);
      setDescartarUid(null);
    } }, "Confirmar") : /* @__PURE__ */ React36.createElement("button", { className: "x-peq", "aria-label": "Descartar este lan\xE7amento da fila", title: "Descartar (s\xF3 se a planilha recusa sempre)", onClick: () => setDescartarUid(it.uid) }, /* @__PURE__ */ React36.createElement(Trash28, { size: 16 })))))), ownerMode && descartarUid && /* @__PURE__ */ React36.createElement(Aviso, null, "Descartar tira esse lan\xE7amento da fila e ele N\xC3O vai para a planilha (continua na tela at\xE9 recarregar). Use s\xF3 se a planilha recusa sempre.")), /* @__PURE__ */ React36.createElement("button", { className: "btn wide", style: { marginTop: 12 }, onClick: () => enviar(), disabled: filaEst.enviando || filaEst.pendentes === 0 }, filaEst.enviando ? /* @__PURE__ */ React36.createElement(Loader223, { size: 18, className: "spin" }) : /* @__PURE__ */ React36.createElement(RefreshCw2, { size: 18 }), " Tentar enviar agora")), pinAberto && !ownerMode && /* @__PURE__ */ React36.createElement(Modal, { titulo: "\xC1rea do propriet\xE1rio", onClose: () => setPinAberto(false) }, /* @__PURE__ */ React36.createElement("form", { onSubmit: (e) => {
      e.preventDefault();
      tentarEntrar();
    } }, /* @__PURE__ */ React36.createElement("div", { className: "fld" }, /* @__PURE__ */ React36.createElement("label", { htmlFor: "pin" }, "Senha (PIN)"), /* @__PURE__ */ React36.createElement("input", { id: "pin", type: "password", inputMode: "numeric", autoComplete: "off", autoFocus: true, value: pin, onChange: (e) => {
      setPin(e.target.value);
      setPinErro(false);
    } }), pinErro && /* @__PURE__ */ React36.createElement("div", { className: "hint late", role: "alert" }, "Senha incorreta.")), /* @__PURE__ */ React36.createElement("button", { type: "submit", className: "btn wide" }, "Entrar"))), editMatriz && ownerMode && /* @__PURE__ */ React36.createElement(ModalMatriz, { key: editMatriz.id, m: editMatriz, dados, ownerMode: true, editarDireto: true, onSalvar: salvarMatriz, onFechar: () => setEditMatriz(null) }), editBoi && ownerMode && /* @__PURE__ */ React36.createElement(ModalBoi, { boi: editBoi, dados, onSalvar: salvarTouro, onFechar: () => setEditBoi(null) }))
  );
}
createRoot(document.getElementById("root")).render(/* @__PURE__ */ React36.createElement(GestaoPecuaria, null));
