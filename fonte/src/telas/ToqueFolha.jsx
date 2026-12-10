// v11.14: toque a partir da foto ou do PDF da folha do curral.
// 1) anexar  2) o Claude lê (via script v19)  3) CONFERÊNCIA: o dono corrige o que quiser  4) gravar (mesma gravação do toque normal).
// Nada é gravado antes do botão final. A leitura fica guardada no celular até gravar ou descartar (ler custa dinheiro: não perder).
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FileUp, Loader2, Save, Trash2, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { formatarDataBR, novoId } from '../logica.js';
import { aplicarToque, elegiveisToque } from '../manejo.js';
import { prepararArquivos, lerFolha, MAX_ARQUIVO_MB } from '../leituraFolha.js';
import { mapearFolha } from '../folhaToque.js';
import { lerRegras } from '../regrasToque.js';
import { lerLocal, gravarNoCelular, apagarLocal } from '../fila.js';
import { Aviso, Kpis } from '../ui.jsx';

const CHAVE = 'toque-folha-v1';
const ROTULO_STATUS = { ok: 'vai gravar', segurar: 'aguardando você', 'sem marca': 'não passou', ignorada: 'não é matriz', 'sem cadastro': 'sem cadastro', ambigua: 'brinco repetido' };
const COR_STATUS = { ok: 'good', segurar: 'soon', 'sem marca': 'mut', ignorada: 'mut', 'sem cadastro': 'late', ambigua: 'late' };
const CATEGORIAS = [['V', 'Vaca'], ['P', 'Primípara'], ['N', 'Novilha'], ['G', 'Garrote'], ['T', 'Touro']];

function Editor({ l, onMudar, onRemover }) {
  const set = (k, v) => onMudar({ ...l, [k]: v });
  return (
    <div className="fl-edit">
      <div className="fld"><label>Brinco</label><input inputMode="text" value={l.brinco} onChange={(e) => set('brinco', e.target.value)} aria-label={`Brinco da linha ${l.n}`} /></div>
      <div className="fld"><label>Categoria</label>
        <select value={String(l.categoria || '').toUpperCase().charAt(0)} onChange={(e) => set('categoria', e.target.value)} aria-label={`Categoria da linha ${l.n}`}>
          <option value="">?</option>{CATEGORIAS.map(([v, r]) => <option key={v} value={v}>{r}</option>)}
        </select>
      </div>
      <div className="fld"><label>C/V</label>
        <select value={l.cv || ''} onChange={(e) => set('cv', e.target.value)} aria-label={`C ou V da linha ${l.n}`}>
          <option value="">sem marca</option><option value="C">C (cheia)</option><option value="V">V (vazia)</option>
        </select>
      </div>
      <div className="fld"><label>Dias</label><input value={l.dias || ''} onChange={(e) => set('dias', e.target.value)} placeholder="ex.: 120 ou D" aria-label={`Dias da linha ${l.n}`} /></div>
      <div className="fld" style={{ gridColumn: '1 / -1' }}><label>Observação</label><input value={l.obs || ''} onChange={(e) => set('obs', e.target.value)} aria-label={`Observação da linha ${l.n}`} /></div>
      <div style={{ gridColumn: '1 / -1' }}><button className="btn quiet sm" onClick={onRemover}><Trash2 size={14} /> Tirar esta linha da leitura</button></div>
    </div>
  );
}

function Linha({ L, aberta, onAbrir, forcada, onForcar, onMudar, onRemover, leituraLinha }) {
  const cls = COR_STATUS[L.status] || 'mut';
  const resumo = [L.cv ? (L.cv === 'C' ? 'Cheia' : 'Vazia') : 'sem marca', L.diasTexto ? (/^d\.?$/i.test(L.diasTexto.trim()) ? 'D (descarte)' : `${L.diasTexto} dias`) : '', L.obs].filter(Boolean).join(' · ');
  return (
    <div className={`fl-lin ${L.status.replace(' ', '-')}`} data-testid={`folha-${L.brinco}`}>
      <div className="fl-cab">
        <span className="n">{L.n}</span>
        <b className="b">{L.brinco || '?'}</b>
        <span className="mut">{L.categoriaFolha || '—'}</span>
        <span className="res">{resumo}</span>
        <span className={`vac-tag ${cls === 'good' ? 'ok' : cls === 'late' ? 'ruim' : ''}`}>{L.forcada ? 'gravar mesmo assim' : ROTULO_STATUS[L.status] || L.status}</span>
        <button className="link" onClick={onAbrir} aria-label={`Editar linha ${L.n}`}>{aberta ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
      </div>
      {L.motivo && <div className="fl-mot">{L.motivo}</div>}
      {L.nota && <div className="fl-nota">Na folha: {L.nota}</div>}
      {L.confirmar.map((c, i) => <div key={i} className={`fl-conf ${c.nivel}`}>{c.texto}</div>)}
      {(L.status === 'segurar' || L.forcada) && L.marca && (
        <label className="fl-forcar"><input type="checkbox" checked={!!forcada} onChange={(e) => onForcar(e.target.checked)} /> Gravar mesmo assim ({L.marca.resultado}{L.marca.dg ? `, ${L.marca.dg} dias` : ''})</label>
      )}
      {aberta && <Editor l={leituraLinha} onMudar={onMudar} onRemover={onRemover} />}
    </div>
  );
}

export default function ToqueFolha({ dados, hoje, onGravarLote, onSalvarConfig, onFechar, onAbrirPosToque, modoTeste, scriptV19Faltando }) {
  const [salvo, setSalvo] = useState(() => lerLocal(CHAVE, null));
  const [leitura, setLeitura] = useState(salvo ? salvo.leitura : null);
  const [cab, setCab] = useState(salvo ? salvo.cab : { data: hoje, veterinario: '', metodo: 'Toque retal' });
  const [forcar, setForcar] = useState(salvo ? salvo.forcar || [] : []);
  const [info, setInfo] = useState(salvo ? salvo.info || {} : {});
  const [arquivos, setArquivos] = useState([]);
  const [progresso, setProgresso] = useState(null);
  const [erroLeitura, setErroLeitura] = useState('');
  const [filtro, setFiltro] = useState('atencao');
  const [abertas, setAbertas] = useState({});
  const [confirmando, setConfirmando] = useState(false);
  const [gravando, setGravando] = useState(false);
  const [feito, setFeito] = useState(null);
  const entrada = useRef(null);

  useEffect(() => {
    if (leitura) gravarNoCelular(CHAVE, { leitura, cab, forcar, info }); else apagarLocal(CHAVE);
  }, [leitura, cab, forcar, info]);

  const regras = useMemo(() => lerRegras(dados.config), [dados.config]);
  const forcarSet = useMemo(() => new Set(forcar), [forcar]);
  const mapa = useMemo(() => (leitura ? mapearFolha(dados, { ...leitura, data: cab.data }, { regras, forcar: forcarSet }) : null), [dados, leitura, cab.data, regras, forcarSet]);
  const eleg = useMemo(() => elegiveisToque(dados), [dados]);
  const foraDaFolha = useMemo(() => (mapa ? eleg.filter((m) => !mapa.naFolha.has(m.id)) : []), [mapa, eleg]);

  async function ler() {
    setErroLeitura(''); setProgresso({ feitas: 0, total: 1, nome: 'preparando os arquivos' });
    let prontos;
    try { prontos = await prepararArquivos(arquivos); } catch (e) { setErroLeitura(e.message); setProgresso(null); return; }
    setProgresso({ feitas: 0, total: prontos.length, nome: '' });
    const r = await lerFolha(prontos, { hoje }, (feitas, total, nome) => setProgresso({ feitas, total, nome }));
    setProgresso(null);
    if (!r.leitura.linhas.length) { setErroLeitura(r.erros.join(' ') || 'Não consegui ler nenhuma linha. Veja se a foto está nítida e inteira.'); return; }
    setCab((c) => ({ ...c, data: r.leitura.data && /^\d{4}-\d{2}-\d{2}$/.test(r.leitura.data) ? r.leitura.data : c.data }));
    setInfo({ nomes: arquivos.map((a) => a.name), erros: r.erros, uso: r.uso, dataNaFolha: r.leitura.data || '', paginas: r.paginasLidas });
    setForcar([]); setAbertas({}); setFiltro('atencao'); setFeito(null);
    setLeitura(r.leitura);
  }

  function descartar() { setLeitura(null); setArquivos([]); setForcar([]); setInfo({}); setConfirmando(false); apagarLocal(CHAVE); }
  const mudarLinha = (idx, nova) => setLeitura((x) => ({ ...x, linhas: x.linhas.map((l, i) => (i === idx ? nova : l)) }));
  const removerLinha = (idx) => { setLeitura((x) => ({ ...x, linhas: x.linhas.filter((_, i) => i !== idx) })); setForcar((f) => f.filter((i) => i !== idx).map((i) => (i > idx ? i - 1 : i))); };
  const acrescentar = () => { setLeitura((x) => ({ ...x, linhas: [...x.linhas, { n: '+', brinco: '', categoria: 'N', situacao: '', cv: '', dias: '', obs: '', nota: 'linha acrescentada por você', rodape: true, pagina: 0 }] })); setAbertas((a) => ({ ...a, [leitura.linhas.length]: true })); setFiltro('todas'); };

  async function gravar() {
    if (gravando || !mapa) return;
    setGravando(true);
    const sessao = {
      id: `tq-${novoId()}`, data: cab.data, veterinario: cab.veterinario, metodo: cab.metodo, aplicacoes: [],
      observacoes: `Lido da folha anexada${info.nomes && info.nomes.length ? ` (${info.nomes.join(', ')})` : ''}. ${mapa.segurados.length} aguardando confirmação, ${mapa.semCadastro.length} sem cadastro.`,
    };
    const r = aplicarToque(dados, sessao, mapa.marcas);
    if (!r.aplicados.length) { setGravando(false); setConfirmando(false); setFeito({ ok: false, texto: r.rejeitados.map((x) => x.motivo).join(' ') || 'Nada para gravar.' }); return; }
    const res = await onGravarLote(r, `toque da folha: ${r.aplicados.length} animal(is)`);
    if (!res.ok) { setGravando(false); setConfirmando(false); setFeito({ ok: false, texto: res.msg }); return; }
    // o que ficou de fora vai para a planilha junto, para o painel pós-toque mostrar o que ainda precisa de decisão
    const recusadas = new Set(r.rejeitados.map((x) => x.marca.matrizId));
    const pend = {
      toqueId: sessao.id, data: cab.data,
      itens: mapa.segurados.map((s) => ({ matrizId: s.matrizId, brinco: s.brinco, motivo: s.motivo, marca: s.marca })),
      semCadastro: mapa.semCadastro, foraDaFolha: foraDaFolha.map((m) => m.id),
      leitura: { paginas: info.paginas || 0, linhas: mapa.resumo.linhas, em: new Date().toISOString().slice(0, 10) },
    };
    if (onSalvarConfig) onSalvarConfig({ toquePendencias: JSON.stringify(pend) });
    setGravando(false); setConfirmando(false);
    setFeito({
      ok: true, toqueId: sessao.id,
      texto: `${r.aplicados.length} avaliação(ões) gravada(s) no toque de ${formatarDataBR(cab.data)}: ${mapa.resumo.cheias} cheias e ${mapa.resumo.vazias} vazias. ${mapa.segurados.length} ficaram aguardando você, ${mapa.semCadastro.length} sem cadastro.${recusadas.size ? ` ${recusadas.size} não gravada(s): ${r.rejeitados.map((x) => x.motivo).join('; ')}.` : ''}${res.offline ? ' Sem internet: ficou no celular e vai para a planilha quando a internet voltar.' : ''}${modoTeste ? ' (modo teste: só na tela)' : ''}`,
    });
    apagarLocal(CHAVE); setLeitura(null);
  }

  // ------------------------------------------------------------ depois de gravar
  if (feito) {
    return (
      <section className="sheet pad" data-testid="folha-feito">
        <h2 className="h2" style={{ marginTop: 0 }}>{feito.ok ? 'Toque gravado' : 'Não gravei'}</h2>
        <Aviso tipo={feito.ok ? 'ok' : undefined}>{feito.texto}</Aviso>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          {feito.ok && onAbrirPosToque && <button className="btn" onClick={onAbrirPosToque}>Ver o painel pós-toque</button>}
          <button className="btn quiet" onClick={onFechar}>Voltar</button>
        </div>
      </section>
    );
  }

  // ------------------------------------------------------------ 1) anexar e ler
  if (!leitura) {
    const lendo = !!progresso;
    return (
      <section className="sheet pad" data-testid="folha-anexar">
        <h2 className="h2" style={{ marginTop: 0 }}>Toque por foto ou PDF da folha</h2>
        <p className="sub" style={{ marginTop: 0 }}>Anexe a foto (ou o PDF) do rascunho do curral. O Claude lê as linhas, o sistema cruza com o cadastro e mostra tudo para você conferir. <b>Nada é gravado até você confirmar.</b></p>
        {scriptV19Faltando && <Aviso>A planilha ainda está com um script antigo. Para ler folha ela precisa do script 19 (arquivo Code_v19.gs) e da chave da API do Claude. Veja o passo a passo no LEIA-ME.</Aviso>}
        <div className="fld">
          <label htmlFor="fl-arq">Foto(s) ou PDF (até {MAX_ARQUIVO_MB} MB cada)</label>
          <input id="fl-arq" ref={entrada} type="file" accept="application/pdf,image/*" multiple disabled={lendo} onChange={(e) => setArquivos(Array.from(e.target.files || []))} data-testid="folha-arquivos" />
        </div>
        {arquivos.length > 0 && <p className="sub">{arquivos.length} arquivo(s): {arquivos.map((a) => a.name).join(', ')}</p>}
        <div className="grid2">
          <div className="fld"><label htmlFor="fl-data">Data do toque</label><input id="fl-data" type="date" value={cab.data} onChange={(e) => setCab({ ...cab, data: e.target.value })} disabled={lendo} /></div>
          <div className="fld"><label htmlFor="fl-vet">Veterinário</label><input id="fl-vet" value={cab.veterinario} onChange={(e) => setCab({ ...cab, veterinario: e.target.value })} disabled={lendo} /></div>
        </div>
        <p className="sub">Se a folha trouxer a data, ela vence a que você digitou aqui (e você confere na próxima tela). Cada página demora cerca de 30 a 60 segundos.</p>
        {erroLeitura && <Aviso>{erroLeitura}</Aviso>}
        {lendo && <Aviso tipo="info"><Loader2 size={16} className="spin" /> Lendo a folha: {progresso.feitas} de {progresso.total} página(s){progresso.nome ? ` (última: ${progresso.nome})` : ''}. Não feche esta tela.</Aviso>}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn" disabled={lendo || !arquivos.length || scriptV19Faltando} onClick={ler} data-testid="folha-ler"><FileUp size={18} /> Ler a folha</button>
          <button className="btn quiet" onClick={onFechar} disabled={lendo}>Voltar</button>
        </div>
      </section>
    );
  }

  // ------------------------------------------------------------ 2) conferência
  const R = mapa.resumo;
  const atencao = (L) => ['segurar', 'sem cadastro', 'ambigua'].includes(L.status) || (L.status === 'ignorada' && L.confirmar.length > 0) || (L.status === 'ok' && L.confirmar.some((c) => c.nivel === 'alta' || c.nivel === 'media'));
  const filtros = [['atencao', 'Atenção', mapa.linhas.filter(atencao).length], ['gravar', 'Vão gravar', R.ok], ['semmarca', 'Não passaram', R.semMarca], ['todas', 'Todas', R.linhas]];
  const visiveisFolha = mapa.linhas.filter((L) => (filtro === 'atencao' ? atencao(L) : filtro === 'gravar' ? L.status === 'ok' : filtro === 'semmarca' ? L.status === 'sem marca' : true));
  // v11.16: os animais acrescentados na mão ficam no topo, o último acrescentado primeiro (o resto segue a ordem da folha)
  const manual = (L) => !!(leitura.linhas[L.idx] && leitura.linhas[L.idx].n === '+');
  const visiveis = [...visiveisFolha.filter(manual).reverse(), ...visiveisFolha.filter((L) => !manual(L))];
  const semDataNaFolha = !info.dataNaFolha;
  const dataDiferente = info.dataNaFolha && info.dataNaFolha !== cab.data;

  return (
    <section data-testid="folha-conferir">
      <div className="sheet pad">
        <h2 className="h2" style={{ marginTop: 0 }}>Conferir a leitura<small>{info.nomes && info.nomes.length ? info.nomes.join(', ') : 'folha anexada'}</small></h2>
        <Kpis itens={[
          { rotulo: 'Linhas lidas', valor: R.linhas }, { rotulo: 'Vão gravar', valor: R.ok, sub: `${R.cheias} cheias · ${R.vazias} vazias` },
          { rotulo: 'Aguardando você', valor: R.segurar }, { rotulo: 'Sem cadastro', valor: R.semCadastro + R.ambiguas },
          { rotulo: 'Não passaram', valor: R.semMarca }, { rotulo: 'Fora desta folha', valor: foraDaFolha.length, sub: 'matrizes que não aparecem' },
        ]} />
        {(info.erros || []).map((e, i) => <Aviso key={i}>{e}</Aviso>)}
        {mapa.alertasLeitura.map((a, i) => <Aviso key={`a${i}`} tipo={a.nivel === 'alta' ? undefined : 'info'}><b>{a.assunto}</b>{a.detalhe ? `: ${a.detalhe}` : ''}</Aviso>)}
        {(leitura.anotacoes || []).length > 0 && <Aviso tipo="info"><b>Anotações do Claude na folha:</b> {leitura.anotacoes.join(' · ')}</Aviso>}
        <div className="grid2">
          <div className="fld"><label htmlFor="fc-data">Data do toque</label><input id="fc-data" type="date" value={cab.data} onChange={(e) => setCab({ ...cab, data: e.target.value })} /></div>
          <div className="fld"><label htmlFor="fc-vet">Veterinário</label><input id="fc-vet" value={cab.veterinario} onChange={(e) => setCab({ ...cab, veterinario: e.target.value })} /></div>
        </div>
        {dataDiferente && <Aviso>A folha diz {formatarDataBR(info.dataNaFolha)}, mas a data do toque está {formatarDataBR(cab.data)}. Confira qual é a certa: ela decide a previsão de parto de todas as cheias.</Aviso>}
        {semDataNaFolha && <Aviso tipo="info">A leitura não achou a data na folha. Está valendo {formatarDataBR(cab.data)}: confira.</Aviso>}
        <div className="pills">
          {filtros.map(([id, r, n]) => <button key={id} type="button" aria-pressed={filtro === id} onClick={() => setFiltro(id)}>{r} · {n}</button>)}
        </div>
      </div>

      <div className="sheet" style={{ marginTop: 10 }}>
        <div style={{ padding: 12 }}><button className="btn ghost sm" onClick={acrescentar}><Plus size={15} /> Acrescentar um animal que a leitura perdeu</button></div>
        {visiveis.length === 0 && <div className="empty">Nada nesta lista.</div>}
        {visiveis.map((L) => (
          <Linha key={L.idx} L={L} aberta={!!abertas[L.idx]} onAbrir={() => setAbertas((a) => ({ ...a, [L.idx]: !a[L.idx] }))}
            forcada={forcarSet.has(L.idx) || L.forcada} onForcar={(v) => setForcar((f) => (v ? [...new Set([...f, L.idx])] : f.filter((i) => i !== L.idx)))}
            leituraLinha={leitura.linhas[L.idx]} onMudar={(nova) => mudarLinha(L.idx, nova)} onRemover={() => removerLinha(L.idx)} />
        ))}
      </div>

      <div className="sheet pad" style={{ marginTop: 10, position: 'sticky', bottom: 70, zIndex: 5 }}>
        {confirmando ? (
          <>
            <Aviso tipo="info">Vou gravar o toque de <b>{formatarDataBR(cab.data)}</b>: <b>{R.ok}</b> avaliação(ões) ({R.cheias} cheias, {R.vazias} vazias). As cheias passam a ter status Cheia e a previsão de parto sai do toque. Lotes não mudam. {R.segurar} linha(s) ficam aguardando você e {R.semCadastro + R.ambiguas} sem cadastro.{modoTeste ? ' (modo teste: nada vai para a planilha)' : ''}</Aviso>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn" onClick={gravar} disabled={gravando} data-testid="folha-confirmar">{gravando ? <Loader2 size={18} className="spin" /> : <Save size={18} />} Sim, gravar o toque</button>
              <button className="btn quiet" onClick={() => setConfirmando(false)} disabled={gravando}>Voltar a conferir</button>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn" style={{ flex: '1 1 200px' }} onClick={() => setConfirmando(true)} disabled={!R.ok || !cab.data} data-testid="folha-gravar"><Save size={18} /> Gravar {R.ok} avaliação(ões)</button>
            <button className="btn quiet" onClick={descartar}>Descartar esta leitura</button>
          </div>
        )}
      </div>
    </section>
  );
}
