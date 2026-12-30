// Meta Pixel: shows Arly which Facebook and Instagram ads bring new testers.
// - Runs only for visitors who don't have a tester pass yet. Testers and the owner aren't tracked.
// - Sends three things: PageView, CompleteRegistration (new tester) and Lead (joined the waitlist).
// - Never sends names, emails, translations, photos or trips.
// - In Europe it waits for a yes. Everywhere else people can say no. Browser "do not share" signals count as a no.
// To see it in Meta's Test Events on an unlocked phone or computer, open the app with ?pixeltest=1 at the end.
(function () {
  const ID = '198776498797786', KEY = 'ad-pixel';
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lang = () => { try { return (window.__trip && window.__trip.lang()) || 'en'; } catch (e) { return 'en'; } };
  const T = {
    p: {en: 'We use the Meta Pixel to see if our Facebook and Instagram ads work. It never gets your name or email.',
      es: 'Usamos el píxel de Meta para saber si funcionan nuestros anuncios de Facebook e Instagram. Nunca recibe tu nombre ni tu correo.',
      it: 'Usiamo il pixel di Meta per capire se le nostre inserzioni su Facebook e Instagram funzionano. Non riceve mai il tuo nome o la tua email.',
      pt: 'Usamos o pixel da Meta para saber se nossos anúncios no Facebook e no Instagram funcionam. Ele nunca recebe seu nome nem seu e-mail.',
      fr: 'Nous utilisons le pixel Meta pour savoir si nos publicités Facebook et Instagram fonctionnent. Il ne reçoit jamais votre nom ni votre e-mail.',
      de: 'Wir nutzen das Meta-Pixel, um zu sehen, ob unsere Facebook- und Instagram-Anzeigen funktionieren. Name und E-Mail werden nie übermittelt.'},
    yes: {en: 'Allow', es: 'Permitir', it: 'Consenti', pt: 'Permitir', fr: 'Autoriser', de: 'Erlauben'},
    no: {en: 'No thanks', es: 'No, gracias', it: 'No, grazie', pt: 'Não, obrigado', fr: 'Non merci', de: 'Nein danke'},
    on: {en: 'Ad measurement is on.', es: 'La medición de anuncios está activada.', it: 'La misurazione delle inserzioni è attiva.', pt: 'A medição de anúncios está ativada.', fr: 'La mesure des publicités est activée.', de: 'Die Anzeigenmessung ist an.'},
    off: {en: 'Ad measurement is off.', es: 'La medición de anuncios está desactivada.', it: 'La misurazione delle inserzioni è disattivata.', pt: 'A medição de anúncios está desativada.', fr: 'La mesure des publicités est désactivée.', de: 'Die Anzeigenmessung ist aus.'}
  };
  const W = k => T[k][lang()] || T[k].en;
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  const askFirst = !tz || /^(Europe\/|Arctic\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe|Faeroe)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|America\/(Cayenne|Guadeloupe|Martinique)|Indian\/(Reunion|Mayotte))/.test(tz);
  const testing = /[?&]pixeltest=1(&|$)/.test(location.search);
  const visitor = testing || !read('ad-pass'); // checked once, when the page opens
  const allowed = () => { const c = read(KEY); if (c === 'no' || navigator.globalPrivacyControl) return false; return c === 'yes' || !askFirst; };
  let loaded = false;

  function load() {
    if (loaded || !visitor || !allowed()) return;
    loaded = true;
    // Meta's standard base code
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq.disablePushState = true;           // no extra page views while moving around the app
    fbq('set', 'autoConfig', false, ID);   // no automatic collection of button taps or page details
    fbq('init', ID);
    fbq('track', 'PageView');
  }
  const track = name => { if (loaded && allowed()) fbq('track', name); };
  function choose(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (loaded) fbq('consent', v === 'yes' ? 'grant' : 'revoke');
    load();
    document.querySelectorAll('[data-pxnote]').forEach(el => { el.innerHTML = inner(); });
  }
  const btn = v => ` <button type="button" data-px="${v}" style="background:none;border:0;padding:4px 2px;min-height:32px;font-size:inherit;font-weight:600;color:inherit;text-decoration:underline">${W(v)}</button>`;
  function inner() {
    if (navigator.globalPrivacyControl) return W('off');
    const c = read(KEY);
    if (c === 'yes') return W('on') + btn('no');
    if (c === 'no') return W('off') + btn('yes');
    return W('p') + (askFirst ? btn('yes') : '') + btn('no');
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-px]'); if (b) choose(b.dataset.px); });
  document.addEventListener('arly-joined', () => track('CompleteRegistration'));
  document.addEventListener('arly-waitlisted', () => track('Lead'));
  window.arlyPixelNote = () => `<p class="bgSmall" data-pxnote="1">${inner()}</p>`;
  load();
})();
