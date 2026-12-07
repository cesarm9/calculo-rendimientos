(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});

  function validateCalculationInput({ amount, days, annualRate }) {
    const errors = [];

    if (!Number.isFinite(amount) || amount <= 0) {
      errors.push('El monto inicial debe ser un número mayor a 0.');
    }

    if (!Number.isInteger(days) || days <= 0) {
      errors.push('El plazo en días debe ser un número entero mayor a 0.');
    }

    if (annualRate !== undefined && (!Number.isFinite(annualRate) || annualRate < 0)) {
      errors.push('La tasa anual debe ser un número mayor o igual a 0.');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  YieldApp.Validators = {
    validateCalculationInput,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
