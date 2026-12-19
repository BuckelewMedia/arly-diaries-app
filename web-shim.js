// Lets the app run as a normal website (GitHub Pages) instead of inside Claude.
// It provides the same small "claude.use(name)" interface the app already uses:
//  - "sample"    -> your own AI helper (config.js AI_URL), or null when not set
//  - "dictation" -> the phone browser's built-in speech recognition, when it exists
//  - everything else -> null, so the app falls back to its free features
(() => {
  window.ARLY_WEB = true;
  // The Creator view needs Claude; on the website the owner page (admin.html) does that job.
  try { const st = document.createElement('style'); st.textContent = '#creatorLink{display:none!important}'; document.head.appendChild(st); } catch (e) {}
  const cfg = window.ARLY_CONFIG || {};

  function aiShim() {
    if (!cfg.AI_URL) return null;
    return {
      async json(prompt, opts) {
        if (window.arlyTeaser && arlyTeaser.locked()) { arlyTeaser.sheet(); throw Object.assign(new Error('Claim your free beta spot to use Arly AI'), {code: 'ai_pass'}); }
        const images = opts && opts.images && opts.images.length ? await Promise.all(opts.images.slice(0, 3).map(toJpeg)) : undefined;
        const r = await fetch(cfg.AI_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({prompt, fast: !!(opts && opts.fast), audio: (opts && opts.audio) || undefined, images, pass: window.arlyBeta ? arlyBeta.pass() : undefined})});
        let d = null; try { d = await r.json(); } catch (e) {}
        if (r.status === 403 && d && d.error === 'pass') { if (window.arlyBeta) arlyBeta.lock(); throw Object.assign(new Error('Claim your free beta spot to use Arly AI'), {code: 'ai_pass'}); }
        if (!r.ok) throw Object.assign(new Error((d && d.error) || ('AI service error ' + r.status)), {code: 'ai_' + r.status});
        if (d && d.error) throw new Error(d.error);
        window.ARLY_AI_V = (d && d.v) || 1;
        if (images && window.ARLY_AI_V < 4) throw new Error('Photo reading turns on after the AI helper update');
        return d.result;
      },
      async limits() { return {images: true}; }
    };
  }

  // Shrink a photo to a JPEG (max 1600 px) so it uploads fast on mobile data.
  function toJpeg(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        res({data: c.toDataURL('image/jpeg', 0.82).split(',')[1], mime: 'image/jpeg'});
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Could not open that photo')); };
      img.src = url;
    });
  }

  // Natural voices: ask the helper for lifelike speech, play it, fall back to the phone voice.
  let actx = null; const vcache = new Map();
  const unlock = () => { try { if (!actx) { const C = window.AudioContext || window.webkitAudioContext; actx = new C(); } if (actx.state === 'suspended') actx.resume(); } catch (e) {} };
  addEventListener('touchend', unlock, {capture: true}); addEventListener('click', unlock, {capture: true});
  let playing = null;
  window.arlyVoice = {
    stop() { try { playing && playing.stop(); } catch (e) {} playing = null; },
    async speak(text, lang) {
      if (!cfg.AI_URL || !text || window.ARLY_NO_NATURAL || (window.arlyTeaser && arlyTeaser.locked())) return false;
      unlock(); if (!actx) return false;
      const key = lang + '|' + text;
      try {
        let d = vcache.get(key);
        if (!d) {
          const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 4500);
          const r = await fetch(cfg.AI_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({tts: {text, lang}, pass: window.arlyBeta ? arlyBeta.pass() : undefined}), signal: ctl.signal});
          clearTimeout(timer);
          if (!r.ok) { if (r.status === 400) window.ARLY_NO_NATURAL = true; return false; } // older helper: stop asking
          d = await r.json(); if (!d || !d.audio) return false; vcache.set(key, d);
        }
        const bin = atob(d.audio), n = bin.length >> 1, buf = actx.createBuffer(1, n, d.rate || 24000), ch = buf.getChannelData(0);
        for (let i = 0; i < n; i++) { let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v > 32767) v -= 65536; ch[i] = v / 32768; }
        this.stop(); try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
        const src = actx.createBufferSource(); src.buffer = buf; src.connect(actx.destination); src.onended = () => { if (playing === src) playing = null; dispatchEvent(new Event('arlyvoice-end')); }; src.start(); playing = src;
        return true;
      } catch (e) { return false; }
    }
  };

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
        // Owner (Arly) on this phone: turns on the My view / Tester view switch and her private trip.
        if (name === 'user') return Promise.resolve(window.arlyBeta && arlyBeta.owner() ? {isOwner: async () => true, id: async () => 'owner'} : null);
        return Promise.resolve(null);
      }
    };
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
