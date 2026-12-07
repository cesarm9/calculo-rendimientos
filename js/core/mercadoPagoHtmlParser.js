(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});

  function stripTagsToText(html) {
    return html
      .replace(/<[^>]+>/g, ' | ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&quot;/gi, '"')
      .replace(/(\s*\|\s*)+/g, ' | ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractPercent(text, regex) {
    const match = regex.exec(text);
    if (!match) return null;
    const value = parseFloat(match[1]);
    return Number.isFinite(value) ? Number((value / 100).toFixed(6)) : null;
  }

  /**
   * Parsea de forma determinista (sin IA) la página oficial de Mercado Pago Cuenta
   * para extraer las tasas actuales de Saldo disponible (sin congelar) y Apartados (congelado).
   *
   * @param {string} html
   */
  function parseMercadoPagoHtml(html) {
    const text = stripTagsToText(html);

    const sinCongelar = extractPercent(
      text,
      /Saldo disponible(?:\s*\|\s*[^|]*){0,4}?\s*(?:Crece\s+)?(?:Hasta\s+)?(\d+(?:\.\d+)?)%\s*anual/i
    );

    const congelado = extractPercent(
      text,
      /Apartados(?:\s+con\s+Meli\+)?(?:\s*\|\s*[^|]*){0,4}?\s*(?:Crece\s+)?(?:Hasta\s+)?(\d+(?:\.\d+)?)%\s*anual/i
    );

    if (sinCongelar === null && congelado === null) {
      throw new Error('No se encontraron tasas de Mercado Pago en el HTML.');
    }

    return {
      rates: {
        'mp-sin-congelar': sinCongelar,
        'mp-congelado': congelado,
      },
    };
  }

  YieldApp.MercadoPagoHtmlParser = {
    parseMercadoPagoHtml,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
