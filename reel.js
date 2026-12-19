// One-tap trip recap reel: a 9:16 video of the day, made on the phone.
// Mix up to 10 of the traveler's own photos and video clips. Clips keep their natural sound
// (trains, shop chimes, the street). Arly's own view carries the Arly Diaries title and ending;
// everyone else can put their own name on it instead, and may choose to credit Arly Diaries.
(() => {
  const X = () => window.__trip;
  const $ = id => document.getElementById(id);
  const W = o => o[(X() && X().lang()) || 'en'] || o.en;
  const T = {
    btn: {en: '🎬 Make my day’s reel', es: '🎬 Crear el reel de mi día', it: '🎬 Crea il reel della giornata', pt: '🎬 Criar o reel do meu dia', fr: '🎬 Créer le reel de ma journée', de: '🎬 Reel meines Tages erstellen'},
    h: {en: 'Your day as a reel', es: 'Tu día en un reel', it: 'La tua giornata in un reel', pt: 'Seu dia em um reel', fr: 'Votre journée en reel', de: 'Dein Tag als Reel'},
    p: {en: 'Add up to 10 photos and clips from today. Clips keep their natural sound: trains, shop chimes, the street. You get a vertical video ready for Reels and TikTok.', es: 'Agrega hasta 10 fotos y clips de hoy. Los clips conservan su sonido natural: trenes, campanitas de tiendas, la calle. Obtienes un video vertical listo para Reels y TikTok.', it: 'Aggiungi fino a 10 foto e clip di oggi. Le clip mantengono il suono naturale: treni, campanelli dei negozi, la strada. Ottieni un video verticale pronto per Reels e TikTok.', pt: 'Adicione até 10 fotos e clipes de hoje. Os clipes mantêm o som natural: trens, sininhos das lojas, a rua. Você recebe um vídeo vertical pronto para Reels e TikTok.', fr: 'Ajoutez jusqu’à 10 photos et clips d’aujourd’hui. Les clips gardent leur son naturel : trains, carillons des boutiques, la rue. Vous obtenez une vidéo verticale prête pour Reels et TikTok.', de: 'Füge bis zu 10 Fotos und Clips von heute hinzu. Clips behalten ihren echten Ton: Züge, Ladenglocken, die Straße. Du bekommst ein Hochformat-Video für Reels und TikTok.'},
    add: {en: '📷 Add photos & clips', es: '📷 Agregar fotos y clips', it: '📷 Aggiungi foto e clip', pt: '📷 Adicionar fotos e clipes', fr: '📷 Ajouter photos et clips', de: '📷 Fotos & Clips hinzufügen'},
    make: {en: '🎬 Make my reel', es: '🎬 Crear mi reel', it: '🎬 Crea il mio reel', pt: '🎬 Criar meu reel', fr: '🎬 Créer mon reel', de: '🎬 Reel erstellen'},
    making: {en: 'Making your reel… keep this screen open', es: 'Creando tu reel… deja esta pantalla abierta', it: 'Creo il reel… tieni aperta la schermata', pt: 'Criando seu reel… deixe esta tela aberta', fr: 'Création du reel… gardez l’écran ouvert', de: 'Reel wird erstellt… Bildschirm offen lassen'},
    opening: {en: 'Opening {n} of {t}…', es: 'Abriendo {n} de {t}…', it: 'Apro {n} di {t}…', pt: 'Abrindo {n} de {t}…', fr: 'Ouverture {n} sur {t}…', de: 'Öffne {n} von {t}…'},
    ready: {en: 'Getting clip {n} of {t} ready…', es: 'Preparando clip {n} de {t}…', it: 'Preparo la clip {n} di {t}…', pt: 'Preparando clipe {n} de {t}…', fr: 'Préparation du clip {n} sur {t}…', de: 'Clip {n} von {t} wird vorbereitet…'},
    finding: {en: 'finding the best moment', es: 'buscando el mejor momento', it: 'cerco il momento migliore', pt: 'procurando o melhor momento', fr: 'recherche du meilleur moment', de: 'suche den besten Moment'},
    autoNote: {en: '✨ Skipped the shaky start and picked the steadiest part. Slide to change.', es: '✨ Se saltó el inicio movido y eligió la parte más estable. Desliza para cambiar.', it: '✨ Saltato l’inizio mosso, scelta la parte più stabile. Scorri per cambiare.', pt: '✨ Pulou o início tremido e escolheu a parte mais estável. Deslize para mudar.', fr: '✨ Début tremblé ignoré, partie la plus stable choisie. Glissez pour changer.', de: '✨ Wackeligen Anfang übersprungen, ruhigsten Teil gewählt. Zum Ändern schieben.'},
    auto: {en: 'Auto', es: 'Auto', it: 'Auto', pt: 'Auto', fr: 'Auto', de: 'Auto'},
    autoSkip: {en: 'Auto skips the first 4 seconds of clips 10 seconds or longer.', es: 'Auto salta los primeros 4 segundos de los clips de 10 segundos o más.', it: 'Auto salta i primi 4 secondi delle clip di 10 secondi o più.', pt: 'Auto pula os primeiros 4 segundos de clipes com 10 segundos ou mais.', fr: 'Auto ignore les 4 premières secondes des clips de 10 secondes ou plus.', de: 'Auto überspringt die ersten 4 Sekunden bei Clips ab 10 Sekunden.'},
    skip: {en: 'Skip the start of each clip:', es: 'Saltar el inicio de cada clip:', it: 'Salta l’inizio di ogni clip:', pt: 'Pular o início de cada clipe:', fr: 'Ignorer le début de chaque clip :', de: 'Anfang jedes Clips überspringen:'},
    share: {en: '📤 Share', es: '📤 Compartir', it: '📤 Condividi', pt: '📤 Compartilhar', fr: '📤 Partager', de: '📤 Teilen'},
    save: {en: '⬇️ Save video', es: '⬇️ Guardar video', it: '⬇️ Salva video', pt: '⬇️ Salvar vídeo', fr: '⬇️ Enregistrer la vidéo', de: '⬇️ Video speichern'},
    nosupport: {en: 'This browser can’t record video. Try Safari on iPhone or Chrome.', es: 'Este navegador no puede grabar video. Prueba Safari en iPhone o Chrome.', it: 'Questo browser non registra video. Prova Safari su iPhone o Chrome.', pt: 'Este navegador não grava vídeo. Tente o Safari no iPhone ou o Chrome.', fr: 'Ce navigateur ne peut pas enregistrer de vidéo. Essayez Safari sur iPhone ou Chrome.', de: 'Dieser Browser kann kein Video aufnehmen. Versuch Safari auf dem iPhone oder Chrome.'},
    count: {en: '{p} photos · {v} clips · up to 10', es: '{p} fotos · {v} clips · hasta 10', it: '{p} foto · {v} clip · fino a 10', pt: '{p} fotos · {v} clipes · até 10', fr: '{p} photos · {v} clips · jusqu’à 10', de: '{p} Fotos · {v} Clips · bis zu 10'},
    over: {en: 'Only the first 10 were added.', es: 'Solo se agregaron los primeros 10.', it: 'Sono stati aggiunti solo i primi 10.', pt: 'Só os 10 primeiros foram adicionados.', fr: 'Seuls les 10 premiers ont été ajoutés.', de: 'Nur die ersten 10 wurden hinzugefügt.'},
    hint: {en: 'Tap a clip to pick which seconds to use.', es: 'Toca un clip para elegir qué segundos usar.', it: 'Tocca una clip per scegliere quali secondi usare.', pt: 'Toque em um clipe para escolher quais segundos usar.', fr: 'Touchez un clip pour choisir les secondes à garder.', de: 'Tippe auf einen Clip, um die Sekunden auszuwählen.'},
    start: {en: 'Start at', es: 'Empieza en', it: 'Inizia a', pt: 'Começa em', fr: 'Début à', de: 'Start bei'},
    len: {en: 'Length', es: 'Duración', it: 'Durata', pt: 'Duração', fr: 'Durée', de: 'Länge'},
    remove: {en: 'Remove', es: 'Quitar', it: 'Rimuovi', pt: 'Remover', fr: 'Retirer', de: 'Entfernen'},
    earlier: {en: 'Move earlier', es: 'Mover antes', it: 'Sposta prima', pt: 'Mover para antes', fr: 'Placer avant', de: 'Nach vorne'},
    name: {en: 'Your name or @handle on the reel (optional)', es: 'Tu nombre o @usuario en el reel (opcional)', it: 'Il tuo nome o @handle sul reel (facoltativo)', pt: 'Seu nome ou @perfil no reel (opcional)', fr: 'Votre nom ou @pseudo sur le reel (facultatif)', de: 'Dein Name oder @Handle im Reel (optional)'},
    credit: {en: 'Add “Made with Arly Diaries” at the end', es: 'Agregar “Hecho con Arly Diaries” al final', it: 'Aggiungi “Fatto con Arly Diaries” alla fine', pt: 'Adicionar “Feito com Arly Diaries” no final', fr: 'Ajouter « Fait avec Arly Diaries » à la fin', de: '„Gemacht mit Arly Diaries“ am Ende einfügen'},
    owner: {en: 'Your Arly Diaries title and ending are on.', es: 'Tu título y cierre de Arly Diaries están activados.', it: 'Titolo e finale di Arly Diaries attivi.', pt: 'Seu título e encerramento Arly Diaries estão ativos.', fr: 'Votre titre et fin Arly Diaries sont activés.', de: 'Dein Arly-Diaries-Titel und Abspann sind an.'},
    stops: {en: 'Show today’s stop names on the reel', es: 'Mostrar las paradas de hoy en el reel', it: 'Mostra le tappe di oggi sul reel', pt: 'Mostrar as paradas de hoje no reel', fr: 'Afficher les étapes du jour sur le reel', de: 'Heutige Stopps im Reel zeigen'},
    made: {en: 'Made with', es: 'Hecho con', it: 'Fatto con', pt: 'Feito com', fr: 'Fait avec', de: 'Gemacht mit'},
    planned: {en: 'Planned with', es: 'Planeado con', it: 'Pianificato con', pt: 'Planejado com', fr: 'Planifié avec', de: 'Geplant mit'},
    nosound: {en: 'Saved without clip sound: this browser can’t record it.', es: 'Guardado sin el sonido de los clips: este navegador no puede grabarlo.', it: 'Salvato senza audio delle clip: questo browser non può registrarlo.', pt: 'Salvo sem o som dos clipes: este navegador não consegue gravá-lo.', fr: 'Enregistré sans le son des clips : ce navigateur ne peut pas l’enregistrer.', de: 'Ohne Clip-Ton gespeichert: Dieser Browser kann ihn nicht aufnehmen.'},
    badclip: {en: 'One clip couldn’t be opened and was skipped.', es: 'Un clip no se pudo abrir y se omitió.', it: 'Una clip non si è aperta ed è stata saltata.', pt: 'Um clipe não abriu e foi pulado.', fr: 'Un clip n’a pas pu s’ouvrir et a été ignoré.', de: 'Ein Clip ließ sich nicht öffnen und wurde übersprungen.'},
    stopsH: {en: 'Today’s stops: tick what to show on screen', es: 'Paradas de hoy: marca lo que quieres mostrar', it: 'Tappe di oggi: spunta cosa mostrare', pt: 'Paradas de hoje: marque o que mostrar', fr: 'Étapes du jour : cochez ce qui s’affiche', de: 'Heutige Stopps: wähle, was gezeigt wird'},
    stopsHint: {en: 'Notes and plans with friends start unticked. Tap ✎ to edit the wording.', es: 'Las notas y planes con amigos empiezan sin marcar. Toca ✎ para editar.', it: 'Note e piani con amici partono non spuntati. Tocca ✎ per modificare.', pt: 'Notas e planos com amigos começam desmarcados. Toque em ✎ para editar.', fr: 'Les notes et plans entre amis sont décochés. Touchez ✎ pour modifier.', de: 'Notizen und Pläne mit Freunden sind abgewählt. Tippe ✎ zum Bearbeiten.'},
    noStops: {en: 'This day has no stops yet.', es: 'Este día aún no tiene paradas.', it: 'Questo giorno non ha ancora tappe.', pt: 'Este dia ainda não tem paradas.', fr: 'Ce jour n’a pas encore d’étapes.', de: 'Dieser Tag hat noch keine Stopps.'},
    timeF: {en: 'Time line (e.g. 6 AM • Morning stroll)', es: 'Línea de hora (ej. 6 AM • Paseo)', it: 'Riga orario (es. 6 AM • Passeggiata)', pt: 'Linha de horário (ex. 6 AM • Passeio)', fr: 'Ligne horaire (ex. 6 AM • Balade)', de: 'Zeitzeile (z. B. 6 AM • Spaziergang)'},
    nameF: {en: 'Place', es: 'Lugar', it: 'Luogo', pt: 'Lugar', fr: 'Lieu', de: 'Ort'},
    tagF: {en: 'Short line under it', es: 'Frase corta debajo', it: 'Frase breve sotto', pt: 'Frase curta embaixo', fr: 'Petite phrase dessous', de: 'Kurze Zeile darunter'},
    onScreen: {en: 'On screen for this one', es: 'En pantalla para este', it: 'Sullo schermo per questo', pt: 'Na tela para este', fr: 'À l’écran pour celui-ci', de: 'Auf dem Bildschirm hierfür'},
    autoOpt: {en: 'Auto (in order)', es: 'Auto (en orden)', it: 'Auto (in ordine)', pt: 'Auto (em ordem)', fr: 'Auto (dans l’ordre)', de: 'Auto (der Reihe nach)'},
    noneOpt: {en: 'Nothing', es: 'Nada', it: 'Niente', pt: 'Nada', fr: 'Rien', de: 'Nichts'},
    titleH: {en: 'Title card', es: 'Tarjeta de título', it: 'Titolo iniziale', pt: 'Cartão de título', fr: 'Carte titre', de: 'Titelkarte'},
    l1: {en: 'My day {n} itinerary', es: 'Mi itinerario del día {n}', it: 'Il mio itinerario del giorno {n}', pt: 'Meu roteiro do dia {n}', fr: 'Mon itinéraire du jour {n}', de: 'Meine Route an Tag {n}'},
    l2: {en: 'For a smooth day in', es: 'Para un día tranquilo en', it: 'Per una giornata tranquilla a', pt: 'Para um dia tranquilo em', fr: 'Pour une journée sereine à', de: 'Für einen entspannten Tag in'},
    recapOpt: {en: 'Add a recap card with all the stops and times', es: 'Agregar un resumen con todas las paradas y horas', it: 'Aggiungi un riepilogo con tappe e orari', pt: 'Adicionar um resumo com paradas e horários', fr: 'Ajouter un récap des étapes et horaires', de: 'Zusammenfassung mit allen Stopps und Zeiten'},
    recapT: {en: 'My itinerary', es: 'Mi itinerario', it: 'Il mio itinerario', pt: 'Meu roteiro', fr: 'Mon itinéraire', de: 'Meine Route'},
    dayWord: {en: 'Day', es: 'Día', it: 'Giorno', pt: 'Dia', fr: 'Jour', de: 'Tag'},
    saveFor: {en: 'Save this for your', es: 'Guarda esto para tu', it: 'Salvalo per il tuo', pt: 'Salve isto para sua', fr: 'Enregistrez ceci pour votre', de: 'Speicher das für deine'},
    japanTrip: {en: 'Japan trip', es: 'viaje a Japón', it: 'viaggio in Giappone', pt: 'viagem ao Japão', fr: 'voyage au Japon', de: 'Japanreise'},
    close: {en: 'Close', es: 'Cerrar', it: 'Chiudi', pt: 'Fechar', fr: 'Fermer', de: 'Schließen'}
  };
  const SIZE = [720, 1280], OUT = [1080, 1920], FPS = 30, MAX = 10, PHOTO_D = 2.6, END_D = 2.6, LENS = [2, 3, 5];
  let items = [], hero = null, lastBlob = null, sheet = null, sel = -1, busy = false;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  // Arly's own view: only she sees the My view / Tester view switch, and Tester view shows the preview bar.
  // Skip setting: Auto skips the first 4 seconds of clips 10 seconds or longer (where starts are rarely clean)
  const SKIPS = ['auto', 0, 2, 4];
  const skipMode = () => { const v = store.get('ad-reelSkipMode', 'auto'); return SKIPS.includes(v) ? v : 'auto'; };
  const skipFor = dur => { const m = skipMode(); return m === 'auto' ? (dur >= 10 ? 4 : 0) : m; };
  function reapplySkip() { items.forEach(it => { if (it.type === 'vid' && it.auto !== 'manual') { it.start = bestStart(it.samples || [], it.dur, it.len, skipFor(it.dur)); it.auto = it.start > 0; } }); }
  const ownerView = () => { const vs = $('viewSwitch'), pb = $('previewBar'); return !!(vs && !vs.hidden && (!pb || pb.hidden)); };

  window.reelAfterRender = function () {
    const tools = $('tripTools'); if (!tools || $('reelBtn') || !window.getTrip) return;
    const b = document.createElement('button'); b.className = 'ghost'; b.id = 'reelBtn'; b.textContent = W(T.btn); tools.appendChild(b);
  };

  // ----- Today's stops: which ones show, and their wording (remembered per day) -----
  let stops = [], editing = -1;
  const PERSONAL = /(-san\b|さん|friend|'s (house|home|place)|\bhouse\b|\bhome\b|\bleave\b|leaving|depart|check[ -]?(in|out)|\brest\b|sleep|airbnb|hotel or|\bpack|travel day|→|->|\bfly\b|flight|in transit|overnight)/i;
  const stopKey = () => { try { return 'ad-reelStops:' + (window.getTrip().name || '') + ':' + window.S.day; } catch (e) { return 'ad-reelStops'; } };
  function shortTag(note) { let t = String(note || '').trim(); if (!t || PERSONAL.test(t) || /\d{3}-\d{4}|〒|\b\d+-\d+\b.*,|,\s*[A-Z][a-z]+\s+\d/.test(t)) return ''; if (t.length > 46) t = t.slice(0, 46).replace(/\s+\S*$/, '') + '…'; return t; }
  function loadStops() {
    const d = dayData(), saved = store.get(stopKey(), {});
    stops = d.stops.map((x, i) => Object.assign({id: i, on: !PERSONAL.test(x.n), time: String(x.t || '').toUpperCase(), name: x.n, tag: shortTag(x.note)}, saved[i] || {}, {id: i}));
  }
  function saveStops() { const o = {}; stops.forEach(x => { o[x.id] = {on: x.on, time: x.time, name: x.name, tag: x.tag}; }); store.set(stopKey(), o); }
  // Which stop shows on each photo/clip: chosen ones first, the rest spread in order over "Auto" items (the 1st item carries the title)
  function assignStops() {
    const on = stops.filter(x => x.on), res = items.map(() => null), autoIdx = [];
    items.forEach((it, i) => { const v = it.stopId == null ? 'auto' : it.stopId; if (v === 'none') return; if (v === 'auto') { if (i > 0) autoIdx.push(i); return; } const st = stops.find(x => x.id === v); if (st && st.on) res[i] = st; });
    const m = on.length, n = autoIdx.length;
    if (m && n) autoIdx.forEach((ix, k) => { res[ix] = on[Math.min(m - 1, Math.floor(k * m / n))]; });
    return res;
  }
  function renderStops() {
    const box = $('reelStops'); if (!box) return;
    if (!stops.length) { box.innerHTML = `<p class="muted" style="font-size:14px;margin:4px 0">${esc(W(T.noStops))}</p>`; return; }
    box.innerHTML = stops.map(x => `<div class="rs-row"><label><input type="checkbox" data-son="${x.id}" ${x.on ? 'checked' : ''}> <span>${x.time ? `<small>${esc(x.time)}</small> ` : ''}<b>${esc(x.name)}</b></span></label><button class="ghost rs-e" data-sedit="${x.id}" aria-label="✎">✎</button></div>
      ${editing === x.id ? `<div class="rs-ed"><label>${esc(W(T.timeF))}<input type="text" data-sf="time" data-sid="${x.id}" value="${esc(x.time)}" maxlength="40"></label><label>${esc(W(T.nameF))}<input type="text" data-sf="name" data-sid="${x.id}" value="${esc(x.name)}" maxlength="50"></label><label>${esc(W(T.tagF))}<input type="text" data-sf="tag" data-sid="${x.id}" value="${esc(x.tag)}" maxlength="60"></label></div>` : ''}`).join('');
  }

  function dayData() {
    const t = window.getTrip(), d = t.days[window.S.day] || {};
    return {
      day: window.S.day + 1,
      area: ($('tripArea') && $('tripArea').textContent.trim()) || d.a || 'Japan',
      title: ($('tripName') && $('tripName').textContent.trim()) || t.name || '',
      stops: (d.i || []).filter(s => s && s[1]).slice(0, 14).map(s => ({t: s[0] || '', n: String(s[1]).replace(/^Coffee:\s*/, ''), j: s[2] || '', note: String(s[4] || '').split(/[.·]/)[0].slice(0, 80)}))
    };
  }
  const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const once = (el, ev, ms) => new Promise(r => { let t = null; const f = () => { clearTimeout(t); el.removeEventListener(ev, f); r(true); }; el.addEventListener(ev, f); t = setTimeout(() => { el.removeEventListener(ev, f); r(false); }, ms || 6000); });
  function mkVideo() {
    const v = document.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.preload = 'auto';
    v.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:0;pointer-events:none';
    return v;
  }
  // Reads a clip's length and thumbnail, and finds its best moment: where the picture is
  // steady and sharp (people often start recording a little shaky). All on the phone, nothing uploaded.
  function frameStats(v, c, g) {
    g.drawImage(v, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height, gray = new Float32Array(w * h);
    let sum = 0;
    for (let i = 0; i < w * h; i++) { const y = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]; gray[i] = y; sum += y; }
    let lap = 0, n = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, l = 4 * gray[i] - gray[i - 1] - gray[i + 1] - gray[i - w] - gray[i + w]; lap += l * l; n++; }
    return {gray, sharp: n ? lap / n : 0, bright: sum / (w * h)};
  }
  // How far the whole picture moved between two looks (camera shake), ignoring things moving inside the scene
  function camShift(a, b, w, h) {
    const R = 4; let d0 = 0, best = 1e9, bx = 0, by = 0;
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
      let sum = 0, n = 0;
      for (let y = R; y < h - R; y += 2) { const row = y * w, row2 = (y + dy) * w; for (let x = R; x < w - R; x += 2) { sum += Math.abs(a[row + x] - b[row2 + x + dx]); n++; } }
      const d = sum / n; if (!dx && !dy) d0 = d; if (d < best) { best = d; bx = dx; by = dy; }
    }
    return (bx || by) && best < d0 * 0.85 ? Math.hypot(bx, by) : 0;
  }
  function bestStart(samples, dur, len, skip) {
    const minS = Math.max(0, Math.min(skip || 0, dur - len));
    if (samples.length < 3 || samples[0].t > minS + 0.6) return minS;
    const maxS = Math.max(...samples.map(x => x.sharp)) || 1;
    if (maxS < 1) return minS; // frames couldn't be read: just skip the start
    const sc = samples.map(x => ({t: x.t, v: 0.8 * x.sharp / maxS - 1.4 * Math.min(1, x.shake / 2) - 0.5 * Math.min(1, x.db / 8) - (x.bright < 18 ? 0.8 : 0)}));
    const last = Math.max(0, Math.min(dur - len, samples[samples.length - 1].t));
    const wins = [];
    for (let s0 = minS; s0 <= Math.max(minS, last) + 0.001; s0 += 0.25) {
      const inWin = sc.filter(x => x.t >= s0 - 0.01 && x.t <= s0 + len + 0.01); if (!inWin.length) continue;
      wins.push({s0, v: Math.min(...inWin.map(x => x.v)) * 0.5 + inWin.reduce((a, x) => a + x.v, 0) / inWin.length * 0.5});
    }
    if (!wins.length) return minS;
    // The earliest moment that's nearly as clean as the best one: keeps more of what people filmed
    const top = Math.max(...wins.map(w => w.v)), pick = wins.find(w => w.v >= top - 0.12);
    return Math.round(pick.s0 * 4) / 4;
  }
  async function probeVideo(url, len, onStep) {
    const v = mkVideo(); v.muted = true; v.preload = 'auto'; document.body.appendChild(v); v.src = url;
    try {
      if (!(await once(v, 'loadedmetadata', 10000)) || !isFinite(v.duration) || v.duration <= 0) return null;
      const dur = v.duration; let thumb = '', start = 0, auto = false, kept = [];
      const w = 96, hgt = Math.max(24, Math.round(96 * (v.videoHeight || 16) / (v.videoWidth || 9)));
      const c = document.createElement('canvas'); c.width = w; c.height = Math.min(hgt, 180); const g = c.getContext('2d', {willReadFrequently: true});
      const useLen = Math.min(len, dur);
      if (dur > useLen + 0.3) {
        // Look through the first ~10 seconds, about every half second (at most 16 looks)
        const from = Math.max(0.1, Math.min(skipFor(dur), dur - useLen) - 0.4), to = Math.min(dur, from + 8), step = Math.max(0.4, (to - from) / 16), samples = [];
        let prev = null, prevB = 0;
        for (let t = from; t < to; t += step) {
          v.currentTime = Math.min(t, dur - 0.05);
          if (!(await once(v, 'seeked', 3000))) break;
          try {
            const st = frameStats(v, c, g);
            const shake = prev ? camShift(prev, st.gray, c.width, c.height) : 0, db = prev ? Math.abs(st.bright - prevB) : 0;
            samples.push({t, sharp: st.sharp, shake, db, bright: st.bright}); prev = st.gray; prevB = st.bright;
          } catch (e) { break; }
          onStep && onStep();
        }
        if (samples.length > 1) { samples[0].shake = samples[1].shake; samples[0].db = samples[1].db; }
        kept = samples;
      }
      start = bestStart(kept, dur, useLen, skipFor(dur)); auto = start > 0;
      v.currentTime = Math.min(start + Math.min(0.5, useLen / 2), dur - 0.05);
      if (await once(v, 'seeked', 4000)) {
        try { const t = document.createElement('canvas'), k = 120 / Math.max(v.videoWidth, v.videoHeight || 1); t.width = Math.max(1, Math.round(v.videoWidth * k)); t.height = Math.max(1, Math.round(v.videoHeight * k)); t.getContext('2d').drawImage(v, 0, 0, t.width, t.height); thumb = t.toDataURL('image/jpeg', 0.7); } catch (e) {}
      }
      return {dur, thumb, start, auto, samples: kept};
    } finally { v.removeAttribute('src'); try { v.load(); } catch (e) {} v.remove(); }
  }
  async function addFiles(files) {
    const msg = $('reelMsg'); let over = false, bad = false;
    const room = Math.max(0, MAX - items.length), list = files.slice(0, room); over = files.length > room;
    for (let k = 0; k < list.length; k++) {
      const f = list[k], label = W(T.opening).replace('{n}', k + 1).replace('{t}', list.length);
      msg.textContent = label;
      const isVid = /^video\//.test(f.type) || /\.(mov|mp4|m4v|webm)$/i.test(f.name || '');
      const url = URL.createObjectURL(f);
      if (isVid) {
        let dots = 0;
        const m = await probeVideo(url, 3, () => { dots = (dots + 1) % 4; msg.textContent = label + ' ' + W(T.finding) + '.'.repeat(dots + 1); });
        if (!m) { bad = true; URL.revokeObjectURL(url); continue; }
        const len = Math.min(3, m.dur);
        items.push({type: 'vid', url, dur: m.dur, len, start: Math.min(m.start, Math.max(0, m.dur - len)), auto: m.auto, samples: m.samples, thumb: m.thumb});
      } else {
        const img = await loadImg(url);
        if (img) items.push({type: 'img', url, img, thumb: url}); else bad = true;
      }
      renderItems();
    }
    lastBlob = null; if ($('reelOut')) $('reelOut').innerHTML = '';
    renderItems();
    msg.textContent = [over ? W(T.over) : '', bad ? W(T.badclip) : ''].filter(Boolean).join(' ');
  }
  const fmt = s => (Math.round(s * 10) / 10).toString().replace(/\.0$/, '') + 's';
  function renderItems() {
    const L = $('reelItems'); if (!L) return;
    const asg = assignStops(), onList = stops.filter(x => x.on);
    L.innerHTML = items.map((it, i) => `<div class="ri${i === sel ? ' on' : ''}" data-ri="${i}">${it.thumb ? `<img src="${esc(it.thumb)}" alt="">` : '<span class="ri-v">🎬</span>'}${it.type === 'vid' ? `<em>${it.auto === true ? '✨' : '▶'} ${fmt(it.len)}</em>` : ''}${i === 0 ? '<i class="ri-s">T</i>' : (asg[i] ? `<i class="ri-s">${onList.indexOf(asg[i]) + 1}</i>` : '')}<button class="ri-x" data-rx="${i}" aria-label="${esc(W(T.remove))}">✕</button>${i > 0 ? `<button class="ri-l" data-rl="${i}" aria-label="${esc(W(T.earlier))}">‹</button>` : ''}</div>`).join('');
    const p = items.filter(x => x.type === 'img').length, v = items.length - p;
    $('reelCount').textContent = items.length ? W(T.count).replace('{p}', p).replace('{v}', v) + (v ? ' · ' + W(T.hint) : '') : '';
    $('reelAddLbl').style.display = items.length >= MAX ? 'none' : '';
    renderTrim();
  }
  function renderSkip() { const r = $('reelSkip'); if (!r) return; const k = skipMode(); r.innerHTML = `<b style="font-size:14px">${esc(W(T.skip))}</b>` + SKIPS.map(n => `<button class="${n === k ? '' : 'ghost'}" data-skip="${n}" style="min-height:34px;padding:0 12px">${n === 'auto' ? esc(W(T.auto)) : n + 's'}</button>`).join('') + (k === 'auto' ? `<span class="muted" style="font-size:13px;flex-basis:100%">${esc(W(T.autoSkip))}</span>` : ''); }
  function renderTrim() {
    const box = $('reelTrim'), it = items[sel], pv = $('reelPrev');
    if (!box) return;
    if (!it) { box.hidden = true; if (pv) { pv.pause(); pv.removeAttribute('src'); try { pv.load(); } catch (e) {} } return; }
    box.hidden = false;
    const cur = it.stopId == null ? 'auto' : it.stopId;
    const pick = `<label style="display:block;margin:10px 0 0;font-weight:600">${esc(W(T.onScreen))}<select id="reelStopSel" style="display:block;width:100%;min-height:42px;margin-top:4px;border:1px solid var(--line);border-radius:12px;padding:0 10px;font-size:16px;background:var(--card)"><option value="auto" ${cur === 'auto' ? 'selected' : ''}>${esc(W(T.autoOpt))}</option><option value="none" ${cur === 'none' ? 'selected' : ''}>${esc(W(T.noneOpt))}</option>${stops.filter(x => x.on).map(x => `<option value="${x.id}" ${cur === x.id ? 'selected' : ''}>${esc((x.time ? x.time + ' · ' : '') + x.name)}</option>`).join('')}</select></label>`;
    if (it.type !== 'vid') { if (pv) { pv.pause(); } box.innerHTML = `<img src="${esc(it.thumb)}" alt="" style="width:100%;max-height:220px;object-fit:contain;border-radius:14px;background:#000">` + pick; return; }
    const maxStart = Math.max(0, it.dur - it.len);
    box.innerHTML = `<video id="reelPrev" muted playsinline webkit-playsinline loop style="width:100%;max-height:260px;border-radius:14px;background:#000;object-fit:contain"></video>
      <label style="display:block;margin:8px 0 2px;font-weight:600">${esc(W(T.start))}: <span id="reelStartV">${fmt(it.start)}</span></label>
      ${it.auto === true ? `<p class="muted" style="margin:0 0 4px;font-size:13px">${esc(W(T.autoNote))}</p>` : ''}
      <input type="range" id="reelStart" min="0" max="${maxStart.toFixed(2)}" step="0.1" value="${it.start.toFixed(2)}" style="width:100%" ${maxStart <= 0 ? 'disabled' : ''}>
      <div class="row" style="gap:6px;align-items:center;margin-top:6px"><b>${esc(W(T.len))}</b>${LENS.filter(n => n <= Math.max(2, it.dur + 0.05)).map(n => `<button class="${Math.abs(it.len - Math.min(n, it.dur)) < 0.05 ? '' : 'ghost'}" data-len="${n}" style="min-height:36px;padding:0 14px">${n}s</button>`).join('')}</div>` + pick;
    const v = $('reelPrev'); v.src = it.url;
    v.addEventListener('loadedmetadata', () => { v.currentTime = it.start; v.play().catch(() => {}); }, {once: true});
    v.addEventListener('timeupdate', () => { const c = items[sel]; if (c && (v.currentTime > c.start + c.len || v.currentTime < c.start - 0.3)) v.currentTime = c.start; });
  }

  function cover(g, src, x, y, w, h, zoom, panX) {
    const sw = src.videoWidth || src.naturalWidth || src.width, sh = src.videoHeight || src.naturalHeight || src.height;
    if (!sw || !sh) return;
    const s = Math.max(w / sw, h / sh) * zoom, iw = sw * s, ih = sh * s;
    g.drawImage(src, x + (w - iw) / 2 + panX, y + (h - ih) / 2, iw, ih);
  }
  function wrap(g, text, x, y, maxW, lh, maxLines) {
    const words = String(text).split(/\s+/); let line = '', lines = [];
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line); lines = lines.slice(0, maxLines);
    lines.forEach((l, i) => g.fillText(l, x, y + i * lh)); return lines.length;
  }
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3);
  // ----- Look: centered itinerary text like Arly's Kyoto reel -----
  const CX = 360, TW = 600, SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';
  function fit(g, text, style, max, min, width) { let z = max; for (; z > min; z -= 2) { g.font = `${style} ${z}px ${SANS}`; if (g.measureText(text).width <= width) break; } g.font = `${style} ${z}px ${SANS}`; return z; }
  function shade(g, on) { if (on) { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 14; g.shadowOffsetY = 1; } else { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; } }
  function band(g, a, y0, y1, k) { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, `rgba(0,0,0,${(k || .3) * a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, y0, SIZE[0], y1 - y0); }
  function igIcon(g, x, y, sz) {
    const r = sz * 0.28, h = sz / 2; g.save(); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = Math.max(1.5, sz * 0.09);
    g.beginPath(); g.moveTo(x - h + r, y - h); g.arcTo(x + h, y - h, x + h, y + h, r); g.arcTo(x + h, y + h, x - h, y + h, r); g.arcTo(x - h, y + h, x - h, y - h, r); g.arcTo(x - h, y - h, x + h, y - h, r); g.closePath(); g.stroke();
    g.beginPath(); g.arc(x, y, sz * 0.22, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(x + sz * 0.27, y - sz * 0.27, sz * 0.055, 0, Math.PI * 2); g.fill(); g.restore();
  }
  function handleMark(g, opt) {
    const who = opt.owner ? '@ARLYDIARIES' : (opt.name || ''); if (!who) return;
    g.save(); shade(g, true); g.fillStyle = '#fff'; g.textAlign = 'right';
    const ig = opt.owner || who.startsWith('@');
    if (ig) igIcon(g, 651, 307, 32);
    g.font = `700 15px ${SANS}`; g.fillText(opt.owner ? who : who.toUpperCase(), 670, ig ? 362 : 330);
    if (opt.owner) { g.textAlign = 'center'; g.globalAlpha *= .9; g.font = `italic 300 19px ${SANS}`; g.fillText('Arly Diaries', CX, 1048); }
    g.restore();
  }
  function drawIntro(g, opt, a) {
    g.save(); band(g, a, 360, 800, .2); g.globalAlpha = a; shade(g, true); g.fillStyle = '#fff'; g.textAlign = 'center';
    fit(g, opt.l1, '800', 46, 24, TW); g.fillText(opt.l1, CX, 520);
    fit(g, opt.l2, 'italic 300', 38, 20, TW); g.fillText(opt.l2, CX, 572);
    fit(g, opt.big, '800', 124, 40, TW); g.fillText(opt.big, CX, 678);
    g.restore();
  }
  function drawStop(g, st, a) {
    g.save(); band(g, a, 560, 960, .18); g.globalAlpha = a; shade(g, true); g.fillStyle = '#fff'; g.textAlign = 'center';
    if (st.time) { fit(g, st.time, 'italic 300', 24, 14, TW); g.fillText(st.time, CX, 733); }
    let y = 795; const z = fit(g, st.name, '800', 54, 34, TW);
    if (g.measureText(st.name).width > TW) { g.font = `800 38px ${SANS}`; const words = st.name.split(/\s+/), mid = Math.ceil(words.length / 2); g.fillText(words.slice(0, mid).join(' '), CX, y - 22); g.fillText(words.slice(mid).join(' '), CX, y + 20); y += 20; }
    else g.fillText(st.name, CX, y);
    if (st.tag) { fit(g, st.tag, '600', 21, 14, TW); g.fillText(st.tag, CX, y + 38 + Math.max(0, z - 54)); }
    g.restore();
  }
  function drawRecap(g, opt, list, lt) {
    g.save(); g.fillStyle = 'rgba(0,0,0,.58)'; g.fillRect(0, 0, SIZE[0], SIZE[1]); shade(g, true); g.fillStyle = '#fff'; g.textAlign = 'center';
    g.globalAlpha = ease(lt / 0.3);
    fit(g, (W(T.dayWord) + ' ' + opt.day + ' · ' + opt.big).toUpperCase(), 'italic 300', 24, 14, TW); g.fillText((W(T.dayWord) + ' ' + opt.day + ' · ' + opt.big).toUpperCase(), CX, 330);
    fit(g, W(T.recapT), '800', 50, 30, TW); g.fillText(W(T.recapT), CX, 392);
    const rows = list.slice(0, 8), sp = Math.min(76, 520 / Math.max(1, rows.length));
    rows.forEach((st, i) => {
      g.globalAlpha = ease((lt - 0.25 - i * 0.12) / 0.3); const y = 470 + i * sp;
      if (st.time) { fit(g, st.time, 'italic 300', 18, 12, TW); g.fillText(st.time, CX, y); }
      fit(g, st.name, '700', 30, 18, TW); g.fillText(st.name, CX, y + 32);
    });
    g.restore();
  }
  function drawEnd(g, opt, lt) {
    g.save(); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, SIZE[0], SIZE[1]); shade(g, true); g.fillStyle = '#fff'; g.textAlign = 'center';
    g.globalAlpha = ease(lt / 0.35);
    fit(g, W(T.saveFor), 'italic 300', 30, 18, TW); g.fillText(W(T.saveFor), CX, 733);
    fit(g, W(T.japanTrip), '800', 58, 30, TW); g.fillText(W(T.japanTrip), CX, 795);
    g.globalAlpha = ease((lt - 0.6) / 0.4);
    const who = opt.owner ? '@ARLYDIARIES' : (opt.name || '');
    if (who) { const ig = opt.owner || who.startsWith('@'); if (ig) igIcon(g, CX, 880, 44); g.font = `700 18px ${SANS}`; g.fillText(opt.owner ? who : who.toUpperCase(), CX, ig ? 935 : 900); }
    if (!opt.owner && opt.credit) { g.font = `italic 300 18px ${SANS}`; g.fillText(W(T.made) + ' Arly Diaries', CX, 985); }
    g.restore();
  }
  function drawFrame(g, data, scenes, time, opt) {
    const [Wd, Ht] = SIZE, K = g.canvas.width / Wd; g.setTransform(K, 0, 0, K, 0, 0);
    let acc = 0, idx = 0; while (idx < scenes.length - 1 && time >= acc + scenes[idx].d) { acc += scenes[idx].d; idx++; }
    const sc = scenes[idx], lt = time - acc, p = lt / sc.d;
    g.save(); g.globalAlpha = 1; g.fillStyle = '#111'; g.fillRect(0, 0, Wd, Ht); g.textBaseline = 'alphabetic';
    const bg = sc.kind === 'media' ? (sc.it.type === 'vid' ? sc.video : sc.it.img) : (sc.bg || hero);
    if (bg && (!bg.tagName || bg.tagName !== 'VIDEO' || bg.readyState >= 2)) cover(g, bg, 0, 0, Wd, Ht, sc.kind === 'media' && sc.it.type === 'img' ? 1.03 + p * 0.06 : 1.0, sc.kind === 'media' && sc.it.type === 'img' ? (sc.pan || 0) * p * 24 : 0);
    else if (sc.last) cover(g, sc.last, 0, 0, Wd, Ht, 1, 0);
    if (sc.kind === 'media' || sc.kind === 'intro' || sc.kind === 'stop') {
      const introEnd = sc.n === 0 || sc.kind === 'intro' ? Math.min(2.6, sc.d) : 0;
      if (lt < introEnd) drawIntro(g, opt, Math.min(ease(lt / 0.3 + 0.4), 1 - ease((lt - (introEnd - 0.3)) / 0.3)));
      else if (sc.stop) drawStop(g, sc.stop, sc.stopNew || introEnd ? ease((lt - introEnd) / 0.25) : 1);
      handleMark(g, opt);
    } else if (sc.kind === 'recap') { drawRecap(g, opt, sc.list, lt); if (opt.owner) { g.save(); shade(g, true); g.fillStyle = '#fff'; g.textAlign = 'center'; g.globalAlpha = .9; g.font = `italic 300 19px ${SANS}`; g.fillText('Arly Diaries', CX, 1048); g.restore(); } }
    else drawEnd(g, opt, lt);
    g.restore();
  }

  function pickType(audio) {
    const c = audio
      ? ['video/mp4;codecs="avc1.42E01E,mp4a.40.2"', 'video/mp4;codecs=avc1,mp4a', 'video/mp4;codecs=avc1,opus', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
      : ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
    return window.MediaRecorder ? c.find(t => { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) : null;
  }
  async function warmClip(v, it) {
    v.preload = 'auto';
    await prepClip(v, it);
    const g = v.volume; v.volume = 0;
    try { const pr = v.play(); if (pr && pr.then) await Promise.race([pr, new Promise(r => setTimeout(r, 1500))]); await once(v, 'timeupdate', 1200); } catch (e) {}
    v.pause(); v.volume = g;
    v.currentTime = it.start; await once(v, 'seeked', 3000);
  }
  async function prepClip(v, it) {
    if (v._url !== it.url) { v._url = it.url; v.src = it.url; await once(v, 'loadedmetadata', 8000); }
    if (Math.abs(v.currentTime - it.start) > 0.05) { v.currentTime = it.start; await once(v, 'seeked', 5000); }
  }

  // Everything before the first "await" runs inside the tap, which iPhone needs to allow sound.
  async function make() {
    if (busy) return;
    const cv = $('reelCanvas'), msg = $('reelMsg'); if (!cv) return;
    const vids = items.filter(i => i.type === 'vid');
    if (!pickType(false) || !cv.captureStream) { msg.textContent = W(T.nosupport); return; }
    busy = true; $('reelMake').disabled = true; msg.textContent = W(T.making);
    const dd = dayData();
    const opt = {owner: ownerView(), recap: !!($('reelRecap') || {checked: true}).checked, day: dd.day,
      l1: String(($('reelL1') || {}).value || W(T.l1).replace('{n}', dd.day)).trim(), l2: String(($('reelL2') || {}).value || W(T.l2)).trim(), big: String(($('reelBig') || {}).value || dd.area).trim().toUpperCase()};
    store.set('ad-reelRecap', opt.recap); saveStops();
    if (!opt.owner) { opt.name = String(($('reelName') || {}).value || '').trim().slice(0, 40); opt.credit = !!($('reelCredit') || {}).checked; store.set('ad-reelName', opt.name); store.set('ad-reelCredit', opt.credit); }
    const pv = $('reelPrev'); if (pv) pv.pause();
    let actx = null, dest = null; const pool = [];
    if (vids.length) {
      try { const C = window.AudioContext || window.webkitAudioContext; if (C) { actx = new C(); actx.resume(); } } catch (e) { actx = null; }
      // One player per clip (iPhone Safari loses the sound if a player is reused for another clip)
      for (let k = 0; k < vids.length; k++) {
        const v = mkVideo(); v.preload = 'metadata'; v.muted = !actx; sheet.appendChild(v); v._url = vids[k].url; v.src = vids[k].url; pool.push(v);
        try { const pr = v.play(); if (pr && pr.then) pr.then(() => v.pause()).catch(() => {}); } catch (e) {}
      }
      if (actx) {
        try { dest = actx.createMediaStreamDestination(); pool.forEach(v => actx.createMediaElementSource(v).connect(dest)); }
        catch (e) { dest = null; pool.forEach(v => { v.muted = true; }); }
      }
    }
    try {
      try { await Promise.all(['800 50px Inter', 'italic 300 24px Inter', '700 30px Inter', '600 21px Inter'].map(f => document.fonts.load(f))); } catch (e) {}
      if (!hero) hero = await loadImg('hero-kyoto.jpg');
      const data = dayData(), scenes = [], onStops = stops.filter(x => x.on);
      const lastImg = [...items].reverse().find(x => x.type === 'img'), bgEnd = lastImg ? lastImg.img : hero;
      if (items.length) {
        let vi = 0; const asg = assignStops();
        items.forEach((it, i) => {
          const sc = {kind: 'media', it, n: i, d: it.type === 'vid' ? it.len : PHOTO_D, pan: i % 2 ? 1 : -1, stop: asg[i]};
          sc.stopNew = !!sc.stop && (i === 0 || asg[i - 1] !== sc.stop);
          if (it.type === 'vid') { sc.video = pool[vi]; sc.vi = vi++; }
          scenes.push(sc);
        });
        scenes.forEach((x, i) => { if (x.it.type === 'vid' && i > 0) { const prev = scenes[i - 1]; x.last = prev.it.type === 'img' ? prev.it.img : null; } });
      } else {
        scenes.push({kind: 'intro', n: 0, d: 2.6, bg: hero});
        onStops.slice(0, 8).forEach(st => scenes.push({kind: 'stop', d: 2.4, stop: st, stopNew: true, bg: hero}));
      }
      if (opt.recap && onStops.length) scenes.push({kind: 'recap', d: Math.max(3.5, Math.min(6.5, 2.6 + 0.45 * Math.min(8, onStops.length))), list: onStops, bg: bgEnd});
      scenes.push({kind: 'end', d: 3.0, bg: bgEnd});
      const totalD = scenes.reduce((a, s) => a + s.d, 0);
      // Wake up every clip before recording (so starting a 4K clip mid-reel doesn't freeze it)
      for (let k = 0; k < pool.length; k++) {
        msg.textContent = W(T.ready).replace('{n}', k + 1).replace('{t}', pool.length);
        await warmClip(pool[k], vids[k]);
      }
      msg.textContent = W(T.making);

      const g = cv.getContext('2d'); cv.width = OUT[0]; cv.height = OUT[1];
      drawFrame(g, data, scenes, 0, opt);
      const vstream = cv.captureStream(FPS), tracks = vstream.getVideoTracks();
      const aTracks = dest ? dest.stream.getAudioTracks() : [];
      let type = pickType(aTracks.length > 0), rec = null, withSound = aTracks.length > 0;
      try { rec = new MediaRecorder(new MediaStream([...tracks, ...aTracks]), {mimeType: type, videoBitsPerSecond: 16000000, audioBitsPerSecond: 160000}); }
      catch (e) { withSound = false; type = pickType(false); rec = new MediaRecorder(new MediaStream(tracks), {mimeType: type, videoBitsPerSecond: 16000000}); }
      const chunks = []; rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
      const done = new Promise(r => rec.onstop = r);
      rec.start(250); const t0 = performance.now();
      let cur = -1;
      await new Promise(res => {
        const step = () => {
          const t = (performance.now() - t0) / 1000;
          let acc = 0, idx = 0; while (idx < scenes.length - 1 && t >= acc + scenes[idx].d) { acc += scenes[idx].d; idx++; }
          if (idx !== cur) {
            const prev = scenes[cur];
            if (prev && prev.video) { const pv0 = prev.video; pv0.pause(); setTimeout(() => { pv0.removeAttribute('src'); try { pv0.load(); } catch (e) {} }, 400); }
            cur = idx; const sc = scenes[cur];
            if (sc.video) { try { sc.video.play().catch(() => {}); } catch (e) {} }
          }
          drawFrame(g, data, scenes, Math.min(t, totalD - 0.001), opt);
          msg.textContent = W(T.making) + ' ' + Math.min(100, Math.round(t / totalD * 100)) + '%';
          if (t < totalD) requestAnimationFrame(step); else res();
        };
        requestAnimationFrame(step);
      });
      pool.forEach(v => v.pause());
      rec.stop(); await done;
      lastBlob = new Blob(chunks, {type: type.split(';')[0]});
      lastBlob.owner = opt.owner;
      msg.textContent = vids.length && !withSound ? W(T.nosound) : '';
      $('reelOut').innerHTML = `<div class="row" style="gap:8px;margin-top:8px"><button id="reelShare">${W(T.share)}</button><button class="ghost" id="reelSave">${W(T.save)}</button></div>`;
    } catch (e) {
      msg.textContent = (e && e.message) || 'Something went wrong. Try again.';
    } finally {
      pool.forEach(v => { v.pause(); v.removeAttribute('src'); try { v.load(); } catch (e) {} v.remove(); });
      try { actx && actx.close(); } catch (e) {}
      busy = false; if ($('reelMake')) $('reelMake').disabled = false;
    }
  }
  function fileName() {
    const d = dayData(), base = (lastBlob && lastBlob.owner ? 'Arly Diaries ' : 'My Japan reel ') + d.area + ' day ' + d.day;
    return base.replace(/[^\p{L}\p{N}\s_.-]/gu, '').replace(/\s+/g, ' ').trim() + (lastBlob.type.includes('mp4') ? '.mp4' : '.webm');
  }
  async function share() {
    if (!lastBlob) return; const f = new File([lastBlob], fileName(), {type: lastBlob.type});
    try { if (navigator.canShare && navigator.canShare({files: [f]})) { await navigator.share({files: [f], title: 'My day in Japan'}); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    save();
  }
  function save() { if (!lastBlob) return; const u = URL.createObjectURL(lastBlob); const a = document.createElement('a'); a.href = u; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); }

  function styles() {
    if ($('reelCss')) return;
    const s = document.createElement('style'); s.id = 'reelCss';
    s.textContent = `#reelItems{display:flex;gap:8px;overflow-x:auto;padding:6px 2px 4px;scroll-snap-type:x proximity}
      #reelItems .ri{position:relative;flex:0 0 64px;height:100px;border-radius:12px;overflow:hidden;background:#2e251e;border:2px solid transparent;scroll-snap-align:start;cursor:pointer}
      #reelItems .ri.on{border-color:var(--green,#5d7254)}
      #reelItems .ri img{width:100%;height:100%;object-fit:cover;display:block}
      #reelItems .ri-v{display:grid;place-items:center;height:100%;font-size:26px}
      #reelItems em{position:absolute;left:4px;bottom:4px;font:600 11px Inter,sans-serif;color:#fff;background:rgba(0,0,0,.55);padding:2px 5px;border-radius:6px;font-style:normal}
      #reelItems button{position:absolute;min-height:0;min-width:0;width:24px;height:24px;padding:0;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:12px;line-height:24px}
      #reelItems .ri-x{top:3px;right:3px}#reelItems .ri-l{top:3px;left:3px;font-size:16px}
      #reelTrim{margin-top:8px;padding:10px;border:1px solid var(--line);border-radius:16px}
      #reelCanvas{width:100%;max-width:240px;display:block;margin:10px auto 0;border-radius:14px;background:#1d1712}
      #reelItems .ri-s{position:absolute;right:3px;bottom:4px;font:700 11px Inter,sans-serif;color:#2e251e;background:#fffaf3;border-radius:8px;padding:1px 6px;font-style:normal}
      .reel-h{margin:14px 0 4px;font-size:16px}
      .reel-in{display:block;width:100%;min-height:42px;margin:6px 0 0;border:1px solid var(--line);border-radius:12px;padding:0 12px;font-size:16px;background:var(--card)}
      #reelStops .rs-row{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(--line)}
      #reelStops .rs-row label{flex:1;display:flex;gap:8px;align-items:center;min-height:40px}
      #reelStops small{color:var(--soft,#8a7b6e);font-weight:600;letter-spacing:.04em}
      #reelStops .rs-e{min-height:34px;min-width:34px;padding:0}
      #reelStops .rs-ed{padding:6px 0 10px}#reelStops .rs-ed label{display:block;font-size:13px;margin-top:6px}
      #reelStops .rs-ed input{display:block;width:100%;min-height:40px;border:1px solid var(--line);border-radius:10px;padding:0 10px;font-size:16px;background:var(--card)}
      .reel-opt{display:block;margin-top:10px}.reel-opt input[type=text]{width:100%;min-height:44px;border:1px solid var(--line);border-radius:12px;padding:0 12px;font-size:16px;background:var(--card)}`;
    document.head.appendChild(s);
  }
  function open() {
    if (sheet) return; items = []; sel = -1; lastBlob = null; editing = -1; styles(); loadFonts(); loadStops();
    const owner = ownerView();
    sheet = document.createElement('div'); sheet.id = 'reelSheet'; sheet.className = 'aa-like';
    sheet.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:400;background:var(--card);border-radius:24px 24px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.25);max-height:88vh;overflow:auto;padding:12px 18px calc(18px + env(safe-area-inset-bottom))';
    sheet.innerHTML = `<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0;font-size:24px">${W(T.h)}</h3><button class="ghost" id="reelClose" aria-label="${esc(W(T.close))}" style="min-height:40px;min-width:40px;padding:0">✕</button></div>
      <p class="muted" style="margin:6px 0 10px">${W(T.p)}</p>
      <div class="row" style="gap:8px"><label id="reelAddLbl" class="ghost" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:999px;cursor:pointer;font-weight:600">${W(T.add)}<input type="file" id="reelFiles" accept="image/*,video/*" multiple hidden></label><button id="reelMake">${W(T.make)}</button></div>
      <p class="muted" id="reelCount" style="margin:8px 0 0;font-size:14px"></p>
      <div id="reelItems"></div><div id="reelTrim" hidden></div>
      <div class="row" id="reelSkip" style="gap:6px;align-items:center;margin-top:10px;flex-wrap:wrap"></div>
      <h4 class="reel-h">${W(T.stopsH)}</h4><p class="muted" style="margin:0 0 4px;font-size:13px">${W(T.stopsHint)}</p><div id="reelStops"></div>
      <h4 class="reel-h">${W(T.titleH)}</h4>
      <input type="text" class="reel-in" id="reelL1" maxlength="40" value="${esc(store.get('ad-reelL1', '') || W(T.l1).replace('{n}', dayData().day))}">
      <input type="text" class="reel-in" id="reelL2" maxlength="40" value="${esc(store.get('ad-reelL2', '') || W(T.l2))}">
      <input type="text" class="reel-in" id="reelBig" maxlength="24" value="${esc(dayData().area.toUpperCase())}">
      <label class="reel-opt" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="reelRecap" ${store.get('ad-reelRecap', true) ? 'checked' : ''}> ${W(T.recapOpt)}</label>
      ${owner ? `<p class="muted" style="margin:10px 0 0;font-size:14px">✨ ${W(T.owner)}</p>`
        : `<label class="reel-opt">${W(T.name)}<input type="text" id="reelName" maxlength="40" placeholder="@yourname" value="${esc(store.get('ad-reelName', ''))}"></label>
           <label class="reel-opt" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="reelCredit" ${store.get('ad-reelCredit', false) ? 'checked' : ''}> ${W(T.credit)}</label>`}
      <p class="muted" id="reelMsg" role="status" style="margin:8px 0 0"></p><canvas id="reelCanvas" width="720" height="1280"></canvas><div id="reelOut"></div>`;
    document.body.appendChild(sheet); renderSkip(); renderStops();
    loadImg('hero-kyoto.jpg').then(i => { hero = i; preview(); });
  }
  function previewOpt() { const d = dayData(); return {owner: ownerView(), day: d.day, name: String(($('reelName') || {}).value || '').trim(), l1: ($('reelL1') || {}).value || '', l2: ($('reelL2') || {}).value || '', big: String(($('reelBig') || {}).value || d.area).toUpperCase()}; }
  function preview() {
    const cv = $('reelCanvas'); if (!cv || busy) return;
    const first = items[0], bg = first && first.type === 'img' ? first.img : hero;
    cv.width = SIZE[0]; cv.height = SIZE[1];
    document.fonts.ready.then(() => { if (!busy && $('reelCanvas')) drawFrame(cv.getContext('2d'), dayData(), [{kind: 'intro', n: 0, d: 3, bg}], 1.2, previewOpt()); });
  }
  function loadFonts() {
    if ($('reelFont')) return;
    const l = document.createElement('link'); l.id = 'reelFont'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,600;0,700;0,800;1,300&display=swap';
    l.onload = () => preview(); document.head.appendChild(l);
  }
  function close() {
    if (!sheet || busy) return;
    items.forEach(it => { try { URL.revokeObjectURL(it.url); } catch (e) {} });
    items = []; sheet.remove(); sheet = null;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) {
      if (b.id === 'reelBtn') return open();
      if (b.id === 'reelClose') return close();
      if (b.id === 'reelMake') return make();
      if (b.id === 'reelShare') return share();
      if (b.id === 'reelSave') return save();
      if (busy) return;
      if (b.dataset.rx != null) { const i = +b.dataset.rx; const [it] = items.splice(i, 1); try { URL.revokeObjectURL(it.url); } catch (x) {} if (sel === i) sel = -1; else if (sel > i) sel--; lastBlob = null; $('reelOut').innerHTML = ''; return renderItems(); }
      if (b.dataset.rl != null) { const i = +b.dataset.rl; [items[i - 1], items[i]] = [items[i], items[i - 1]]; if (sel === i) sel--; else if (sel === i - 1) sel++; lastBlob = null; $('reelOut').innerHTML = ''; return renderItems(); }
      if (b.dataset.sedit != null) { const id = +b.dataset.sedit; editing = editing === id ? -1 : id; renderStops(); if (!$('reelItems').children.length) return; return renderItems(); }
      if (b.dataset.skip != null) { store.set('ad-reelSkipMode', b.dataset.skip === 'auto' ? 'auto' : +b.dataset.skip); reapplySkip(); lastBlob = null; $('reelOut').innerHTML = ''; renderSkip(); return renderItems(); }
      if (b.dataset.len != null) { const it = items[sel]; if (it) { it.len = Math.min(+b.dataset.len, it.dur); if (it.auto !== 'manual') { it.start = bestStart(it.samples || [], it.dur, it.len, skipFor(it.dur)); it.auto = it.start > 0; } it.start = Math.min(it.start, Math.max(0, it.dur - it.len)); lastBlob = null; $('reelOut').innerHTML = ''; renderItems(); } return; }
    }
    const tile = e.target.closest('[data-ri]');
    if (tile && !busy) { const i = +tile.dataset.ri; sel = sel === i ? -1 : i; renderItems(); }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset && t.dataset.son != null) { const st = stops.find(x => x.id === +t.dataset.son); if (st) { st.on = t.checked; saveStops(); lastBlob = null; if ($('reelOut')) $('reelOut').innerHTML = ''; renderItems(); } }
    if (t.id === 'reelStopSel') { const it = items[sel]; if (it) { it.stopId = t.value === 'auto' || t.value === 'none' ? t.value : +t.value; lastBlob = null; $('reelOut').innerHTML = ''; renderItems(); } }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset && t.dataset.sf) { const st = stops.find(x => x.id === +t.dataset.sid); if (st) { st[t.dataset.sf] = t.value; saveStops(); lastBlob = null; } return; }
    if (t.id === 'reelL1' || t.id === 'reelL2') { store.set(t.id === 'reelL1' ? 'ad-reelL1' : 'ad-reelL2', t.value); lastBlob = null; preview(); return; }
    if (t.id === 'reelBig' || t.id === 'reelName') { lastBlob = null; preview(); return; }
    if (e.target.id === 'reelStart') { const it = items[sel]; if (!it) return; it.start = +e.target.value; it.auto = 'manual'; $('reelStartV').textContent = fmt(it.start); const v = $('reelPrev'); if (v) v.currentTime = it.start; lastBlob = null; $('reelOut').innerHTML = ''; }
  });
  document.addEventListener('change', e => { if (e.target.id === 'reelFiles') { const fs = [...e.target.files]; e.target.value = ''; addFiles(fs); } });
})();
