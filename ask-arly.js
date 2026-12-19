// Ask Arly: a hands-free voice assistant on every page.
// Tap, ask anything out loud in your language. Arly knows your trip day, bookings, allergies and
// (if you allow it) where you are, answers out loud, and suggests places you can add to your day.
(() => {
  if (!window.ARLY_WEB) return;
  const X = () => window.__trip, A = () => window.__arly;
  const $ = id => document.getElementById(id);
  const esc = s => (window.esc ? window.esc(s) : String(s ?? ''));
  const LG = () => (X() && X().lang()) || 'en';
  const W = o => o[LG()] || o.en;
  const T = {
    fab: {en: 'Ask Arly', es: 'Pregúntale a Arly', it: 'Chiedi ad Arly', pt: 'Pergunte à Arly', fr: 'Demandez à Arly', de: 'Frag Arly'},
    hi: {en: 'Ask me anything about your trip. I’m listening…', es: 'Pregúntame lo que quieras de tu viaje. Te escucho…', it: 'Chiedimi qualsiasi cosa sul viaggio. Ti ascolto…', pt: 'Pergunte qualquer coisa sobre a viagem. Estou ouvindo…', fr: 'Posez-moi une question sur votre voyage. Je vous écoute…', de: 'Frag mich alles zu deiner Reise. Ich höre zu…'},
    think: {en: 'Thinking…', es: 'Pensando…', it: 'Ci penso…', pt: 'Pensando…', fr: 'Je réfléchis…', de: 'Ich überlege…'},
    talk: {en: '🎙 Tap and ask', es: '🎙 Toca y pregunta', it: '🎙 Tocca e chiedi', pt: '🎙 Toque e pergunte', fr: '🎙 Touchez et demandez', de: '🎙 Tippen und fragen'},
    stop: {en: '■ Listening… tap when done', es: '■ Escuchando… toca al terminar', it: '■ Ti ascolto… tocca alla fine', pt: '■ Ouvindo… toque ao terminar', fr: '■ J’écoute… touchez à la fin', de: '■ Ich höre… tippe, wenn fertig'},
    type: {en: 'Or type a question…', es: 'O escribe una pregunta…', it: 'O scrivi una domanda…', pt: 'Ou digite uma pergunta…', fr: 'Ou écrivez une question…', de: 'Oder tippe eine Frage…'},
    send: {en: 'Ask', es: 'Preguntar', it: 'Chiedi', pt: 'Perguntar', fr: 'Demander', de: 'Fragen'},
    keep: {en: 'Keep listening after each answer (hands-free)', es: 'Seguir escuchando después de cada respuesta (manos libres)', it: 'Continua ad ascoltare dopo ogni risposta (mani libere)', pt: 'Continuar ouvindo após cada resposta (mãos livres)', fr: 'Continuer d’écouter après chaque réponse (mains libres)', de: 'Nach jeder Antwort weiter zuhören (freihändig)'},
    add: {en: '＋ Add to my day', es: '＋ Agregar a mi día', it: '＋ Aggiungi alla giornata', pt: '＋ Adicionar ao meu dia', fr: '＋ Ajouter à ma journée', de: '＋ Zu meinem Tag'},
    go: {en: '🧭 Take me there', es: '🧭 Llévame', it: '🧭 Portami lì', pt: '🧭 Me leve lá', fr: '🧭 Emmène-moi', de: '🧭 Bring mich hin'},
    added: {en: 'Added to your day ✓', es: 'Agregado a tu día ✓', it: 'Aggiunto alla giornata ✓', pt: 'Adicionado ao seu dia ✓', fr: 'Ajouté à votre journée ✓', de: 'Zu deinem Tag hinzugefügt ✓'},
    you: {en: 'You asked', es: 'Preguntaste', it: 'Hai chiesto', pt: 'Você perguntou', fr: 'Vous avez demandé', de: 'Du hast gefragt'},
    say: {en: 'Say this', es: 'Di esto', it: 'Di’ questo', pt: 'Diga isto', fr: 'Dites ceci', de: 'Sag das'},
    noai: {en: 'Ask Arly needs the internet right now. Your trip, phrasebook and staff cards still work offline.', es: 'Arly necesita internet ahora. Tu viaje, frases y tarjetas siguen funcionando sin conexión.', it: 'Arly ha bisogno di internet ora. Viaggio, frasario e schede funzionano offline.', pt: 'A Arly precisa de internet agora. Viagem, frases e cartões funcionam offline.', fr: 'Arly a besoin d’internet. Voyage, phrases et cartes marchent hors ligne.', de: 'Arly braucht gerade Internet. Reise, Sprachführer und Karten gehen offline.'},
    nothing: {en: 'I didn’t catch that. Tap and ask again.', es: 'No te escuché bien. Toca y pregunta otra vez.', it: 'Non ho capito. Tocca e richiedi.', pt: 'Não entendi. Toque e pergunte de novo.', fr: 'Je n’ai pas compris. Touchez et redemandez.', de: 'Nicht verstanden. Tippe und frag nochmal.'},
    chips: {
      en: ['Where can I eat near me?', 'How do I get to my next stop?', 'Where’s the nearest trash can?', 'What should I not miss today?'],
      es: ['¿Dónde puedo comer cerca?', '¿Cómo llego a mi siguiente parada?', '¿Dónde hay un basurero cerca?', '¿Qué no me puedo perder hoy?'],
      it: ['Dove posso mangiare qui vicino?', 'Come arrivo alla prossima tappa?', 'Dov’è il cestino più vicino?', 'Cosa non devo perdermi oggi?'],
      pt: ['Onde posso comer perto?', 'Como chego à próxima parada?', 'Onde tem uma lixeira perto?', 'O que não posso perder hoje?'],
      fr: ['Où manger près d’ici ?', 'Comment aller à ma prochaine étape ?', 'Où est la poubelle la plus proche ?', 'Que ne pas manquer aujourd’hui ?'],
      de: ['Wo kann ich in der Nähe essen?', 'Wie komme ich zum nächsten Stopp?', 'Wo ist der nächste Mülleimer?', 'Was darf ich heute nicht verpassen?']
    }
  };
  let sheet = null, last = null, keep = false, busy = false;

  const fab = document.createElement('button');
  fab.className = 'aa-fab'; fab.id = 'aaFab';
  fab.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg><span>Arly</span>`;
  fab.setAttribute('aria-label', W(T.fab)); fab.title = W(T.fab);
  document.body.appendChild(fab);
  const syncFab = () => { const h = location.hash.slice(1) || 'home'; document.body.classList.toggle('aa-hide', h === 'translate' || !!sheet || !!document.getElementById('welcome') || !!document.getElementById('f2f') || !!document.getElementById('reelSheet')); fab.setAttribute('aria-label', W(T.fab)); fab.title = W(T.fab); };
  addEventListener('hashchange', syncFab); setInterval(syncFab, 1500); syncFab();

  function context() {
    let trip = '', stops = '', area = '', dayN = '', books = '';
    try {
      const t = window.getTrip(), d = t.days[window.S.day] || {};
      trip = t.name; dayN = 'Day ' + (window.S.day + 1); area = d.a || d.area || '';
      stops = (d.i || []).map(s => `${s[0] || ''} ${s[1]}`.trim()).join('; ');
      if (window.arlyBookings) books = arlyBookings.forDay(window.S.trip, window.S.day).map(b => `${b.time || ''} ${b.title} (${b.type})`).join('; ');
    } catch (e) {}
    let allergy = ''; try { const pk = JSON.parse(localStorage.getItem('arly-allergy') || '{}'); allergy = Object.keys(pk).filter(k => pk[k]).join(', '); } catch (e) {}
    let where = 'unknown (the traveler has not shared location)';
    try { if (typeof NEAR !== 'undefined' && NEAR.pos) where = `lat ${NEAR.pos.lat.toFixed(4)}, lon ${NEAR.pos.lon.toFixed(4)}`; } catch (e) {}
    const now = new Date();
    return `Traveler's language: ${A().langName()}. Page open: ${location.hash.slice(1) || 'home'}. Local time on their phone: ${now.toLocaleString('en-US', {weekday: 'short', hour: '2-digit', minute: '2-digit'})}.
Trip: ${trip}, ${dayN}${area ? ' (' + area + ')' : ''}. Today's stops in order: ${stops || 'none'}. Bookings today: ${books || 'none'}.
Food allergies/diet to avoid: ${allergy || 'none given'}. Current location: ${where}.`;
  }
  const PROMPT = (q, hasAudio) => `You are Arly, the warm, calm travel guide inside the Arly Diaries Japan app. ${hasAudio ? 'The recording is the traveler asking you something (any language).' : 'The traveler asks: "' + q + '"'}
${context()}
Answer in ${A().langName()}, like a friend who knows Japan well: 2-4 short spoken sentences, practical and specific to their day and place. Never invent exact opening hours, prices or train times; say to check if unsure. If food is involved, respect their allergies. If they need to say something to a Japanese person, include it.
Reply with only this JSON: {"heard":"their question, in ${A().langName()}","answer":"","places":[{"name":"","japanese":"","why":"one short line","q":"map search text with city, e.g. 'Ichiran Shibuya, Tokyo'"}],"say":{"japanese":"","romaji":"","meaning":""}}
Use at most 3 places, or an empty list. Use "say": null if no phrase is needed. If you could not hear a question, reply {"heard":"","answer":""}.`;

  function open() {
    if (sheet) return;
    sheet = document.createElement('div'); sheet.id = 'aaSheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', W(T.fab));
    sheet.innerHTML = `<div class="grab"></div><div class="row" style="justify-content:space-between;align-items:center"><h3>${window.arlyIcon ? '' : ''}${W(T.fab)}</h3><button class="ghost" id="aaClose" aria-label="Close" style="min-height:40px;min-width:40px;padding:0">✕</button></div>
      <p class="muted" id="aaStatus" role="status" style="margin:6px 0 0">${W(T.hi)}</p><div id="aaOut"></div>
      <button class="aa-mic" id="aaMic">${W(T.talk)}</button>
      <div class="aa-type"><input id="aaQ" placeholder="${esc(W(T.type))}" enterkeyhint="send"><button id="aaSend">${W(T.send)}</button></div>
      <div class="aa-chips">${(T.chips[LG()] || T.chips.en).map(c => `<button data-aaq="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <label class="kl"><input type="checkbox" id="aaKeep"${keep ? ' checked' : ''}> ${W(T.keep)}</label>`;
    document.body.appendChild(sheet); syncFab();
  }
  function close() { if (window.arlyRec && arlyRec.active()) arlyRec.stop(); if (window.arlyVoice) arlyVoice.stop(); if (sheet) { sheet.remove(); sheet = null; } fab.dataset.st = ''; syncFab(); }
  function state(s) {
    const m = $('aaMic'); fab.dataset.st = s; if (!m) return; m.dataset.st = s;
    m.textContent = s === 'listening' ? W(T.stop) : s === 'thinking' ? '⏳ ' + W(T.think) : W(T.talk);
    const st = $('aaStatus'); if (st && s === 'listening') st.textContent = W(T.hi);
    if (st && s === 'thinking') st.textContent = W(T.think);
  }

  async function listen() {
    if (busy) return; if (!A() || !A().sample) { const st = $('aaStatus'); if (st) st.textContent = W(T.noai); return; }
    if (!window.arlyRec || !navigator.mediaDevices?.getUserMedia) { const q = $('aaQ'); if (q) q.focus(); return; }
    let done = false;
    const finish = async () => {
      if (done) return; done = true; state('thinking');
      const audio = arlyRec.stop();
      if (!audio || audio.empty) { state('idle'); const st = $('aaStatus'); if (st) st.textContent = keep ? '' : W(T.nothing); return; }
      ask(null, audio);
    };
    window.__aaFinish = finish;
    try { await arlyRec.start(() => {}, () => finish()); state('listening'); }
    catch (e) { state('idle'); const st = $('aaStatus'); if (st) st.textContent = '🎙 ' + (e && e.name === 'NotAllowedError' ? 'Microphone is blocked. Allow it in your browser settings, or type below.' : W(T.nothing)); }
  }

  async function ask(q, audio) {
    if (!A() || !A().sample) { const st = $('aaStatus'); if (st) st.textContent = W(T.noai); return; }
    busy = true; state('thinking');
    try {
      const o = await A().sample.json(PROMPT(q, !!audio), audio ? {fast: true, audio} : {fast: true});
      busy = false;
      if (!o || !o.answer) { state('idle'); const st = $('aaStatus'); if (st) st.textContent = W(T.nothing); return; }
      last = o; show(o, q); state('idle');
      speak(o.answer);
    } catch (e) {
      busy = false; state('idle'); const st = $('aaStatus'); if (st) st.textContent = (e && e.message) ? '⚠️ ' + e.message : W(T.noai);
    }
  }
  function speak(text) {
    const lang = LG();
    const after = () => { if (keep && sheet) setTimeout(() => { if (sheet && !busy) listen(); }, 450); };
    if (window.arlyVoice) {
      arlyVoice.speak(text, lang).then(ok => {
        if (ok) { const h = () => { removeEventListener('arlyvoice-end', h); after(); }; addEventListener('arlyvoice-end', h); return; }
        device(text, lang, after);
      });
    } else device(text, lang, after);
  }
  function device(text, lang, after) {
    try {
      const ss = window.speechSynthesis; if (!ss) { after(); return; }
      const u = new SpeechSynthesisUtterance(text); u.lang = ({en: 'en-US', es: 'es-ES', it: 'it-IT', pt: 'pt-BR', fr: 'fr-FR', de: 'de-DE'})[lang] || 'en-US';
      u.onend = after; ss.cancel(); ss.speak(u);
    } catch (e) { after(); }
  }
  function show(o, typed) {
    const out = $('aaOut'), st = $('aaStatus'); if (!out) return; if (st) st.textContent = '';
    const heard = typed || o.heard;
    const places = Array.isArray(o.places) ? o.places.filter(p => p && p.name).slice(0, 3) : [];
    out.innerHTML = `${heard ? `<p class="aa-you">${W(T.you)}: “${esc(heard)}”</p>` : ''}<p class="aa-ans">${esc(o.answer)}</p>
      ${o.say && o.say.japanese ? `<div class="aa-place"><small class="muted">${W(T.say)}</small><div class="aa-jp" lang="ja">${esc(o.say.japanese)}</div><small style="font-style:italic;color:var(--green)">${esc(o.say.romaji || '')}</small><small style="display:block">${esc(o.say.meaning || '')}</small><button class="ghost" data-aasay="${esc(o.say.japanese)}" style="margin-top:8px">🔊 ${W(T.say)}</button></div>` : ''}
      ${places.map((p, i) => `<div class="aa-place"><b>${esc(p.name)}</b>${p.japanese ? `<small lang="ja">${esc(p.japanese)}</small>` : ''}<small class="muted" style="display:block">${esc(p.why || '')}</small><div class="row" style="margin-top:8px;gap:8px"><button class="ghost" data-aaadd="${i}">${W(T.add)}</button><button data-aago="${i}">${W(T.go)}</button></div></div>`).join('')}`;
  }
  function addPlace(i, go) {
    const p = last && last.places && last.places[i]; if (!p || !X()) return null;
    try {
      const k = 'edit-' + window.S.trip, ed = X().store.get(k, {});
      const cur = (window.getTrip().days[window.S.day].i || []).map(x => x.slice());
      const q = p.q || (p.name + ', Japan');
      if (!cur.some(x => x[5] === q)) cur.push(['', p.name, p.japanese || '', '', p.why || '', q]);
      ed[window.S.day] = cur; X().store.set(k, ed); X().render();
      if (!go) { const st = $('aaStatus'); if (st) st.textContent = W(T.added); }
      return q;
    } catch (e) { return null; }
  }

  fab.addEventListener('click', () => { open(); listen(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !sheet || !sheet.contains(b)) return;
    if (b.id === 'aaClose') close();
    else if (b.id === 'aaMic') { if (window.arlyRec && arlyRec.active() && window.__aaFinish) window.__aaFinish(); else if (!busy) listen(); }
    else if (b.id === 'aaSend') { const q = ($('aaQ').value || '').trim(); if (q) { $('aaQ').value = ''; ask(q); } }
    else if (b.dataset.aaq) ask(b.dataset.aaq);
    else if (b.dataset.aaadd) addPlace(+b.dataset.aaadd, false);
    else if (b.dataset.aago) { const q = addPlace(+b.dataset.aago, true); close(); if (q && window.startGuideTo) window.startGuideTo(q); }
    else if (b.dataset.aasay) { if (window.arlyVoice) arlyVoice.speak(b.dataset.aasay, 'ja').then(ok => { if (!ok && A()) A().say(b.dataset.aasay); }); else if (A()) A().say(b.dataset.aasay); }
  });
  document.addEventListener('change', e => { if (e.target.id === 'aaKeep') keep = e.target.checked; });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'aaQ') { e.preventDefault(); $('aaSend').click(); } if (e.key === 'Escape' && sheet) close(); });
})();
