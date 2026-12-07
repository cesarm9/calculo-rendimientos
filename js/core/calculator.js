(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});
  const { COMPOUNDING_MODES } = YieldApp.Models;

  const DAYS_IN_YEAR = 365;

  function computeSingleAmount(amount, annualRate, days, compounding) {
    if (amount <= 0 || annualRate <= 0) {
      return amount;
    }

    if (compounding === COMPOUNDING_MODES.DAILY) {
      const dailyRate = annualRate / DAYS_IN_YEAR;
      return amount * Math.pow(1 + dailyRate, days);
    }

    if (compounding === COMPOUNDING_MODES.MONTHLY) {
      const periods = days / 30;
      const monthlyRate = annualRate / 12;
      return amount * Math.pow(1 + monthlyRate, periods);
    }

    return amount * (1 + annualRate * (days / DAYS_IN_YEAR));
  }

  function computeTieredAmount(principal, tiers, days, compounding) {
    let remaining = principal;
    let previousLimit = 0;
    let totalFinal = 0;

    for (const tier of tiers) {
      if (remaining <= 0) break;

      const tierCapacity =
        tier.upTo === Infinity ? remaining : Math.max(0, tier.upTo - previousLimit);
      const allocated = Math.min(remaining, tierCapacity);

      totalFinal += computeSingleAmount(allocated, tier.rate, days, compounding);
      remaining -= allocated;
      previousLimit = tier.upTo;
    }

    if (remaining > 0) {
      totalFinal += remaining;
    }

    return totalFinal;
  }

  function calculateYield({
    principal,
    annualRate,
    days,
    compounding = COMPOUNDING_MODES.SIMPLE,
    capAmount = null,
    excessRate = 0,
    tiers = null,
  }) {
    let finalAmount;

    if (Array.isArray(tiers) && tiers.length > 0) {
      finalAmount = computeTieredAmount(principal, tiers, days, compounding);
    } else if (Number.isFinite(capAmount) && capAmount > 0) {
      const cappedTiers = [
        { upTo: capAmount, rate: annualRate },
        { upTo: Infinity, rate: excessRate },
      ];
      finalAmount = computeTieredAmount(principal, cappedTiers, days, compounding);
    } else {
      finalAmount = computeSingleAmount(principal, annualRate, days, compounding);
    }

    const grossInterest = finalAmount - principal;
    const effectiveReturnRate = principal > 0 ? grossInterest / principal : 0;
    const annualizedEffectiveRate = days > 0 ? effectiveReturnRate * (DAYS_IN_YEAR / days) : 0;

    return {
      finalAmount,
      grossInterest,
      effectiveReturnRate,
      annualizedEffectiveRate,
    };
  }

  YieldApp.Calculator = {
    calculateYield,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
