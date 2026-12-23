// Help: a "Need help?" card on the More page and a ? button in the header that slides up the same panel.
// Both let people email Arly (arlydiaries@gmail.com) about tech issues or questions.
(function () {
  var EMAIL = 'arlydiaries@gmail.com';
  var T = {
    help: {en: 'Help', es: 'Ayuda', it: 'Aiuto', pt: 'Ajuda', fr: 'Aide', de: 'Hilfe'},
    title: {en: 'Need help?', es: '¿Necesitas ayuda?', it: 'Serve aiuto?', pt: 'Precisa de ajuda?', fr: 'Besoin d’aide ?', de: 'Brauchst du Hilfe?'},
    body: {en: 'Running into a tech issue, or have a question about the app or your trip? Email Arly and she’ll get back to you.',
      es: '¿Tienes un problema técnico o una pregunta sobre la app o tu viaje? Escríbele a Arly y te responderá.',
      it: 'Hai un problema tecnico o una domanda sull’app o sul tuo viaggio? Scrivi ad Arly e ti risponderà.',
      pt: 'Teve algum problema técnico ou tem uma pergunta sobre o app ou sua viagem? Mande um e-mail para a Arly e ela vai te responder.',
      fr: 'Un souci technique ou une question sur l’app ou votre voyage ? Écrivez à Arly, elle vous répondra.',
      de: 'Ein technisches Problem oder eine Frage zur App oder deiner Reise? Schreib Arly eine E-Mail, sie meldet sich bei dir.'},
    email: {en: 'Email Arly', es: 'Escribir a Arly', it: 'Scrivi ad Arly', pt: 'Enviar e-mail à Arly', fr: 'Écrire à Arly', de: 'Arly schreiben'},
    fb: {en: 'Give feedback on the app', es: 'Dar mi opinión sobre la app', it: 'Lascia un feedback sull’app', pt: 'Dar minha opinião sobre o app', fr: 'Donner mon avis sur l’app', de: 'Feedback zur App geben'},
    close: {en: 'Close', es: 'Cerrar', it: 'Chiudi', pt: 'Fechar', fr: 'Fermer', de: 'Schließen'},
    subject: {en: 'Arly Diaries app help', es: 'Ayuda con la app Arly Diaries', it: 'Aiuto app Arly Diaries', pt: 'Ajuda com o app Arly Diaries', fr: 'Aide app Arly Diaries', de: 'Hilfe zur Arly Diaries App'}
  };
  function lang() { try { return (window.__trip && window.__trip.lang()) || 'en'; } catch (e) { return 'en'; } }
  function W(o) { return o[lang()] || o.en; }
  var ICON = {
    help: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/></svg>',
    mail: '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
    close: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    next: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>'
  };
  function mailto() { return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(W(T.subject)); }
  function emailBlock() {
    return '<a class="help-email" href="' + mailto() + '">' + ICON.mail + '<span>' + W(T.email) + '</span></a>' +
      '<span class="help-addr">' + EMAIL + '</span>';
  }

  // The card on the More page (refresh.js puts it under Give feedback)
  window.arlyHelpCard = function () {
    return '<section class="help-card" aria-labelledby="helpCardT"><div class="help-top"><span class="ic">' + ICON.help + '</span><div>' +
      '<h3 id="helpCardT">' + W(T.title) + '</h3><p>' + W(T.body) + '</p></div></div>' + emailBlock() + '</section>';
  };

  // The ? button in the header and its slide-up panel
  var lastFocus = null;
  function sheet() {
    var el = document.getElementById('helpSheet');
    if (!el) { el = document.createElement('div'); el.id = 'helpSheet'; el.hidden = true; document.body.appendChild(el); }
    return el;
  }
  function openHelp() {
    var el = sheet(); lastFocus = document.activeElement;
    el.innerHTML = '<div class="hs-bg" data-hclose="1"></div><section class="hs-card" role="dialog" aria-modal="true" aria-labelledby="helpSheetT">' +
      '<div class="hs-grab" aria-hidden="true"></div><div class="hs-head"><h2 id="helpSheetT">' + W(T.title) + '</h2>' +
      '<button class="hs-x" data-hclose="1" aria-label="' + W(T.close) + '">' + ICON.close + '</button></div>' +
      '<p>' + W(T.body) + '</p>' + emailBlock() +
      '<a class="hs-fb" href="#feedback" data-hclose="1"><span>' + W(T.fb) + '</span>' + ICON.next + '</a></section>';
    el.hidden = false; document.body.classList.add('help-open');
    requestAnimationFrame(function () { el.classList.add('on'); var e = el.querySelector('.help-email'); if (e) e.focus(); });
  }
  function closeHelp() {
    var el = document.getElementById('helpSheet'); if (!el || el.hidden) return;
    el.classList.remove('on'); document.body.classList.remove('help-open');
    setTimeout(function () { el.hidden = true; }, 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.arlyOpenHelp = openHelp;

  function addButton() {
    var lm = document.querySelector('header .langmenu'); if (!lm || document.getElementById('helpBtn')) return;
    var b = document.createElement('button');
    b.id = 'helpBtn'; b.className = 'helpbtn'; b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = ICON.help;
    lm.parentNode.insertBefore(b, lm);
    label();
  }
  function label() { var b = document.getElementById('helpBtn'); if (b) { b.setAttribute('aria-label', W(T.help)); b.title = W(T.help); } }

  document.addEventListener('click', function (e) {
    if (e.target.closest('#helpBtn')) { openHelp(); return; }
    var c = e.target.closest('[data-hclose]');
    if (c && c.closest('#helpSheet')) { if (c.tagName !== 'A') e.preventDefault(); closeHelp(); }
    // keep the button's label in the chosen language
    if (e.target.closest('[data-hublang],[data-wl],.lang button')) setTimeout(label, 50);
  });
  document.addEventListener('keydown', function (e) {
    var el = document.getElementById('helpSheet'); if (!el || el.hidden) return;
    if (e.key === 'Escape') { closeHelp(); return; }
    if (e.key === 'Tab') { // keep focus inside the panel
      var f = el.querySelectorAll('a[href],button'); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
})();
