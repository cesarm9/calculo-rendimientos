(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});

  YieldApp.Models = {
    INSTITUTION_CATEGORIES: Object.freeze({
      BANCO: 'BANCO',
      SOFIPO: 'SOFIPO',
      FINTECH: 'FINTECH',
    }),
    COMPOUNDING_MODES: Object.freeze({
      SIMPLE: 'SIMPLE',
      DAILY: 'DAILY',
      MONTHLY: 'MONTHLY',
    }),
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
