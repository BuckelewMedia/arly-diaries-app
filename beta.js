// Beta testers: the first 100 people claim a free-forever spot with their name and email.
// After 100, new people join a waitlist and the app stays closed for them.
// The AI helper checks the pass on every AI request, so the costly part can't be used without one.
(function () {
  const cfg = window.ARLY_CONFIG || {};
  const KEY = 'ad-pass', SPOT = 'ad-spot', CHECKED = 'ad-passChecked';
  const get = k => { try { const v = localStorage.getItem(k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const lang = () => { try { return (window.__trip && window.__trip.lang()) || 'en'; } catch (e) { return 'en'; } };
  const T = {
    k: {en: 'Beta · first 100 testers', es: 'Beta · primeros 100', it: 'Beta · primi 100', pt: 'Beta · primeiros 100', fr: 'Bêta · 100 premiers', de: 'Beta · erste 100'},
    h: {en: 'Claim your free spot', es: 'Reserva tu lugar gratis', it: 'Prenota il tuo posto gratis', pt: 'Garanta sua vaga grátis', fr: 'Réservez votre place gratuite', de: 'Sichere dir deinen Gratisplatz'},
    p: {en: 'The first 100 beta testers get free access to Arly Diaries forever. Add your name and email to save your spot.', es: 'Los primeros 100 testers tendrán acceso gratis a Arly Diaries para siempre. Escribe tu nombre y correo para guardar tu lugar.', it: 'I primi 100 tester avranno accesso gratuito ad Arly Diaries per sempre. Inserisci nome ed email per salvare il tuo posto.', pt: 'Os primeiros 100 testadores terão acesso grátis ao Arly Diaries para sempre. Coloque seu nome e e-mail para guardar sua vaga.', fr: 'Les 100 premiers testeurs auront accès gratuitement à Arly Diaries pour toujours. Indiquez votre nom et votre e-mail pour garder votre place.', de: 'Die ersten 100 Tester erhalten Arly Diaries für immer kostenlos. Gib Name und E-Mail ein, um deinen Platz zu sichern.'},
    name: {en: 'Your name', es: 'Tu nombre', it: 'Il tuo nome', pt: 'Seu nome', fr: 'Votre nom', de: 'Dein Name'},
    email: {en: 'Your email', es: 'Tu correo', it: 'La tua email', pt: 'Seu e-mail', fr: 'Votre e-mail', de: 'Deine E-Mail'},
    go: {en: 'Claim my spot', es: 'Reservar mi lugar', it: 'Prenota il mio posto', pt: 'Garantir minha vaga', fr: 'Réserver ma place', de: 'Platz sichern'},
    priv: {en: 'Only Arly sees your name and email. They’re used to keep your free-forever spot and to ask how the app is working for you.', es: 'Solo Arly ve tu nombre y correo. Se usan para guardar tu acceso gratis para siempre y para preguntarte cómo te va con la app.', it: 'Solo Arly vede nome ed email. Servono a conservare il tuo accesso gratuito per sempre e a chiederti come va l’app.', pt: 'Só a Arly vê seu nome e e-mail. Eles servem para guardar seu acesso grátis para sempre e perguntar como está o app para você.', fr: 'Seule Arly voit votre nom et votre e-mail. Ils servent à garder votre accès gratuit à vie et à vous demander votre avis sur l’app.', de: 'Nur Arly sieht Name und E-Mail. Sie dienen dazu, deinen Gratisplatz zu sichern und nach deinem Feedback zu fragen.'},
    back: {en: 'New phone? Use the same email to get your spot back.', es: '¿Teléfono nuevo? Usa el mismo correo para recuperar tu lugar.', it: 'Telefono nuovo? Usa la stessa email per riavere il tuo posto.', pt: 'Celular novo? Use o mesmo e-mail para recuperar sua vaga.', fr: 'Nouveau téléphone ? Utilisez le même e-mail pour retrouver votre place.', de: 'Neues Handy? Mit derselben E-Mail bekommst du deinen Platz zurück.'},
    bad: {en: 'Please add your name and a valid email.', es: 'Escribe tu nombre y un correo válido.', it: 'Inserisci il nome e un’email valida.', pt: 'Coloque seu nome e um e-mail válido.', fr: 'Indiquez votre nom et un e-mail valide.', de: 'Bitte Name und gültige E-Mail eingeben.'},
    net: {en: 'Couldn’t connect. Check your signal and try again.', es: 'No se pudo conectar. Revisa tu señal e inténtalo de nuevo.', it: 'Connessione non riuscita. Controlla il segnale e riprova.', pt: 'Não foi possível conectar. Verifique o sinal e tente de novo.', fr: 'Connexion impossible. Vérifiez votre réseau et réessayez.', de: 'Keine Verbindung. Prüfe dein Netz und versuche es erneut.'},
    yay: {en: 'You’re tester #{n} 💛', es: '¡Eres tester #{n}! 💛', it: 'Sei il tester #{n} 💛', pt: 'Você é testador(a) #{n} 💛', fr: 'Vous êtes testeur·se n°{n} 💛', de: 'Du bist Tester #{n} 💛'},
    yayP: {en: 'Your free-forever spot is saved. Try anything in the app, then tell Arly what you think.', es: 'Tu acceso gratis para siempre está guardado. Prueba todo en la app y cuéntale a Arly qué te parece.', it: 'Il tuo accesso gratuito per sempre è salvato. Prova tutto nell’app e di’ ad Arly cosa ne pensi.', pt: 'Seu acesso grátis para sempre está guardado. Experimente tudo no app e conte para a Arly o que achou.', fr: 'Votre accès gratuit à vie est enregistré. Essayez tout dans l’app, puis dites à Arly ce que vous en pensez.', de: 'Dein Gratisplatz für immer ist gespeichert. Probiere alles aus und sag Arly, wie du es findest.'},
    start: {en: 'Start exploring', es: 'Empezar a explorar', it: 'Inizia a esplorare', pt: 'Começar a explorar', fr: 'Commencer', de: 'Los geht’s'},
    full: {en: 'The beta is full 💛', es: 'La beta está llena 💛', it: 'La beta è al completo 💛', pt: 'O beta está lotado 💛', fr: 'La bêta est complète 💛', de: 'Die Beta ist voll 💛'},
    fullP: {en: 'All 100 tester spots are taken. You’re on the waitlist, and Arly will email you as soon as the app opens.', es: 'Los 100 lugares ya están ocupados. Estás en la lista de espera y Arly te escribirá en cuanto la app abra.', it: 'Tutti i 100 posti sono occupati. Sei in lista d’attesa e Arly ti scriverà appena l’app apre.', pt: 'As 100 vagas foram preenchidas. Você está na lista de espera e a Arly vai te avisar por e-mail assim que o app abrir.', fr: 'Les 100 places sont prises. Vous êtes sur la liste d’attente et Arly vous écrira dès l’ouverture de l’app.', de: 'Alle 100 Plätze sind vergeben. Du stehst auf der Warteliste, und Arly meldet sich, sobald die App startet.'},
    look: {en: 'Just look around first', es: 'Solo quiero mirar primero', it: 'Prima voglio solo dare un’occhiata', pt: 'Só quero dar uma olhada primeiro', fr: 'Juste jeter un œil d’abord', de: 'Erst mal nur umsehen'},
    badge: {en: 'Beta tester #{n} · Free forever 💛', es: 'Tester beta #{n} · Gratis para siempre 💛', it: 'Tester beta #{n} · Gratis per sempre 💛', pt: 'Testador(a) beta #{n} · Grátis para sempre 💛', fr: 'Testeur·se bêta n°{n} · Gratuit à vie 💛', de: 'Beta-Tester #{n} · Für immer gratis 💛'}
  };
  const W = k => (T[k] && (T[k][lang()] || T[k].en)) || k;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const post = body => fetch(cfg.AI_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});

  function gate(view, extra) {
    let el = document.getElementById('betaGate');
    if (!el) { el = document.createElement('div'); el.id = 'betaGate'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    let body = '';
    if (view === 'join') body = `<span class="bg-k">${W('k')}</span><h2>${W('h')}</h2><p>${W('p')}</p>
      <form id="bgForm" novalidate><label>${W('name')}<input id="bgName" autocomplete="name" required maxlength="80"></label>
      <label>${W('email')}<input id="bgEmail" type="email" inputmode="email" autocomplete="email" required maxlength="120"></label>
      <p class="bgErr" id="bgErr" role="alert"></p><button class="go" id="bgGo">${W('go')}</button></form>
      <button class="bgLook" id="bgLook">${W('look')}</button>
      <p class="bgSmall">🔒 ${W('priv')}</p><p class="bgSmall">${W('back')}</p>${window.arlyPixelNote ? arlyPixelNote() : ''}`;
    else if (view === 'yay') body = `<span class="bg-k">${W('k')}</span><h2>${W('yay').replace('{n}', extra)}</h2><p>${W('yayP')}</p><button class="go" id="bgDone">${W('start')}</button>`;
    else body = `<span class="bg-k">${W('k')}</span><h2>${W('full')}</h2><p>${W('fullP')}</p><button class="bgLook" id="bgLook">${W('look')}</button>`;
    el.innerHTML = `<div class="wimg"></div><div class="wbody">${body}</div>`;
  }
  function close() { const el = document.getElementById('betaGate'); if (el) el.remove(); }
  function lock() { const had = get(KEY); set(KEY, null); set(SPOT, null); set('ad-content', null); set('ad-personal', null); set('ad-owner', null); if (had) location.reload(); else openGate(); }
  function openGate() { gate(get('ad-waitlisted') ? 'full' : 'join'); }
  const unlocked = () => !cfg.AI_URL || !!get(KEY);
  async function loadContent() {
    const pass = get(KEY); if (!pass || pass === 'open' || !navigator.onLine) return;
    try {
      const r = await post({content: pass}); const d = await r.json();
      if (r.status === 403 && d.error === 'pass') return lock();
      if (d && d.content) { set('ad-content', d.content); document.dispatchEvent(new CustomEvent('arly-content', {detail: d.content})); }
      if (d && d.owner) { const fresh = !get('ad-personal') && d.personal; set('ad-owner', 1); if (d.personal) set('ad-personal', d.personal); if (fresh) location.reload(); }
    } catch (e) {}
  }

  async function join(e) {
    e.preventDefault();
    const name = document.getElementById('bgName').value.trim(), email = document.getElementById('bgEmail').value.trim(), err = document.getElementById('bgErr'), b = document.getElementById('bgGo');
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = W('bad'); return; }
    b.disabled = true; err.textContent = '';
    try {
      const r = await post({join: {name, email, lang: lang()}});
      let d = null; try { d = await r.json(); } catch (x) {}
      if (d && d.pass) { set(KEY, d.pass); set(SPOT, d.spot); set(CHECKED, Date.now()); set('ad-browse', null); gate('yay', d.spot); loadContent(); if (!d.back) document.dispatchEvent(new Event('arly-joined')); document.dispatchEvent(new Event('arly-unlocked')); }
      else if (d && d.full) { set('ad-waitlisted', 1); set('ad-browse', 1); gate('full'); document.dispatchEvent(new Event('arly-waitlisted')); }
      else if ((d && d.setup === false) || (r.status === 400 && !(d && d.v >= 5))) { set(KEY, 'open'); close(); document.dispatchEvent(new Event('arly-unlocked')); } // helper not set up yet: let them in for now
      else { err.textContent = W('bad'); b.disabled = false; }
    } catch (x) { err.textContent = W('net'); b.disabled = false; }
  }

  async function recheck() {
    const pass = get(KEY); if (!pass || !navigator.onLine) return;
    const last = get(CHECKED) || 0;
    if (pass !== 'open' && Date.now() - last < 864e5) return;
    try {
      const d = await (await post({check: pass})).json();
      if (d.setup === false) return;
      if (d.ok) { set(CHECKED, Date.now()); if (d.spot != null) set(SPOT, d.spot); if (d.owner) set('ad-owner', 1); }
      else if (d.v >= 5) lock();
    } catch (e) {}
  }

  function badge() {
    const n = get(SPOT), w = document.getElementById('hubWrap');
    if (!w || !n || document.getElementById('betaBadge')) return;
    const b = document.createElement('p'); b.id = 'betaBadge'; b.className = 'beta-badge'; b.textContent = W('badge').replace('{n}', n);
    w.prepend(b);
  }

  document.addEventListener('submit', e => { if (e.target.id === 'bgForm') join(e); });
  // Hidden owner unlock: tap the small "Beta · first 100 testers" label 5 times quickly.
  // Needed because a Home Screen app keeps its own storage, separate from Safari.
  let taps = 0, tapT = 0;
  async function ownerUnlock() {
    const key = (prompt('Owner key') || '').trim(); if (!key) return;
    try {
      const d = await (await post({check: key})).json();
      if (d && d.owner) { set(KEY, key); set(SPOT, null); set(CHECKED, Date.now()); set('ad-browse', null); set('ad-owner', 1); alert('You’re in as the owner. The full app is unlocked here.'); location.reload(); }
      else alert('That key doesn’t match.');
    } catch (err) { alert('Couldn’t check the key. Make sure you’re online and try again.'); }
  }
  document.addEventListener('click', e => {
    if (e.target.closest && e.target.closest('#betaGate .bg-k')) {
      const now = Date.now(); taps = now - tapT < 1500 ? taps + 1 : 1; tapT = now;
      if (taps >= 5) { taps = 0; ownerUnlock(); }
    }
    if (e.target.id === 'bgDone') close();
    if (e.target.id === 'bgLook') { set('ad-browse', 1); close(); document.dispatchEvent(new Event('arly-browse')); }
  });
  addEventListener('hashchange', () => setTimeout(badge, 60));

  window.arlyBeta = {pass: () => { const p = get(KEY); return p && p !== 'open' ? p : ''; }, lock, spot: () => get(SPOT), unlocked, open: openGate, waitlisted: () => !!get('ad-waitlisted'), owner: () => !!get('ad-owner') && !!get(KEY), personal: () => get('ad-personal')};
  if (!cfg.AI_URL) return; // no helper configured: nothing to check
  const boot = () => {
    if (!get(KEY)) { if (!get('ad-browse')) openGate(); }
    else { recheck(); loadContent(); }
    setTimeout(badge, 300);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
