// Design refresh (web version): Today card, More page, three-screen welcome, night mode, icons on Home.
(() => {
  const X = () => window.__trip;
  const $ = id => document.getElementById(id);
  const esc = s => (window.esc ? window.esc(s) : String(s ?? ''));
  const LG = () => (X() && X().lang()) || 'en';
  const W = o => o[LG()] || o.en;
  const st = () => X().store;
  const T = {
    today: {en: 'Today', es: 'Hoy', it: 'Oggi', pt: 'Hoje', fr: 'Aujourd’hui', de: 'Heute'},
    start: {en: 'On your trip? Pick your day to see what’s now and next.', es: '¿Ya estás de viaje? Elige tu día para ver qué toca ahora y después.', it: 'Sei in viaggio? Scegli il giorno per vedere cosa c’è ora e dopo.', pt: 'Já está viajando? Escolha seu dia para ver o que vem agora e depois.', fr: 'En voyage ? Choisissez votre jour pour voir le maintenant et la suite.', de: 'Schon unterwegs? Wähle deinen Tag und sieh, was jetzt und danach kommt.'},
    planH: {en: 'Plan your Japan trip', es: 'Planea tu viaje a Japón', it: 'Pianifica il tuo viaggio in Giappone', pt: 'Planeje sua viagem ao Japão', fr: 'Planifiez votre voyage au Japon', de: 'Plane deine Japanreise'},
    buildS: {en: 'Answer a few questions and get a day-by-day plan made just for you.', es: 'Responde unas preguntas y recibe un plan día a día hecho para ti.', it: 'Rispondi a qualche domanda e ricevi un piano giorno per giorno fatto per te.', pt: 'Responda algumas perguntas e receba um plano dia a dia feito para você.', fr: 'Répondez à quelques questions et recevez un plan jour par jour rien que pour vous.', de: 'Beantworte ein paar Fragen und erhalte einen Tagesplan nur für dich.'},
    orArly: {en: 'Or start from one of Arly’s trips', es: 'O empieza con uno de los viajes de Arly', it: 'Oppure parti da un viaggio di Arly', pt: 'Ou comece com uma viagem da Arly', fr: 'Ou partez d’un voyage d’Arly', de: 'Oder starte mit einer Reise von Arly'},
    custom: {en: 'Open & customize', es: 'Abrir y personalizar', it: 'Apri e personalizza', pt: 'Abrir e personalizar', fr: 'Ouvrir et personnaliser', de: 'Öffnen & anpassen'},
    onTrip: {en: 'Already on your trip? Pick your day', es: '¿Ya estás de viaje? Elige tu día', it: 'Già in viaggio? Scegli il tuo giorno', pt: 'Já está viajando? Escolha seu dia', fr: 'Déjà en voyage ? Choisissez votre jour', de: 'Schon unterwegs? Wähle deinen Tag'},
    own: {en: 'Want your own trip instead?', es: '¿Prefieres tu propio viaje?', it: 'Preferisci un viaggio tutto tuo?', pt: 'Prefere sua própria viagem?', fr: 'Envie de votre propre voyage ?', de: 'Lieber eine eigene Reise?'},
    build: {en: 'Build my trip with Arly AI', es: 'Crear mi viaje con Arly AI', it: 'Crea il mio viaggio con Arly AI', pt: 'Criar minha viagem com a Arly AI', fr: 'Créer mon voyage avec Arly AI', de: 'Meine Reise mit Arly AI planen'},
    myAi: {en: 'My Arly AI trip', es: 'Mi viaje de Arly AI', it: 'Il mio viaggio Arly AI', pt: 'Minha viagem Arly AI', fr: 'Mon voyage Arly AI', de: 'Meine Arly-AI-Reise'},
    begin: {en: 'Start Today', es: 'Empezar Hoy', it: 'Inizia Oggi', pt: 'Começar Hoje', fr: 'Commencer', de: 'Heute starten'},
    now: {en: 'Now', es: 'Ahora', it: 'Ora', pt: 'Agora', fr: 'Maintenant', de: 'Jetzt'},
    next: {en: 'Next', es: 'Después', it: 'Dopo', pt: 'Depois', fr: 'Ensuite', de: 'Danach'},
    first: {en: 'First', es: 'Primero', it: 'Prima', pt: 'Primeiro', fr: 'D’abord', de: 'Zuerst'},
    open: {en: 'Open today’s plan', es: 'Abrir el plan de hoy', it: 'Apri il piano di oggi', pt: 'Abrir o plano de hoje', fr: 'Ouvrir le plan du jour', de: 'Heutigen Plan öffnen'},
    nextDay: {en: 'Next day →', es: 'Día siguiente →', it: 'Giorno dopo →', pt: 'Próximo dia →', fr: 'Jour suivant →', de: 'Nächster Tag →'},
    change: {en: 'Change', es: 'Cambiar', it: 'Cambia', pt: 'Mudar', fr: 'Changer', de: 'Ändern'},
    inMin: {en: 'in {m} min', es: 'en {m} min', it: 'tra {m} min', pt: 'em {m} min', fr: 'dans {m} min', de: 'in {m} Min.'},
    inH: {en: 'in {h} h {m} min', es: 'en {h} h {m} min', it: 'tra {h} h {m} min', pt: 'em {h} h {m} min', fr: 'dans {h} h {m} min', de: 'in {h} Std. {m} Min.'},
    done: {en: 'That’s everything for today. Rest well 🌙', es: 'Eso es todo por hoy. Descansa 🌙', it: 'È tutto per oggi. Riposa bene 🌙', pt: 'Isso é tudo por hoje. Descanse 🌙', fr: 'C’est tout pour aujourd’hui. Reposez-vous 🌙', de: 'Das war’s für heute. Schlaf gut 🌙'},
    day: {en: 'Day', es: 'Día', it: 'Giorno', pt: 'Dia', fr: 'Jour', de: 'Tag'},
    more: {en: 'More', es: 'Más', it: 'Altro', pt: 'Mais', fr: 'Plus', de: 'Mehr'},
    moreP: {en: 'Tips, alerts, bookings, shopping and settings.', es: 'Consejos, alertas, reservas, compras y ajustes.', it: 'Consigli, avvisi, prenotazioni, acquisti e impostazioni.', pt: 'Dicas, alertas, reservas, compras e ajustes.', fr: 'Conseils, alertes, réservations, achats et réglages.', de: 'Tipps, Erinnerungen, Buchungen, Shopping und Einstellungen.'},
    tips: [{en: 'Japan tips', es: 'Consejos de Japón', it: 'Consigli sul Giappone', pt: 'Dicas do Japão', fr: 'Conseils Japon', de: 'Japan-Tipps'}, {en: 'Etiquette, money, trains and what to pack', es: 'Etiqueta, dinero, trenes y qué empacar', it: 'Galateo, soldi, treni e cosa portare', pt: 'Etiqueta, dinheiro, trens e o que levar', fr: 'Savoir-vivre, argent, trains, valise', de: 'Etikette, Geld, Züge und Packliste'}],
    alerts: [{en: 'Book-ahead alerts', es: 'Alertas para reservar', it: 'Avvisi di prenotazione', pt: 'Alertas de reserva', fr: 'Alertes de réservation', de: 'Buchungs-Erinnerungen'}, {en: 'Don’t miss sell-outs; add them to your calendar', es: 'No te pierdas lo que se agota; añádelo al calendario', it: 'Non perdere ciò che si esaurisce; aggiungi al calendario', pt: 'Não perca o que esgota; adicione ao calendário', fr: 'Ne ratez rien ; ajoutez au calendrier', de: 'Nichts verpassen; in den Kalender'}],
    book: [{en: 'Book & save', es: 'Reservar y ahorrar', it: 'Prenota e risparmia', pt: 'Reservar e economizar', fr: 'Réserver et économiser', de: 'Buchen & sparen'}, {en: 'Yen converter, budget, flights, stays and tickets', es: 'Conversor de yenes, presupuesto, vuelos y estadías', it: 'Convertitore yen, budget, voli e alloggi', pt: 'Conversor de iene, orçamento, voos e hospedagem', fr: 'Convertisseur, budget, vols, hébergements', de: 'Yen-Rechner, Budget, Flüge, Unterkünfte'}],
    shop: [{en: 'Buy before you go home', es: 'Compra antes de volver', it: 'Da comprare prima di tornare', pt: 'Compre antes de voltar', fr: 'À acheter avant de rentrer', de: 'Vor der Heimreise kaufen'}, {en: 'Skincare, snacks, tea and souvenirs', es: 'Skincare, snacks, té y recuerdos', it: 'Skincare, snack, tè e souvenir', pt: 'Skincare, snacks, chá e lembranças', fr: 'Soins, snacks, thé et souvenirs', de: 'Hautpflege, Snacks, Tee, Souvenirs'}],
    fb: [{en: 'Give feedback', es: 'Dar mi opinión', it: 'Lascia un feedback', pt: 'Dar minha opinião', fr: 'Donner mon avis', de: 'Feedback geben'}, {en: 'Tell Arly what to improve', es: 'Dile a Arly qué mejorar', it: 'Di’ ad Arly cosa migliorare', pt: 'Diga à Arly o que melhorar', fr: 'Dites à Arly quoi améliorer', de: 'Sag Arly, was besser werden soll'}],
    look: {en: 'Appearance', es: 'Apariencia', it: 'Aspetto', pt: 'Aparência', fr: 'Apparence', de: 'Darstellung'},
    auto: {en: 'Auto', es: 'Auto', it: 'Auto', pt: 'Auto', fr: 'Auto', de: 'Auto'},
    light: {en: 'Light', es: 'Claro', it: 'Chiaro', pt: 'Claro', fr: 'Clair', de: 'Hell'},
    night: {en: 'Night', es: 'Noche', it: 'Notte', pt: 'Noite', fr: 'Nuit', de: 'Nacht'},
    lang: {en: 'Language', es: 'Idioma', it: 'Lingua', pt: 'Idioma', fr: 'Langue', de: 'Sprache'},
    replay: {en: 'Show the welcome again', es: 'Ver la bienvenida otra vez', it: 'Rivedi il benvenuto', pt: 'Ver as boas-vindas de novo', fr: 'Revoir l’accueil', de: 'Willkommen erneut zeigen'},
    w1: {en: 'Welcome to Japan, the calm way', es: 'Bienvenido a Japón, con calma', it: 'Benvenuto in Giappone, con calma', pt: 'Bem-vindo ao Japão, com calma', fr: 'Bienvenue au Japon, en douceur', de: 'Willkommen in Japan, ganz entspannt'},
    w1p: {en: 'I’m Arly. This app holds my real Japan trips, a translator that speaks for you, and a guide that walks you there. Pick your language:', es: 'Soy Arly. Esta app tiene mis viajes reales por Japón, un traductor que habla por ti y una guía que te lleva. Elige tu idioma:', it: 'Sono Arly. Qui trovi i miei veri viaggi in Giappone, un traduttore che parla per te e una guida che ti accompagna. Scegli la lingua:', pt: 'Eu sou a Arly. Aqui estão minhas viagens reais pelo Japão, um tradutor que fala por você e um guia que te leva. Escolha seu idioma:', fr: 'Je suis Arly. Ici : mes vrais voyages au Japon, un traducteur qui parle pour vous et un guide qui vous y mène. Choisissez votre langue :', de: 'Ich bin Arly. Hier findest du meine echten Japanreisen, einen Übersetzer, der für dich spricht, und einen Guide, der dich hinführt. Wähle deine Sprache:'},
    w2: {en: 'Where do you want to start?', es: '¿Por dónde quieres empezar?', it: 'Da dove vuoi iniziare?', pt: 'Por onde quer começar?', fr: 'Par où commencer ?', de: 'Wo möchtest du anfangen?'},
    w2p: {en: 'You can switch trips anytime.', es: 'Puedes cambiar de viaje cuando quieras.', it: 'Puoi cambiare viaggio quando vuoi.', pt: 'Você pode trocar de viagem quando quiser.', fr: 'Vous pouvez changer à tout moment.', de: 'Du kannst jederzeit wechseln.'},
    explore: {en: 'I’ll look around first', es: 'Primero quiero explorar', it: 'Prima do un’occhiata', pt: 'Quero explorar primeiro', fr: 'Je regarde d’abord', de: 'Erst mal umsehen'},
    w3: {en: 'Two things the app may ask for', es: 'Dos permisos que la app puede pedir', it: 'Due permessi che l’app può chiedere', pt: 'Duas permissões que o app pode pedir', fr: 'Deux autorisations possibles', de: 'Zwei Dinge, nach denen die App fragt'},
    mic: {en: '<b>Microphone</b> so you can talk with people in Japan and ask Arly questions out loud.', es: '<b>Micrófono</b> para hablar con personas en Japón y preguntarle a Arly en voz alta.', it: '<b>Microfono</b> per parlare con le persone in Giappone e fare domande ad Arly a voce.', pt: '<b>Microfone</b> para conversar com pessoas no Japão e perguntar à Arly em voz alta.', fr: '<b>Micro</b> pour parler avec les gens au Japon et poser vos questions à voix haute.', de: '<b>Mikrofon</b>, damit du mit Menschen in Japan sprechen und Arly laut fragen kannst.'},
    loc: {en: '<b>Location</b> for the live guide and to find trash cans, stations and ATMs near you.', es: '<b>Ubicación</b> para la guía en vivo y para encontrar basureros, estaciones y cajeros cerca.', it: '<b>Posizione</b> per la guida dal vivo e per trovare cestini, stazioni e bancomat vicini.', pt: '<b>Localização</b> para o guia ao vivo e para achar lixeiras, estações e caixas eletrônicos perto.', fr: '<b>Position</b> pour le guide en direct et trouver poubelles, gares et distributeurs.', de: '<b>Standort</b> für den Live-Guide und um Mülleimer, Bahnhöfe und Geldautomaten zu finden.'},
    priv: {en: 'Your trip, bookings and budget stay on this phone.', es: 'Tu viaje, reservas y presupuesto se quedan en este teléfono.', it: 'Viaggio, prenotazioni e budget restano su questo telefono.', pt: 'Sua viagem, reservas e orçamento ficam neste celular.', fr: 'Voyage, réservations et budget restent sur ce téléphone.', de: 'Reise, Buchungen und Budget bleiben auf diesem Handy.'},
    cont: {en: 'Continue', es: 'Continuar', it: 'Continua', pt: 'Continuar', fr: 'Continuer', de: 'Weiter'},
    go: {en: 'Start exploring', es: 'Empezar a explorar', it: 'Inizia a esplorare', pt: 'Começar a explorar', fr: 'Commencer', de: 'Los geht’s'},
    skip: {en: 'Skip', es: 'Saltar', it: 'Salta', pt: 'Pular', fr: 'Passer', de: 'Überspringen'}
  };
  const L2 = [['en', 'English'], ['es', 'Español'], ['it', 'Italiano'], ['pt', 'Português'], ['fr', 'Français'], ['de', 'Deutsch']];

  // ---------- Night mode ----------
  function applyTheme(t) { const r = document.documentElement; if (t === 'light' || t === 'dark') r.dataset.theme = t; else delete r.dataset.theme; }
  try { applyTheme(JSON.parse(localStorage.getItem('ad-theme') || '"auto"')); } catch (e) {}

  // ---------- Today ----------
  const toMin = s => { const m = /^(\d{1,2}):(\d{2})/.exec(String(s || '').trim()); return m ? +m[1] * 60 + +m[2] : null; };
  function items(trip, day) {
    let t; try { t = X().tripOf(trip); } catch (e) { return []; }
    const d = t && t.days && t.days[day]; if (!d) return [];
    const stops = (d.i || []).map(s => ({time: s[0] || '', title: s[1], sub: s[2] || '', icon: 'pin'}));
    const bks = window.arlyBookings ? arlyBookings.forDay(trip, day).map(b => ({time: b.time || '', title: b.title, sub: b.ref ? '#' + b.ref : '', icon: arlyBookings.icon(b.type)})) : [];
    return [...stops, ...bks].map((x, i) => ({...x, m: toMin(x.time), i})).sort((a, b) => (a.m ?? 9e3 + a.i) - (b.m ?? 9e3 + b.i));
  }
  window.renderToday = function () {
    const el = $('todayCard'); if (!el || !X()) return;
    const td = st().get('today', null);
    const tpls = X().tpls();
    const ai = st().get('aiTrip', null);
    if (ai && Array.isArray(ai.days) && ai.days.length) tpls.unshift({id: 'ai', name: '✨ ' + (ai.title || W(T.myAi))});
    if (!td) {
      const opts = tpls.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');
      el.innerHTML = `<div class="today"><span class="tk">${W(T.today)}</span><h3>${W(T.planH)}</h3>
      <a class="td-ai" href="#build">✨ ${W(T.build)}</a><p class="td-hint">${W(T.buildS)}</p>
      <div class="td-or"><span>${W(T.orArly)}</span></div>
      <div class="row" style="gap:8px;flex-wrap:wrap"><select id="tdTrip" aria-label="Trip">${opts}</select><button class="ghost" id="tdCustom">${W(T.custom)}</button></div>
      <details class="td-on"><summary>${W(T.onTrip)}</summary><div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px"><select id="tdDay" aria-label="${W(T.day)}"></select><button id="tdStart">${W(T.begin)}</button></div></details></div>`;
      fillDays(); return;
    }
    let trip; try { trip = X().tripOf(td.trip); } catch (e) {}
    if (!trip) { st().set('today', null); return window.renderToday(); }
    const list = items(td.trip, td.day), now = new Date(), nm = now.getHours() * 60 + now.getMinutes();
    let cur = null, nxt = null; const timed = list.filter(x => x.m != null);
    if (timed.length) { for (const x of timed) { if (x.m <= nm) cur = x; else { nxt = x; break; } } }
    else { cur = null; nxt = list[0] || null; }
    const cd = x => { if (!x || x.m == null) return ''; const diff = x.m - nm; if (diff <= 0) return ''; const h = Math.floor(diff / 60), m = diff % 60; return h ? W(T.inH).replace('{h}', h).replace('{m}', m) : W(T.inMin).replace('{m}', m); };
    const row = (lbl, x) => x ? `<div class="${lbl === 'now' ? 'now' : 'next'}">${window.arlyIcon ? arlyIcon(x.icon, lbl === 'now' ? 'g' : 't') : ''}<div><span class="lbl">${W(T[lbl])}${x.time ? ' · ' + esc(x.time) : ''}</span><b>${esc(x.title)}</b>${x.sub ? `<small lang="ja">${esc(x.sub)}</small>` : ''}${lbl !== 'now' ? `<span class="cd">${cd(x)}</span>` : ''}</div></div>` : '';
    const name = esc((trip.days[td.day] && (trip.days[td.day].a || trip.days[td.day].t)) || trip.name);
    el.innerHTML = `<div class="today"><span class="tk">${W(T.today)} · ${W(T.day)} ${td.day + 1}</span><h3>${name}</h3>
      ${row('now', cur)}${nxt ? row(timed.length ? 'next' : 'first', nxt) : `<p class="muted">${W(T.done)}</p>`}
      <div class="row" style="gap:8px;flex-wrap:wrap"><button id="tdOpen">${W(T.open)}</button>${td.day < trip.days.length - 1 ? `<button class="ghost" id="tdNext">${W(T.nextDay)}</button>` : ''}<button class="ghost" id="tdChange">${W(T.change)}</button></div><a class="td-own" href="#build">✨ ${W(T.build)}</a></div>`;
  };
  function fillDays() { const s = $('tdTrip'), d = $('tdDay'); if (!s || !d) return; let n = 1; try { n = X().tripOf(s.value).days.length; } catch (e) {} d.innerHTML = Array.from({length: n}, (_, i) => `<option value="${i}">${W(T.day)} ${i + 1}</option>`).join(''); }
  setInterval(() => { if ((location.hash || '#home') === '#home') window.renderToday(); }, 60000);

  // ---------- More page ----------
  function renderHub() {
    const w = $('hubWrap'); if (!w) return;
    const th = (() => { try { return JSON.parse(localStorage.getItem('ad-theme') || '"auto"'); } catch (e) { return 'auto'; } })();
    const card = (href, ic, tone, k) => `<a class="hub-card" href="${href}">${arlyIcon(ic, tone)}<span><b>${W(T[k][0])}</b><small>${W(T[k][1])}</small></span></a>`;
    w.innerHTML = `<h2 style="margin:22px 0 4px">${W(T.more)}</h2><p class="muted" style="margin:0">${W(T.moreP)}</p>
      <div class="hub-grid">${card('#tips', 'bulb', '', 'tips')}${card('#alerts', 'bell', '', 'alerts')}${card('#more', 'yen', 'g', 'book')}${card('#shop', 'bag', 't', 'shop')}${card('#feedback', 'chat', 'g', 'fb')}</div>
      ${window.arlyHelpCard ? window.arlyHelpCard() : ''}
      <div class="card"><b>${W(T.lang)}</b><div class="seg" style="grid-template-columns:repeat(3,1fr);margin-top:8px">${L2.map(([c, n]) => `<button data-hublang="${c}" aria-pressed="${c === LG()}">${n}</button>`).join('')}</div></div>
      <div class="card"><b>${W(T.look)}</b><div class="seg" style="margin-top:8px">${['auto', 'light', 'dark'].map(t => `<button data-theme-pick="${t}" aria-pressed="${th === t}">${W(T[t === 'dark' ? 'night' : t])}</button>`).join('')}</div></div>
      <button class="ghost" id="hubWelcome" style="width:100%;margin:4px 0 20px">${W(T.replay)}</button>`;
  }

  // ---------- Welcome ----------
  let wStep = 0, wTrip = null;
  function welcome() {
    let el = $('welcome'); if (!el) { el = document.createElement('div'); el.id = 'welcome'; document.body.appendChild(el); }
    const dots = `<div class="dots">${[0, 1, 2].map(i => `<i class="${i === wStep ? 'on' : ''}"></i>`).join('')}</div>`;
    let body = '';
    if (wStep === 0) body = `<h2>${W(T.w1)}</h2><p>${W(T.w1p)}</p><div class="wl">${L2.map(([c, n]) => `<button data-wl="${c}" aria-pressed="${c === LG()}">${n}</button>`).join('')}</div><button class="go" data-wnext="1">${W(T.cont)}</button>`;
    else if (wStep === 1) { const tp = X().tpls().filter(t => /27|osaka|kyoto|tokyo/i.test(t.id + ' ' + t.name)).slice(0, 4); body = `<h2>${W(T.w2)}</h2><p>${W(T.w2p)}</p><div class="wt">${tp.map(t => `<button data-wt="${esc(t.id)}" aria-pressed="${wTrip === t.id}">${esc(t.name)}<small>${esc((t.desc || '').slice(0, 70))}</small></button>`).join('')}<button data-wt="" aria-pressed="${wTrip === ''}">${W(T.explore)}</button></div><button class="go" data-wnext="2">${W(T.cont)}</button>`; }
    else body = `<h2>${W(T.w3)}</h2><div class="perm">${arlyIcon('mic', 't')}<p>${W(T.mic)}</p></div><div class="perm">${arlyIcon('pin', 't')}<p>${W(T.loc)}</p></div><p style="font-size:14px">🔒 ${W(T.priv)}</p><button class="go" id="wDone">${W(T.go)}</button>`;
    el.innerHTML = `<div class="wimg"></div><div class="wbody">${dots}${body}${wStep < 2 ? `<button class="skip" id="wSkip">${W(T.skip)}</button>` : ''}</div>`;
  }
  function endWelcome() { const el = $('welcome'); if (el) el.remove(); st().set('welcomed', 1); if (wTrip) X().open(wTrip); else location.hash = '#home'; }

  // ---------- Icons on Home tiles ----------
  function decorate() {
    const map = {'#translate': ['chat', 'g'], '#shop': ['bag', 't'], '#alerts': ['bell', ''], '#more': ['ticket', 't']};
    document.querySelectorAll('.tiles a').forEach(a => { if (a.querySelector('.ic')) return; const m = map[a.getAttribute('href')]; if (m && window.arlyIcon) a.insertAdjacentHTML('afterbegin', arlyIcon(m[0], m[1])); });
  }

  // ---------- Events ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !X()) return;
    if (b.id === 'tdStart') { st().set('today', {trip: $('tdTrip').value, day: +$('tdDay').value}); window.renderToday(); }
    else if (b.id === 'tdOpen') { const td = st().get('today', null); if (td) { X().open(td.trip); window.S.day = td.day; X().render(); } }
    else if (b.id === 'tdNext') { const td = st().get('today', null); if (td) { td.day++; st().set('today', td); window.renderToday(); } }
    else if (b.id === 'tdCustom') { X().open($('tdTrip').value); setTimeout(() => { const e = $('ttEdit'); if (e && !/done|listo|fatto|pronto|termin|fertig/i.test(e.textContent)) e.click(); }, 350); }
    else if (b.id === 'tdChange') { st().set('today', null); window.renderToday(); }
    else if (b.dataset.themePick) { localStorage.setItem('ad-theme', JSON.stringify(b.dataset.themePick)); applyTheme(b.dataset.themePick); renderHub(); }
    else if (b.dataset.hublang) { X().setLang(b.dataset.hublang); renderHub(); window.renderToday(); }
    else if (b.id === 'hubWelcome') { wStep = 0; wTrip = null; welcome(); }
    else if (b.dataset.wl) { X().setLang(b.dataset.wl); welcome(); }
    else if (b.dataset.wt !== undefined) { wTrip = b.dataset.wt; welcome(); }
    else if (b.dataset.wnext) { wStep = +b.dataset.wnext; welcome(); }
    else if (b.id === 'wDone' || b.id === 'wSkip') endWelcome();
  });
  document.addEventListener('change', e => { if (e.target.id === 'tdTrip') fillDays(); });
  const onRoute = () => { const h = location.hash.slice(1) || 'home'; if (h === 'hub') renderHub(); if (h === 'home') { window.renderToday(); decorate(); } };
  addEventListener('hashchange', onRoute);
  const boot = () => { if (!X()) return setTimeout(boot, 100); onRoute(); decorate(); window.renderToday(); if (!st().get('welcomed', 0) && !new URLSearchParams(location.search).get('share')) { welcome(); } };
  boot();
})();
