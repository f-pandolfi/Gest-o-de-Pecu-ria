// v11.13: último manejo de cada animal (para as colunas "Último manejo" e "Lote" da tela Rebanho).
// Só regras. "Manejo" = lançamento da aba Manejo (geral, indução, protocolo): toque, IATF e pesagem não entram aqui.
// Usa as mesmas chaves da ficha ("m:<matriz>", "c:<nascimento>", "t:<touro/boi>") e a mesma leitura de presença da Conferência,
// então o brinco repetido (vaca e cria com o mesmo número) não se mistura: vale o animal escolhido no manejo.
import { avistamentos } from './conferencia.js';

const SEM_CADASTRO = / \(anotado sem cadastro\)$/;

// Map(chave -> { data, nome, lote, vezes }) com o manejo mais recente de cada animal.
// Se houve mais de um manejo no mesmo dia, os nomes juntam com " + ". "lote" é o lote em que o manejo foi feito.
export function mapaUltimoManejo(ix) {
  const { vistos } = avistamentos(ix, '');
  const out = new Map();
  vistos.forEach((lista, k) => {
    const ms = lista.filter((v) => v.manejo);
    if (!ms.length) return;
    const data = ms[0].data; // a lista já vem da data mais recente para a mais antiga
    const doDia = ms.filter((v) => v.data === data);
    const nomes = [...new Set(doDia.map((v) => String(v.fonte || 'Manejo').replace(SEM_CADASTRO, '')))];
    out.set(k, { data, nome: nomes.join(' + '), lote: (doDia.find((v) => v.lote) || {}).lote || '', vezes: ms.length });
  });
  return out;
}

// Junta o último manejo ao resumo de cada linha: rs = [{ k, r }] -> [{ k, r: { ...r, manejoNome, manejoData, manejoLote } }]
export function comUltimoManejo(rs, mapa) {
  return rs.map((x) => {
    const m = mapa.get(x.k);
    return { ...x, r: { ...x.r, manejoNome: m ? m.nome : '', manejoData: m ? m.data : '', manejoLote: m ? m.lote : '' } };
  });
}
