// Lets the app run as a normal website (GitHub Pages) instead of inside Claude.
// It provides the same small "claude.use(name)" interface the app already uses:
//  - "sample"    -> your own AI helper (config.js AI_URL), or null when not set
//  - "dictation" -> the phone browser's built-in speech recognition, when it exists
//  - everything else -> null, so the app falls back to its free features
(() => {
  window.ARLY_WEB = true;
  const cfg = window.ARLY_CONFIG || {};

  function aiShim() {
    if (!cfg.AI_URL) return null;
    return {
      async json(prompt, opts) {
        if (opts && opts.images && opts.images.length) throw Object.assign(new Error('Photos need the full app'), {code: 'unsupported'});
        const r = await fetch(cfg.AI_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({prompt, fast: !!(opts && opts.fast), audio: (opts && opts.audio) || undefined})});
        let d = null; try { d = await r.json(); } catch (e) {}
        if (!r.ok) throw Object.assign(new Error((d && d.error) || ('AI service error ' + r.status)), {code: 'ai_' + r.status});
        if (d && d.error) throw new Error(d.error);
        window.ARLY_AI_V = (d && d.v) || 1;
        return d.result;
      },
      async limits() { return {images: false}; }
    };
  }

  function dictationShim() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    let rec = null, stateCb = () => {}, partialCb = () => {};
    const lang = () => {
      const target = document.activeElement && document.activeElement.id;
      const mode = (window.S && window.S.mode) || 'heard';
      const listenJa = mode === 'heard' || target === 'theirReply' || (window.__micTarget === 'theirReply');
      if (listenJa && window.__micTarget !== 'myReply') return 'ja-JP';
      return ({es: 'es-ES', it: 'it-IT', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE'})[(window.S && window.S.lang) || 'en'] || 'en-US';
    };
    return {
      onState(cb) { stateCb = cb; },
      onPartial(cb) { partialCb = cb; },
      onFinal(cb) {},
      async start() {
        if (rec) try { rec.abort(); } catch (e) {}
        rec = new SR();
        rec.lang = lang(); rec.interimResults = true; rec.continuous = false;
        rec.onstart = () => stateCb({state: 'listening'});
        rec.onresult = e => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; partialCb({text: t}); };
        rec.onerror = e => { stateCb({state: 'idle'}); if (e.error === 'not-allowed') throw Object.assign(new Error('Microphone blocked'), {code: 'not_granted'}); };
        rec.onend = () => { stateCb({state: 'idle'}); rec = null; };
        rec.start();
      },
      async stop() { if (rec) try { rec.stop(); } catch (e) {} }
    };
  }

  if (!window.claude) {
    window.claude = {
      use(name) {
        if (name === 'sample') return Promise.resolve(aiShim());
        if (name === 'dictation') return Promise.resolve(dictationShim());
        return Promise.resolve(null);
      }
    };
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
