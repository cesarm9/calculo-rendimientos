import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import '../js/core/nuHtmlParser.js';
import '../js/core/mercadoPagoHtmlParser.js';

const NU_URL = 'https://nubank.com.mx/historico-de-rendimientos-cuenta/';
const MP_URL = 'https://www.mercadopago.com.mx/cuenta';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outFile = path.resolve(__dirname, '../js/data/nuRates.generated.js');

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} al consultar ${url}`);
  }
  return response.text();
}

async function main() {
  const nuHtml = await fetchText(NU_URL);
  const nuParsed = globalThis.YieldApp.NuHtmlParser.parseNuHistoricalHtml(nuHtml, new Date());

  const nuPayload = {
    sourceUrl: NU_URL,
    fetchedAt: new Date().toISOString(),
    ...nuParsed,
  };

  let mpPayload = null;
  try {
    const mpHtml = await fetchText(MP_URL);
    const mpParsed = globalThis.YieldApp.MercadoPagoHtmlParser.parseMercadoPagoHtml(mpHtml);
    mpPayload = {
      sourceUrl: MP_URL,
      fetchedAt: new Date().toISOString(),
      ...mpParsed,
    };
  } catch (err) {
    console.warn(`Aviso: no se pudo actualizar Mercado Pago (${err.message})`);
  }

  const content = `// Archivo generado automáticamente por scripts/update-nu-rates.mjs
(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});
  YieldApp.NuLiveRates = ${JSON.stringify(nuPayload, null, 2)};
  ${mpPayload ? `YieldApp.MercadoPagoLiveRates = ${JSON.stringify(mpPayload, null, 2)};` : ''}
})(typeof globalThis !== 'undefined' ? globalThis : window);
`;

  await writeFile(outFile, content, 'utf8');
  console.log(`Actualizado ${outFile} (Nu: ${nuParsed.periodKey})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
