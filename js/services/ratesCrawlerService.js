(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});

  const SOURCES = Object.freeze({
    NU_URL: 'https://nubank.com.mx/historico-de-rendimientos-cuenta/',
    MP_URL: 'https://www.mercadopago.com.mx/cuenta',
  });

  const STORAGE_KEYS = Object.freeze({
    NU: 'yieldapp_nu_rates_v1',
    MP: 'yieldapp_mp_rates_v1',
  });

  const CACHE_TTL_MS = 12 * 60 * 60 * 1000;

  const FETCH_STRATEGIES = [
    { name: 'directo', buildUrl: (url) => url },
    { name: 'allorigins', buildUrl: (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}` },
    { name: 'corsproxy', buildUrl: (url) => `https://corsproxy.io/?${encodeURIComponent(url)}` },
  ];

  function readCache(key) {
    try {
      const raw = root.localStorage?.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.fetchedAt && parsed.rates ? parsed : null;
    } catch {
      return null;
    }
  }

  function writeCache(key, payload) {
    try {
      root.localStorage?.setItem(key, JSON.stringify(payload));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function isFresh(cached) {
    if (!cached || !cached.fetchedAt) return false;
    const age = Date.now() - new Date(cached.fetchedAt).getTime();
    return Number.isFinite(age) && age >= 0 && age < CACHE_TTL_MS;
  }

  async function fetchHtmlWithFallback(url, marker) {
    let lastError = null;

    for (const strategy of FETCH_STRATEGIES) {
      try {
        const response = await fetch(strategy.buildUrl(url), {
          method: 'GET',
          cache: 'no-store',
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} (${strategy.name})`);
        }
        const html = await response.text();
        if (html && (!marker || html.includes(marker))) {
          return { html, via: strategy.name };
        }
        throw new Error(`Respuesta incompleta (${strategy.name})`);
      } catch (err) {
        lastError = err;
      }
    }

    throw lastError || new Error(`No se pudo consultar ${url}`);
  }

  async function syncProvider({
    storageKey,
    url,
    marker,
    parser,
    applyFn,
    fallbackMetaFn,
    forceRefresh,
  }) {
    if (!forceRefresh) {
      const cached = readCache(storageKey);
      if (isFresh(cached)) {
        applyFn(cached);
        return { ok: true, source: 'cache', data: cached };
      }
    }

    try {
      const { html, via } = await fetchHtmlWithFallback(url, marker);
      const parsed = parser(html);
      const payload = {
        sourceUrl: url,
        fetchedAt: new Date().toISOString(),
        fetchedVia: via,
        ...parsed,
      };
      writeCache(storageKey, payload);
      applyFn(payload);
      return { ok: true, source: via, data: payload };
    } catch (err) {
      const cached = readCache(storageKey);
      if (cached) {
        applyFn(cached);
        return { ok: false, source: 'cache-fallback', data: cached, error: err.message };
      }
      return { ok: false, source: 'static', data: fallbackMetaFn(), error: err.message };
    }
  }

  async function syncAllRates({ forceRefresh = false } = {}) {
    const [nu, mercadopago] = await Promise.all([
      syncProvider({
        storageKey: STORAGE_KEYS.NU,
        url: SOURCES.NU_URL,
        marker: 'collapse-',
        parser: (html) => YieldApp.NuHtmlParser.parseNuHistoricalHtml(html, new Date()),
        applyFn: YieldApp.Data.applyNuLiveRates,
        fallbackMetaFn: YieldApp.Data.getNuLiveMeta,
        forceRefresh,
      }),
      syncProvider({
        storageKey: STORAGE_KEYS.MP,
        url: SOURCES.MP_URL,
        marker: 'Saldo disponible',
        parser: (html) => YieldApp.MercadoPagoHtmlParser.parseMercadoPagoHtml(html),
        applyFn: YieldApp.Data.applyMercadoPagoLiveRates,
        fallbackMetaFn: YieldApp.Data.getMercadoPagoLiveMeta,
        forceRefresh,
      }),
    ]);

    return {
      nu,
      mercadopago,
      revolut: {
        ok: false,
        source: 'static',
        reason: 'revolut.com bloquea crawling automático (403 Forbidden)',
      },
    };
  }

  YieldApp.RatesCrawler = {
    syncAllRates,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
