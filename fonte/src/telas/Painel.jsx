// Tela "Painel". v11.12: o funcionário também vê (só leitura, SEM dinheiro); o dono vê a mais o dinheiro do ano,
// o Excel completo e a sincronização da planilha. Os números vêm de painel.js (mesmos do PDF do painel).
import React, { useMemo, useState } from 'react';
import { Download, RefreshCw, FileDown, Loader2, CheckCircle2 } from 'lucide-react';
import { mesCurto, formatarDataBR } from '../logica.js';
import { Kpis, Lead, Aviso } from '../ui.jsx';
import { descreverEvento, fmtBRL, fmtKg } from '../util.js';
import { resumoPainel, relatorioPainel } from '../painel.js';
import { baixarPDF } from '../pdfloader.js';
import { useFicha } from './Ficha.jsx';

const COR = { late: 'var(--late)', amber: 'var(--amber)' };

export default function Painel({ anoSel, dados, ano, hoje, go, ownerMode, onExcel, onSync, onRecarregar, modoTeste, sincronizando }) {
  const { abrir } = useFicha();
  const [confirmar, setConfirmar] = useState(false);
  const [gerando, setGerando] = useState(false);
  const [erroPdf, setErroPdf] = useState('');
  const r = useMemo(() => resumoPainel(dados, ano, hoje), [dados, ano, hoje]);
  const { k, rebanho: b, agenda: a, crias: c, rot } = r;

  const maxMes = Math.max(1, ...r.nascPorMes.map(([, n]) => n));
  const maxPrev = Math.max(1, ...a.porMes.map(([, n]) => n));
  const recentes = useMemo(
    () => [...dados.eventos].sort((x, y) => (y.createdAt || '').localeCompare(x.createdAt || '')).slice(0, 8),
    [dados.eventos],
  );
  const ativos = k.cheias + k.vazias;
  const pc = (n) => (ativos ? (n / ativos) * 100 : 0);

  async function pdf() {
    setGerando(true); setErroPdf('');
    try { await baixarPDF(relatorioPainel(r, { dono: !!ownerMode })); } catch (e) { console.error(e); setErroPdf('Não consegui gerar o PDF agora. Tente de novo.'); }
    setGerando(false);
  }

  return (
    <div className="wrap" data-testid="painel">
      <div className="head">
        <div><small>{ownerMode ? 'Proprietário' : 'Funcionário · só leitura'} · {rot}</small><h1>Painel</h1></div>
        <div className="acts noprint">
          {anoSel}
          <button className="btn ghost sm" onClick={pdf} disabled={gerando} data-testid="painel-pdf">{gerando ? <Loader2 size={16} className="spin" /> : <FileDown size={16} />} PDF do painel</button>
          {ownerMode && <button className="btn ghost sm" onClick={onExcel}><Download size={16} /> Excel de {rot}</button>}
        </div>
      </div>
      {erroPdf && <Aviso tipo="warn">{erroPdf}</Aviso>}

      <div className="panel" data-testid="painel-atencao" style={{ marginTop: 4 }}>
        <h3 style={{ marginTop: 0 }}>Atenção hoje</h3>
        {r.pendencias.length === 0 ? (
          <p className="sub" style={{ display: 'flex', gap: 8, alignItems: 'center', margin: 0 }}><CheckCircle2 size={18} style={{ color: 'var(--green)' }} /> Nada pendente. Tudo em ordem.</p>
        ) : (
          r.pendencias.map((p) => <Lead key={p.id} rotulo={p.rotulo} valor={p.valor} onClick={p.destino ? () => go(p.destino) : undefined} cor={COR[p.cor]} />)
        )}
      </div>

      <h2 className="h2" style={{ marginTop: 4 }}>Rebanho hoje<small>{formatarDataBR(hoje)}</small></h2>
      <div data-testid="painel-composicao">
        <Kpis itens={[
          { rotulo: 'Animais na fazenda', valor: b.total, sub: b.comPeso ? `${fmtKg(b.kg)} anotados em ${b.comPeso} animais` : 'nenhum peso anotado' },
          { rotulo: 'Vacas', valor: b.vacas, sub: `${b.vacasCheias} cheias · ${b.vacasVazias} vazias` },
          { rotulo: 'Novilhas', valor: b.novilhas },
          { rotulo: 'Bezerros(as)', valor: b.bezerros, sub: `${b.bezM} machos · ${b.bezF} fêmeas` },
          { rotulo: 'Bois', valor: b.bois },
          { rotulo: 'Touros / sêmen', valor: b.touros },
        ]} />
      </div>
      <h2 className="h2">Matrizes<small>{k.total} no plantel</small></h2>
      <Kpis itens={[
        { rotulo: 'Cheias', valor: k.cheias, cor: 'var(--green)', sub: `${pc(k.cheias).toFixed(0)}% das ativas` },
        { rotulo: 'Vazias', valor: k.vazias, cor: 'var(--amber)', sub: `${pc(k.vazias).toFixed(0)}% das ativas` },
        { rotulo: 'Descarte', valor: k.descartes, cor: 'var(--late)' },
        { rotulo: 'Novilhas em recria', valor: k.emRecria },
      ]} />
      <div className="panel" style={{ marginTop: 12 }}>
        <div className="sbar" role="img" aria-label={`${k.cheias} cheias, ${k.vazias} vazias, ${k.descartes} em descarte`}>
          <i style={{ width: `${k.total ? (k.cheias / k.total) * 100 : 0}%`, background: 'var(--green)' }} />
          <i style={{ width: `${k.total ? (k.vazias / k.total) * 100 : 0}%`, background: 'var(--amber)' }} />
          <i style={{ width: `${k.total ? (k.descartes / k.total) * 100 : 0}%`, background: 'var(--late)' }} />
        </div>
        <div className="legend">
          <span style={{ '--c': 'var(--green)' }}>Cheias</span>
          <span style={{ '--c': 'var(--amber)' }}>Vazias</span>
          <span style={{ '--c': 'var(--late)' }}>Descarte</span>
        </div>
      </div>

      <h2 className="h2">Agenda de partos<small>{a.cheias} cheias</small></h2>
      <div className="cols2" data-testid="painel-agenda">
        <div className="panel">
          <h3>Próximos partos</h3>
          {a.proximos.length === 0 ? <p className="sub">Nenhuma cheia com previsão daqui para frente.</p> : (
            <div className="sheet" style={{ marginBottom: 8 }}>
              {a.proximos.map((p) => (
                <button key={p.id} className="led-r" style={{ '--cols': 'auto 1fr auto', minHeight: 44, width: '100%', textAlign: 'left', background: 'none', border: 0, color: 'inherit', font: 'inherit', cursor: 'pointer' }} onClick={() => abrir(`m:${p.id}`)} data-testid={`proximo-parto-${p.brinco}`} aria-label={`Abrir a ficha da vaca ${p.brinco}`}>
                  <b className="m">{p.brinco}</b>
                  <span className="m mut">{formatarDataBR(p.previsao)}</span>
                  <span className="m" style={{ color: p.dias <= 7 ? 'var(--amber)' : undefined }}>{p.dias === 0 ? 'hoje' : p.dias === 1 ? 'amanhã' : `em ${p.dias} dias`}</span>
                </button>
              ))}
            </div>
          )}
          <Lead rotulo="Nos próximos 7 dias" valor={a.em7} onClick={() => go('parto')} />
          <Lead rotulo="Nos próximos 30 dias" valor={a.em30} onClick={() => go('parto')} />
        </div>
        <div className="panel">
          <h3>Partos previstos por mês</h3>
          <div className="mbars" role="img" aria-label="Partos previstos por mês">
            {a.porMes.map(([mes, n]) => (
              <div className="c" key={mes}>
                <b>{n}</b>
                <i style={{ height: `${(n / maxPrev) * 100}%`, background: 'var(--green)' }} />
                <span>{mesCurto(mes)}</span>
              </div>
            ))}
          </div>
          {a.depois > 0 && <Lead rotulo="Depois desses meses" valor={a.depois} />}
        </div>
      </div>

      <h2 className="h2">Crias e novilhas<small>hoje</small></h2>
      <Kpis itens={[
        { rotulo: 'Bezerros(as) na fazenda', valor: c.ativas, sub: `${c.machos} machos · ${c.femeas} fêmeas` },
        { rotulo: c.cfgMachos.metaPesoMacho ? `Machos com ${c.cfgMachos.metaPesoMacho} kg ou mais` : 'Machos no peso alvo', valor: c.cfgMachos.metaPesoMacho ? c.prontos : '—', cor: c.prontos ? 'var(--green)' : undefined, sub: c.cfgMachos.metaQtdMacho ? `meta ${c.cfgMachos.metaQtdMacho}` : (ownerMode ? 'defina a meta em Crias' : '') },
        { rotulo: `Novilhas aptas (${c.novilhasTotal ? 'de ' + c.novilhasTotal : 'nenhuma no lote'})`, valor: c.novilhasAptas, cor: c.novilhasAptas ? 'var(--green)' : undefined },
        { rotulo: 'Sem pesagem', valor: c.semPeso, cor: c.semPeso ? 'var(--amber)' : undefined, sub: 'bezerros(as) na fazenda' },
      ]} />

      <h2 className="h2">Movimento de {rot}</h2>
      <Kpis itens={[
        { rotulo: 'Nascimentos', valor: k.nascimentos + k.natimortos, sub: `${k.machos} machos · ${k.femeas} fêmeas` },
        { rotulo: 'IATF / coberturas', valor: k.iatfs },
        { rotulo: 'Toques', valor: k.diagnosticos, sub: k.diagnosticos ? `${k.taxaPrenhez.toFixed(0)}% prenhes` : 'nenhum no período' },
        { rotulo: 'Desmamas', valor: k.desmamas, sub: k.desmamas ? `peso médio ${k.pesoMedioDesmama.toFixed(0)} kg` : 'nenhuma no período' },
        { rotulo: 'Mortes', valor: k.mortes, cor: k.mortes ? 'var(--late)' : undefined, sub: k.mortes ? `${k.mortesCrias} crias · ${k.mortes - k.mortesCrias} outros` : 'nenhuma no período' },
      ]} />
      <div className="panel" style={{ marginTop: 16 }}>
        <h3>Nascimentos por mês</h3>
        {r.nascPorMes.length === 0 ? <p className="sub">Nenhum nascimento lançado em {rot}.</p> : (
          <div className="mbars" role="img" aria-label="Nascimentos por mês">
            {r.nascPorMes.map(([mes, n]) => (
              <div className="c" key={mes}>
                <b>{n}</b>
                <i style={{ height: `${(n / maxMes) * 100}%` }} />
                <span>{mesCurto(mes)}</span>
              </div>
            ))}
          </div>
        )}
        <Lead rotulo="Perda ao nascer (natimortos)" valor={`${k.taxaPerda.toFixed(0)}% · ${k.natimortos}`} cor={k.taxaPerda > 5 ? 'var(--late)' : undefined} />
      </div>

      {ownerMode && (
        <>
          <h2 className="h2" data-testid="painel-dinheiro">Dinheiro de {rot}</h2>
          <Kpis itens={[
            { rotulo: 'Vendas', valor: fmtBRL(k.receitaTotal), pequeno: true, sub: r.vendas.n ? `${r.vendas.n} animais${r.vendas.kg ? ` · ${fmtKg(r.vendas.kg)}` : ''}` : undefined },
            { rotulo: 'Preço médio por kg', valor: r.vendas.precoKg ? fmtBRL(r.vendas.precoKg) : '—', pequeno: true, sub: r.vendas.precoKg ? 'itens vendidos com peso' : 'sem venda por peso' },
            { rotulo: 'Custos', valor: fmtBRL(k.custoTotal), pequeno: true, sub: 'IATF, toque, insumo e frete' },
            { rotulo: 'Custo por bezerro', valor: fmtBRL(k.custoPorBezerro), pequeno: true, cor: 'var(--amber)' },
            { rotulo: 'Margem', valor: fmtBRL(k.margem), pequeno: true, cor: k.margem >= 0 ? 'var(--green)' : 'var(--late)' },
          ]} />
          {k.receitaTotal === 0 && k.custoTotal === 0 && <p className="sub" style={{ marginTop: 8 }}>Ainda não há vendas ou custos lançados em {rot}.</p>}
        </>
      )}

      <h2 className="h2">Atividade recente</h2>
      <div className="sheet">
        {recentes.length === 0 ? <div className="empty">Nada lançado ainda.</div> : recentes.map((e) => (
          <div className="led-r" key={e.id} style={{ '--cols': '1fr auto', minHeight: 48 }}>
            <span style={{ fontSize: 14.5 }}>{descreverEvento(e, dados, { semValores: !ownerMode })}</span>
            <span className="m mut">{formatarDataBR(e.data)}</span>
          </div>
        ))}
      </div>

      <details className="ferr noprint">
        <summary>Ferramentas avançadas</summary>
        <div className="in2">
          <button className="btn quiet sm" onClick={onRecarregar}><RefreshCw size={15} /> Recarregar dados da planilha</button>
          {ownerMode && <button className="btn quiet sm" onClick={() => setConfirmar(true)} disabled={sincronizando}><RefreshCw size={15} /> Sincronizar planilha agora</button>}
        </div>
        {ownerMode && confirmar && (
          <Aviso tipo="info">
            Isso regrava a planilha inteira com o que está na tela (nada se perde; atualiza fórmulas, formatação e a aba Resumo). {modoTeste ? 'No modo teste não faz nada de verdade.' : 'Pode levar alguns segundos.'}
            <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
              <button className="btn sm" onClick={async () => { setConfirmar(false); await onSync(); }}>Confirmar</button>
              <button className="btn quiet sm" onClick={() => setConfirmar(false)}>Cancelar</button>
            </div>
          </Aviso>
        )}
      </details>
    </div>
  );
}
