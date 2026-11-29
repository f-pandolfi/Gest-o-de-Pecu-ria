// v11.8: Sociedade (gado a meia), só o proprietário. O dono manda animais para um sócio (ex.: Edvan). Não há data final:
// a sociedade fecha quando for combinada a venda e o peso. Rendimento = peso final menos peso de saída, dividido em % (padrão 70% sócio, 30% fazenda).
// Fluxo: Nova sociedade > Incluir animais (colar a lista da folha) > Dar saída (voltou, vendido ou morto) > Encerrar.
import React, { useMemo, useState } from 'react';
import { Plus, FileDown, Loader2, Pencil, LogOut, Lock } from 'lucide-react';
import { Aviso, Modal } from '../ui.jsx';
import { baixarPDF } from '../pdfloader.js';
import { formatarDataBR } from '../logica.js';
import { indiceRebanho } from '../ficha.js';
import { analisarConferencia } from '../conferencia.js';
import { fmtBRL, fmtNum } from '../util.js';
import {
  listarSociedades, textoDivisao, candidatosPorBrinco, ligacaoAutomatica, motivoSemLigacao, lerListaAnimais,
  planoNovaSociedade, planoAdicionarAnimais, planoDarSaida, planoEncerrar, planoAtualizarItem, planoAtualizarSociedade,
  SITUACOES_ITEM, SIT_COM_SOCIO,
} from '../sociedade.js';

const br = (d) => (d ? formatarDataBR(d) : '—');
const kg = (n) => (n === null || n === undefined ? '—' : `${fmtNum(n, 1)} kg`);
const rs = (n) => (n === null || n === undefined ? '—' : fmtBRL(n));
const COR_SIT = { 'Com o sócio': 'var(--amber)', Voltou: 'var(--green)', Vendido: 'var(--blue, #6aa5d8)', Morto: 'var(--late)' };

function Msg({ r, onClose }) {
  if (!r) return null;
  return <Aviso tipo={r.ok ? 'ok' : undefined} onClose={onClose}>{r.msg}</Aviso>;
}

// -------------------------------------------------------------------------------------------------- Nova sociedade / editar
function FormSociedade({ s, hoje, onSalvar, onFechar }) {
  const [socio, setSocio] = useState(s ? s.socio : '');
  const [data, setData] = useState(s ? s.data : hoje);
  // As porcentagens variam de uma sociedade para outra: campos abertos, sem valor pronto. Digitar um preenche o outro (100 menos o digitado), mas os dois podem ser mexidos.
  const [perc, setPerc] = useState(s ? String(s.percSocio) : '');
  const [percFaz, setPercFaz] = useState(s ? String(s.percFazenda) : '');
  const [regra, setRegra] = useState(s ? s.regra : '');
  const [obs, setObs] = useState(s ? s.obs : '');
  const [dataFim, setDataFim] = useState(s ? s.dataFim : '');
  const [r, setR] = useState(null);
  const lerN = (v) => (String(v).trim() === '' ? NaN : Number(String(v).replace(',', '.')));
  const p = lerN(perc); const pf = lerN(percFaz);
  const okPerc = Number.isFinite(p) && p >= 0 && p <= 100;
  const soma100 = okPerc && Number.isFinite(pf) && Math.abs(p + pf - 100) < 0.005;
  const resto = (v) => { const n = lerN(v); return Number.isFinite(n) && n >= 0 && n <= 100 ? String(Math.round((100 - n) * 100) / 100).replace('.', ',') : ''; };
  function salvar() {
    if (!okPerc) { setR({ ok: false, msg: 'Digite a % do sócio (de 0 a 100).' }); return; }
    if (!soma100) { setR({ ok: false, msg: `As duas porcentagens precisam somar 100 (agora somam ${Number.isFinite(pf) ? Math.round((p + pf) * 100) / 100 : '?'}).` }); return; }
    const res = s
      ? onSalvar(planoAtualizarSociedade({ eventos: s._eventos }, s.id, { socio, data, percSocio: perc, regra, observacoes: obs, dataFim, status: dataFim ? 'Encerrada' : 'Em andamento' }), 'sociedade')
      : onSalvar(planoNovaSociedade({ socio, data, percSocio: perc, regra, observacoes: obs }), 'nova sociedade');
    setR(res);
    if (res.ok) onFechar(res);
  }
  return (
    <Modal titulo={s ? `Sociedade com ${s.socio}` : 'Nova sociedade (gado a meia)'} onClose={() => onFechar(null)}>
      <div className="fld"><label htmlFor="soc-socio">Sócio</label><input id="soc-socio" value={socio} onChange={(e) => setSocio(e.target.value)} placeholder="Ex.: Edvan" data-testid="soc-socio" /></div>
      <div className="fld"><label htmlFor="soc-data">Data de início (saída dos animais)</label><input id="soc-data" type="date" value={data} onChange={(e) => setData(e.target.value)} data-testid="soc-data" /></div>
      <div className="fld">
        <label htmlFor="soc-perc">% do rendimento: sócio</label>
        <input id="soc-perc" inputMode="decimal" value={perc} placeholder="Digite, ex.: 70" onChange={(e) => { setPerc(e.target.value); setPercFaz(resto(e.target.value)); }} data-testid="soc-perc" />
      </div>
      <div className="fld">
        <label htmlFor="soc-perc-faz">% do rendimento: fazenda</label>
        <input id="soc-perc-faz" inputMode="decimal" value={percFaz} placeholder="Digite, ex.: 30" onChange={(e) => { setPercFaz(e.target.value); setPerc(resto(e.target.value)); }} data-testid="soc-perc-faz" />
        <div className="hint">{soma100 ? `${p}% ${socio || 'sócio'} e ${pf}% fazenda sobre o rendimento (peso final menos peso de saída).` : 'Digite uma das duas e a outra se completa (a soma tem que dar 100). Cada sociedade tem a sua.'}</div>
      </div>
      {s && (
        <div className="fld">
          <label htmlFor="soc-fim">Data final</label><input id="soc-fim" type="date" value={dataFim} onChange={(e) => setDataFim(e.target.value)} data-testid="soc-fim" />
          <div className="hint">Deixe em branco enquanto não for combinada a venda e o peso.</div>
        </div>
      )}
      <div className="fld"><label htmlFor="soc-regra">Combinado (opcional)</label><textarea id="soc-regra" style={{ minHeight: 80 }} value={regra} onChange={(e) => setRegra(e.target.value)} placeholder="Em branco: o app escreve o padrão (rendimento = peso final menos saída; sem data final)." /></div>
      <div className="fld"><label htmlFor="soc-obs">Observações</label><textarea id="soc-obs" style={{ minHeight: 60 }} value={obs} onChange={(e) => setObs(e.target.value)} /></div>
      <Msg r={r} onClose={() => setR(null)} />
      <button className="btn wide" onClick={salvar} data-testid="soc-salvar">{s ? 'Salvar' : 'Criar sociedade'}</button>
    </Modal>
  );
}

// -------------------------------------------------------------------------------------------------- Incluir animais (colar a lista)
function IncluirAnimais({ s, ix, an, onGravar, onFechar }) {
  const [texto, setTexto] = useState('');
  const [linhas, setLinhas] = useState(null);
  const [r, setR] = useState(null);
  const rotCand = (c) => [c.rot, c.situacao, c.lote, c.nasc ? `nasc. ${br(c.nasc)}` : '', c.passou ? `passou no curral em ${br(c.passou)}` : ''].filter(Boolean).join(' · ');
  function conferir() {
    const l = lerListaAnimais(texto).map((x) => {
      const cands = candidatosPorBrinco(ix, x.brinco, an.vistos, an.inicio);
      const auto = ligacaoAutomatica(cands);
      return { ...x, cands, sel: auto ? cands.indexOf(auto) : -1, aviso: auto ? '' : motivoSemLigacao(cands) };
    });
    setLinhas(l); setR(null);
  }
  function incluir() {
    const ls = linhas.map((x) => ({ brinco: x.brinco, peso: x.peso, obs: x.obs, cand: x.sel >= 0 ? { criaId: x.cands[x.sel].criaId, matrizId: x.cands[x.sel].matrizId } : null }));
    const res = onGravar(planoAdicionarAnimais({ eventos: ix.dados.eventos }, s.id, ls), `sociedade: ${ls.length} animais`);
    setR(res);
    if (res.ok) onFechar(res);
  }
  const erros = linhas ? linhas.filter((x) => x.erro).length : 0;
  return (
    <Modal titulo={`Incluir animais · ${s.socio}`} onClose={() => onFechar(null)}>
      {!linhas ? (
        <>
          <div className="fld">
            <label htmlFor="soc-lista">Lista da folha: um animal por linha, brinco e peso de saída</label>
            <textarea id="soc-lista" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={'5022 - 162\n5002 - 194\n5018 - 155 - preta'} data-testid="soc-lista" />
            <div className="hint">Pode copiar do jeito que está no papel. Brinco com hífen (50-02) vale como 5002. O que vier depois do peso vira observação.</div>
          </div>
          <button className="btn wide" onClick={conferir} disabled={!texto.trim()} data-testid="soc-conferir">Conferir lista</button>
        </>
      ) : (
        <>
          <p className="sub" style={{ marginTop: 0 }}>
            {linhas.length} linha(s). Em cada animal, escolha com qual cadastro ligar. <b>Sem ligação</b> é para o animal que não está no sistema ou que tem o mesmo número de outro animal (o do cadastro fica como está).
          </p>
          {erros > 0 && <Aviso>{erros} linha(s) sem brinco ou peso válido. Volte e corrija a lista.</Aviso>}
          <div className="pd-tabela-box" style={{ maxHeight: 360 }}>
            <table className="pd-tabela" data-testid="soc-previa">
              <thead><tr><th className="nn">Nº</th><th>Brinco</th><th className="num">Saída</th><th>Ligar com</th><th>Obs.</th></tr></thead>
              <tbody>
                {linhas.map((x, i) => (
                  <tr key={i} style={{ cursor: 'default' }} data-testid={`soc-linha-${x.brinco}`}>
                    <td className="nn">{i + 1}</td><td><b>{x.brinco || '?'}</b></td>
                    <td className="num">{x.peso || '?'}</td>
                    <td>
                      <select value={x.sel} aria-label={`Ligar o ${x.brinco}`} onChange={(e) => setLinhas(linhas.map((y, j) => (j === i ? { ...y, sel: Number(e.target.value) } : y)))} style={{ maxWidth: 280 }}>
                        <option value={-1}>Sem ligação</option>
                        {x.cands.map((c, j) => <option key={c.k} value={j}>{rotCand(c)}</option>)}
                      </select>
                      {x.sel < 0 && x.aviso && <small className="mut" style={{ display: 'block' }}>{x.aviso}</small>}
                    </td>
                    <td>{x.obs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Msg r={r} onClose={() => setR(null)} />
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            <button className="btn quiet" onClick={() => setLinhas(null)}>Voltar</button>
            <button className="btn" style={{ flex: 1 }} onClick={incluir} disabled={erros > 0} data-testid="soc-incluir">Incluir {linhas.length} animal(is)</button>
          </div>
        </>
      )}
    </Modal>
  );
}

// -------------------------------------------------------------------------------------------------- Dar saída
function DarSaida({ s, ix, hoje, onGravar, onFechar }) {
  const [sit, setSit] = useState('Vendido');
  const [data, setData] = useState(hoje);
  const [comprador, setComprador] = useState('');
  const [vkg, setVkg] = useState('');
  const [texto, setTexto] = useState('');
  const [r, setR] = useState(null);
  const abertos = s.itens.filter((i) => i.situacao === SIT_COM_SOCIO);
  function gravar() {
    const linhas = lerListaAnimais(texto).map((x) => ({ brinco: x.brinco, pesoFinal: x.peso }));
    const res = onGravar(planoDarSaida(ix, s.id, { situacao: sit, data, comprador, valorKg: vkg, hoje }, linhas), `sociedade: saída (${sit})`);
    setR(res);
    if (res.ok) onFechar(res);
  }
  return (
    <Modal titulo={`Dar saída · ${s.socio}`} onClose={() => onFechar(null)}>
      <div className="fld">
        <label htmlFor="sd-sit">O que aconteceu</label>
        <select id="sd-sit" value={sit} onChange={(e) => setSit(e.target.value)} data-testid="saida-sit">
          <option value="Vendido">Vendido</option><option value="Voltou">Voltou para a fazenda</option><option value="Morto">Morreu</option>
        </select>
      </div>
      <div className="fld"><label htmlFor="sd-data">Data</label><input id="sd-data" type="date" value={data} onChange={(e) => setData(e.target.value)} data-testid="saida-data" /></div>
      {sit === 'Vendido' && (
        <>
          <div className="fld"><label htmlFor="sd-comp">Comprador</label><input id="sd-comp" value={comprador} onChange={(e) => setComprador(e.target.value)} data-testid="saida-comprador" /></div>
          <div className="fld"><label htmlFor="sd-vkg">Valor por kg (R$)</label><input id="sd-vkg" inputMode="decimal" value={vkg} onChange={(e) => setVkg(e.target.value)} placeholder="Ex.: 9,50" data-testid="saida-vkg" /></div>
        </>
      )}
      {sit === 'Voltou' && (
        <div className="fld"><label htmlFor="sd-vkg">Valor por kg do acerto (R$, opcional)</label><input id="sd-vkg" inputMode="decimal" value={vkg} onChange={(e) => setVkg(e.target.value)} placeholder="Para calcular em R$ a parte do sócio" data-testid="saida-vkg" /></div>
      )}
      <div className="fld">
        <label htmlFor="sd-lista">{sit === 'Morto' ? 'Brincos (peso é opcional)' : 'Brinco e peso final, um por linha'}</label>
        <textarea id="sd-lista" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={'5022 - 230\n5002 - 241'} data-testid="saida-lista" />
        <div className="hint">
          Ainda com o sócio: {abertos.length}.{' '}
          <button type="button" className="chip" style={{ display: 'inline-flex' }} onClick={() => setTexto(abertos.map((i) => `${i.brinco} - `).join('\n'))} data-testid="saida-todos">Colocar todos os brincos na lista</button>
        </div>
        {sit === 'Vendido' && <div className="hint">Vendido dá baixa no cadastro dos animais ligados. Os sem ligação só ficam registrados aqui.</div>}
      </div>
      <Msg r={r} onClose={() => setR(null)} />
      <button className="btn wide" onClick={gravar} disabled={!texto.trim()} data-testid="saida-gravar">Gravar saída</button>
    </Modal>
  );
}

// -------------------------------------------------------------------------------------------------- Corrigir um animal
function EditarItem({ item, ix, onGravar, onFechar }) {
  const [f, setF] = useState({
    brinco: item.brinco, pesoSaida: String(item.pesoSaida ?? ''), situacao: item.situacao, dataFim: item.dataFim, pesoFinal: item.pesoFinal === null ? '' : String(item.pesoFinal),
    comprador: item.comprador, valorKg: item.valorKg === null ? '' : String(item.valorKg), observacoes: item.obs,
  });
  const [r, setR] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  function salvar() {
    const campos = {};
    Object.keys(f).forEach((k) => {
      const antes = k === 'observacoes' ? item.obs : item[k] === null || item[k] === undefined ? '' : String(item[k]);
      if (String(f[k]) !== antes) campos[k] = f[k];
    });
    if (!Object.keys(campos).length) { onFechar(null); return; }
    if ('valorKg' in campos || 'pesoFinal' in campos) campos.valor = '';
    const res = onGravar(planoAtualizarItem({ eventos: ix.dados.eventos }, item.id, campos), `sociedade: animal ${item.brinco}`);
    setR(res);
    if (res.ok) onFechar(res);
  }
  return (
    <Modal titulo={`Animal ${item.brinco}`} onClose={() => onFechar(null)}>
      <div className="fld"><label htmlFor="ei-brinco">Brinco</label><input id="ei-brinco" value={f.brinco} onChange={set('brinco')} /></div>
      <div className="fld"><label htmlFor="ei-saida">Peso de saída (kg)</label><input id="ei-saida" inputMode="decimal" value={f.pesoSaida} onChange={set('pesoSaida')} data-testid="item-peso-saida" /></div>
      <div className="fld"><label htmlFor="ei-sit">Situação</label>
        <select id="ei-sit" value={f.situacao} onChange={set('situacao')}>{SITUACOES_ITEM.map((x) => <option key={x}>{x}</option>)}</select>
        <div className="hint">Para vender dando baixa no cadastro, use "Dar saída". Aqui você só corrige o registro da sociedade.</div>
      </div>
      <div className="fld"><label htmlFor="ei-fim">Data de saída da sociedade (volta, venda ou morte)</label><input id="ei-fim" type="date" value={f.dataFim} onChange={set('dataFim')} /></div>
      <div className="fld"><label htmlFor="ei-pf">Peso final (kg)</label><input id="ei-pf" inputMode="decimal" value={f.pesoFinal} onChange={set('pesoFinal')} data-testid="item-peso-final" /></div>
      <div className="fld"><label htmlFor="ei-comp">Comprador</label><input id="ei-comp" value={f.comprador} onChange={set('comprador')} /></div>
      <div className="fld"><label htmlFor="ei-vkg">Valor por kg (R$)</label><input id="ei-vkg" inputMode="decimal" value={f.valorKg} onChange={set('valorKg')} /></div>
      <div className="fld"><label htmlFor="ei-obs">Observações</label><textarea id="ei-obs" style={{ minHeight: 60 }} value={f.observacoes} onChange={set('observacoes')} /></div>
      <Msg r={r} onClose={() => setR(null)} />
      <button className="btn wide" onClick={salvar} data-testid="item-salvar">Salvar</button>
    </Modal>
  );
}

// -------------------------------------------------------------------------------------------------- Encerrar
function Encerrar({ s, ix, hoje, onGravar, onFechar }) {
  const [data, setData] = useState(hoje);
  const [r, setR] = useState(null);
  const abertos = s.totais.comSocio;
  function gravar() {
    const p = planoEncerrar({ eventos: ix.dados.eventos }, s.id, data);
    const res = onGravar(p, 'sociedade encerrada');
    setR(res);
    if (res.ok) onFechar(res);
  }
  return (
    <Modal titulo={`Encerrar a sociedade com ${s.socio}`} onClose={() => onFechar(null)}>
      <p className="sub" style={{ marginTop: 0 }}>Encerrar marca a data final e a situação "Encerrada". Os animais e os números continuam no relatório.</p>
      {abertos > 0 && <Aviso>Ainda há {abertos} animal(is) com o sócio. Dê saída neles antes (voltou, vendido ou morto), ou encerre assim mesmo.</Aviso>}
      <div className="fld"><label htmlFor="en-data">Data final</label><input id="en-data" type="date" value={data} onChange={(e) => setData(e.target.value)} data-testid="encerrar-data" /></div>
      <Msg r={r} onClose={() => setR(null)} />
      <button className="btn wide" onClick={gravar} data-testid="encerrar-gravar">Encerrar sociedade</button>
    </Modal>
  );
}

// -------------------------------------------------------------------------------------------------- Tela
export default function Sociedade({ dados, hoje, ownerMode, scriptAntigo, onGravar }) {
  const ix = useMemo(() => indiceRebanho(dados, hoje), [dados, hoje]);
  const socs = useMemo(() => listarSociedades(dados), [dados]);
  const [selId, setSelId] = useState(null);
  const [modal, setModal] = useState(null); // { tipo: 'nova' | 'editar' | 'animais' | 'saida' | 'item' | 'encerrar', item? }
  const [msg, setMsg] = useState(null);
  const [gerando, setGerando] = useState(false);
  const an = useMemo(() => (modal && modal.tipo === 'animais' ? analisarConferencia(ix) : null), [modal, ix]);
  const s = socs.find((x) => x.id === selId) || socs[0] || null;
  const matPorId = useMemo(() => new Map(dados.matrizes.map((m) => [m.id, m])), [dados.matrizes]);

  if (!ownerMode) {
    return <div className="wrap"><div className="head"><div><small>Só o proprietário</small><h1>Sociedade</h1></div></div><p className="sub"><Lock size={14} /> Entre como proprietário para ver e lançar as sociedades.</p></div>;
  }

  const ligacao = (i) => {
    if (i.matrizId) { const m = matPorId.get(i.matrizId); return m ? `${m.categoria || 'Matriz'}${m.lote ? ` · ${m.lote}` : ''}` : 'cadastro'; }
    if (i.criaId) { const c = ix.criaPorId.get(i.criaId); return c ? (c.situacao === 'confirmar' ? 'cria a confirmar' : `cria · ${c.situacao}`) : 'cria'; }
    return 'sem ligação';
  };
  const gravar = (plano, rotulo) => {
    const res = onGravar(plano, rotulo);
    setMsg(res);
    return res;
  };
  const fechar = (res) => { setModal(null); if (res && res.ok) setMsg(res); };
  const T = s ? s.totais : null;

  async function pdf() {
    setGerando(true);
    try {
      await baixarPDF({
        titulo: `Sociedade com ${s.socio}`,
        subtitulo: `Início em ${br(s.data)} · ${textoDivisao(s)} · ${s.dataFim ? `encerrada em ${br(s.dataFim)}` : 'sem data final (fecha quando combinar a venda e o peso)'} · gerado em ${br(hoje)}`,
        resumo: [
          { rotulo: 'Animais', valor: `${T.qtd} (${T.comSocio} com o sócio, ${T.porSituacao.Voltou} voltaram, ${T.vendidos} vendidos, ${T.porSituacao.Morto} mortos)` },
          { rotulo: 'Peso de saída', valor: kg(T.pesoSaida) },
          { rotulo: 'Peso final (dos que têm)', valor: kg(T.pesoFinal) },
          { rotulo: 'Rendimento (final menos saída)', valor: `${kg(T.ganho)} (${fmtNum(T.ganhoArrobas, 1)} @)` },
          { rotulo: `Parte do ${s.socio} (${fmtNum(s.percSocio, 1)}%)`, valor: kg(T.socioKg) },
          { rotulo: `Parte da fazenda (${fmtNum(s.percFazenda, 1)}%)`, valor: kg(T.fazendaKg) },
          { rotulo: 'Vendido', valor: rs(T.valorVendido) },
          { rotulo: `Parte do ${s.socio} na venda`, valor: rs(T.socioValor) },
        ],
        secoes: [{
          titulo: 'Animais',
          colunas: [{ k: 'brinco', label: 'Brinco' }, { k: 'lig', label: 'No sistema' }, { k: 'saida', label: 'Saída (kg)', align: 'right' }, { k: 'sit', label: 'Situação' }, { k: 'final', label: 'Final (kg)', align: 'right' }, { k: 'ganho', label: 'Rendimento (kg)', align: 'right' }, { k: 'socio', label: `${s.socio} (kg)`, align: 'right' }, { k: 'faz', label: 'Fazenda (kg)', align: 'right' }, { k: 'val', label: 'Venda (R$)', align: 'right' }, { k: 'obs', label: 'Obs.' }],
          linhas: s.itens.map((i) => ({ brinco: i.brinco, lig: ligacao(i), saida: i.pesoSaida, sit: i.situacao === 'Vendido' ? `Vendido ${br(i.dataFim)}` : i.situacao === 'Voltou' ? `Voltou ${br(i.dataFim)}` : i.situacao, final: i.pesoFinal, ganho: i.ganho, socio: i.socioKg, faz: i.fazendaKg, val: i.valor !== null ? fmtNum(i.valor, 2) : '', obs: [i.comprador, i.obs].filter(Boolean).join(' · ') })),
        }],
      }, { paisagem: true, arquivo: `sociedade-${String(s.socio).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${hoje}.pdf` });
    } finally { setGerando(false); }
  }

  return (
    <div className="wrap" data-testid="sociedade">
      <div className="head">
        <div><small>Gado a meia</small><h1>Sociedade</h1></div>
        <div className="acts"><button className="btn sm" onClick={() => setModal({ tipo: 'nova' })} data-testid="soc-nova"><Plus size={16} /> Nova sociedade</button></div>
      </div>
      {scriptAntigo && <Aviso>Para gravar sociedades a planilha precisa do script 16. Implante a versão nova do script (fonte/Code_v16.gs). Enquanto isso o app não deixa lançar (para não parecer gravado).</Aviso>}
      <Msg r={msg} onClose={() => setMsg(null)} />

      {!s && <p className="sub" data-testid="soc-vazio">Nenhuma sociedade ainda. Toque em "Nova sociedade" para registrar os animais que estão com um sócio (sócio, data de início, % de cada um e a lista com o peso de saída).</p>}

      {socs.length > 1 && <div className="fx-chips">{socs.map((x) => <button key={x.id} className={`fx-cp${s && s.id === x.id ? ' on' : ''}`} onClick={() => setSelId(x.id)}>{x.socio} · {br(x.data)}</button>)}</div>}

      {s && (
        <>
          <section className="fx-card" style={{ marginBottom: 12 }} data-testid="soc-cabecalho">
            <h3>{s.socio}<span>{s.status}</span></h3>
            <dl className="fx-dl">
              <dt>Início</dt><dd data-testid="soc-inicio">{br(s.data)}</dd>
              <dt>Data final</dt><dd>{s.dataFim ? br(s.dataFim) : 'sem data final: fecha quando combinar a venda e o peso'}</dd>
              <dt>Divisão do rendimento</dt><dd data-testid="soc-divisao">{textoDivisao(s)}</dd>
              <dt>Regra</dt><dd>{s.regra || '—'}</dd>
              {s.obs && <><dt>Observações</dt><dd>{s.obs}</dd></>}
            </dl>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              <button className="btn sm" onClick={() => setModal({ tipo: 'animais' })} data-testid="soc-add"><Plus size={16} /> Incluir animais</button>
              <button className="btn sm quiet" onClick={() => setModal({ tipo: 'saida' })} disabled={!T.comSocio} data-testid="soc-saida"><LogOut size={16} /> Dar saída</button>
              <button className="btn sm quiet" onClick={() => setModal({ tipo: 'editar' })} data-testid="soc-editar"><Pencil size={16} /> Editar</button>
              {s.status !== 'Encerrada' && <button className="btn sm quiet" onClick={() => setModal({ tipo: 'encerrar' })} data-testid="soc-encerrar">Encerrar</button>}
              <button className="btn sm quiet" onClick={pdf} disabled={gerando || !T.qtd} data-testid="soc-pdf">{gerando ? <Loader2 size={16} className="spin" /> : <FileDown size={16} />} PDF</button>
            </div>
          </section>

          <div className="fx-resumo" data-testid="soc-kpis">
            <div className="fx-kpi"><small>Animais</small><b data-testid="soc-qtd">{T.qtd}</b><i>{T.ligados} ligados ao cadastro · {T.semLigacao} sem ligação</i></div>
            <div className="fx-kpi"><small>Com o sócio</small><b style={{ color: 'var(--amber)' }} data-testid="soc-com">{T.comSocio}</b><i>{T.porSituacao.Voltou} voltaram · {T.vendidos} vendidos{T.porSituacao.Morto ? ` · ${T.porSituacao.Morto} mortos` : ''}</i></div>
            <div className="fx-kpi"><small>Peso de saída</small><b data-testid="soc-peso-saida">{kg(T.pesoSaida)}</b><i>{fmtNum(T.pesoSaida / 15, 1)} @</i></div>
            <div className="fx-kpi"><small>Rendimento</small><b data-testid="soc-rend">{T.comPesoFinal ? kg(T.ganho) : '—'}</b><i>{T.comPesoFinal ? `${fmtNum(T.ganhoArrobas, 1)} @ em ${T.comPesoFinal} animal(is)` : 'ainda sem peso final'}</i></div>
            <div className="fx-kpi"><small>Parte do {s.socio} ({fmtNum(s.percSocio, 1)}%)</small><b data-testid="soc-parte-socio">{T.comPesoFinal ? kg(T.socioKg) : '—'}</b>{T.vendidos ? <i>{rs(T.socioValor)}</i> : null}</div>
            <div className="fx-kpi"><small>Parte da fazenda ({fmtNum(s.percFazenda, 1)}%)</small><b data-testid="soc-parte-fazenda">{T.comPesoFinal ? kg(T.fazendaKg) : '—'}</b>{T.vendidos ? <i>{rs(T.fazendaValor)}</i> : null}</div>
            {T.vendidos > 0 && <div className="fx-kpi"><small>Vendido</small><b data-testid="soc-vendido">{rs(T.valorVendido)}</b><i>{T.vendidos} animal(is)</i></div>}
          </div>

          <div className="pd-tabela-box" style={{ maxHeight: 'none', marginTop: 12 }}>
            <table className="pd-tabela" data-testid="soc-tabela">
              <thead><tr><th className="nn">Nº</th><th>Brinco</th><th>No sistema</th><th className="num">Saída</th><th>Situação</th><th className="num">Final</th><th className="num">Rendimento</th><th className="num">{s.socio}</th><th className="num">Fazenda</th><th className="num">Venda</th><th>Obs.</th></tr></thead>
              <tbody>
                {s.itens.map((i, n) => (
                  <tr key={i.id} onClick={() => setModal({ tipo: 'item', item: i })} data-testid={`soc-item-${i.brinco}`}>
                    <td className="nn">{n + 1}</td><td><b>{i.brinco}</b></td>
                    <td><small>{ligacao(i)}</small></td>
                    <td className="num">{i.pesoSaida !== null ? fmtNum(i.pesoSaida, 1) : '—'}</td>
                    <td><span style={{ color: COR_SIT[i.situacao] }}>{i.situacao}</span>{i.dataFim ? <small> {br(i.dataFim)}</small> : null}</td>
                    <td className="num">{i.pesoFinal !== null ? fmtNum(i.pesoFinal, 1) : ''}</td>
                    <td className="num" style={{ color: i.perdeu ? 'var(--late)' : undefined }}>{i.ganho !== null ? fmtNum(i.ganho, 1) : ''}</td>
                    <td className="num">{i.socioKg !== null ? fmtNum(i.socioKg, 1) : ''}</td>
                    <td className="num">{i.fazendaKg !== null ? fmtNum(i.fazendaKg, 1) : ''}</td>
                    <td className="num">{i.valor !== null && i.situacao === 'Vendido' ? fmtNum(i.valor, 2) : ''}</td>
                    <td><small>{[i.comprador, i.obs].filter(Boolean).join(' · ')}</small></td>
                  </tr>
                ))}
                {!s.itens.length && <tr style={{ cursor: 'default' }}><td colSpan={11}>Nenhum animal ainda. Toque em "Incluir animais" e cole a lista da folha.</td></tr>}
              </tbody>
            </table>
          </div>
          <details className="pd-defs">
            <summary>Como a sociedade conta</summary>
            <ul>
              <li><b>Rendimento</b> de cada animal: peso final menos peso de saída. O total soma só os animais que já têm peso final.</li>
              <li><b>Divisão</b>: {textoDivisao(s)} do rendimento (em kg e em @). Em R$ usa o valor por kg da venda (ou do acerto, quando o animal volta).</li>
              <li><b>Com o sócio</b> não está na fazenda: sai da conta do Inventário e não aparece em "não passaram". Quando volta, entra de novo.</li>
              <li><b>Vendido</b> dá baixa no cadastro dos animais ligados. Animal sem ligação (não está no sistema ou o número é de outro animal) só fica registrado aqui.</li>
              <li>Não há data final: a sociedade fecha quando for combinada a venda e o peso.</li>
            </ul>
          </details>
        </>
      )}

      {modal && modal.tipo === 'nova' && <FormSociedade hoje={hoje} onSalvar={gravar} onFechar={(res) => { fechar(res); if (res && res.ok && res.id) setSelId(res.id); }} />}
      {modal && modal.tipo === 'editar' && s && <FormSociedade s={{ ...s, _eventos: dados.eventos }} hoje={hoje} onSalvar={gravar} onFechar={fechar} />}
      {modal && modal.tipo === 'animais' && s && an && <IncluirAnimais s={s} ix={ix} an={an} onGravar={gravar} onFechar={fechar} />}
      {modal && modal.tipo === 'saida' && s && <DarSaida s={s} ix={ix} hoje={hoje} onGravar={gravar} onFechar={fechar} />}
      {modal && modal.tipo === 'item' && s && <EditarItem item={modal.item} ix={ix} onGravar={gravar} onFechar={fechar} />}
      {modal && modal.tipo === 'encerrar' && s && <Encerrar s={s} ix={ix} hoje={hoje} onGravar={gravar} onFechar={fechar} />}
    </div>
  );
}
