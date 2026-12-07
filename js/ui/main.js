(function (root) {
  const { getInstitutions, findInstrument, calculateEntry, calculateEntries } = root.YieldApp.Service;
  const { syncAllRates } = root.YieldApp.RatesCrawler;
  const { getDomElements } = root.YieldApp.UI.Dom;
  const {
    populateInstrumentSelector,
    renderEntriesTable,
    updateRowOutputs,
    renderSummary,
    renderNuSyncStatus,
  } = root.YieldApp.UI.Renderer;

  function init() {
    const dom = getDomElements();
    let nextId = 1;
    let selectedEntries = [];

    const refreshCatalogAndView = () => {
      populateInstrumentSelector(dom.instrumentSelector, getInstitutions());
      const result = calculateEntries(selectedEntries);
      renderEntriesTable(dom.entriesContainer, result.entries);
      renderSummary(dom.summaryContainer, result.totals, selectedEntries.length > 0);
    };

    const runNuSync = async (forceRefresh = false) => {
      if (dom.refreshNuBtn) dom.refreshNuBtn.disabled = true;
      if (dom.nuSyncStatus && forceRefresh) {
        dom.nuSyncStatus.textContent = 'Consultando Nu y Mercado Pago...';
      }

      const syncResult = await syncAllRates({ forceRefresh });
      selectedEntries.forEach((entry) => {
        if (!entry.rateModified) {
          const found = findInstrument(entry.instrumentId);
          if (found) {
            entry.customRatePercent = Number((found.instrument.annualRate * 100).toFixed(2));
          }
        }
      });
      renderNuSyncStatus(dom.nuSyncStatus, syncResult);
      refreshCatalogAndView();

      if (dom.refreshNuBtn) dom.refreshNuBtn.disabled = false;
    };

    dom.instrumentSelector.addEventListener('change', (event) => {
      const instrumentId = event.target.value;
      if (!instrumentId) return;

      const found = findInstrument(instrumentId);
      const defaultRatePercent = found
        ? Number((found.instrument.annualRate * 100).toFixed(2))
        : 0;

      selectedEntries.push({
        entryId: `entry-${nextId++}`,
        instrumentId,
        amount: 10000,
        days: 30,
        customRatePercent: defaultRatePercent,
        rateModified: false,
      });

      event.target.value = '';
      refreshCatalogAndView();
    });

    dom.entriesContainer.addEventListener('input', (event) => {
      const input = event.target.closest('input[data-field]');
      if (!input) return;

      const row = input.closest('tr[data-entry-id]');
      if (!row) return;

      const entry = selectedEntries.find((item) => item.entryId === row.dataset.entryId);
      if (!entry) return;

      const field = input.dataset.field;
      entry[field] = input.value;
      if (field === 'customRatePercent') {
        entry.rateModified = true;
      }

      const updated = calculateEntry(entry);
      if (updated) {
        updateRowOutputs(dom.entriesContainer, updated);
      }

      const { totals } = calculateEntries(selectedEntries);
      renderSummary(dom.summaryContainer, totals, selectedEntries.length > 0);
    });

    dom.entriesContainer.addEventListener('click', (event) => {
      const removeBtn = event.target.closest('button[data-action="remove"]');
      if (!removeBtn) return;

      const row = removeBtn.closest('tr[data-entry-id]');
      if (!row) return;

      selectedEntries = selectedEntries.filter((item) => item.entryId !== row.dataset.entryId);
      refreshCatalogAndView();
    });

    if (dom.refreshNuBtn) {
      dom.refreshNuBtn.addEventListener('click', () => runNuSync(true));
    }

    refreshCatalogAndView();
    runNuSync(false);
  }

  document.addEventListener('DOMContentLoaded', init);
})(typeof globalThis !== 'undefined' ? globalThis : window);
