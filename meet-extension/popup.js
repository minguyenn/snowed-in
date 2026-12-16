const DEF = { enabled: true, frozen: false, pile: true, resetAt: 0 };
chrome.storage.local.get(DEF, (s) => {
  for (const k of ['enabled', 'pile', 'frozen']) {
    const el = document.getElementById(k);
    el.checked = !!s[k];
    el.addEventListener('change', () => chrome.storage.local.set({ [k]: el.checked }));
  }
});
document.getElementById('reset').addEventListener('click', () => chrome.storage.local.set({ resetAt: Date.now() }));
