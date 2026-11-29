// v11.9: numeração das linhas dos relatórios (coluna "Nº", 1, 2, 3...), para conferir e achar a linha com facilidade.
// A numeração recomeça em cada tabela (seção). A linha "Total" não ganha número.
// Usada na tela (SecaoRelatorio), no PDF (montarPDF) e no Excel (exportarRelatorioExcel), para os três mostrarem o mesmo número.

export const CHAVE_N = '_n';
export const ROTULO_N = 'Nº';

// Largura (mm no PDF) que cabe o maior número da tabela sem quebrar
export function larguraN(qtd) {
  return qtd >= 1000 ? 12 : qtd >= 100 ? 9.5 : 8;
}

// A linha é o total da tabela? (primeira coluna escrita "Total")
export function ehLinhaTotal(secao, linha) {
  const c = (secao.colunas || [])[0];
  return !!c && String(linha[c.k] ?? '').trim() === 'Total';
}

// Devolve a seção com a coluna Nº na frente e o número em cada linha. Não altera a seção original; não numera duas vezes.
export function numerarSecao(secao) {
  if (!secao || secao.numerada) return secao;
  const linhas = secao.linhas || [];
  let n = 0;
  return {
    ...secao,
    numerada: true,
    colunas: [{ k: CHAVE_N, label: ROTULO_N, align: 'right', mono: true, num: true, largura: larguraN(linhas.length) }, ...(secao.colunas || [])],
    linhas: linhas.map((l) => ({ [CHAVE_N]: ehLinhaTotal(secao, l) ? '' : ++n, ...l })),
  };
}

export function numerarRelatorio(rel) {
  return { ...rel, secoes: (rel.secoes || []).map(numerarSecao) };
}
