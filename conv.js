// Smart mic + face-to-face mode (web version).
// The smart mic records your voice, sends the sound to the Arly AI helper, and Gemini
// works out who spoke (Japanese or the traveler's language), writes it down and translates it.
// The app then speaks the translation out loud for the other person.
// If the helper can't take audio yet, it falls back to the phone's own speech recognition.
(() => {
  if (!window.ARLY_WEB) return;
  const A = () => window.__arly;
  const T = {
    listening: {en:'Listening… speak now', es:'Escuchando… habla ahora', it:'Ti ascolto… parla ora', pt:'Ouvindo… fale agora', fr:'J’écoute… parlez', de:'Ich höre… sprich jetzt'},
    jaListen: '聞いています…どうぞ',
    thinking: {en:'Translating…', es:'Traduciendo…', it:'Traduco…', pt:'Traduzindo…', fr:'Traduction…', de:'Übersetze…'},
    tapStop: {en:'Tap to stop', es:'Toca para parar', it:'Tocca per fermare', pt:'Toque para parar', fr:'Touchez pour arrêter', de:'Tippen zum Stoppen'},
    nothing: {en:'I didn’t catch that. Tap and try again.', es:'No te entendí. Toca e inténtalo otra vez.', it:'Non ho capito. Tocca e riprova.', pt:'Não entendi. Toque e tente de novo.', fr:'Je n’ai pas compris. Touchez et réessayez.', de:'Nicht verstanden. Tippe und versuch es nochmal.'},
    noMic: {en:'Microphone is blocked. Allow it in your browser settings, or type below.', es:'El micrófono está bloqueado. Permítelo en los ajustes del navegador o escribe abajo.', it:'Il microfono è bloccato. Consentilo nelle impostazioni del browser o scrivi sotto.', pt:'O microfone está bloqueado. Permita nas configurações do navegador ou digite abaixo.', fr:'Le micro est bloqué. Autorisez-le dans les réglages du navigateur ou écrivez ci-dessous.', de:'Das Mikrofon ist blockiert. Erlaube es in den Browser-Einstellungen oder tippe unten.'},
    noAI: {en:'Live translation isn’t connected right now. The phrasebook and staff cards still work.', es:'La traducción en vivo no está conectada ahora. El libro de frases y las tarjetas siguen funcionando.', it:'La traduzione dal vivo non è collegata ora. Frasario e schede funzionano.', pt:'A tradução ao vivo não está conectada agora. O guia de frases e os cartões funcionam.', fr:'La traduction en direct n’est pas connectée. Le guide et les cartes fonctionnent.', de:'Live-Übersetzung ist gerade nicht verbunden. Sprachführer und Karten funktionieren.'},
    you: {en:'You', es:'Tú', it:'Tu', pt:'Você', fr:'Vous', de:'Du'},
    close: {en:'✕ Close', es:'✕ Cerrar', it:'✕ Chiudi', pt:'✕ Fechar', fr:'✕ Fermer', de:'✕ Schließen'},
    f2fHint: {en:'Put the phone on the table between you. Either of you can tap the mic and talk.', es:'Pon el teléfono en la mesa entre los dos. Cualquiera puede tocar el micrófono y hablar.', it:'Metti il telefono sul tavolo tra voi. Chiunque può toccare il microfono e parlare.', pt:'Coloque o celular na mesa entre vocês. Qualquer um pode tocar no microfone e falar.', fr:'Posez le téléphone entre vous. Chacun peut toucher le micro et parler.', de:'Leg das Handy zwischen euch. Jeder kann aufs Mikro tippen und sprechen.'},
    again: {en:'Tap the mic again and speak.', es:'Toca el micrófono otra vez y habla.', it:'Tocca di nuovo il microfono e parla.', pt:'Toque no microfone de novo e fale.', fr:'Touchez à nouveau le micro et parlez.', de:'Tippe nochmal aufs Mikro und sprich.'},
    replay: {en:'🔊 Again', es:'🔊 Otra vez', it:'🔊 Ancora', pt:'🔊 De novo', fr:'🔊 Encore', de:'🔊 Nochmal'}
  };
  const L = o => typeof o === 'string' ? o : (o[A()?.lang?.() || 'en'] || o.en);

  // ---------- Recording to WAV (works on iPhone, Android and computers) ----------
  let rec = null;
  async function startRecording(onLevel, onAutoStop) {
    const stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true, channelCount: 1}});
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    if (ctx.state === 'suspended') await ctx.resume();
    const src = ctx.createMediaStreamSource(stream);
    const proc = ctx.createScriptProcessor(4096, 1, 1);
    const chunks = []; let heard = false, quietFor = 0, total = 0, loudFor = 0, floor = 0, floorN = 0;
    const started = Date.now();
    proc.onaudioprocess = e => {
      const d = e.inputBuffer.getChannelData(0); chunks.push(new Float32Array(d));
      let sum = 0; for (let i = 0; i < d.length; i++) sum += d[i] * d[i];
      const rms = Math.sqrt(sum / d.length); onLevel && onLevel(rms);
      const dt = d.length / ctx.sampleRate; total += dt;
      // Learn the room's background level in the first moment, then count anything clearly above it as speech.
      // (iPhones record quietly with noise reduction on, so a fixed loudness level missed normal voices.)
      if (total < 0.35 && !heard) { floor = (floor * floorN + rms) / (floorN + 1); floorN++; }
      const speaking = rms > Math.max(0.006, Math.min(0.03, floor * 2.5 + 0.004));
      if (speaking) { loudFor += dt; quietFor = 0; if (loudFor > 0.15) heard = true; } else { quietFor += dt; loudFor = 0; }
      // Stop by itself after ~1 s of quiet once someone has spoken, after 20 s, or after 6 s with no speech.
      if ((heard && quietFor > 1.0 && total > 0.8) || total > 20 || (!heard && total > 6)) onAutoStop && onAutoStop();
    };
    src.connect(proc); proc.connect(ctx.destination);
    rec = {stream, ctx, src, proc, chunks, rate: ctx.sampleRate, started, heardRef: () => heard, totalRef: () => total};
  }
  function stopRecording(manual) {
    if (!rec) return null;
    const r = rec; rec = null;
    try { r.proc.disconnect(); r.src.disconnect(); } catch (e) {}
    r.stream.getTracks().forEach(t => t.stop());
    try { r.ctx.close(); } catch (e) {}
    // If you tapped stop yourself, send what was recorded even if it sounded quiet; the AI decides if anyone spoke.
    if (!r.heardRef() && !(manual && r.totalRef() > 0.6)) return {empty: true};
    // Join, downsample to 16 kHz mono, encode 16-bit WAV, base64.
    let len = 0; r.chunks.forEach(c => len += c.length);
    const all = new Float32Array(len); let o = 0; r.chunks.forEach(c => { all.set(c, o); o += c.length; });
    let lo = 0, hi = all.length; const win = Math.floor(r.rate * 0.05), keep = Math.floor(r.rate * 0.25);
    const loud = i => { let m = 0; for (let j = i; j < Math.min(all.length, i + win); j++) m = Math.max(m, Math.abs(all[j])); return m > 0.015; };
    while (lo + win < hi && !loud(lo)) lo += win;
    while (hi - win > lo && !loud(hi - win)) hi -= win;
    lo = Math.max(0, lo - keep); hi = Math.min(all.length, hi + keep);
    const clip = hi - lo > r.rate * 0.4 ? all.subarray(lo, hi) : all;
    const ratio = r.rate / 16000, outLen = Math.floor(clip.length / ratio);
    const pcm = new Int16Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const a = Math.floor(i * ratio), b = Math.min(clip.length, Math.floor((i + 1) * ratio)); let s = 0;
      for (let j = a; j < b; j++) s += clip[j]; s = s / Math.max(1, b - a);
      pcm[i] = Math.max(-32768, Math.min(32767, s * 32767));
    }
    const buf = new ArrayBuffer(44 + pcm.length * 2), v = new DataView(buf);
    const w = (p, str) => { for (let i = 0; i < str.length; i++) v.setUint8(p + i, str.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true);
    v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.length * 2, true);
    new Int16Array(buf, 44).set(pcm);
    const bytes = new Uint8Array(buf); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return {data: btoa(bin), mime: 'audio/wav'};
  }

  window.arlyRec = {start: startRecording, stop: stopRecording, active: () => !!rec};

  // ---------- Ask the AI: who spoke, what they said, the translation ----------
  async function understand(audio) {
    const s = A().sample; if (!s) throw Object.assign(new Error('no ai'), {code: 'noai'});
    const lang = A().langName();
    const prompt = `This is a short recording from a face-to-face conversation in Japan between a traveler, who speaks ${lang}, and a Japanese person.
Listen and decide who is speaking: if the speech is Japanese, it is the Japanese person; otherwise it is the traveler (they may speak ${lang} or another language).
If the speaker is the Japanese person: "speaker":"ja", "japanese" = exactly what they said in natural written Japanese, "meaning" = its translation in ${lang}.
If the speaker is the traveler: "speaker":"traveler", "heard" = what they said, "japanese" = the most natural, polite Japanese way to say it, "meaning" = what they said, cleaned up, in ${lang}.
If there is no clear speech, return {"speaker":"none"}.
Reply with only this JSON: {"speaker":"","heard":"","japanese":"","meaning":""}`;
    return s.json(prompt, {fast: true, audio});
  }

  // Fallback: phone speech recognition in one language, then the normal text translation.
  function dictateOnce(langCode) {
    return new Promise((res, rej) => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return rej(new Error('nosr'));
      const r = new SR(); r.lang = langCode; r.interimResults = false; r.continuous = false; let got = '';
      r.onresult = e => { for (let i = 0; i < e.results.length; i++) got += e.results[i][0].transcript; };
      r.onerror = e => rej(e); r.onend = () => res(got); r.start();
    });
  }

  let audioOK = true; // becomes false if the helper turns audio down (older helper)

  async function talkOnce(ui) {
    const a = A(); if (!a || !a.sample) { ui.msg(L(T.noAI)); return; }
    if (!audioOK || !navigator.mediaDevices?.getUserMedia) return fallbackTurn(ui);
    let stopped = false;
    const finish = async (manual) => {
      if (stopped) return; stopped = true; ui.state('thinking');
      const audio = stopRecording(manual === true);
      if (!audio || audio.empty) { ui.state('idle'); ui.msg(L(T.nothing)); return; }
      try {
        const o = await understand(audio);
        if ((window.ARLY_AI_V || 1) < 3) { audioOK = false; ui.state('idle'); ui.msg(L(T.again)); return; } // older helper ignores sound: switch to phone speech recognition
        handleResult(o, ui);
      } catch (e) {
        const m = String(e && e.message || '');
        if (/Bad request|400|audio|inline|mime|INVALID_ARGUMENT/i.test(m)) { audioOK = false; ui.state('idle'); ui.msg(''); return fallbackTurn(ui); }
        ui.state('idle'); ui.msg((a.tr ? a.tr('Translation didn’t work.') : 'Translation didn’t work.') + (m ? ' (' + m + ')' : ''));
      }
    };
    ui.stopFn = finish;
    try {
      await startRecording(lv => ui.level(lv), () => finish());
      ui.state('listening');
    } catch (e) { ui.state('idle'); ui.msg(L(T.noMic)); }
  }

  async function fallbackTurn(ui) {
    // Without audio support: listen in the traveler's language first (the usual starter).
    const code = ({en: 'en-US', es: 'es-ES', it: 'it-IT', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE'})[A().lang()] || 'en-US';
    const who = ui.nextWho || 'me';
    ui.state('listening');
    try {
      const said = (await dictateOnce(who === 'them' ? 'ja-JP' : code)).trim();
      if (!said) { ui.state('idle'); ui.msg(L(T.nothing)); return; }
      ui.state('thinking');
      const o = await interpText(said, who);
      handleResult(who === 'them' ? {speaker: 'ja', japanese: o.japanese, meaning: o.meaning} : {speaker: 'traveler', heard: said, japanese: o.japanese, meaning: o.meaning}, ui);
    } catch (e) { ui.state('idle'); ui.msg(L(T.nothing)); }
  }
  async function interpText(text, who) {
    const lang = A().langName();
    const task = who === 'them' ? `A Japanese speaker said: "${text}". Translate it into ${lang}.` : `The traveler wants to say this to a Japanese person: "${text}". Give the most natural, polite Japanese way to say it.`;
    return A().sample.json(`You are a quick interpreter for a traveler in Japan. ${task}\nReply with only this JSON: {"japanese":"","meaning":""} ("meaning" is in ${lang}).`, {fast: true});
  }

  function handleResult(o, ui) {
    if (!o || o.speaker === 'none' || !o.japanese) { ui.state('idle'); ui.msg(L(T.nothing)); return; }
    const who = o.speaker === 'ja' ? 'them' : 'me';
    const turn = {who, o: {japanese: o.japanese, meaning: o.meaning || ''}, heard: who === 'me' ? (o.heard || o.meaning) : o.japanese};
    A().addTurn(turn);
    ui.state('idle'); ui.msg(''); ui.show(turn);
    if (who === 'me') A().say(o.japanese); else if (o.meaning) A().sayMe(o.meaning);
    ui.nextWho = who === 'me' ? 'them' : 'me';
  }

  // ---------- Smart mic on the Speak page ----------
  const pageUI = {
    nextWho: 'me', stopFn: null,
    btn: () => document.getElementById('smartMic'),
    state(st) {
      const b = this.btn(); if (!b) return; b.dataset.st = st;
      const lb = b.querySelector('.sm-l'), sm = b.querySelector('small');
      if (!lb) { window.renderConvBar && renderConvBar(); return; }
      if (st === 'listening') { lb.innerHTML = '<span class="sm-dot" aria-hidden="true"></span>' + L(T.listening); if (sm) sm.textContent = L(T.tapStop); }
      else if (st === 'thinking') { lb.innerHTML = '<span class="sm-spin" aria-hidden="true"></span>' + L(T.thinking); if (sm) sm.textContent = ''; }
      else window.renderConvBar && renderConvBar();
    },
    level(v) { const b = this.btn(); if (b) b.style.setProperty('--lv', Math.min(1, v * 12).toFixed(2)); },
    msg(m) { const st = document.getElementById('smartStatus'); if (st) st.textContent = m; if (m && window.flash) flash(m, 7000); },
    show() { const el = document.getElementById('latestTurn'); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); }
  };

  // ---------- Face-to-face overlay ----------
  let f2f = null;
  function openF2F() {
    if (f2f) return;
    f2f = document.createElement('div'); f2f.id = 'f2f';
    f2f.innerHTML = `<div class="f2-half f2-top" lang="ja"><div class="f2-text" id="f2Ja">こんにちは！話してください。<small>マイクを押して話してください。自動で翻訳します。</small></div><button class="f2-mic" data-f2mic="1" aria-label="話す">🎙</button></div>
      <div class="f2-mid"><button class="f2-x" id="f2Close">${L(T.close)}</button><button class="f2-rep" id="f2Rep">${L(T.replay)}</button></div>
      <div class="f2-half f2-bot"><div class="f2-text" id="f2Me">${L(T.f2fHint)}</div><button class="f2-mic" data-f2mic="1" aria-label="Talk">🎙</button></div>`;
    document.body.appendChild(f2f); document.body.style.overflow = 'hidden';
  }
  function closeF2F() { if (rec) stopRecording(); if (f2f) { f2f.remove(); f2f = null; document.body.style.overflow = ''; } }
  let lastTurn = null;
  const f2fUI = {
    nextWho: 'me', stopFn: null,
    state(st) {
      if (!f2f) return; f2f.dataset.st = st;
      f2f.querySelectorAll('.f2-mic').forEach(m => m.textContent = st === 'listening' ? '■' : st === 'thinking' ? '⏳' : '🎙');
      if (st === 'listening') { f2f.querySelector('#f2Ja').innerHTML = T.jaListen; f2f.querySelector('#f2Me').textContent = L(T.listening); }
      if (st === 'thinking') { f2f.querySelector('#f2Me').textContent = L(T.thinking); }
    },
    level(v) { if (f2f) f2f.style.setProperty('--lv', Math.min(1, v * 12).toFixed(2)); },
    msg(m) { if (f2f && m) f2f.querySelector('#f2Me').textContent = m; },
    show(t) {
      if (!f2f) return; lastTurn = t; const e = s => window.esc ? esc(s) : s;
      f2f.querySelector('#f2Ja').innerHTML = t.who === 'me' ? `<b>${e(t.o.japanese)}</b>` : `<span class="f2-said">${e(t.o.japanese)}</span>`;
      f2f.querySelector('#f2Me').innerHTML = t.who === 'me' ? `<span class="f2-said">${L(T.you)}: ${e(t.o.meaning || t.heard || '')}</span>` : `<b>${e(t.o.meaning)}</b>`;
    }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.smart) { const sm = document.getElementById('smartMic'); if (sm) { sm.scrollIntoView({behavior: 'smooth', block: 'center'}); sm.click(); } return; }
    if (b.dataset.f2f) { openF2F(); return; }
    if (b.id === 'smartMic') { if (rec && pageUI.stopFn) pageUI.stopFn(true); else if (b.dataset.st !== 'thinking') talkOnce(pageUI); }
    else if (b.id === 'f2fBtn') openF2F();
    else if (b.id === 'f2Close') closeF2F();
    else if (b.id === 'f2Rep') { if (lastTurn) { if (lastTurn.who === 'me') A().say(lastTurn.o.japanese); else A().sayMe(lastTurn.o.meaning); } }
    else if (b.dataset.f2mic) { if (rec && f2fUI.stopFn) f2fUI.stopFn(true); else if (f2f?.dataset.st !== 'thinking') talkOnce(f2fUI); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && f2f) closeF2F(); });

  const css = document.createElement('style');
  css.textContent = `.smartrow{display:grid;gap:8px;margin-top:10px}
.smartmic{width:100%;min-height:72px;border-radius:20px;background:#2e251e;color:#fffaf3;font-size:20px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;--lv:0;box-shadow:0 0 0 calc(var(--lv) * 10px) rgba(93,114,84,.35);transition:box-shadow .08s}
.smartmic small{font-size:13px;font-weight:500;opacity:.85}\n.smartmic .sm-l{display:inline-flex;align-items:center;gap:10px}\n.sm-dot{width:12px;height:12px;border-radius:3px;background:currentColor;flex:none}\n.sm-spin{width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;flex:none;animation:smspin .8s linear infinite}\n@keyframes smspin{to{transform:rotate(360deg)}}\n@media (prefers-reduced-motion:reduce){.sm-spin{animation:none}}
.smartmic[data-st=listening]{background:#a84a3f}.smartmic[data-st=thinking]{background:#6b5a4c}
.f2fbtn{width:100%;min-height:48px;border-radius:999px;font-weight:700}
#f2f{position:fixed;inset:0;z-index:500;background:#fffaf3;display:grid;grid-template-rows:1fr auto 1fr;--lv:0}
.f2-half{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px 22px;text-align:center}
.f2-top{transform:rotate(180deg);background:#f0dbd2}.f2-bot{background:#e5eadf}
.f2-text{font-size:24px;line-height:1.35;color:#2e251e;max-width:560px}.f2-text b{font-size:34px;line-height:1.3;display:block}
.f2-text small{display:block;font-size:15px;color:#6b4f3a;margin-top:8px}.f2-said{font-size:19px;color:#6b4f3a}
.f2-mic{width:86px;height:86px;border-radius:50%;background:#2e251e;color:#fff;font-size:34px;border:0;box-shadow:0 0 0 calc(var(--lv) * 16px) rgba(93,114,84,.35)}
#f2f[data-st=listening] .f2-mic{background:#a84a3f}
.f2-mid{display:flex;justify-content:center;gap:10px;padding:8px;background:#fffaf3;border-top:1px solid #e6d6c8;border-bottom:1px solid #e6d6c8}
.f2-mid button{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #e6d6c8;background:#fff;font-weight:700;color:#2e251e}`;
  document.head.appendChild(css);
})();
