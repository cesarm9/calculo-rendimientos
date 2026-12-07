(function (root) {
  const YieldApp = (root.YieldApp = root.YieldApp || {});
  YieldApp.UI = YieldApp.UI || {};

  function getDomElements() {
    return {
      instrumentSelector: document.getElementById('instrument-selector'),
      entriesContainer: document.getElementById('entries-container'),
      summaryContainer: document.getElementById('summary-container'),
      nuSyncStatus: document.getElementById('nu-sync-status'),
      refreshNuBtn: document.getElementById('refresh-nu-btn'),
    };
  }

  YieldApp.UI.Dom = {
    getDomElements,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
