(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});
  YieldApp.UI = YieldApp.UI || {};

  const currencyFormatter = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
  });

  const percentFormatter = new Intl.NumberFormat('es-MX', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  function formatRateLabel(instrument) {
    if (Array.isArray(instrument.tiers) && instrument.tiers.length > 0) {
      return `${percentFormatter.format(instrument.annualRate)} (por tramos)`;
    }
    if (Number.isFinite(instrument.capAmount) && instrument.capAmount > 0) {
      return `${percentFormatter.format(instrument.annualRate)} (tope ${currencyFormatter.format(instrument.capAmount)})`;
    }
    return percentFormatter.format(instrument.annualRate);
  }

  function populateInstrumentSelector(selectEl, institutions) {
    const groups = institutions
      .map((inst) => {
        const options = inst.instruments
          .map(
            (item) =>
              `<option value="${item.id}">${inst.name} — ${item.name} (${percentFormatter.format(item.annualRate)})</option>`
          )
          .join('');
        return `<optgroup label="${inst.name}">${options}</optgroup>`;
      })
      .join('');

    selectEl.innerHTML = `<option value="">-- Selecciona un banco e instrumento --</option>${groups}`;
  }

  function renderEntriesTable(container, calculatedEntries) {
    if (!calculatedEntries || calculatedEntries.length === 0) {
      container.innerHTML =
        '<p>Aún no has seleccionado ningún instrumento. Elige uno en el menú de arriba.</p>';
      return;
    }

    const rowsHtml = calculatedEntries
      .map(
        (item) => `
        <tr data-entry-id="${item.entryId}">
          <td>
            <div class="institution-cell">
              <span class="institution-name">${item.institution.name}</span>
              <span class="instrument-name">${item.instrument.name}</span>
              <span class="badge">${formatRateLabel(item.instrument)}</span>
              <small class="instrument-notes">${item.instrument.notes || ''}</small>
            </div>
          </td>
          <td>
            <input
              type="number"
              class="cell-input cell-input-rate"
              data-field="customRatePercent"
              min="0"
              step="0.01"
              value="${Number.isFinite(item.ratePercent) ? item.ratePercent : ''}"
              aria-label="Tasa anual en porcentaje para ${item.instrument.name}"
            />
          </td>
          <td>
            <input
              type="number"
              class="cell-input"
              data-field="amount"
              min="1"
              step="any"
              value="${Number.isFinite(item.amount) ? item.amount : ''}"
              aria-label="Monto para ${item.instrument.name}"
            />
          </td>
          <td>
            <input
              type="number"
              class="cell-input cell-input-days"
              data-field="days"
              min="1"
              step="1"
              value="${Number.isFinite(item.days) ? item.days : ''}"
              aria-label="Plazo en días para ${item.instrument.name}"
            />
          </td>
          <td class="text-success" data-output="grossInterest">
            ${item.valid ? currencyFormatter.format(item.grossInterest) : '—'}
          </td>
          <td data-output="finalAmount">
            <span data-output="finalAmountValue">${item.valid ? currencyFormatter.format(item.finalAmount) : '—'}</span>
            <small class="row-error" data-output="error">${item.valid ? '' : item.errors.join(' ')}</small>
          </td>
          <td>
            <button type="button" class="btn-remove" data-action="remove">Quitar</button>
          </td>
        </tr>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="results-table-wrapper">
        <table class="results-table">
          <thead>
            <tr>
              <th>Banco / Instrumento</th>
              <th>Tasa (%)</th>
              <th>Monto (MXN)</th>
              <th>Plazo (días)</th>
              <th>Rendimiento Bruto</th>
              <th>Monto Final</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function updateRowOutputs(container, calculatedEntry) {
    const row = container.querySelector(`tr[data-entry-id="${calculatedEntry.entryId}"]`);
    if (!row) return;

    const grossEl = row.querySelector('[data-output="grossInterest"]');
    const finalValueEl = row.querySelector('[data-output="finalAmountValue"]');
    const errorEl = row.querySelector('[data-output="error"]');

    if (calculatedEntry.valid) {
      grossEl.textContent = currencyFormatter.format(calculatedEntry.grossInterest);
      finalValueEl.textContent = currencyFormatter.format(calculatedEntry.finalAmount);
      errorEl.textContent = '';
    } else {
      grossEl.textContent = '—';
      finalValueEl.textContent = '—';
      errorEl.textContent = calculatedEntry.errors.join(' ');
    }
  }

  function renderSummary(container, totals, hasEntries) {
    if (!hasEntries) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }

    container.hidden = false;
    container.innerHTML = `
      <div class="summary-item">
        <span class="summary-label">Total invertido</span>
        <span class="summary-value">${currencyFormatter.format(totals.totalPrincipal)}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Rendimiento bruto total</span>
        <span class="summary-value text-success">${currencyFormatter.format(totals.totalGrossInterest)}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Monto final total</span>
        <span class="summary-value">${currencyFormatter.format(totals.totalFinalAmount)}</span>
      </div>
    `;
  }

  function renderNuSyncStatus(statusEl, syncResult) {
    if (!statusEl) return;

    const nuData = syncResult?.nu?.data;
    const mpResult = syncResult?.mercadopago;

    const nuLabel = nuData
      ? `Nu: ${nuData.periodKey}${nuData.vigencia ? ` (vigencia ${nuData.vigencia})` : ''} [${syncResult.nu.source}]`
      : 'Nu: base';

    const mpLabel = mpResult?.ok
      ? `MP: actualizado [${mpResult.source}]`
      : 'MP: base';

    statusEl.textContent = `${nuLabel} · ${mpLabel} · Revolut: tasa fija local (sitio bloquea crawling)`;
  }

  YieldApp.UI.Renderer = {
    populateInstrumentSelector,
    renderEntriesTable,
    updateRowOutputs,
    renderSummary,
    renderNuSyncStatus,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
