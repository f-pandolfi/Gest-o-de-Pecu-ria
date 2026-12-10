// Conferência por brinco do Manejo > Geral (app 10.5).
// Digitou o brinco: o app procura em matrizes, novilhas, crias e touros e mostra a ficha na hora (cheia, vazia, previsão de
// parto, último parto, cria ao pé, lote). Achou e é do lote: marca. Achou em outro lote: inclui com a observação.
// Não achou em lugar nenhum: inclui do mesmo jeito, anotado como "não está no banco de dados nem em nenhum lote".
import React, { useMemo, useRef, useState } from 'react';
import { Search, Check, Plus, AlertTriangle, StickyNote } from 'lucide-react';
import SugestoesBrinco from './SugestoesBrinco.jsx';
import { UltimosMarcados } from './ManejoComum.jsx';
import { buscarAnimais, fichaSemCadastro, chaveNota, brincosRepetidos, chaveBrinco, tipoDaFicha } from '../manejoGeral.js';

const mesmaInclusao = (i, f) => String(i.brinco) === String(f.brinco) && (i.animal || '') === (f.animal || '');

// Observação do brinco: fica gravada junto no manejo e o proprietário depois efetiva (cadastra, muda de lote, corrige...)
export function CampoNota({ brinco, valor, onChange, autoFocus, id }) {
  return (
    <input
      id={id} className="nota-inp" value={valor || ''} onChange={(e) => onChange(e.target.value)} maxLength={300} autoFocus={autoFocus} autoComplete="off"
      aria-label={`Observação do brinco ${brinco}`} placeholder="Observação deste brinco (opcional)" data-testid={`nota-${brinco}`}
    />
  );
}

function Ficha({ f, repetido, marcado, incluido, lote, nota, onNota, onMarcar, onIncluir }) {
  const cor = f.naLista ? 'good' : f.obs ? (f.ativo ? 'soon' : 'late') : 'mut';
  return (
    <div className={`ficha-busca ${cor}`} data-testid={`ficha-${f.chave}`}>
      <div className="fb-topo">
        <b className="b">{f.brinco}</b>
        <span className="fb-tit">{f.titulo}</span>
        {repetido && <span className="tag-dup" data-testid="tag-tipo">{tipoDaFicha(f)}</span>}
      </div>
      <div className={`fb-sit ${f.situacao.nivel}`} data-testid="ficha-situacao">{f.situacao.texto}</div>
      {f.linhas.map((l) => <div key={l} className="fb-lin">{l}</div>)}
      <div className="fb-lin">{f.loteAtual ? <>Lote atual: <b>{f.loteAtual}</b></> : f.tipo === 'cria' ? 'Cria: não tem lote próprio' : 'Sem lote no cadastro'}</div>
      <div className={`fb-obs ${f.naLista ? 'good' : f.ativo ? 'soon' : 'late'}`}>{f.naLista ? `Está na lista do lote ${lote}.` : f.obs}</div>
      <CampoNota brinco={f.brinco} valor={nota} onChange={(t) => onNota(chaveNota(f), t)} />
      {nota && !f.naLista && !incluido && <div className="fb-lin" style={{ margin: '3px 0 0' }}>A observação é gravada quando você incluir o brinco no manejo.</div>}
      <div style={{ height: 8 }} />
      {f.naLista ? (
        <button type="button" className={`btn wide${marcado ? ' quiet' : ''}`} onClick={() => onMarcar(f)} data-testid="ficha-acao">
          <Check size={17} /> {marcado ? 'Marcada. Toque para desmarcar' : repetido ? `Marcar a ${tipoDaFicha(f).toLowerCase()} ${f.brinco}` : 'Marcar como presente'}
        </button>
      ) : incluido ? (
        <button type="button" className="btn wide quiet" disabled data-testid="ficha-acao"><Check size={17} /> Já incluída no manejo</button>
      ) : (
        <button type="button" className="btn wide" onClick={() => onIncluir(f)} data-testid="ficha-acao"><Plus size={17} /> {f.ativo ? (repetido ? `Incluir a ${tipoDaFicha(f).toLowerCase()} ${f.brinco}` : 'Incluir no manejo') : 'Incluir mesmo assim'}</button>
      )}
    </div>
  );
}

// itens: relação do lote [{ id, brinco, linha1, linha2, nivel }]; incluidos: [{ brinco, animal }] (de fora e sem cadastro)
export default function ConferirBrincos({ dados, lote, hoje, itens, marcados, onToggle, incluidos, onIncluir, indice, esperados, rotuloContador, notas, onNota, ultimos }) {
  const nts = notas || {};
  const [q, setQ] = useState('');
  const [abertas, setAbertas] = useState({}); // linhas da lista com o campo de observação aberto
  const [msg, setMsg] = useState(null);
  const [escolha, setEscolha] = useState(null); // número repetido: pergunta qual animal é antes de marcar na lista
  const [letras, setLetras] = useState(false); // a maioria dos brincos é número; alguns têm letra ou barra (E5, 219/1413)
  const entrada = useRef(null);
  const b = q.trim();
  const fichas = useMemo(() => (b ? buscarAnimais(dados, lote, b, hoje, { indice, esperados }) : []), [dados, lote, b, hoje, indice, esperados]);
  const repetidos = useMemo(() => brincosRepetidos(dados, indice, hoje), [dados, indice, hoje]);
  const repetidoNaBusca = fichas.length > 1;
  const filtrados = useMemo(() => (b ? itens.filter((x) => String(x.brinco).toLowerCase().startsWith(b.toLowerCase())) : itens), [itens, b]);
  const n = itens.filter((x) => marcados.has(x.id)).length;
  const marcadoNaFicha = (f) => marcados.has(f.animal) || incluidos.some((i) => mesmaInclusao(i, f));

  // Marcar na lista: se o número é de mais de um animal ativo (vaca e novilha/cria), pergunta qual é antes de marcar
  function marcarDaLista(x) {
    if (marcados.has(x.id) || !repetidos.has(chaveBrinco(x.brinco))) { onToggle(x.id); return; }
    const fs = buscarAnimais(dados, lote, x.brinco, hoje, { indice, esperados }).filter((f) => f.ativo);
    if (fs.length < 2) { onToggle(x.id); return; }
    setMsg(null); setEscolha({ id: x.id, brinco: x.brinco, fichas: fs });
  }
  function escolher(f) {
    setEscolha(null);
    if (f.naLista) { if (!marcados.has(f.animal)) onToggle(f.animal); setMsg({ t: `${f.brinco}: marcada a ${tipoDaFicha(f).toLowerCase()}.`, tom: 'good' }); return; }
    incluir(f);
  }
  function marcar(f) {
    if (marcados.has(f.animal)) { onToggle(f.animal); setMsg({ t: `${f.brinco} desmarcada.`, tom: 'late' }); return; }
    onToggle(f.animal); setMsg({ t: `${f.brinco} marcada.`, tom: 'good' }); setQ('');
  }
  function incluir(f) {
    if (incluidos.some((i) => mesmaInclusao(i, f))) { setMsg({ t: `${f.brinco} já está incluída.`, tom: 'late' }); return; }
    onIncluir(f);
    setMsg({ t: f.semCadastro ? `${f.brinco} incluída: ${f.obs}.` : `${f.brinco} incluída${f.obs ? `: ${f.obs}` : ''}.`, tom: f.semCadastro || f.obs ? 'late' : 'good' });
    setQ('');
  }
  function enter() {
    if (!b) return;
    if (fichas.length === 1) { const f = fichas[0]; if (f.naLista) { if (!marcados.has(f.animal)) marcar(f); else setMsg({ t: `${f.brinco} já está marcada.`, tom: 'good' }); } else incluir(f); return; }
    if (fichas.length > 1) { setMsg({ t: `Atenção: o número ${b} é de mais de um animal (${fichas.map((x) => tipoDaFicha(x).toLowerCase()).join(' e ')}). Toque no animal certo.`, tom: 'late' }); return; }
    incluir(fichaSemCadastro(b));
  }

  return (
    <div>
      <div className="contador" data-testid="contador">{n} de {itens.length} {rotuloContador || 'conferidos'}</div>
      <label className="search" style={{ marginTop: 8 }}>
        <Search />
        <input
          ref={entrada} inputMode={letras ? 'text' : 'numeric'} enterKeyHint="done" autoCapitalize="characters" autoComplete="off" placeholder="Digite o brinco do animal" aria-label="Brinco para conferir"
          value={q} onChange={(e) => { setQ(e.target.value); setMsg(null); }}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); enter(); } }}
        />
        <button type="button" className="tec-bt" aria-label={letras ? 'Usar teclado de números' : 'Usar teclado de letras'} data-testid="trocar-teclado"
          onClick={() => { setLetras(!letras); const el = entrada.current; if (el) { el.blur(); setTimeout(() => el.focus(), 60); } }}>{letras ? '123' : 'ABC'}</button>
      </label>
      <SugestoesBrinco valor={q} onEscolher={(x) => { setQ(x); setMsg(null); if (entrada.current) entrada.current.focus(); }} />
      {msg && <div className={`hint ${msg.tom}`} role="status" data-testid="msg-marcar" style={{ margin: '6px 2px', fontSize: 13.5 }}>{msg.t}</div>}

      {repetidoNaBusca && (
        <div className="alerta-dup" role="alert" data-testid="alerta-duplicado-busca">
          <div className="ad-tit"><AlertTriangle size={17} style={{ verticalAlign: -3 }} /> Atenção: o número {b} é de {fichas.length} animais</div>
          <div className="ad-sub">{fichas.map((f) => tipoDaFicha(f).toLowerCase()).join(' e ')}. Veja a ficha de cada um abaixo e toque no animal certo para este manejo.</div>
        </div>
      )}
      {fichas.map((f) => (
        <Ficha key={f.chave} f={f} repetido={repetidoNaBusca} lote={lote} nota={nts[chaveNota(f)]} onNota={onNota} marcado={marcadoNaFicha(f)} incluido={incluidos.some((i) => mesmaInclusao(i, f))} onMarcar={marcar} onIncluir={incluir} />
      ))}
      {b && fichas.length === 0 && filtrados.length === 0 && (
        <div className="ficha-busca late" data-testid="ficha-sem-cadastro">
          <div className="fb-topo"><b className="b">{b}</b><span className="fb-tit"><AlertTriangle size={14} style={{ verticalAlign: -2 }} /> Brinco sem cadastro</span></div>
          <div className="fb-lin">Não está no banco de dados (matrizes, novilhas, crias e touros) nem em nenhum lote.</div>
          <div style={{ height: 8 }} />
          <CampoNota brinco={b} valor={nts[`b:${b}`]} onChange={(t) => onNota(`b:${b}`, t)} />
          <div style={{ height: 8 }} />
          <button type="button" className="btn wide" onClick={() => incluir(fichaSemCadastro(b))} data-testid="incluir-sem-cadastro"><Plus size={17} /> Incluir {b} mesmo assim</button>
        </div>
      )}

      <UltimosMarcados itens={ultimos} rotulo="Últimos lançados" />

      <div className="marcar" data-testid="lista-marcar" hidden={filtrados.length === 0 && !!b}>
        {filtrados.map((x) => {
          const on = marcados.has(x.id);
          const nota = nts[x.id] || '';
          const aberta = !!abertas[x.id];
          return (
            <div key={x.id} className={`marca-lin${on ? ' on' : ''}`}>
              <div className="marca-topo">
                <button type="button" className="marca-bt" aria-pressed={on} aria-label={`${on ? 'Desmarcar' : 'Marcar'} ${x.brinco}`} onClick={() => marcarDaLista(x)}>
                  <span className="caixa">{on ? <Check size={18} /> : null}</span>
                  <span className="b">{x.brinco}</span>
                  <span className="two"><b>{x.linha1}{repetidos.has(chaveBrinco(x.brinco)) && <> <span className="tag-dup" data-testid={`repetido-${x.brinco}`} title="Este número também é de outro animal">nº repetido</span></>}</b><span className={x.nivel || 'mut'}>{x.linha2}</span></span>
                </button>
                {onNota && (
                  <button type="button" className={`nota-bt${nota ? ' tem' : ''}`} aria-expanded={aberta} aria-label={`Observação do brinco ${x.brinco}${nota ? ' (tem observação)' : ''}`} data-testid={`nota-bt-${x.brinco}`}
                    onClick={() => setAbertas((a) => ({ ...a, [x.id]: !a[x.id] }))}><StickyNote size={19} /></button>
                )}
              </div>
              {escolha && escolha.id === x.id && (
              <div className="alerta-dup" role="alertdialog" aria-label={`Qual animal é o ${escolha.brinco}?`} data-testid="escolha-duplicado">
                <div className="ad-tit"><AlertTriangle size={17} style={{ verticalAlign: -3 }} /> O número {escolha.brinco} é de {escolha.fichas.length} animais</div>
                <div className="ad-sub">Para qual deles é este manejo?</div>
                {escolha.fichas.map((f) => (
                  <button key={f.chave} type="button" className="ad-op" onClick={() => escolher(f)} data-testid={`escolher-${f.chave}`}>
                    <b>{tipoDaFicha(f)} {f.brinco}</b>
                    <span>{[f.situacao.texto, f.loteAtual ? `lote ${f.loteAtual}` : '', ...f.linhas.filter((l) => /^(Nascida|Mãe)/.test(l))].filter(Boolean).join(' · ')}</span>
                  </button>
                ))}
                <button type="button" className="btn quiet sm" onClick={() => setEscolha(null)} data-testid="escolha-cancelar">Cancelar</button>
              </div>
            )}
              {onNota && aberta && <div className="nota-cx"><CampoNota brinco={x.brinco} valor={nota} onChange={(t) => onNota(x.id, t)} autoFocus /></div>}
              {onNota && !aberta && nota && <div className="nota-txt" data-testid={`nota-txt-${x.brinco}`}>{nota}</div>}
            </div>
          );
        })}
        {filtrados.length === 0 && !b && <div className="empty">Nenhum animal cadastrado neste lote ainda.</div>}
      </div>
    </div>
  );
}
