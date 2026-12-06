// Carregado só quando alguém anexa um PDF: separa o PDF em uma página por arquivo (cada página vai numa leitura).
import { PDFDocument } from 'pdf-lib';

export async function dividirPdf(bytes) {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const partes = [];
  for (let i = 0; i < doc.getPageCount(); i++) {
    const nd = await PDFDocument.create();
    const [p] = await nd.copyPages(doc, [i]);
    nd.addPage(p);
    partes.push(await nd.save());
  }
  return partes;
}
