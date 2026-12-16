// Runs in the extension's own world: hands the page the extension's address and the popup's settings.
(() => {
  const DEF = { enabled: true, frozen: false, pile: true, resetAt: 0 };
  const root = document.documentElement;
  root.dataset.snowBase = chrome.runtime.getURL('');
  const push = (s) => {
    root.dataset.snowSettings = JSON.stringify(s);
    window.postMessage({ __snowVui: 1, settings: s }, location.origin);
  };
  chrome.storage.local.get(DEF, push);
  chrome.storage.onChanged.addListener((_, area) => { if (area === 'local') chrome.storage.local.get(DEF, push); });
})();
