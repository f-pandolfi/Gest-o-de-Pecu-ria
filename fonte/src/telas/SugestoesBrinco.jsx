// v11.10: sugestões enquanto digita o brinco. A partir do 2º número mostra os animais do cadastro que combinam
// (exatos primeiro, depois os que começam e os que têm o número no meio). Tocar preenche o campo.
import React, { useMemo } from 'react';
import { useFicha } from './Ficha.jsx';
import { buscarAnimais, MIN_DIGITOS_BUSCA, resumoAnimal } from '../ficha.js';

export default function SugestoesBrinco({ valor, onEscolher, max = 6 }) {
  const { ix } = useFicha();
  const txt = String(valor || '').trim();
  const lista = useMemo(() => {
    if (!ix || txt.length < MIN_DIGITOS_BUSCA || !/^\d+$/.test(txt)) return [];
    return buscarAnimais(ix, txt, 40).map((x) => ({ ...x, r: resumoAnimal(ix, x.k, (d) => d) })).filter((x) => x.r && x.r.brinco && x.r.brinco !== 's/ nº')
      .filter((x) => !(x.r.pill && /vendid|morta|saiu/i.test(x.r.pill.t))).slice(0, max);
  }, [ix, txt, max]);
  // não mostra quando só há um exato e é exatamente o que foi digitado (nada a sugerir)
  if (!lista.length || (lista.length === 1 && lista[0].grupo === 'exato')) return null;
  return (
    <div className="sug-brinco" role="listbox" aria-label="Brincos parecidos" data-testid="sugestoes-brinco">
      {lista.map((x) => (
        <button key={x.k} type="button" role="option" aria-selected="false" className={`sug-b ${x.grupo}`} onClick={() => onEscolher(String(x.r.brinco))} data-testid={`sug-${x.r.brinco}`}>
          <b>{x.r.brinco}</b><small>{x.r.rot}</small>
        </button>
      ))}
    </div>
  );
}
