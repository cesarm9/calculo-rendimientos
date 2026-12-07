(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});

  const MONTH_MAP = Object.freeze({
    ENE: 1,
    FEB: 2,
    MAR: 3,
    ABR: 4,
    MAY: 5,
    JUN: 6,
    JUL: 7,
    AGO: 8,
    SEP: 9,
    OCT: 10,
    NOV: 11,
    DIC: 12,
    DEC: 12,
  });

  /**
   * Extrae bloques collapse-<MES>_<AÑO>-body del HTML de Nu México.
   *
   * @param {string} html
   * @returns {Array<{ key: string, monthCode: string, month: number, year: number, bodyHtml: string }>}
   */
  function extractPeriodBlocks(html) {
    const headerRegex = /id="collapse-([A-Z]{3})_(\d{4})-body"/g;
    const matches = [];
    let match;

    while ((match = headerRegex.exec(html)) !== null) {
      matches.push({
        key: `${match[1]}_${match[2]}`,
        monthCode: match[1],
        month: MONTH_MAP[match[1]] || 0,
        year: Number(match[2]),
        startIndex: match.index,
      });
    }

    return matches
      .filter((item) => item.month > 0)
      .map((item, idx) => {
        const endIndex = idx + 1 < matches.length ? matches[idx + 1].startIndex : html.length;
        return {
          key: item.key,
          monthCode: item.monthCode,
          month: item.month,
          year: item.year,
          bodyHtml: html.slice(item.startIndex, endIndex),
        };
      });
  }

  /**
   * Compara los periodos extraídos contra la fecha actual del sistema y devuelve el más reciente vigente.
   *
   * @param {Array<{ month: number, year: number }>} blocks
   * @param {Date} [referenceDate=new Date()]
   */
  function selectMostRecentBlock(blocks, referenceDate = new Date()) {
    if (!blocks || blocks.length === 0) return null;

    const currentYear = referenceDate.getFullYear();
    const currentMonth = referenceDate.getMonth() + 1;
    const currentScore = currentYear * 100 + currentMonth;

    const sortedDesc = [...blocks].sort(
      (a, b) => b.year * 100 + b.month - (a.year * 100 + a.month)
    );

    const eligible = sortedDesc.find((b) => b.year * 100 + b.month <= currentScore);
    return eligible || sortedDesc[0];
  }

  function stripTagsToText(html) {
    return html
      .replace(/<[^>]+>/g, ' | ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&quot;/gi, '"')
      .replace(/(\s*\|\s*)+/g, ' | ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractRateByPattern(text, regex) {
    const match = regex.exec(text);
    if (!match) return null;
    const value = parseFloat(match[1]);
    return Number.isFinite(value) ? Number((value / 100).toFixed(6)) : null;
  }

  /**
   * Parsea de forma determinista (sin IA) el HTML de Nu México y extrae las tasas más recientes
   * comparando contra referenceDate.
   *
   * @param {string} html
   * @param {Date} [referenceDate=new Date()]
   */
  function parseNuHistoricalHtml(html, referenceDate = new Date()) {
    const blocks = extractPeriodBlocks(html);
    const selected = selectMostRecentBlock(blocks, referenceDate);

    if (!selected) {
      throw new Error('No se encontraron bloques de histórico de rendimientos en el HTML de Nu.');
    }

    const text = stripTagsToText(selected.bodyHtml);

    const rates = {
      'nu-cajita-turbo': extractRateByPattern(
        text,
        /Cajita Turbo(?:\s*\|\s*[^|]*)*?\s*\|\s*(\d+(?:\.\d+)?)%/i
      ),
      'nu-cajita': extractRateByPattern(
        text,
        /Cajitas Nu(?:\s*\|\s*[^|]*)*?\s*\|\s*(\d+(?:\.\d+)?)%/i
      ),
      'nu-congelada-7': extractRateByPattern(
        text,
        /Ahorro Congelado:?\s*\|\s*7\s*d[ií]as(?:\s*\|\s*[^|]*)*?\s*\|\s*(\d+(?:\.\d+)?)%/i
      ),
      'nu-congelada-28': extractRateByPattern(
        text,
        /Ahorro Congelado:?\s*\|\s*28\s*d[ií]as(?:\s*\|\s*[^|]*)*?\s*\|\s*(\d+(?:\.\d+)?)%/i
      ),
      'nu-congelada-90': extractRateByPattern(
        text,
        /Ahorro Congelado:?\s*\|\s*90\s*d[ií]as(?:\s*\|\s*[^|]*)*?\s*\|\s*(\d+(?:\.\d+)?)%/i
      ),
      'nu-congelada-180': extractRateByPattern(
        text,
        /Ahorro Congelado:?\s*\|\s*180\s*d[ií]as(?:\s*\|\s*[^|]*)*?\s*\|\s*(\d+(?:\.\d+)?)%/i
      ),
    };

    const vigenciaMatch = /Vigencia al\s*\|\s*([^|]+)/i.exec(text);

    return {
      periodKey: selected.key,
      year: selected.year,
      month: selected.month,
      vigencia: vigenciaMatch ? vigenciaMatch[1].trim() : null,
      rates,
    };
  }

  YieldApp.NuHtmlParser = {
    extractPeriodBlocks,
    selectMostRecentBlock,
    parseNuHistoricalHtml,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
