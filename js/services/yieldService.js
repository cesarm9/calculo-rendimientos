(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});
  const { calculateYield } = YieldApp.Calculator;
  const { validateCalculationInput } = YieldApp.Validators;
  const { INSTITUTIONS_CATALOG } = YieldApp.Data;

  function getInstitutions() {
    return INSTITUTIONS_CATALOG;
  }

  function findInstrument(instrumentId) {
    for (const institution of INSTITUTIONS_CATALOG) {
      const instrument = institution.instruments.find((item) => item.id === instrumentId);
      if (instrument) {
        return { institution, instrument };
      }
    }
    return null;
  }

  function calculateEntry(entry) {
    const found = findInstrument(entry.instrumentId);
    if (!found) {
      return null;
    }

    const amount = Number(entry.amount);
    const days = Number(entry.days);
    const hasCustomRate =
      entry.customRatePercent !== undefined && entry.customRatePercent !== '';
    const annualRate = hasCustomRate
      ? Number(entry.customRatePercent) / 100
      : found.instrument.annualRate;

    const validation = validateCalculationInput({ amount, days, annualRate });

    if (!validation.valid) {
      return {
        entryId: entry.entryId,
        institution: found.institution,
        instrument: found.instrument,
        amount,
        days,
        ratePercent: hasCustomRate ? Number(entry.customRatePercent) : found.instrument.annualRate * 100,
        valid: false,
        errors: validation.errors,
        grossInterest: 0,
        finalAmount: 0,
        effectiveReturnRate: 0,
      };
    }

    const isRateOverridden =
      Boolean(entry.rateModified) &&
      Math.abs(annualRate - found.instrument.annualRate) > 1e-6;

    const projection = calculateYield({
      principal: amount,
      annualRate,
      days,
      compounding: found.instrument.compounding,
      capAmount: isRateOverridden ? null : (found.instrument.capAmount ?? null),
      excessRate: found.instrument.excessRate ?? 0,
      tiers: isRateOverridden ? null : (found.instrument.tiers ?? null),
    });

    return {
      entryId: entry.entryId,
      institution: found.institution,
      instrument: found.instrument,
      amount,
      days,
      ratePercent: Number((annualRate * 100).toFixed(2)),
      valid: true,
      errors: [],
      ...projection,
    };
  }

  function calculateEntries(entries) {
    const calculated = entries.map(calculateEntry).filter(Boolean);

    const totals = calculated.reduce(
      (acc, item) => {
        if (!item.valid) return acc;
        acc.totalPrincipal += item.amount;
        acc.totalGrossInterest += item.grossInterest;
        acc.totalFinalAmount += item.finalAmount;
        return acc;
      },
      { totalPrincipal: 0, totalGrossInterest: 0, totalFinalAmount: 0 }
    );

    return {
      entries: calculated,
      totals,
    };
  }

  YieldApp.Service = {
    getInstitutions,
    findInstrument,
    calculateEntry,
    calculateEntries,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
