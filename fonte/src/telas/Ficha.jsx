// v11: busca geral (lupa no topo) e ficha completa de qualquer animal: matriz, novilha, cria, touro ou boi.
// Todos veem a ficha; alterar cadastro só com a senha. Qualquer tela abre a ficha com useFicha().abrir(chave).
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ChevronLeft, Lock, FileDown, Loader2, Pencil, Trash2 } from 'lucide-react';
import { formatarDataBR } from '../logica.js';
import {
  indiceRebanho, buscarAnimais, MIN_DIGITOS_BUSCA, resumoAnimal, reproducaoDaMatriz, manejosDoAnimal, eventosDoAnimal, categoriaCria, racaDoHistorico,
  idadeTexto, idadeCurta, rotuloSit, corSituacao, corStatus, chaveDaCria, ehBoi, pesagensBoi, boiAtivo, situacaoHistorica, nomeTouroEvento, infoAnimalVenda, categoriaBoi,
} from '../ficha.js';
import { vistoNoCurral } from '../conferencia.js';
import { mapaUltimoManejo, comUltimoManejo } from '../ultimoManejo.js';
import { baixarPDF } from '../pdfloader.js';
import { fmtKg } from '../util.js';
import { planoExcluirAnimal } from '../exclusao.js';
import { totaisAnimais, ordenarAnimais, ORDENS_ANIMAIS, relatorioAnimais } from '../relatoriosCrias.js';
import { sociedadesDoAnimal, SIT_COM_SOCIO } from '../sociedade.js';
import { ESCOLHAS_SITUACAO, planoSituacaoCria, planoReativar, STATUS_REATIVAR } from '../situacao.js';
import EditorCadastro from './EditorCadastro.jsx';
import { alertasAtivosDoBrinco, comBaixaNoAlerta } from '../alertasBrinco.js';

const br = (d) => (d ? formatarDataBR(d) : '—');
const Ctx = createContext({ abrir: () => {}, buscar: () => {}, ix: null, ownerMode: false });
export const useFicha = () => useContext(Ctx);

export function Pill({ t, cor }) { return <span className={`fx-pill p-${cor || 'gray'}`}>{t}</span>; }

// Linha de lista usada no Rebanho, na busca e no Diagnóstico. v11.10: n = número da linha; mostra o último peso
// v11.13: com `resumo` (já calculado, com o último manejo) a linha ganha as colunas "Último manejo" (com a data) e "Lote"
export function LinhaAnimal({ k, extra, n, resumo }) {
  const { abrir, ix } = useFicha();
  const r = resumo || (ix && resumoAnimal(ix, k, br));
  if (!r) return null;
  const temPeso = r.peso !== null && r.peso !== undefined;
  const colunas = resumo && resumo.manejoNome !== undefined;
  return (
    <button className={`fx-li${n ? ' fx-li-n' : ''}${colunas ? ' fx-li-c' : ''}`} onClick={() => abrir(k)} data-testid={`animal-${r.brinco}`} aria-label={`Abrir ficha do ${r.rot} ${r.brinco}`}>
      {n ? <span className="fx-n">{n}</span> : null}
      <span className="fx-bb">{r.brinco}<small>{r.rot}</small></span>
      <span className="fx-two"><b style={r.cor ? { color: `var(--${r.cor === 'late' ? 'late' : r.cor})` } : undefined}>{r.titulo}</b><span>{r.linha}</span></span>
      {colunas && (
        <span className="fx-cx">
          <span className="fx-cm" data-testid="ult-manejo" title={r.manejoLote ? `Lote em que foi feito: ${r.manejoLote}` : undefined}>
            <i className="fx-cr">Último manejo</i>
            {r.manejoData ? <><b>{r.manejoNome}</b><span className="fx-cd">{br(r.manejoData)}</span></> : <em>nenhum manejo registrado</em>}
          </span>
          <span className="fx-cl" data-testid="lote-linha"><i className="fx-cr">Lote</i>{r.lote ? <b>{r.lote}</b> : <em>sem lote</em>}</span>
        </span>
      )}
      {extra || (
        <span className="fx-dir">
          {n ? <b className="fx-pk" data-testid="peso-linha">{temPeso ? fmtKg(r.peso) : 'sem peso'}</b> : null}
          <Pill t={r.pill.t} cor={r.pill.cor} />
        </span>
      )}
    </button>
  );
}

// v11.10: lista com número da linha, totais por categoria, peso (soma e média), ordem e PDF. Aparece em todas as telas que listam animais.
export function ListaAnimais({ chaves, vazio, passo = 60, titulo = 'Animais', subtitulo = '', arquivo = 'animais', semPdf = false, hoje, colunasManejo = false }) {
  const { ix } = useFicha();
  const [lim, setLim] = useState(passo);
  const [ordem, setOrdem] = useState('padrao');
  const [gerando, setGerando] = useState(false);
  useEffect(() => setLim(passo), [chaves.length, passo, ordem]);
  const mapaManejo = useMemo(() => (ix && colunasManejo ? mapaUltimoManejo(ix) : null), [ix, colunasManejo]);
  const rs = useMemo(() => {
    if (!ix) return [];
    const base = chaves.map((k) => ({ k, r: resumoAnimal(ix, k, br) })).filter((x) => x.r);
    return mapaManejo ? comUltimoManejo(base, mapaManejo) : base;
  }, [ix, chaves, mapaManejo]);
  const ord = useMemo(() => ordenarAnimais(rs, ordem), [rs, ordem]);
  const t = useMemo(() => totaisAnimais(rs), [rs]);
  if (!chaves.length) return <div className="fx-lista"><div className="empty">{vazio || 'Nenhum animal com esse filtro.'}</div></div>;
  async function pdf() {
    if (gerando) return;
    setGerando(true);
    try { await baixarPDF(relatorioAnimais(ord, { titulo, subtitulo, ordemRotulo: (ORDENS_ANIMAIS.find((o) => o[0] === ordem) || [])[1] }), { paisagem: true, arquivo: `${arquivo}${hoje ? `-${hoje}` : ''}.pdf` }); } catch (e) { console.error(e); }
    setGerando(false);
  }
  return (
    <>
      <div className="fx-tot" data-testid="lista-totais" role="status">
        <span className="fx-tot-n"><b data-testid="lista-qtd">{t.n}</b> animal(is)</span>
        {t.porCat.length > 1 && t.porCat.map(([c, n]) => <span key={c} className="fx-tot-c" data-testid={`tot-${c}`}>{n} {c.toLowerCase()}</span>)}
        <span className="fx-tot-p" data-testid="lista-peso">{t.comPeso ? `${fmtKg(t.kg)} em ${t.comPeso} com peso · média ${fmtKg(t.media)}` : 'nenhum com peso'}{t.semPeso && t.comPeso ? ` · ${t.semPeso} sem peso` : ''}</span>
        <span className="fx-tot-a">
          <label className="fx-ord">Ordem<select value={ordem} onChange={(e) => setOrdem(e.target.value)} aria-label="Ordem da lista" data-testid="lista-ordem">{ORDENS_ANIMAIS.map(([v, rot]) => <option key={v} value={v}>{rot}</option>)}</select></label>
          {!semPdf && <button className="btn quiet sm" onClick={pdf} disabled={gerando} data-testid="lista-pdf">{gerando ? <Loader2 size={15} className="spin" /> : <FileDown size={15} />} PDF</button>}
        </span>
      </div>
      <div className="fx-lista">
        {mapaManejo && (
          <div className="fx-cab" aria-hidden="true" data-testid="lista-cabecalho">
            <span>Nº</span><span>Brinco</span><span>Animal</span><span>Último manejo</span><span>Lote</span><span>Peso · situação</span>
          </div>
        )}
        {ord.slice(0, lim).map((x, i) => <LinhaAnimal key={x.k} k={x.k} n={i + 1} resumo={mapaManejo ? x.r : undefined} />)}
        {ord.length > lim && <button className="fx-mais" onClick={() => setLim((n) => n + 200)}>Mostrar mais ({ord.length - lim})</button>}
      </div>
    </>
  );
}

function Card({ titulo, n, children, full }) {
  return <section className={`fx-card${full ? ' full' : ''}`}><h3>{titulo}{n !== undefined && <span>{n}</span>}</h3>{children}</section>;
}
function Dl({ itens }) {
  return <dl className="fx-dl">{itens.filter(Boolean).map(([a, b], i) => <React.Fragment key={i}><dt>{a}</dt><dd>{b}</dd></React.Fragment>)}</dl>;
}
function Link({ k, children }) {
  const { abrir } = useFicha();
  return k ? <button className="fx-link" onClick={() => abrir(k)}>{children}</button> : <>{children}</>;
}
function Vazio({ children }) { return <div className="fx-vazio">{children}</div>; }

// v11.10: o dono corrige ou exclui cada pesagem direto na ficha (a exclusão guarda cópia na aba Excluidos; precisa do script 17)
function PesagensDoDono({ pontos }) {
  const { ownerMode, editarPesagem, excluirPesagem } = useFicha();
  const [sel, setSel] = useState(null); // { id, modo: 'editar'|'excluir', peso, data }
  const [msg, setMsg] = useState('');
  const [ocupado, setOcupado] = useState(false);
  if (!ownerMode || !editarPesagem) return null;
  const lista = (pontos || []).filter((p) => p.fonte === 'Pesagem' && p.peso > 0).slice().reverse();
  if (!lista.length) return null;
  async function salvar() {
    setOcupado(true);
    const r = await editarPesagem(sel.id, { peso: sel.peso, data: sel.data });
    setOcupado(false); setMsg(r.msg || ''); if (r.ok) setSel(null);
  }
  async function excluir() {
    setOcupado(true);
    const r = await excluirPesagem(sel.id);
    setOcupado(false); setMsg(r.msg || ''); if (r.ok) setSel(null);
  }
  return (
    <details className="fx-dono" data-testid="pesagens-dono">
      <summary><Lock size={13} /> Pesagens deste animal (só o dono corrige ou exclui)<b>{lista.length}</b></summary>
      <ul>
        {lista.map((p) => (
          <li key={p.id}>
            {sel && sel.id === p.id ? (
              sel.modo === 'editar' ? (
                <div className="fx-edit">
                  <label>Data<input type="date" value={sel.data} onChange={(e) => setSel({ ...sel, data: e.target.value })} aria-label="Data da pesagem" /></label>
                  <label>Peso (kg)<input type="text" inputMode="decimal" value={sel.peso} onChange={(e) => setSel({ ...sel, peso: e.target.value })} aria-label="Peso da pesagem" /></label>
                  <button className="btn sm" onClick={salvar} disabled={ocupado} data-testid="pesagem-salvar">Salvar</button>
                  <button className="btn quiet sm" onClick={() => setSel(null)}>Cancelar</button>
                </div>
              ) : (
                <div className="fx-edit">
                  <span>Excluir a pesagem de <b>{p.peso} kg</b> de {br(p.data)}? Ela sai do histórico do animal. A planilha guarda uma cópia na aba Excluidos.</span>
                  <button className="btn sm danger" onClick={excluir} disabled={ocupado} data-testid="pesagem-confirmar-excluir">Sim, excluir</button>
                  <button className="btn quiet sm" onClick={() => setSel(null)}>Não</button>
                </div>
              )
            ) : (
              <>
                <span className="fx-pv"><b>{p.peso} kg</b> · {br(p.data)}{p.vezes ? ` · pesado ${p.vezes}x neste dia` : ''}</span>
                <button className="chip lock" onClick={() => { setMsg(''); setSel({ id: p.id, modo: 'editar', peso: String(p.peso).replace('.', ','), data: p.data }); }} aria-label={`Corrigir pesagem de ${br(p.data)}`} data-testid="pesagem-editar"><Pencil size={14} /></button>
                <button className="chip lock" onClick={() => { setMsg(''); setSel({ id: p.id, modo: 'excluir' }); }} aria-label={`Excluir pesagem de ${br(p.data)}`} data-testid="pesagem-excluir"><Trash2 size={14} /></button>
              </>
            )}
          </li>
        ))}
      </ul>
      {msg && <p className="sub" style={{ margin: '6px 0 0' }} data-testid="pesagem-msg">{msg}</p>}
    </details>
  );
}

// v11.11: o dono exclui o animal inteiro (cadastro lançado por engano). Com lançamento ligado não deixa: manda usar a baixa.
function ExcluirAnimal({ k }) {
  const { ownerMode, ix, excluirAnimal } = useFicha();
  const [passo, setPasso] = useState(0); // 0 fechado, 1 confirmar
  const [msg, setMsg] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const plano = useMemo(() => (ix ? planoExcluirAnimal(ix.dados, k) : null), [ix, k]);
  if (!ownerMode || !excluirAnimal) return null;
  if (msg && (!plano || plano.erro)) return <p className="sub" style={{ marginTop: 12 }} data-testid="excluir-animal-msg">{msg}</p>;
  if (!plano || plano.erro) return null;
  async function excluir() {
    setOcupado(true); const r = await excluirAnimal(k); setOcupado(false); setMsg(r.msg || ''); setPasso(0);
  }
  return (
    <details className="fx-dono" data-testid="excluir-animal">
      <summary><Trash2 size={13} /> Excluir este animal (só o dono)</summary>
      {plano.ok ? (
        passo === 0 ? (
          <div className="fx-edit" style={{ padding: '0 0 10px' }}>
            <span style={{ flex: '1 1 100%', fontSize: 14, lineHeight: 1.4 }}>Use só para animal lançado por engano. Se ele saiu do rebanho (vendido, morto), use <b>Alterar situação</b>, que guarda o histórico.</span>
            <button className="btn sm danger" onClick={() => { setMsg(''); setPasso(1); }} data-testid="excluir-animal-abrir">Excluir este animal</button>
          </div>
        ) : (
          <div className="fx-edit" style={{ padding: '0 0 10px' }}>
            <span style={{ flex: '1 1 100%', fontSize: 14, lineHeight: 1.4 }}>Vai apagar: <b>{plano.titulo}</b>{plano.pesagens ? ` e ${plano.pesagens} pesagem(ns)` : ''}. A planilha guarda uma cópia na aba Excluidos, mas o app não desfaz.{plano.avisos.length ? ` ${plano.avisos.join(' ')}` : ''}</span>
            <button className="btn sm danger" onClick={excluir} disabled={ocupado} data-testid="excluir-animal-confirmar">Sim, excluir</button>
            <button className="btn quiet sm" onClick={() => setPasso(0)}>Não</button>
          </div>
        )
      ) : (
        <p className="sub" style={{ margin: '0 0 10px' }} data-testid="excluir-animal-bloqueio">Não dá para excluir: ainda tem {plano.bloqueios.join(', ')}. Para tirar do rebanho use <b>Alterar situação</b> (vendido, morto), que guarda o histórico.</p>
      )}
      {msg && <p className="sub" style={{ margin: '0 0 10px' }} data-testid="excluir-animal-msg">{msg}</p>}
    </details>
  );
}

function Peso({ pontos, gmd }) {
  const pts = (pontos || []).filter((p) => p.peso > 0);
  if (!pts.length) return <Card titulo="Peso"><Vazio>Ainda não foi pesado.</Vazio></Card>;
  const W = 300; const H = 100; const pad = 8;
  const xs = pts.map((p) => new Date(p.data).getTime()); const ys = pts.map((p) => p.peso);
  const x0 = Math.min(...xs); const x1 = Math.max(...xs); const y0 = Math.min(...ys); const y1 = Math.max(...ys);
  const X = (x) => pad + (x1 === x0 ? (W - 2 * pad) / 2 : ((x - x0) / (x1 - x0)) * (W - 2 * pad));
  const Y = (y) => H - pad - (y1 === y0 ? (H - 2 * pad) / 2 : ((y - y0) / (y1 - y0)) * (H - 2 * pad));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(xs[i]).toFixed(1)},${Y(p.peso).toFixed(1)}`).join(' ');
  const u = pts[pts.length - 1];
  return (
    <Card titulo="Peso" n={`${pts.length} pesagem(ns)`}>
      <div className="fx-dest">
        <div><small>Último peso</small><b>{u.peso} kg</b></div>
        <div><small>Em</small><b>{br(u.data)}</b></div>
        {gmd ? <div><small>Ganho por dia</small><b>{String(Number(gmd).toFixed(2)).replace('.', ',')} kg</b></div> : null}
      </div>
      {pts.length > 1 && (
        <svg className="fx-spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Evolução do peso">
          <path d={d} fill="none" stroke="var(--green)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          {pts.map((p, i) => <circle key={i} cx={X(xs[i])} cy={Y(p.peso)} r="3.5" fill="var(--green)" />)}
        </svg>
      )}
      <PesagensDoDono pontos={pts} />
    </Card>
  );
}

function Manejos({ dados, ids, brinco }) {
  const ms = manejosDoAnimal(dados, ids, brinco);
  return (
    <Card titulo="Sanidade e manejos" n={ms.length}>
      {!ms.length ? <Vazio>Nenhum manejo registrado para este animal.</Vazio> : ms.slice(0, 10).map((m) => (
        <div className="fx-row" key={m.id}>
          <span className="d">{br(m.data)}</span>
          <span>{m.titulo}{m.aplic && <small>{m.aplic}</small>}{m.nota && <small style={{ color: 'var(--amber)' }}>Obs.: {m.nota}</small>}</span>
          <span>{m.lote ? <Pill t={m.lote} /> : null}</span>
        </div>
      ))}
    </Card>
  );
}

function Linha({ itens }) {
  const l = itens.filter((x) => x.data).sort((a, b) => b.data.localeCompare(a.data));
  if (!l.length) return null;
  return (
    <Card titulo="Linha do tempo" n={l.length} full>
      <div className="fx-tl">
        {l.slice(0, 50).map((x, i) => <div className="ev" key={i} style={{ '--c': `var(--${x.c || 'mut'})` }}><small>{br(x.data)}</small>{x.t}{x.s ? <span> · {x.s}</span> : null}</div>)}
      </div>
    </Card>
  );
}

// Conferência: passou no curral nesta rodada?
function NoCurral({ ix, k }) {
  const v = vistoNoCurral(ix, k);
  const r = v.rodada;
  if (v.naRodada) return <div className="fx-alerta ok" data-testid="no-curral">Passou no curral em {br(v.naRodada.data)} · {v.naRodada.fonte} ({r.nome} da conferência)</div>;
  return <div className="fx-alerta" data-testid="no-curral">Ainda não passou no curral na {r.nome.toLowerCase()} da conferência (desde {br(r.inicio)}). {v.ultimo ? `Última vez: ${br(v.ultimo.data)} · ${v.ultimo.fonte}.` : 'Nenhum manejo, toque ou pesagem registrado.'}</div>;
}

function Cabecalho({ tipo, brinco, pills, linha, grande = true }) {
  return (
    <div className="fx-head">
      <div className="tipo">{tipo}</div>
      <div className="brinco" style={grande ? undefined : { fontSize: 34 }}>{brinco}</div>
      <div className="pills">{pills}</div>
      {linha && <div className="linha">{linha}</div>}
    </div>
  );
}

// v11.8: sociedade a meia em que o animal está ou esteve (só aparece quando existe)
function SociedadeDoAnimal({ ix, matrizId, criaId }) {
  const ls = sociedadesDoAnimal(ix.dados, { matrizId, criaId });
  if (!ls.length) return null;
  return ls.map((x) => (
    <div key={x.id} className={`fx-alerta${x.situacao === SIT_COM_SOCIO ? '' : ' ok'}`} data-testid="ficha-sociedade">
      {x.situacao === SIT_COM_SOCIO
        ? `Em sociedade com ${x.socio} desde ${br(x.dataSaida)}: saiu com ${x.pesoSaida ? `${x.pesoSaida} kg` : 'peso não informado'}. Não está na fazenda.`
        : `Esteve em sociedade com ${x.socio} (saiu em ${br(x.dataSaida)} com ${x.pesoSaida ? `${x.pesoSaida} kg` : 'peso não informado'}): ${x.situacao.toLowerCase()} em ${br(x.dataFim)}${x.pesoFinal ? `, ${x.pesoFinal} kg, rendimento de ${x.ganho} kg` : ''}.`}
    </div>
  ));
}

// v11.15: alerta do dono por brinco (número repetido, dúvida de cadastro). Aparece na ficha da matriz e da cria até o dono dar baixa.
function AlertasDoBrinco({ brinco }) {
  const { ix, ownerMode, salvarConfig } = useFicha();
  if (!ix) return null;
  const lista = alertasAtivosDoBrinco(ix.dados.config, brinco);
  if (!lista.length) return null;
  return lista.map((a) => (
    <div key={a.id} className="fx-alerta ruim" data-testid="ficha-alerta-brinco">
      <b>Observar:</b> {a.texto}{a.origem || a.data ? <span className="mut"> ({[a.origem, a.data ? br(a.data) : ''].filter(Boolean).join(' · ')})</span> : null}
      {ownerMode && salvarConfig && <> <button className="link" onClick={() => salvarConfig({ alertasBrinco: comBaixaNoAlerta(ix.dados.config, a.id, ix.hoje) })} data-testid="ficha-alerta-baixa">Dar baixa</button></>}
    </div>
  ));
}

function FichaMatriz({ ix, m }) {
  const r = reproducaoDaMatriz(ix, m);
  const info = infoAnimalVenda(ix.dados, m.brinco, ix.hoje, ix.crias);
  const evs = eventosDoAnimal(ix.dados, [m.id], m.brinco);
  const ult = r.diags[0];
  const cria = r.cria;
  const tl = [
    ...(r.nasc ? [{ data: r.nasc, t: 'Nasceu', s: cria ? `mãe ${cria.maeBrinco || '?'}` : '', c: 'blue' }] : []),
    ...r.ps.map((p) => ({ data: p.data, t: `Pariu ${p.brincoBezerro || 's/ nº'}`, s: p.sexo, c: 'green' })),
    ...r.iatfs.map((e) => ({ data: e.data, t: e.tipoServico || 'IATF', s: nomeTouroEvento(e, ix.dados.touros), c: 'blue' })),
    ...r.diags.map((e) => ({ data: e.data, t: `Toque: ${e.resultado}`, s: [e.dg ? `${e.dg} dias` : '', e.veterinario].filter(Boolean).join(' · '), c: e.resultado === 'Prenhe' ? 'green' : e.resultado === 'Vazia' ? 'amber' : 'late' })),
    ...manejosDoAnimal(ix.dados, [m.id], m.brinco).map((x) => ({ data: x.data, t: x.titulo, s: x.lote, c: /indu/i.test(x.titulo) ? 'amber' : 'mut' })),
    ...evs.filter((e) => e.tipo === 'pesagem').map((e) => ({ data: e.data, t: `Pesagem ${e.peso} kg`, c: 'mut' })),
    ...evs.filter((e) => e.tipo === 'morte').map((e) => ({ data: e.data, t: 'Morte', s: e.causa, c: 'late' })),
    ...evs.filter((e) => e.tipo === 'descarte').map((e) => ({ data: e.data, t: 'Descarte', s: e.motivo, c: 'late' })),
    ...(m.status === 'Vendida' && m.dataBaixa ? [{ data: m.dataBaixa, t: 'Vendida', c: 'mut' }] : []),
  ];
  return (
    <>
      <Cabecalho
        tipo={`${m.categoria || 'Matriz'}${m.raca ? ` · ${m.raca}` : ''}`} brinco={m.brinco}
        pills={<><Pill t={m.status} cor={corStatus(m.status)} />{m.lote && <Pill t={m.lote} />}{r.ps.length > 0 && <Pill t={`${r.ps.length} parto${r.ps.length > 1 ? 's' : ''}`} cor="blue" />}{m.destino && <Pill t={`recria: ${m.destino}`} cor="amber" />}</>}
        linha={r.nasc ? `Nascida em ${br(r.nasc)} · ${idadeCurta(r.nasc, ix.hoje)}` : 'Nascimento não informado'}
      />
      <EditorCadastro key={`m:${m.id}`} k={`m:${m.id}`} />
      <SociedadeDoAnimal ix={ix} matrizId={m.id} criaId={(ix.criaDaMatriz.get(m.id) || {}).id || ''} />
      {m.status === 'Vendida' && <ReativarAnimal key={`r:${m.id}`} ix={ix} tipo="m" id={m.id} />}
      <AlertasDoBrinco brinco={m.brinco} />
      {r.alertas.map((a, i) => <div key={i} className={`fx-alerta${a.ruim ? ' ruim' : ''}`}>{a.t}</div>)}
      {m.status !== 'Vendida' && m.status !== 'Morta' && <NoCurral ix={ix} k={`m:${m.id}`} />}
      <div className="fx-grid">
        <Card titulo="Identificação">
          <Dl itens={[
            ['Nascimento', br(r.nasc)], ['Idade', idadeCurta(r.nasc, ix.hoje) || '—'], ['Raça', m.raca || (cria && racaDoHistorico(cria.nasc)) || '—'],
            ['Mãe', cria && cria.matrizId ? <Link k={`m:${cria.matrizId}`}>{cria.maeBrinco}</Link> : (cria && cria.maeBrinco) || '—'],
            ['Pai / origem', cria && cria.origem ? cria.origem.rotulo : '—'], ['Lote', m.lote || '—'],
            ['Partos antes de entrar', m.partosAnteriores || 0],
            (m.status === 'Vendida' || m.status === 'Morta') && ['Baixa', `${br(m.dataBaixa)} ${m.motivoBaixa || ''}`],
          ]} />
        </Card>
        <Card titulo="Reprodução agora">
          <div className="fx-dest">
            <div><small>Último toque</small><b>{ult ? ult.resultado : '—'}</b><small>{ult ? `${br(ult.data)}${ult.dg ? ` · ${ult.dg} d` : ''}` : ''}</small></div>
            <div><small>Previsão de parto</small><b>{r.prev && r.prev.data ? br(r.prev.data) : '—'}</b><small>{r.prev ? `pelo ${r.prev.origem}` : ''}</small></div>
          </div>
          <Dl itens={[
            ['Última IATF', r.iatfs[0] ? `${br(r.iatfs[0].data)}${r.touroIatf ? ` · ${r.touroIatf}` : ''}` : '—'],
            ['Último parto', r.ps[0] ? br(r.ps[0].data) : '—'],
            ['Intervalo entre partos', r.ipp ? `${Math.round(r.ipp / 30.4)} meses (${r.ipp} d)` : '—'],
          ]} />
        </Card>
        {m.categoria === 'Novilha' && (
          <Card titulo="Indução" n={r.inds.length ? 'induzida' : 'não induzida'} full>
            {!r.inds.length ? <Vazio>Nenhuma indução registrada. Faça em Manejo &gt; Indução.</Vazio> : r.inds.map((x) => (
              <div className="fx-row" key={x.id}>
                <span className="d">{br(x.data)}</span>
                <span>{x.etapa}{x.produtos.length > 0 && <small>{x.produtos.join(' + ')}</small>}</span>
                <span>{x.res ? <Pill t={x.res} cor={x.res === 'Ciclando' ? 'green' : 'late'} /> : null}</span>
              </div>
            ))}
          </Card>
        )}
        <Card titulo="Partos e crias" n={r.ps.length} full>
          {!r.ps.length ? <Vazio>Nenhum parto registrado.</Vazio> : r.ps.map((p) => {
            const c = ix.criaPorId.get(p.id);
            return (
              <div className="fx-row" key={p.id}>
                <span className="d">{br(p.data)}</span>
                <span>{c ? <Link k={chaveDaCria(c)}>{c.brinco || 's/ nº'}</Link> : (p.brincoBezerro || 's/ nº')} · {p.sexo || '?'}{c && c.origem && <small>{c.origem.rotulo}</small>}</span>
                <span>{c ? <Pill t={rotuloSit(c)} cor={corSituacao(c.situacao)} /> : p.resultadoParto === 'Natimorto' ? <Pill t="Natimorto" cor="late" /> : null}</span>
              </div>
            );
          })}
        </Card>
        <Peso pontos={info.pontos} />
        <Manejos dados={ix.dados} ids={[m.id]} brinco={m.brinco} />
        <Linha itens={tl} />
      </div>
    </>
  );
}

// v11.4: o dono muda a situação da cria (mesmo vendida, morta ou do histórico): na fazenda, novilha, touro, boi, vendida, morta
function AlterarSituacao({ ix, c }) {
  const { ownerMode, alterarSituacao } = useFicha();
  const [aberto, setAberto] = useState(false);
  const [esc, setEsc] = useState('');
  const [data, setData] = useState(ix.hoje);
  const [lote, setLote] = useState('');
  const [cat, setCat] = useState('Boi');
  const [msg, setMsg] = useState('');
  if (!ownerMode || !alterarSituacao) return null;
  const opcoes = ESCOLHAS_SITUACAO.filter((e) => !(e.soFemea && c.sexo !== 'Fêmea') && !(e.soMacho && c.sexo === 'Fêmea') && e.id !== c.situacao);
  const e = ESCOLHAS_SITUACAO.find((x) => x.id === esc);
  function gravar() {
    const p = planoSituacaoCria(ix, c.id, esc, { data, lote, categoria: cat });
    if (p.erro) { setMsg(p.erro); return; }
    setMsg(alterarSituacao(p) || p.resumo); setAberto(false); setEsc('');
  }
  if (!aberto) return (
    <div style={{ margin: '0 0 12px' }}>
      <button className="btn sm quiet" onClick={() => { setAberto(true); setMsg(''); }} data-testid="alterar-situacao">Alterar situação (dono)</button>
      {msg && <span className="sub" style={{ marginLeft: 8, color: 'var(--green)' }} data-testid="alterar-situacao-msg">{msg}</span>}
    </div>
  );
  return (
    <div className="fx-card" style={{ marginBottom: 12, background: 'var(--s2)' }} data-testid="alterar-situacao-painel">
      <p className="sub" style={{ marginTop: 0 }}>Hoje: <b>{rotuloSit(c)}</b>. Escolha a situação certa. Fica registrado no nascimento que foi o dono quem alterou.</p>
      <div className="fx-chips">{opcoes.map((x) => <button key={x.id} className={`fx-cp${esc === x.id ? ' on' : ''}`} aria-pressed={esc === x.id} onClick={() => { setEsc(x.id); setMsg(''); }}>{x.nome}</button>)}</div>
      {e && e.data && <label className="sub">Data <input type="date" className="fx-cp" value={data} onChange={(ev) => setData(ev.target.value)} aria-label="Data da situação" /></label>}
      {e && (esc === 'novilha' || esc === 'touro' || esc === 'boi') && <label className="sub" style={{ marginLeft: 8 }}>Lote <input className="fx-cp" value={lote} onChange={(ev) => setLote(ev.target.value)} placeholder={esc === 'novilha' ? 'NOVILHAS' : 'ex.: Touro'} aria-label="Lote" /></label>}
      {esc === 'boi' && <label className="sub" style={{ marginLeft: 8 }}>Tipo <select className="fx-cp" value={cat} onChange={(ev) => setCat(ev.target.value)} aria-label="Tipo de boi">{['Boi', 'Garrote', 'Rufião', 'Outro'].map((x) => <option key={x}>{x}</option>)}</select></label>}
      {esc === 'touro' && <p className="sub">Entra em Rebanho &gt; Touros como touro vivo. Os dados de touro (andrológico etc.) você completa por lá.</p>}
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button className="btn sm" disabled={!esc} onClick={gravar} data-testid="alterar-situacao-gravar">Gravar</button>
        <button className="btn sm quiet" onClick={() => { setAberto(false); setMsg(''); }}>Cancelar</button>
      </div>
      {msg && <p className="sub" style={{ color: 'var(--late)' }}>{msg}</p>}
    </div>
  );
}

// v11.7: o dono reativa um animal vendido (vaca, novilha ou cria): o brinco volta para o rebanho e solta a ligação com a venda.
// A linha da venda continua lá, com o peso e o valor. Útil quando o número vendido era de outro animal (número repetido).
function ReativarAnimal({ ix, tipo, id }) {
  const { ownerMode, reativar } = useFicha();
  const [aberto, setAberto] = useState(false);
  const [status, setStatus] = useState('Vazia');
  const [repetido, setRepetido] = useState(false);
  const [msg, setMsg] = useState({ t: '', ok: false });
  if (!ownerMode || !reativar) return null;
  function gravar(forcar) {
    const p = planoReativar(ix, tipo, id, { status, permitirRepetido: !!forcar });
    if (p.erro) { setRepetido(!!p.repetido); setMsg({ t: p.erro, ok: false }); return; }
    setMsg({ t: reativar(p) || p.resumo, ok: true }); setAberto(false); setRepetido(false);
  }
  if (!aberto) return (
    <div style={{ margin: '0 0 12px' }}>
      <button className="btn sm quiet" onClick={() => { setAberto(true); setMsg({ t: '', ok: false }); }} data-testid="reativar-abrir">Reativar animal (dono)</button>
      {msg.t && <span className="sub" style={{ marginLeft: 8, color: msg.ok ? 'var(--green)' : 'var(--late)' }} data-testid="reativar-msg">{msg.t}</span>}
    </div>
  );
  return (
    <div className="fx-card" style={{ marginBottom: 12, background: 'var(--s2)' }} data-testid="reativar-painel">
      <p className="sub" style={{ marginTop: 0 }}>Tira a baixa por venda e solta a ligação deste brinco com a venda. A linha da venda continua nas vendas, com o peso e o valor.</p>
      {tipo === 'm' && (
        <label className="sub">Volta como <select className="fx-cp" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status ao reativar">{STATUS_REATIVAR.map((x) => <option key={x}>{x}</option>)}</select></label>
      )}
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        <button className="btn sm" onClick={() => gravar(false)} data-testid="reativar-gravar">Reativar</button>
        {repetido && <button className="btn sm" onClick={() => gravar(true)} data-testid="reativar-mesmo-assim">Reativar mesmo assim</button>}
        <button className="btn sm quiet" onClick={() => { setAberto(false); setRepetido(false); setMsg({ t: '', ok: false }); }}>Cancelar</button>
      </div>
      {msg.t && !msg.ok && <p className="sub" style={{ color: 'var(--late)' }} data-testid="reativar-erro">{msg.t}</p>}
    </div>
  );
}

function FichaCria({ ix, c }) {
  const n = c.nasc;
  const irmaos = c.matrizId ? (ix.partos.get(c.matrizId) || []).filter((p) => p.id !== c.id) : [];
  const evs = eventosDoAnimal(ix.dados, [c.id], c.brinco);
  const tl = [
    { data: c.nascData, t: 'Nasceu', s: `mãe ${c.maeBrinco || '?'}`, c: 'blue' },
    ...c.pontos.filter((p) => p.fonte !== 'Nascimento').map((p) => ({ data: p.data, t: `${p.fonte || 'Pesagem'} ${p.peso} kg`, c: 'mut' })),
    ...(c.desmamaData ? [{ data: c.desmamaData, t: 'Desmama', c: 'green' }] : []),
    ...(c.situacao === 'vendido' && c.vendaData ? [{ data: c.vendaData, t: 'Vendido', c: 'mut' }] : []),
    ...(c.mortoData ? [{ data: c.mortoData, t: 'Morte', s: c.causaMorte, c: 'late' }] : []),
    ...evs.filter((e) => e.tipo === 'manejo').map((e) => ({ data: e.data, t: e.descricao || e.etapa || 'Manejo', s: e.lote, c: 'mut' })),
  ];
  const raca = racaDoHistorico(n);
  return (
    <>
      <Cabecalho
        tipo={`${categoriaCria(c)}${raca ? ` · ${raca}` : ''}`} brinco={c.brinco || 's/ nº'}
        pills={<><Pill t={rotuloSit(c)} cor={corSituacao(c.situacao)} /><Pill t={c.sexo || 'sexo?'} cor={c.sexo === 'Fêmea' ? 'amber' : 'blue'} />{c.orfa && <Pill t="Órfã" cor="late" />}{c.historico && <Pill t="Histórico" />}</>}
        linha={`Nasceu em ${br(c.nascData)} · ${idadeTexto(c.nascData, ix.hoje)}`}
      />
      <EditorCadastro key={`c:${c.id}`} k={`c:${c.id}`} />
      <SociedadeDoAnimal ix={ix} matrizId={c.novilha ? c.novilha.id : ''} criaId={c.id} />
      <AlertasDoBrinco brinco={c.brinco} />
      {c.situacao === 'confirmar' && <div className="fx-alerta">Situação a confirmar: não se sabe se virou novilha, foi apartada, vendida ou está a meia.</div>}
      {c.situacaoDono && <div className="fx-alerta ok">Situação definida pelo dono{c.situacaoDono.data ? ` (${br(c.situacaoDono.data)})` : ''}.</div>}
      <AlterarSituacao ix={ix} c={c} />
      {c.situacao === 'vendido' && !c.novilha && <ReativarAnimal key={`r:${c.id}`} ix={ix} tipo="c" id={c.id} />}
      {c.orfa && <div className="fx-alerta ruim">A mãe morreu: cria órfã, mamando.</div>}
      {(c.situacao === 'mamando' || c.situacao === 'desmamado' || c.situacao === 'confirmar') && <NoCurral ix={ix} k={`c:${c.id}`} />}
      <div className="fx-grid">
        <Card titulo="Identificação">
          <Dl itens={[
            ['Nascimento', br(c.nascData)], ['Idade', idadeTexto(c.nascData, ix.hoje) || '—'], ['Sexo', c.sexo || '—'],
            ['Mãe', c.matrizId ? <Link k={`m:${c.matrizId}`}>{c.maeBrinco}</Link> : <>{c.maeBrinco || '—'}{c.maeFora ? <span className="mut"> (fora do cadastro)</span> : null}</>],
            ['Pai / origem', c.origem ? c.origem.rotulo : '—'], ['Tipo de parto', n.tipoParto || '—'],
            ['Peso ao nascer', n.pesoNascer ? `${n.pesoNascer} kg` : '—'], ['Pelagem', n.pelagem || '—'],
            ['Registro', c.historico ? 'Planilha antiga' : 'Lançado no app'],
          ]} />
        </Card>
        <Card titulo="Situação">
          <Dl itens={[
            ['Agora', rotuloSit(c)], ['Desmama', br(c.desmamaData)],
            ['Venda', c.situacao === 'vendido' ? br(c.vendaData) : '—'], ['Morte', c.situacao === 'morto' ? `${br(c.mortoData)}${c.causaMorte ? ` · ${c.causaMorte}` : ''}` : '—'],
          ]} />
          {n.observacoes && <p className="fx-obs">{n.observacoes}</p>}
        </Card>
        <Peso pontos={c.pontos.filter((p) => p.fonte !== 'Nascimento' || p.peso)} gmd={c.gmd} />
        <Card titulo="Irmãos (mesma mãe)" n={irmaos.length}>
          {!irmaos.length ? <Vazio>Nenhum outro parto da mãe registrado.</Vazio> : irmaos.map((p) => {
            const x = ix.criaPorId.get(p.id);
            return (
              <div className="fx-row" key={p.id}>
                <span className="d">{br(p.data)}</span>
                <span>{x ? <Link k={chaveDaCria(x)}>{x.brinco || 's/ nº'}</Link> : (p.brincoBezerro || 's/ nº')} · {p.sexo || ''}</span>
                <span>{x ? <Pill t={rotuloSit(x)} cor={corSituacao(x.situacao)} /> : null}</span>
              </div>
            );
          })}
        </Card>
        <Manejos dados={ix.dados} ids={[c.id]} brinco={c.brinco} />
        <Linha itens={tl} />
      </div>
    </>
  );
}

function FichaTouro({ ix, t }) {
  const filhos = ix.crias.filter((c) => c.origem && c.origem.pai && String(c.origem.pai).toUpperCase().includes(String(t.nome || '').toUpperCase()));
  const M = filhos.filter((c) => c.sexo === 'Macho').length;
  return (
    <>
      <Cabecalho tipo={`${t.tipo || 'Touro / sêmen'}${t.raca ? ` · ${t.raca}` : ''}`} brinco={t.nome} grande={false}
        pills={<><Pill t={t.tipo === 'Touro vivo' ? 'Touro vivo' : 'Sêmen'} cor="blue" />{t.situacao && <Pill t={t.situacao} />}</>} />
      {t.tipo === 'Touro vivo' && <EditorCadastro key={`t:${t.id}`} k={`t:${t.id}`} />}
      <div className="fx-grid">
        <Card titulo="Dados">
          <Dl itens={[['Raça', t.raca || '—'], t.tipo !== 'Touro vivo' && ['Doses', t.doses ?? '—'], ['Fornecedor', t.fornecedor || t.vendedor || '—'], t.brinco && ['Brinco', t.brinco], t.lote && ['Lote', t.lote]]} />
          {t.observacoes && <p className="fx-obs">{t.observacoes}</p>}
        </Card>
        <Card titulo="Filhos registrados" n={filhos.length}>
          <div className="fx-dest"><div><small>Machos</small><b>{M}</b></div><div><small>Fêmeas</small><b>{filhos.length - M}</b></div></div>
          {filhos.slice(0, 15).map((c) => (
            <div className="fx-row" key={c.id}>
              <span className="d">{br(c.nascData)}</span>
              <span><Link k={chaveDaCria(c)}>{c.brinco || 's/ nº'}</Link> · mãe {c.maeBrinco || '?'}</span>
              <span><Pill t={rotuloSit(c)} cor={corSituacao(c.situacao)} /></span>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}

function FichaBoi({ ix, t }) {
  const pts = pesagensBoi(ix.dados, t);
  const ativo = boiAtivo(t);
  const evs = (ix.dados.eventos || []).filter((e) => e.tipo === 'manejo' && String(e.presentes || '').split(',').includes(t.id));
  return (
    <>
      <Cabecalho tipo={`${categoriaBoi(t)}${t.raca ? ` · ${t.raca}` : ''}`} brinco={t.brinco || t.nome}
        pills={<><Pill t={ativo ? 'Na fazenda' : 'Saiu'} cor={ativo ? 'green' : 'gray'} />{t.lote && <Pill t={t.lote} />}</>}
        linha={t.dataNascimento ? `Nascido em ${br(t.dataNascimento)} · ${idadeCurta(t.dataNascimento, ix.hoje)}` : t.dataCompra ? `Entrou em ${br(t.dataCompra)}` : ''} />
      <EditorCadastro key={`t:${t.id}`} k={`t:${t.id}`} />
      {ativo && <NoCurral ix={ix} k={`t:${t.id}`} />}
      <div className="fx-grid">
        <Card titulo="Identificação">
          <Dl itens={[
            ['Nome / apelido', t.nome && t.nome !== t.brinco ? t.nome : '—'], ['Raça', t.raca || '—'], ['Origem', t.origem || '—'],
            ['Entrada', br(t.dataCompra)], ['Peso de entrada', t.pesoAtual ? `${t.pesoAtual} kg` : '—'], ['Vendedor', t.vendedor || '—'], ['Lote', t.lote || '—'],
            !ativo && ['Saída', `${br(t.dataSaida)} ${t.motivoSaida || ''}`],
          ]} />
          {t.observacoes && <p className="fx-obs">{t.observacoes}</p>}
        </Card>
        <Peso pontos={pts} />
        <Card titulo="Manejos" n={evs.length}>{!evs.length ? <Vazio>Nenhum manejo registrado.</Vazio> : evs.map((e) => <div className="fx-row" key={e.id}><span className="d">{br(e.data)}</span><span>{e.descricao || e.etapa}</span><span /></div>)}</Card>
      </div>
    </>
  );
}

// ---------------------------------------------------------------- provedor: guarda a pilha de fichas abertas e a busca
export function FichaProvider({ dados, hoje, ownerMode, children, onSalvarConfig, onEditarPesagem, onExcluirPesagem, onExcluirAnimal, onEditarMatriz, onEditarBoi, onAlterarSituacao, onReativar, onSalvarMatriz, onCorrigirNascimento, onSalvarTouro }) {
  const ix = useMemo(() => indiceRebanho(dados, hoje), [dados, hoje]);
  const [pilha, setPilha] = useState([]);
  const [busca, setBusca] = useState(null);
  const caixa = useRef(null);
  const valor = useMemo(() => ({
    ix, ownerMode, salvarConfig: onSalvarConfig, editarPesagem: onEditarPesagem, excluirPesagem: onExcluirPesagem, excluirAnimal: onExcluirAnimal, alterarSituacao: onAlterarSituacao, reativar: onReativar, salvarMatriz: onSalvarMatriz, corrigirNascimento: onCorrigirNascimento, salvarTouro: onSalvarTouro,
    abrir: (k) => { setBusca(null); setPilha((p) => [...p, k]); setTimeout(() => caixa.current && caixa.current.scrollTo(0, 0), 0); },
    buscar: (q) => { setPilha([]); setBusca(q || ''); },
  }), [ix, ownerMode, onSalvarConfig, onEditarPesagem, onExcluirPesagem, onExcluirAnimal, onAlterarSituacao, onReativar, onSalvarMatriz, onCorrigirNascimento, onSalvarTouro]);
  const aberto = pilha.length > 0 || busca !== null;
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : '';
    const k = (e) => { if (e.key === 'Escape' && !document.querySelector('.ov')) { if (pilha.length) setPilha((p) => p.slice(0, -1)); else setBusca(null); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [aberto, pilha.length]);

  const k = pilha[pilha.length - 1];
  let corpo = null; let editar = null;
  if (k) {
    const id = k.slice(2);
    if (k[0] === 'm') {
      const m = ix.matPorId.get(id);
      corpo = m ? <FichaMatriz ix={ix} m={m} /> : <Vazio>Animal não encontrado.</Vazio>;
      if (m && ownerMode && !onSalvarMatriz) editar = () => onEditarMatriz(m); // v11.4: com o editor na ficha, o botão some
    } else if (k[0] === 'c') {
      const c = ix.criaPorId.get(id);
      corpo = c ? <FichaCria ix={ix} c={c} /> : <Vazio>Animal não encontrado.</Vazio>;
    } else {
      const t = (dados.touros || []).find((x) => x.id === id);
      corpo = !t ? <Vazio>Animal não encontrado.</Vazio> : ehBoi(t) ? <FichaBoi ix={ix} t={t} /> : <FichaTouro ix={ix} t={t} />;
      if (t && ehBoi(t) && ownerMode) editar = () => onEditarBoi(t); // formulário completo do boi (categoria, peso, compra)
    }
  }

  return (
    <Ctx.Provider value={valor}>
      {children}
      {aberto && (
        <div className="fx-sobre" ref={caixa} role="dialog" aria-modal="true" aria-label={k ? 'Ficha do animal' : 'Buscar animal'}>
          <div className="fx-barra">
            {k ? (
              <>
                <button className="chip lock" onClick={() => setPilha((p) => p.slice(0, -1))} aria-label="Voltar"><ChevronLeft size={18} /></button>
                <b className="fx-tit">Ficha do animal</b>
                <button className="chip lock" onClick={() => valor.buscar('')} aria-label="Buscar outro animal"><Search size={17} /></button>
              </>
            ) : (
              <label className="fx-busca">
                <Search size={19} />
                <input autoFocus inputMode="numeric" autoComplete="off" placeholder="Brinco do animal ou nome do touro" aria-label="Brinco do animal"
                  value={busca || ''} onChange={(e) => setBusca(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { const r = buscarAnimais(ix, busca); const ex = r.filter((x) => x.grupo === 'exato'); if (ex.length === 1) valor.abrir(ex[0].k); else if (r.length === 1) valor.abrir(r[0].k); } }} />
              </label>
            )}
            <button className="chip lock" onClick={() => { setPilha([]); setBusca(null); }} aria-label="Fechar"><X size={18} /></button>
          </div>
          <div className="fx-corpo">
            {k ? (
              <>
                {corpo}
                <ExcluirAnimal key={`x-${k}`} k={k} />
                {editar ? <button className="btn wide" style={{ marginTop: 14 }} onClick={editar}>Alterar cadastro</button> : ownerMode ? null : (
                  <p className="sub" style={{ marginTop: 14, display: 'flex', gap: 8, alignItems: 'center' }}><Lock size={14} /> Todos veem a ficha. Alterar cadastro só com a senha.</p>
                )}
              </>
            ) : <ResultadoBusca ix={ix} q={busca} />}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

function ResultadoBusca({ ix, q }) {
  const r = useMemo(() => buscarAnimais(ix, q), [ix, q]);
  const txt = String(q || '').trim();
  const nExato = r.filter((x) => x.grupo === 'exato').length;
  const repetido = nExato > 1;
  const grupos = [['exato', repetido ? 'Número repetido: mais de um animal com esse brinco. Escolha qual.' : 'Brinco exato'], ['comeca', `Começam com ${txt}`], ['contem', `Têm ${txt} no meio do número`]];
  return (
    <>
      <p className="sub" style={{ margin: '4px 2px 12px' }} data-testid="busca-msg">
        {!txt ? `Digite o brinco: vaca, novilha, cria, boi ou touro (ou o nome do touro). A partir do ${MIN_DIGITOS_BUSCA}º número já aparecem os parecidos.`
          : !r.length ? (/^\d$/.test(txt) ? 'Digite mais um número para ver os parecidos.' : 'Nenhum animal com esse brinco no banco.')
            : `${r.total > r.length ? `${r.length} de ${r.total}` : r.length} encontrado(s)${r.total > r.length ? ' (digite mais números para afinar)' : ''}`}
      </p>
      {grupos.map(([g, rot]) => {
        const itens = r.filter((x) => x.grupo === g);
        if (!itens.length) return null;
        return (
          <div key={g} data-testid={`busca-${g}`}>
            {(g !== 'exato' || repetido || r.length > itens.length) && <p className="fx-gr" style={g === 'exato' && repetido ? { color: 'var(--amber)' } : undefined}>{rot} <b>{itens.length}</b></p>}
            <div className="fx-lista" style={{ marginBottom: 12 }}>{itens.map((x) => <LinhaAnimal key={x.k} k={x.k} />)}</div>
          </div>
        );
      })}
    </>
  );
}

export { situacaoHistorica };
