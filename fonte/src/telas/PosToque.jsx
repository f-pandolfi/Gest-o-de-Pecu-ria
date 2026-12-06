// v11.14: painel pós-toque. Lê o toque mais recente já gravado e mostra: o que fazer com cada categoria (lote de inseminação, indução,
// cheias com previsão de parto, quem não passou no curral) e o que precisa da sua decisão. As regras são ajustáveis pelo proprietário.
// Os lotes do rebanho NÃO mudam sozinhos: "lote de inseminação" e "indução" são grupos de trabalho calculados aqui.
import React, { useMemo, useState } from 'react';
import { FileDown, Download, Loader2, ClipboardList } from 'lucide-react';
import { formatarDataBR } from '../logica.js';
import { IndexTabs, Kpis, SecaoRelatorio, Aviso } from '../ui.jsx';
import { baixarPDF } from '../pdfloader.js';
import { lerRegras, regrasParaPlanilha, REGRAS_PADRAO, ROTULOS_REGRAS } from '../regrasToque.js';
import { tratamentoDoUltimoToque, RELATORIOS_POS_TOQUE } from '../tratamentoToque.js';
import { alertasAtivos } from '../alertasBrinco.js';

const br = (d) => (d ? formatarDataBR(d) : '—');

function Barras({ itens, vazio }) {
  const max = Math.max(1, ...itens.map((i) => i.n));
  if (!itens.length) return <div className="empty">{vazio}</div>;
  return (
    <div className="pt-barras" data-testid="pt-barras">
      {itens.map((i) => (
        <div className="pt-bar" key={i.rotulo}>
          <span className="r">{i.rotulo}</span>
          <span className="t"><span className="f" style={{ width: `${Math.max(3, Math.round((i.n / max) * 100))}%` }} /></span>
          <b>{i.n}</b>
        </div>
      ))}
    </div>
  );
}

function EditorRegras({ dados, onSalvarConfig, scriptV19Faltando }) {
  const atual = useMemo(() => lerRegras(dados.config), [dados.config]);
  const [r, setR] = useState(atual);
  const [msg, setMsg] = useState('');
  const set = (k, v) => { setMsg(''); setR((x) => ({ ...x, [k]: v })); };
  const campo = (k, rotulo, tipo, extra) => (
    <div className="fld" key={k}>
      <label htmlFor={`rg-${k}`}>{rotulo}</label>
      <input id={`rg-${k}`} type={tipo || 'text'} value={r[k]} onChange={(e) => set(k, tipo === 'number' ? e.target.value : e.target.value)} {...(extra || {})} />
    </div>
  );
  function salvar() {
    const lim = lerRegras(null, r); // valida e completa
    setR(lim);
    onSalvarConfig({ regrasToque: regrasParaPlanilha(lim) });
    setMsg(scriptV19Faltando ? 'Salvo na tela, mas a planilha precisa do script 19 para guardar estas regras.' : 'Regras salvas. Todos os relatórios já usam os valores novos.');
  }
  return (
    <section data-testid="pt-regras">
      <p className="sub" style={{ marginTop: 0 }}>Estas regras decidem quem entra no lote de inseminação e na indução. Mude aqui quando a fazenda mudar o manejo. Nenhuma regra muda lote de animal sozinha: elas só organizam as listas.</p>
      <div className="ed-grid">
        {campo('retiradaTouros', ROTULOS_REGRAS.retiradaTouros, 'date')}
        {campo('diasInducao', ROTULOS_REGRAS.diasInducao, 'number', { inputMode: 'numeric' })}
        {campo('diasMinPosParto', ROTULOS_REGRAS.diasMinPosParto, 'number', { inputMode: 'numeric' })}
        {campo('diasPorMes', ROTULOS_REGRAS.diasPorMes, 'number', { inputMode: 'numeric' })}
      </div>
      <div className="fld"><label htmlFor="rg-palavrasApta">{ROTULOS_REGRAS.palavrasApta}</label><input id="rg-palavrasApta" value={r.palavrasApta} onChange={(e) => set('palavrasApta', e.target.value)} /></div>
      <div className="fld"><label htmlFor="rg-palavrasFraca">{ROTULOS_REGRAS.palavrasFraca}</label><input id="rg-palavrasFraca" value={r.palavrasFraca} onChange={(e) => set('palavrasFraca', e.target.value)} /></div>
      <div className="fld"><label htmlFor="rg-palavrasDescarte">{ROTULOS_REGRAS.palavrasDescarte}</label><input id="rg-palavrasDescarte" value={r.palavrasDescarte} onChange={(e) => set('palavrasDescarte', e.target.value)} /></div>
      <p className="sub">Separe as palavras por vírgula. Maiúscula e acento não importam.</p>
      {msg && <Aviso tipo="ok">{msg}</Aviso>}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="btn" onClick={salvar} data-testid="pt-salvar-regras">Salvar regras</button>
        <button className="btn quiet" onClick={() => { setR({ ...REGRAS_PADRAO }); setMsg(''); }}>Voltar aos valores padrão</button>
      </div>
    </section>
  );
}

export default function PosToque({ dados, hoje, ownerMode, onSalvarConfig, onExcelRelatorio, onAbrirToque, onMontarProtocolo, scriptV19Faltando }) {
  const [aba, setAba] = useState('painel');
  const [gerando, setGerando] = useState('');
  const [erroPdf, setErroPdf] = useState('');
  const regras = useMemo(() => lerRegras(dados.config), [dados.config]);
  const tr = useMemo(() => tratamentoDoUltimoToque(dados, hoje, regras), [dados, hoje, regras]);
  const rels = useMemo(() => (tr.temToque ? Object.fromEntries(RELATORIOS_POS_TOQUE.map((d) => [d.id, d.fn(tr, dados, hoje)])) : {}), [tr, dados, hoje]);

  if (!tr.temToque) {
    return (
      <section className="sheet pad" data-testid="pt-vazio">
        <h2 className="h2" style={{ marginTop: 0 }}>Pós-toque</h2>
        <p className="sub">Ainda não há toque lançado. Faça o toque (ou anexe a foto/PDF da folha) e este painel mostra o que fazer com cada categoria.</p>
        {onAbrirToque && <button className="btn" onClick={onAbrirToque}>Ir para o Toque</button>}
      </section>
    );
  }

  const k = tr.kpis; const G = tr.grupos;
  const insem = G.inseminacao;
  const faixa = (a, b) => insem.filter((l) => l.diasParaApta >= a && l.diasParaApta <= b).length;
  const prontasAgora = faixa(0, 0);
  const faixas = [{ rotulo: 'Aptas agora', n: prontasAgora }, { rotulo: 'Em até 15 dias', n: faixa(1, 15) }, { rotulo: 'De 16 a 30 dias', n: faixa(16, 30) }, { rotulo: 'Mais de 30 dias', n: insem.filter((l) => l.diasParaApta > 30).length }].filter((x) => x.n > 0);
  const altas = tr.alertas.filter((a) => a.nivel === 'alta');
  const pendDecisao = k.segurados + (tr.semCadastro || []).length;
  const idsVaziasAptas = [...new Set([...insem.filter((l) => l.origem === 'Novilha apta'), ...G.vaziaExposta].map((l) => l.m.id))];
  const alertasBr = alertasAtivos(dados.config);

  const abas = [{ id: 'painel', label: 'Painel' }, ...RELATORIOS_POS_TOQUE.map((d) => ({ id: d.id, label: d.curto })), ...(ownerMode ? [{ id: 'regras', label: 'Regras' }] : [])];
  const def = RELATORIOS_POS_TOQUE.find((d) => d.id === aba);
  const rel = def ? rels[def.id] : null;

  async function pdf(id) {
    const r = rels[id]; if (!r || gerando) return;
    setGerando(id); setErroPdf('');
    try { await baixarPDF({ ...r, subtitulo: r.subtitulo || `Toque de ${br(tr.data)} · gerado em ${br(hoje)}` }, { paisagem: true }); } catch (e) { console.error(e); setErroPdf('Não consegui gerar o PDF agora. Abra o app uma vez com internet e tente de novo.'); }
    setGerando('');
  }
  const botoesRel = (id) => (
    <div className="pd-pdf noprint">
      <button className="btn sm" onClick={() => pdf(id)} disabled={!!gerando} data-testid={`pt-pdf-${id}`}>{gerando === id ? <Loader2 size={15} className="spin" /> : <FileDown size={15} />} PDF</button>
      {ownerMode && onExcelRelatorio && <button className="btn ghost sm" onClick={() => onExcelRelatorio(rels[id])}><Download size={15} /> Excel</button>}
    </div>
  );

  return (
    <div data-testid="pos-toque">
      <IndexTabs tabs={abas} value={aba} onChange={setAba} rotulo="Pós-toque" />
      {erroPdf && <p className="late" role="alert">{erroPdf}</p>}
      <div className="sheet pad">
        {aba === 'painel' && (
          <>
            <h2 className="h2" style={{ marginTop: 0 }}>Toque de {br(tr.data)}<small>{k.avaliadas} avaliadas de {k.elegiveis} elegíveis</small></h2>
            <Kpis itens={[
              { rotulo: 'Cheias', valor: k.cheias, sub: k.taxaPrenhez === null ? '' : `${k.taxaPrenhez}% das avaliadas` },
              { rotulo: 'Vazias', valor: k.vazias },
              { rotulo: 'Lote de inseminação', valor: k.inseminacao, sub: `${k.aptasAgora} aptas agora` },
              { rotulo: 'Novilhas para induzir', valor: k.inducao, sub: `janela até ${br(k.janelaInducaoAte)}` },
              { rotulo: 'Não passaram', valor: k.ausentes },
              { rotulo: 'Precisam da sua decisão', valor: pendDecisao + altas.length },
            ]} />
            {pendDecisao + altas.length > 0 && (
              <Aviso>
                <b>{pendDecisao + altas.length} ponto(s) esperam você.</b> {k.segurados > 0 && `${k.segurados} linha(s) da folha ficaram sem gravar (descarte, dias rasurados ou prenhez que não bate com o parto). `}
                {(tr.semCadastro || []).length > 0 && `${tr.semCadastro.length} animal(is) da folha sem cadastro. `}
                {altas.length > 0 && `${altas.length} alerta(s) para corrigir. `}
                <button className="link" onClick={() => setAba('tq-atencao')}>Abrir pontos de atenção</button>
              </Aviso>
            )}

            <h2 className="h2">Partos previstos por mês<small>{G.cheia.length} cheias</small></h2>
            <Barras itens={tr.porMes.map((x) => ({ rotulo: x.rotulo, n: x.n }))} vazio="Sem cheias com previsão calculada." />
            {G.cheia.some((l) => !l.previsao) && <p className="sub">{G.cheia.filter((l) => !l.previsao).length} cheia(s) sem data calculada (dias de prenhez ausentes ou fora do limite).</p>}

            <h2 className="h2">Lote de inseminação<small>{insem.length} animais</small></h2>
            <p className="sub" style={{ marginTop: 0 }}>{k.novilhasAptas} novilha(s) apta(s) + {k.paridasAposRetirada} vaca(s) parida(s) depois de {br(regras.retiradaTouros)} (apta = parida há {regras.diasMinPosParto} dias ou mais).</p>
            <Barras itens={faixas} vazio="Nenhum animal no lote de inseminação ainda." />
            {onMontarProtocolo && idsVaziasAptas.length > 0 && (
              <div className="noprint" style={{ marginTop: 8 }}>
                <button className="btn sm" onClick={() => onMontarProtocolo(idsVaziasAptas)} data-testid="pt-montar-protocolo"><ClipboardList size={15} /> Montar protocolo (implante + IATF) com as vazias aptas ({idsVaziasAptas.length})</button>
                <p className="sub" style={{ marginBottom: 0 }}>{k.novilhasAptas} novilha(s) apta(s) + {k.vaziaExposta} vaca(s) vazia(s) que já estavam com o touro. A lista pode ser ajustada na tela do protocolo.</p>
              </div>
            )}

            <h2 className="h2">Indução das novilhas fracas<small>{k.inducao} novilhas</small></h2>
            <p className="sub" style={{ marginTop: 0 }}>Janela de {regras.diasInducao} dias: de {br(tr.data)} até <b>{br(k.janelaInducaoAte)}</b>. Depois dela as novilhas induzidas entram no lote de inseminação junto com as vacas paridas. {G.inducao.filter((l) => l.peso === null).length > 0 && `${G.inducao.filter((l) => l.peso === null).length} sem peso registrado.`}</p>

            <h2 className="h2">Outras listas</h2>
            <div className="bar-sum" style={{ padding: 0, border: 'none' }}>
              <span className="mut">{k.naoApta} novilha(s) não apta(s) para reavaliar</span>
              <span className="soon">{k.vaziaExposta} vazia(s) que já estavam com touro</span>
              <span className="mut">{k.semAvaliacao} novilha(s) sem avaliação de aptidão</span>
              <span className="late">{k.descartes} descarte(s)</span>
            </div>

            {altas.length > 0 && (
              <>
                <h2 className="h2">Corrigir primeiro<small>{altas.length}</small></h2>
                <ul className="pt-lista">
                  {altas.slice(0, 8).map((a, i) => <li key={i}><b className="m">{a.brinco}</b> {a.assunto}{a.detalhe ? <span className="mut"> · {a.detalhe}</span> : null}</li>)}
                </ul>
                {altas.length > 8 && <button className="link" onClick={() => setAba('tq-atencao')}>Ver os outros {altas.length - 8}</button>}
              </>
            )}

            {alertasBr.length > 0 && (
              <>
                <h2 className="h2">Alertas por brinco<small>{alertasBr.length}</small></h2>
                <ul className="pt-lista" data-testid="pt-alertas-brinco">
                  {alertasBr.map((a) => <li key={a.id}><b className="m">{a.brinco}</b> {a.texto}{a.data ? <span className="mut"> · {br(a.data)}</span> : null}</li>)}
                </ul>
              </>
            )}

            <h2 className="h2">Relatórios deste toque</h2>
            <div className="pd-pdf">
              {RELATORIOS_POS_TOQUE.map((d) => <button key={d.id} className="btn ghost sm" onClick={() => setAba(d.id)}>{d.titulo}</button>)}
            </div>
          </>
        )}

        {def && rel && (
          <>
            <h2 className="h2" style={{ marginTop: 0 }}>{rel.titulo}</h2>
            {rel.subtitulo && <p className="sub">{rel.subtitulo}</p>}
            {botoesRel(def.id)}
            <Kpis itens={rel.resumo.map((x) => ({ rotulo: x.rotulo, valor: x.valor }))} />
            {rel.secoes.map((s) => <SecaoRelatorio key={s.titulo} secao={s} />)}
          </>
        )}

        {aba === 'regras' && ownerMode && <EditorRegras dados={dados} onSalvarConfig={onSalvarConfig} scriptV19Faltando={scriptV19Faltando} />}
      </div>
    </div>
  );
}
