// Preview mode for people who aren't beta testers yet.
// They can look around and see the names of every itinerary, guide and shopping category,
// but the details (stops, items, tips) and the AI features open only for testers.
// Testers receive the full content from the AI helper, and the phone keeps a copy for offline.
(function () {
  const $ = id => document.getElementById(id);
  const lang = () => { try { return (window.__trip && window.__trip.lang()) || 'en'; } catch (e) { return 'en'; } };
  const T = {
    h: {en: 'This part is for beta testers', es: 'Esta parte es para los testers', it: 'Questa parte è per i tester', pt: 'Esta parte é para os testadores', fr: 'Cette partie est réservée aux testeurs', de: 'Dieser Teil ist für Beta-Tester'},
    p: {en: 'Beta testers get the whole app free forever: Arly’s full itineraries and city guides, the shopping list, live translation and Ask Arly.', es: 'Los testers tienen toda la app gratis para siempre: los itinerarios y guías completos de Arly, la lista de compras, la traducción en vivo y Pregúntale a Arly.', it: 'I tester hanno tutta l’app gratis per sempre: itinerari e guide completi di Arly, la lista della spesa, la traduzione dal vivo e Chiedi ad Arly.', pt: 'Os testadores têm o app inteiro grátis para sempre: os roteiros e guias completos da Arly, a lista de compras, a tradução ao vivo e Pergunte à Arly.', fr: 'Les testeurs ont toute l’app gratuitement à vie : les itinéraires et guides complets d’Arly, la liste d’achats, la traduction en direct et Demandez à Arly.', de: 'Beta-Tester bekommen die ganze App für immer gratis: Arlys komplette Routen und Stadtführer, die Einkaufsliste, Live-Übersetzung und Frag Arly.'},
    claim: {en: 'Claim my free spot', es: 'Reservar mi lugar gratis', it: 'Prenota il mio posto gratis', pt: 'Garantir minha vaga grátis', fr: 'Réserver ma place gratuite', de: 'Gratisplatz sichern'},
    wait: {en: 'You’re on the waitlist 💛 Arly will email you as soon as the app opens.', es: 'Estás en la lista de espera 💛 Arly te escribirá en cuanto la app abra.', it: 'Sei in lista d’attesa 💛 Arly ti scriverà appena l’app apre.', pt: 'Você está na lista de espera 💛 A Arly vai te avisar assim que o app abrir.', fr: 'Vous êtes sur la liste d’attente 💛 Arly vous écrira dès l’ouverture.', de: 'Du stehst auf der Warteliste 💛 Arly meldet sich, sobald die App startet.'},
    bar: {en: 'You’re looking at a preview. Claim a free beta spot to unlock everything.', es: 'Estás viendo una vista previa. Reserva tu lugar gratis para desbloquear todo.', it: 'Stai guardando un’anteprima. Prenota un posto gratis per sbloccare tutto.', pt: 'Você está vendo uma prévia. Garanta sua vaga grátis para liberar tudo.', fr: 'Ceci est un aperçu. Réservez une place gratuite pour tout débloquer.', de: 'Das ist eine Vorschau. Sichere dir einen Gratisplatz, um alles freizuschalten.'},
    later: {en: 'Not now', es: 'Ahora no', it: 'Non ora', pt: 'Agora não', fr: 'Pas maintenant', de: 'Nicht jetzt'},
    more: {en: '{n} more in this category', es: '{n} más en esta categoría', it: 'Altri {n} in questa categoria', pt: 'Mais {n} nesta categoria', fr: '{n} de plus dans cette catégorie', de: '{n} weitere in dieser Kategorie'}
  };
  const W = k => (T[k] && (T[k][lang()] || T[k].en)) || k;
  const locked = () => !!(window.arlyBeta && !arlyBeta.unlocked());

  // ---------- Full content from the helper ----------
  function hydrate(c) {
    if (!c || locked()) return;
    try {
      if (Array.isArray(c.TRIP_GEN) && typeof TRIP_GEN !== 'undefined') TRIP_GEN.splice(0, TRIP_GEN.length, ...c.TRIP_GEN);
      if (c.GUIDES && typeof GUIDES !== 'undefined') { Object.keys(GUIDES).forEach(k => delete GUIDES[k]); Object.assign(GUIDES, c.GUIDES); }
      if (Array.isArray(c.TIPS) && typeof TIPS !== 'undefined') TIPS.splice(0, TIPS.length, ...c.TIPS);
      if (Array.isArray(c.SHOP) && window.__SHOP) __SHOP.splice(0, __SHOP.length, ...c.SHOP);
      document.documentElement.dataset.content = 'full';
    } catch (e) {}
  }
  function rerender() {
    try { if (window.__rerender) __rerender(); else if (window.__trip) __trip.render(); } catch (e) {}
    try { dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
    try { window.renderToday && renderToday(); } catch (e) {}
  }
  try { const c = JSON.parse(localStorage.getItem('ad-content') || 'null'); if (c) { hydrate(c); setTimeout(rerender, 0); } } catch (e) {}
  document.addEventListener('arly-content', e => { hydrate(e.detail); rerender(); });

  // ---------- Lock cards ----------
  const card = () => `<div class="lockcard" data-lock="1"><div class="lk-i">🔒</div><b>${W('h')}</b><p>${W('p')}</p>${window.arlyBeta && arlyBeta.waitlisted() ? `<p class="lk-w">${W('wait')}</p>` : `<button class="lk-go" data-claim="1">${W('claim')}</button>`}</div>`;
  let busy = false, wasLocked = false;
  function apply() {
    const on = locked(); if (on) wasLocked = true;
    document.body.classList.toggle('teaser', on);
    bar(on);
    if (!on || busy) return;
    busy = true;
    try {
      const st = $('stops'); if (st && !(st.children.length === 1 && st.firstElementChild.dataset.lock)) st.innerHTML = card();
      const sl = $('shopList');
      if (sl) sl.querySelectorAll('details.shopcat').forEach(d => {
        if (d.querySelector('[data-lock]')) return;
        const items = d.querySelectorAll('label.item'), n = items.length;
        items.forEach(x => x.remove());
        d.insertAdjacentHTML('beforeend', `<p class="lk-n">${W('more').replace('{n}', n)}</p>` + card());
      });
      const tl = $('tipList');
      if (tl && !tl.querySelector('[data-lock]')) {
        tl.querySelectorAll('.card.tip').forEach(c => { [...c.children].forEach(ch => { if (ch.tagName !== 'H3') ch.remove(); }); });
        tl.insertAdjacentHTML('afterbegin', card());
      }
    } finally { setTimeout(() => { busy = false; }, 0); }
  }
  function bar(on) {
    let b = $('teaserBar'); const today = $('todayCard');
    if (!on) { if (b) b.remove(); return; }
    if (b || !today) return;
    b = document.createElement('div'); b.id = 'teaserBar'; b.className = 'teaser-bar';
    b.innerHTML = `<span>🔒 ${W('bar')}</span>${window.arlyBeta && arlyBeta.waitlisted() ? '' : `<button data-claim="1">${W('claim')}</button>`}`;
    today.after(b);
  }
  function sheet() {
    if ($('lockSheet')) return;
    const s = document.createElement('div'); s.id = 'lockSheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true');
    s.innerHTML = `<div class="ls-bg" data-lsclose="1"></div><div class="ls-card">${card()}<button class="ls-later" data-lsclose="1">${W('later')}</button></div>`;
    document.body.appendChild(s);
  }
  window.arlyTeaser = {locked, sheet};

  // Watch the parts of the app that hold locked details and re-apply after each render.
  const watch = () => ['stops', 'shopList', 'tipList', 'todayCard'].forEach(id => { const el = $(id); if (el && !el.__lw) { el.__lw = 1; new MutationObserver(() => { if (!busy) apply(); }).observe(el, {childList: true}); } });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-claim],[data-lsclose],#bgDone,#tdStart');
    if (!t) return;
    if (t.dataset.claim) { const s = $('lockSheet'); if (s) s.remove(); window.arlyBeta && arlyBeta.open(); }
    else if (t.dataset.lsclose) { const s = $('lockSheet'); if (s) s.remove(); }
    else if (t.id === 'bgDone' && wasLocked) { location.reload(); }
    else if (t.id === 'tdStart' && locked()) { e.preventDefault(); e.stopImmediatePropagation(); sheet(); }
  }, true);
  ['arly-browse', 'arly-unlocked'].forEach(ev => document.addEventListener(ev, () => { apply(); }));
  addEventListener('hashchange', () => setTimeout(apply, 30));
  const boot = () => { watch(); apply(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(boot, 400);
})();
