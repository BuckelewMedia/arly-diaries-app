// My bookings (web version): paste a confirmation and the AI files it on the right day.
// Bookings are saved only on this phone. The pasted text is sent to the AI to read the details
// and is not kept; only the booking fields are saved.
(() => {
  const X = () => window.__trip, A = () => window.__arly;
  const $ = id => document.getElementById(id);
  const esc = s => (window.esc ? window.esc(s) : String(s ?? ''));
  const W = o => o[(X() && X().lang()) || 'en'] || o.en;
  const T = {
    h: {en: 'My bookings for this day', es: 'Mis reservas de este día', it: 'Le mie prenotazioni di oggi', pt: 'Minhas reservas deste dia', fr: 'Mes réservations du jour', de: 'Meine Buchungen an diesem Tag'},
    add: {en: '＋ Add a booking', es: '＋ Agregar una reserva', it: '＋ Aggiungi una prenotazione', pt: '＋ Adicionar reserva', fr: '＋ Ajouter une réservation', de: '＋ Buchung hinzufügen'},
    paste: {en: 'Paste your confirmation email or text here (hotel, train, flight, tickets, restaurant)', es: 'Pega aquí tu correo o texto de confirmación (hotel, tren, vuelo, entradas, restaurante)', it: 'Incolla qui l’email o il testo di conferma (hotel, treno, volo, biglietti, ristorante)', pt: 'Cole aqui o e-mail ou texto de confirmação (hotel, trem, voo, ingressos, restaurante)', fr: 'Collez ici l’e-mail ou le texte de confirmation (hôtel, train, vol, billets, restaurant)', de: 'Füge hier die Bestätigungs-E-Mail oder den Text ein (Hotel, Zug, Flug, Tickets, Restaurant)'},
    read: {en: '✨ Read it for me', es: '✨ Léelo por mí', it: '✨ Leggilo per me', pt: '✨ Leia para mim', fr: '✨ Lis-le pour moi', de: '✨ Für mich lesen'},
    reading: {en: 'Reading your confirmation…', es: 'Leyendo tu confirmación…', it: 'Leggo la conferma…', pt: 'Lendo sua confirmação…', fr: 'Lecture de la confirmation…', de: 'Lese deine Bestätigung…'},
    check: {en: 'Check the details, then save.', es: 'Revisa los datos y guarda.', it: 'Controlla i dettagli e salva.', pt: 'Confira os dados e salve.', fr: 'Vérifiez puis enregistrez.', de: 'Prüfe die Angaben und speichere.'},
    fail: {en: 'I couldn’t read that. Fill in the details below instead.', es: 'No pude leerlo. Completa los datos abajo.', it: 'Non sono riuscito a leggerlo. Compila i dettagli sotto.', pt: 'Não consegui ler. Preencha os dados abaixo.', fr: 'Je n’ai pas pu le lire. Remplissez ci-dessous.', de: 'Konnte ich nicht lesen. Fülle die Angaben unten aus.'},
    privacy: {en: 'Saved only on this phone. The pasted text is only used to read the details and isn’t kept.', es: 'Se guarda solo en este teléfono. El texto pegado solo se usa para leer los datos y no se guarda.', it: 'Salvato solo su questo telefono. Il testo incollato serve solo a leggere i dettagli e non viene conservato.', pt: 'Salvo só neste celular. O texto colado só é usado para ler os dados e não é guardado.', fr: 'Enregistré uniquement sur ce téléphone. Le texte collé sert seulement à lire les détails et n’est pas conservé.', de: 'Nur auf diesem Handy gespeichert. Der eingefügte Text dient nur zum Auslesen und wird nicht behalten.'},
    title: {en: 'What is it? (e.g. Hotel Gracery Shinjuku)', es: '¿Qué es? (ej. Hotel Gracery Shinjuku)', it: 'Cos’è? (es. Hotel Gracery Shinjuku)', pt: 'O que é? (ex. Hotel Gracery Shinjuku)', fr: 'Quoi ? (ex. Hotel Gracery Shinjuku)', de: 'Was ist es? (z. B. Hotel Gracery Shinjuku)'},
    place: {en: 'Address or station', es: 'Dirección o estación', it: 'Indirizzo o stazione', pt: 'Endereço ou estação', fr: 'Adresse ou gare', de: 'Adresse oder Bahnhof'},
    ref: {en: 'Confirmation code', es: 'Código de confirmación', it: 'Codice di conferma', pt: 'Código de confirmação', fr: 'Code de confirmation', de: 'Bestätigungscode'},
    notes: {en: 'Notes (seat, check-in time…)', es: 'Notas (asiento, hora de check-in…)', it: 'Note (posto, orario check-in…)', pt: 'Notas (assento, check-in…)', fr: 'Notes (siège, heure d’arrivée…)', de: 'Notizen (Sitz, Check-in…)'},
    day: {en: 'Day', es: 'Día', it: 'Giorno', pt: 'Dia', fr: 'Jour', de: 'Tag'},
    save: {en: 'Save booking', es: 'Guardar reserva', it: 'Salva prenotazione', pt: 'Salvar reserva', fr: 'Enregistrer', de: 'Buchung speichern'},
    cancel: {en: 'Cancel', es: 'Cancelar', it: 'Annulla', pt: 'Cancelar', fr: 'Annuler', de: 'Abbrechen'},
    none: {en: 'No bookings on this day yet. Add your hotel, train or tickets so they show up here and on Today.', es: 'Aún no hay reservas este día. Agrega tu hotel, tren o entradas para verlos aquí y en Hoy.', it: 'Nessuna prenotazione in questo giorno. Aggiungi hotel, treno o biglietti per vederli qui e in Oggi.', pt: 'Ainda não há reservas neste dia. Adicione hotel, trem ou ingressos para vê-los aqui e em Hoje.', fr: 'Aucune réservation ce jour-là. Ajoutez hôtel, train ou billets pour les voir ici et dans Aujourd’hui.', de: 'Noch keine Buchungen an diesem Tag. Füge Hotel, Zug oder Tickets hinzu, dann erscheinen sie hier und unter Heute.'},
    del: {en: 'Delete', es: 'Borrar', it: 'Elimina', pt: 'Apagar', fr: 'Supprimer', de: 'Löschen'},
    types: {hotel: {en: 'Stay', es: 'Alojamiento', it: 'Alloggio', pt: 'Hospedagem', fr: 'Séjour', de: 'Unterkunft'}, train: {en: 'Train or bus', es: 'Tren o bus', it: 'Treno o bus', pt: 'Trem ou ônibus', fr: 'Train ou bus', de: 'Zug oder Bus'}, flight: {en: 'Flight', es: 'Vuelo', it: 'Volo', pt: 'Voo', fr: 'Vol', de: 'Flug'}, ticket: {en: 'Tickets', es: 'Entradas', it: 'Biglietti', pt: 'Ingressos', fr: 'Billets', de: 'Tickets'}, food: {en: 'Restaurant', es: 'Restaurante', it: 'Ristorante', pt: 'Restaurante', fr: 'Restaurant', de: 'Restaurant'}, other: {en: 'Other', es: 'Otro', it: 'Altro', pt: 'Outro', fr: 'Autre', de: 'Sonstiges'}}
  };
  const ICON = {hotel: 'hotel', train: 'train', flight: 'plane', ticket: 'ticket', food: 'ramen', other: 'pin'};
  const st = () => X().store;
  const all = () => st().get('bookings', []);
  const tmeta = () => { try { const t = window.getTrip(); return {n: t.days.length}; } catch (e) { return {n: 1}; } };
  const forDay = (trip, day) => all().filter(b => b.trip === trip && +b.day === +day).sort((a, b) => (a.time || '99').localeCompare(b.time || '99'));
  let formOpen = false, draft = null, boxOpen = false;
  window.arlyBookings = {all, forDay, icon: t => ICON[t] || 'pin'};

  function card(b) {
    return `<div class="bk">${window.arlyIcon ? arlyIcon(ICON[b.type] || 'pin', b.type === 'train' || b.type === 'flight' ? 'g' : 't') : ''}<div><b>${esc(b.time ? b.time + ' · ' : '')}${esc(b.title || W(T.types[b.type] || T.types.other))}</b><small>${esc(W(T.types[b.type] || T.types.other))}${b.place ? ' · ' + esc(b.place) : ''}${b.date ? ' · ' + esc(b.date) : ''}</small>${b.ref ? `<span class="ref">${esc(b.ref)}</span>` : ''}${b.notes ? `<small>${esc(b.notes)}</small>` : ''}</div><button class="ghost" data-bkdel="${esc(b.id)}" aria-label="${esc(W(T.del))}" style="min-height:36px;min-width:36px;padding:0">✕</button></div>`;
  }
  function form() {
    const d = draft || {}; const n = tmeta().n;
    const opt = Object.keys(T.types).map(k => `<option value="${k}"${(d.type || 'hotel') === k ? ' selected' : ''}>${W(T.types[k])}</option>`).join('');
    const days = Array.from({length: n}, (_, i) => `<option value="${i}"${(d.day ?? window.S.day) == i ? ' selected' : ''}>${W(T.day)} ${i + 1}</option>`).join('');
    return `<div class="bkform"><textarea id="bkPaste" placeholder="${esc(W(T.paste))}"></textarea><div class="row" style="margin-top:8px"><button id="bkRead">${W(T.read)}</button></div><p class="muted" id="bkMsg" style="margin:8px 0 0"></p>
      <div class="two"><select id="bkType" aria-label="Type">${opt}</select><select id="bkDay" aria-label="${esc(W(T.day))}">${days}</select></div>
      <input id="bkTitle" placeholder="${esc(W(T.title))}" value="${esc(d.title || '')}">
      <input id="bkPlace" placeholder="${esc(W(T.place))}" value="${esc(d.place || '')}">
      <div class="two"><input id="bkDate" type="date" value="${esc(d.date || '')}" aria-label="Date"><input id="bkTime" type="time" value="${esc(d.time || '')}" aria-label="Time"></div>
      <input id="bkRef" placeholder="${esc(W(T.ref))}" value="${esc(d.ref || '')}">
      <input id="bkNotes" placeholder="${esc(W(T.notes))}" value="${esc(d.notes || '')}">
      <div class="row" style="margin-top:10px"><button id="bkSave">${W(T.save)}</button><button class="ghost" id="bkCancel">${W(T.cancel)}</button></div>
      <p class="muted" style="font-size:13px;margin:8px 0 0">🔒 ${W(T.privacy)}</p></div>`;
  }
  window.bookingsAfterRender = function () {
    const w = $('bookWrap'); if (!w || !X()) return;
    if (window.S.trip === 'mine') { w.innerHTML = ''; return; }
    const list = forDay(window.S.trip, window.S.day);
    w.innerHTML = `<details class="sugs" id="bkBox"${boxOpen || formOpen || list.length ? ' open' : ''}><summary><span>🎫 ${W(T.h)} <small>(${list.length})</small></span><span class="sg-o">▾</span></summary>
      ${list.length ? list.map(card).join('') : `<p class="muted">${W(T.none)}</p>`}
      ${formOpen ? form() : `<button class="ghost" id="bkAdd" style="margin-top:8px">${W(T.add)}</button>`}</details>`;
    $('bkBox').addEventListener('toggle', e => { boxOpen = e.target.open; });
  };

  async function readIt() {
    const txt = ($('bkPaste').value || '').trim().slice(0, 6000); const msg = $('bkMsg');
    if (!txt) { $('bkPaste').focus(); return; }
    if (!A() || !A().sample) { msg.textContent = W(T.fail); return; }
    msg.textContent = W(T.reading);
    try {
      const o = await A().sample.json(`Extract the travel booking from this confirmation text. Reply with only JSON: {"type":"hotel|train|flight|ticket|food|other","title":"short name, e.g. hotel or train name","place":"address, station or venue","date":"YYYY-MM-DD or empty","time":"HH:MM 24h or empty (check-in, departure or reservation time)","ref":"confirmation/booking code or empty","notes":"one short line: seat, room, check-out, party size, or empty"}. Do not include names of people, emails, phone numbers or card numbers.\n\nText:\n${txt}`, {fast: true});
      if (!o || typeof o !== 'object') throw new Error('empty');
      draft = {type: T.types[o.type] ? o.type : 'other', title: String(o.title || '').slice(0, 80), place: String(o.place || '').slice(0, 120), date: /^\d{4}-\d{2}-\d{2}$/.test(o.date || '') ? o.date : '', time: /^\d{1,2}:\d{2}$/.test(o.time || '') ? o.time.padStart(5, '0') : '', ref: String(o.ref || '').slice(0, 40), notes: String(o.notes || '').slice(0, 120), day: +$('bkDay').value};
      window.bookingsAfterRender(); const m = $('bkMsg'); if (m) m.textContent = '✓ ' + W(T.check);
    } catch (e) { msg.textContent = W(T.fail); }
  }
  function save() {
    const title = ($('bkTitle').value || '').trim(); if (!title) { $('bkTitle').focus(); return; }
    const b = {id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), trip: window.S.trip, day: +$('bkDay').value, type: $('bkType').value, title: title.slice(0, 80), place: ($('bkPlace').value || '').trim().slice(0, 120), date: $('bkDate').value || '', time: $('bkTime').value || '', ref: ($('bkRef').value || '').trim().slice(0, 40), notes: ($('bkNotes').value || '').trim().slice(0, 120)};
    const L = all(); L.push(b); st().set('bookings', L); formOpen = false; draft = null; boxOpen = true;
    if (b.day !== window.S.day) { window.S.day = b.day; }
    X().render(); if (window.renderToday) window.renderToday();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !X()) return;
    if (b.id === 'bkAdd') { formOpen = true; draft = null; window.bookingsAfterRender(); const p = $('bkPaste'); if (p) p.focus(); }
    else if (b.id === 'bkCancel') { formOpen = false; draft = null; window.bookingsAfterRender(); }
    else if (b.id === 'bkRead') readIt();
    else if (b.id === 'bkSave') save();
    else if (b.dataset.bkdel) { st().set('bookings', all().filter(x => x.id !== b.dataset.bkdel)); window.bookingsAfterRender(); if (window.renderToday) window.renderToday(); }
  });
})();
