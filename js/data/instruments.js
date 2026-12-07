(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});
  const { INSTITUTION_CATEGORIES, COMPOUNDING_MODES } = YieldApp.Models;

  const INSTITUTIONS_CATALOG = [
    {
      id: 'nu',
      name: 'Nu México',
      category: INSTITUTION_CATEGORIES.BANCO,
      defaultInstrumentId: 'nu-cajita-turbo',
      instruments: [
        {
          id: 'nu-cajita',
          name: 'Cajita Nu 24/7',
          annualRate: 0.0625,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Liquidez inmediata 24/7.',
        },
        {
          id: 'nu-congelada-7',
          name: 'Caja Congelada (7 días)',
          annualRate: 0.063,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Plazo fijo de 7 días.',
        },
        {
          id: 'nu-congelada-28',
          name: 'Caja Congelada (28 días)',
          annualRate: 0.0635,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Plazo fijo de 28 días.',
        },
        {
          id: 'nu-congelada-90',
          name: 'Caja Congelada (90 días)',
          annualRate: 0.0645,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Plazo fijo de 90 días.',
        },
        {
          id: 'nu-congelada-180',
          name: 'Caja Congelada (180 días)',
          annualRate: 0.0655,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Plazo fijo de 180 días.',
        },
        {
          id: 'nu-cajita-turbo',
          name: 'Cajita Turbo',
          annualRate: 0.13,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: 25000,
          excessRate: 0,
          notes: 'Tope de $25,000 MXN; requiere 1 compra al mes con tarjeta Nu.',
        },
      ],
    },
    {
      id: 'revolut',
      name: 'Revolut',
      category: INSTITUTION_CATEGORIES.BANCO,
      defaultInstrumentId: 'revolut-estandar',
      instruments: [
        {
          id: 'revolut-estandar',
          name: 'Rendimientos Diarios (Estándar / Plus · Promo 15%)',
          annualRate: 0.15,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 25000, rate: 0.15 },
            { upTo: 1000000, rate: 0.07 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: '15% primeros $25k MXN (con requisito de compras); 7% hasta $1M; 5% excedente.',
        },
        {
          id: 'revolut-estandar-base',
          name: 'Rendimientos Diarios (Estándar / Plus · Base 7%)',
          annualRate: 0.07,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 1000000, rate: 0.07 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: 'Sin tasa promocional: 7.00% hasta $1M MXN; 5.00% excedente.',
        },
        {
          id: 'revolut-premium',
          name: 'Rendimientos Diarios (Premium · Promo 15%)',
          annualRate: 0.15,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 25000, rate: 0.15 },
            { upTo: 1000000, rate: 0.073 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: '15% primeros $25k MXN; 7.30% hasta $1M; 5% excedente.',
        },
        {
          id: 'revolut-premium-base',
          name: 'Rendimientos Diarios (Premium · Base 7.30%)',
          annualRate: 0.073,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 1000000, rate: 0.073 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: 'Sin tasa promocional: 7.30% hasta $1M MXN; 5.00% excedente.',
        },
        {
          id: 'revolut-metal',
          name: 'Rendimientos Diarios (Metal · Promo 15%)',
          annualRate: 0.15,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 25000, rate: 0.15 },
            { upTo: 1000000, rate: 0.075 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: '15% primeros $25k MXN; 7.50% hasta $1M; 5% excedente.',
        },
        {
          id: 'revolut-metal-base',
          name: 'Rendimientos Diarios (Metal · Base 7.50%)',
          annualRate: 0.075,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 1000000, rate: 0.075 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: 'Sin tasa promocional: 7.50% hasta $1M MXN; 5.00% excedente.',
        },
        {
          id: 'revolut-ultra',
          name: 'Rendimientos Diarios (Ultra · Promo 15%)',
          annualRate: 0.15,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 25000, rate: 0.15 },
            { upTo: 1000000, rate: 0.078 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: '15% primeros $25k MXN; 7.80% hasta $1M; 5% excedente.',
        },
        {
          id: 'revolut-ultra-base',
          name: 'Rendimientos Diarios (Ultra · Base 7.80%)',
          annualRate: 0.078,
          compounding: COMPOUNDING_MODES.DAILY,
          tiers: [
            { upTo: 1000000, rate: 0.078 },
            { upTo: Infinity, rate: 0.05 },
          ],
          notes: 'Sin tasa promocional: 7.80% hasta $1M MXN; 5.00% excedente.',
        },
      ],
    },
    {
      id: 'mercadopago',
      name: 'Mercado Pago',
      category: INSTITUTION_CATEGORIES.FINTECH,
      defaultInstrumentId: 'mp-congelado',
      instruments: [
        {
          id: 'mp-sin-congelar',
          name: 'Sin congelar (Con requisito mensual)',
          annualRate: 0.12,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Liquidez inmediata; sujeto a ingresos mínimos mensuales en cuenta.',
        },
        {
          id: 'mp-sin-congelar-base',
          name: 'Sin congelar (Tasa base)',
          annualRate: 0.06,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Liquidez inmediata sin cumplir requisito mensual.',
        },
        {
          id: 'mp-congelado',
          name: 'Congelado / Apartados (Meli+)',
          annualRate: 0.15,
          compounding: COMPOUNDING_MODES.DAILY,
          capAmount: null,
          notes: 'Dinero en Apartados; vinculado a suscripción activa de Meli+.',
        },
      ],
    },
  ];

  const BASE_NU_NOTES = {
    'nu-cajita': 'Liquidez inmediata 24/7.',
    'nu-congelada-7': 'Plazo fijo de 7 días.',
    'nu-congelada-28': 'Plazo fijo de 28 días.',
    'nu-congelada-90': 'Plazo fijo de 90 días.',
    'nu-congelada-180': 'Plazo fijo de 180 días.',
    'nu-cajita-turbo': 'Tope de $25,000 MXN; requiere 1 compra al mes con tarjeta Nu.',
  };

  const BASE_MP_NOTES = {
    'mp-sin-congelar': 'Liquidez inmediata; sujeto a ingresos mínimos mensuales en cuenta.',
    'mp-sin-congelar-base': 'Liquidez inmediata sin cumplir requisito mensual.',
    'mp-congelado': 'Dinero en Apartados; vinculado a suscripción activa de Meli+.',
  };

  let currentNuMeta = root.YieldApp.NuLiveRates || null;
  let currentMpMeta = root.YieldApp.MercadoPagoLiveRates || null;

  function applyNuLiveRates(livePayload) {
    if (!livePayload || !livePayload.rates) return INSTITUTIONS_CATALOG;

    currentNuMeta = livePayload;
    const nu = INSTITUTIONS_CATALOG.find((item) => item.id === 'nu');
    if (!nu) return INSTITUTIONS_CATALOG;

    const periodInfo = livePayload.vigencia
      ? `Periodo ${livePayload.periodKey} (vigencia al ${livePayload.vigencia})`
      : `Periodo ${livePayload.periodKey}`;

    nu.instruments = nu.instruments.map((inst) => {
      const liveRate = livePayload.rates[inst.id];
      const baseNote = BASE_NU_NOTES[inst.id] || inst.notes;
      if (!Number.isFinite(liveRate)) return inst;

      return {
        ...inst,
        annualRate: liveRate,
        notes: `${baseNote} [${periodInfo}]`,
      };
    });

    return INSTITUTIONS_CATALOG;
  }

  function applyMercadoPagoLiveRates(livePayload) {
    if (!livePayload || !livePayload.rates) return INSTITUTIONS_CATALOG;

    currentMpMeta = livePayload;
    const mp = INSTITUTIONS_CATALOG.find((item) => item.id === 'mercadopago');
    if (!mp) return INSTITUTIONS_CATALOG;

    mp.instruments = mp.instruments.map((inst) => {
      const liveRate = livePayload.rates[inst.id];
      const baseNote = BASE_MP_NOTES[inst.id] || inst.notes;
      if (!Number.isFinite(liveRate)) return inst;

      return {
        ...inst,
        annualRate: liveRate,
        notes: `${baseNote} [Actualizado desde mercadopago.com.mx]`,
      };
    });

    return INSTITUTIONS_CATALOG;
  }

  function getNuLiveMeta() {
    return currentNuMeta;
  }

  function getMercadoPagoLiveMeta() {
    return currentMpMeta;
  }

  applyNuLiveRates(currentNuMeta);
  applyMercadoPagoLiveRates(currentMpMeta);

  YieldApp.Data = {
    INSTITUTIONS_CATALOG,
    applyNuLiveRates,
    applyMercadoPagoLiveRates,
    getNuLiveMeta,
    getMercadoPagoLiveMeta,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
