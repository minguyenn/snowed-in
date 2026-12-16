// Runs inside the Meet page. When Meet asks for the camera, every frame goes through the glass effect
// before Meet sees it. Meet still thinks it is talking to your normal camera.
(() => {
  if (window.__snowVuiInstalled) return;
  window.__snowVuiInstalled = true;
  const md = navigator.mediaDevices;
  if (!md || !md.getUserMedia || !('MediaStreamTrackProcessor' in window) || !('MediaStreamTrackGenerator' in window)) return;
  const origGUM = md.getUserMedia.bind(md);
  const root = document.documentElement;
  const settings = { enabled: true, frozen: false, pile: true, resetAt: 0 };
  try { Object.assign(settings, JSON.parse(root.dataset.snowSettings || '{}')); } catch (e) {}

  let engine = null, loading = null, failed = false;
  const base = () => root.dataset.snowBase;
  const log = (...a) => console.log('[snowed-in]', ...a);

  window.addEventListener('message', (e) => {
    if (e.source !== window || !e.data || e.data.__snowVui !== 1 || !e.data.settings) return;
    const prevReset = settings.resetAt;
    Object.assign(settings, e.data.settings);
    if (engine) engine.set({ frozen: settings.frozen, pile: settings.pile, reset: settings.resetAt !== prevReset });
  });

  function ensureEngine(w, h) {
    if (engine || loading || failed || !base()) return;
    loading = import(base() + 'effect.js')
      .then((m) => {
        engine = m.createEngine({ base: base(), width: w, height: h, log });
        engine.set({ frozen: settings.frozen, pile: settings.pile });
        window.__snowVui = { status: () => engine.status() };
        log('on');
      })
      .catch((e) => { failed = true; console.error('[snowed-in] could not load the effect', e); });
  }

  function wrap(stream) {
    const src = stream.getVideoTracks()[0];
    if (!src) return stream;
    const processor = new MediaStreamTrackProcessor({ track: src });
    const out = new MediaStreamTrackGenerator({ kind: 'video' });

    const glass = new TransformStream({
      transform(frame, ctrl) {
        if (settings.enabled === false) { ctrl.enqueue(frame); return; }
        ensureEngine(frame.displayWidth, frame.displayHeight);
        if (!engine) { ctrl.enqueue(frame); return; }
        try {
          const canvas = engine.process(frame, frame.timestamp / 1000);
          const next = new VideoFrame(canvas, { timestamp: frame.timestamp, duration: frame.duration || undefined });
          frame.close();
          ctrl.enqueue(next);
        } catch (e) {
          console.error('[snowed-in]', e);
          ctrl.enqueue(frame);
        }
      },
    });
    processor.readable.pipeThrough(glass).pipeTo(out.writable).catch(() => {});

    // behave like the real camera track, so Meet's own controls keep working
    const stopOut = out.stop.bind(out);
    out.stop = () => { src.stop(); stopOut(); };
    src.addEventListener('ended', () => { try { stopOut(); } catch (e) {} });
    out.getSettings = () => src.getSettings();
    out.getConstraints = () => src.getConstraints();
    out.getCapabilities = () => (src.getCapabilities ? src.getCapabilities() : {});
    out.applyConstraints = (c) => src.applyConstraints(c);
    Object.defineProperty(out, 'label', { get: () => src.label });
    Object.defineProperty(out, 'contentHint', { get: () => src.contentHint, set: (v) => { src.contentHint = v; } });

    return new MediaStream([out, ...stream.getAudioTracks()]);
  }

  md.getUserMedia = async function (constraints) {
    const stream = await origGUM(constraints);
    try { if (constraints && constraints.video) return wrap(stream); } catch (e) { console.error('[snowed-in]', e); }
    return stream;
  };
})();
