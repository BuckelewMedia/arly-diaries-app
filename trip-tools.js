// Trip tools (web version): edit your own trip, yen budget with a travel buddy,
// share link for both, and calendar reminders for book-ahead alerts.
// Everything is saved on the phone (no account needed).
(() => {
  const X = () => window.__trip;
  const $ = id => document.getElementById(id);
  const esc = s => (window.esc ? window.esc(s) : String(s ?? ''));
  const LG = () => (X() && X().lang()) || 'en';
  const W = o => o[LG()] || o.en;
  const T = {
    edit: {en: '✏️ Edit this day', es: '✏️ Editar este día', it: '✏️ Modifica questo giorno', pt: '✏️ Editar este dia', fr: '✏️ Modifier cette journée', de: '✏️ Diesen Tag bearbeiten'},
    done: {en: '✓ Done editing', es: '✓ Listo', it: '✓ Fatto', pt: '✓ Pronto', fr: '✓ Terminé', de: '✓ Fertig'},
    share: {en: '🔗 Share with my travel buddy', es: '🔗 Compartir con mi compañero de viaje', it: '🔗 Condividi con chi viaggia con me', pt: '🔗 Compartilhar com meu parceiro de viagem', fr: '🔗 Partager avec mon compagnon de voyage', de: '🔗 Mit Reisebuddy teilen'},
    editHint: {en: 'Move stops with ↑ ↓, remove with ✕, or add your own place at the bottom. Saved on this phone.', es: 'Mueve paradas con ↑ ↓, quítalas con ✕ o agrega tu propio lugar abajo. Se guarda en este teléfono.', it: 'Sposta le tappe con ↑ ↓, togli con ✕ o aggiungi un tuo posto in fondo. Salvato su questo telefono.', pt: 'Mova paradas com ↑ ↓, remova com ✕ ou adicione seu lugar embaixo. Fica salvo neste celular.', fr: 'Déplacez avec ↑ ↓, supprimez avec ✕, ou ajoutez votre lieu en bas. Enregistré sur ce téléphone.', de: 'Mit ↑ ↓ verschieben, mit ✕ entfernen oder unten einen eigenen Ort hinzufügen. Auf diesem Handy gespeichert.'},
    addH: {en: 'Add my own place', es: 'Agregar mi propio lugar', it: 'Aggiungi un mio posto', pt: 'Adicionar meu lugar', fr: 'Ajouter mon lieu', de: 'Eigenen Ort hinzufügen'},
    place: {en: 'Place name (e.g. Ichiran Ramen Shibuya)', es: 'Nombre del lugar (ej. Ichiran Ramen Shibuya)', it: 'Nome del posto (es. Ichiran Ramen Shibuya)', pt: 'Nome do lugar (ex. Ichiran Ramen Shibuya)', fr: 'Nom du lieu (ex. Ichiran Ramen Shibuya)', de: 'Name des Ortes (z. B. Ichiran Ramen Shibuya)'},
    note: {en: 'Note (optional)', es: 'Nota (opcional)', it: 'Nota (facoltativa)', pt: 'Nota (opcional)', fr: 'Note (facultatif)', de: 'Notiz (optional)'},
    time: {en: 'Time', es: 'Hora', it: 'Ora', pt: 'Hora', fr: 'Heure', de: 'Zeit'},
    add: {en: 'Add', es: 'Agregar', it: 'Aggiungi', pt: 'Adicionar', fr: 'Ajouter', de: 'Hinzufügen'},
    reset: {en: '↺ Reset this day to Arly’s version', es: '↺ Volver a la versión de Arly', it: '↺ Torna alla versione di Arly', pt: '↺ Voltar à versão da Arly', fr: '↺ Revenir à la version d’Arly', de: '↺ Auf Arlys Version zurücksetzen'},
    edited: {en: '✏️ You edited this day', es: '✏️ Editaste este día', it: '✏️ Hai modificato questo giorno', pt: '✏️ Você editou este dia', fr: '✏️ Vous avez modifié cette journée', de: '✏️ Du hast diesen Tag bearbeitet'},
    mine: {en: 'My place', es: 'Mi lugar', it: 'Il mio posto', pt: 'Meu lugar', fr: 'Mon lieu', de: 'Mein Ort'},
    copied: {en: 'Link copied! Send it to your travel buddy. When they open it, they get your trip and budget.', es: '¡Enlace copiado! Envíaselo a tu compañero. Al abrirlo, recibe tu viaje y presupuesto.', it: 'Link copiato! Mandalo a chi viaggia con te: aprendolo riceve viaggio e budget.', pt: 'Link copiado! Envie para seu parceiro: ao abrir, ele recebe sua viagem e orçamento.', fr: 'Lien copié ! Envoyez-le : en l’ouvrant, votre compagnon reçoit le voyage et le budget.', de: 'Link kopiert! Schick ihn deinem Reisebuddy: Beim Öffnen bekommt er Reise und Budget.'},
    shH: {en: 'A trip was shared with you', es: 'Te compartieron un viaje', it: 'Ti hanno condiviso un viaggio', pt: 'Compartilharam uma viagem com você', fr: 'On vous a partagé un voyage', de: 'Dir wurde eine Reise geteilt'},
    open: {en: 'Open it', es: 'Abrir', it: 'Apri', pt: 'Abrir', fr: 'Ouvrir', de: 'Öffnen'},
    ignore: {en: 'Not now', es: 'Ahora no', it: 'Non ora', pt: 'Agora não', fr: 'Pas maintenant', de: 'Nicht jetzt'},
    bH: {en: '💴 My trip budget', es: '💴 Mi presupuesto de viaje', it: '💴 Il mio budget di viaggio', pt: '💴 Meu orçamento de viagem', fr: '💴 Mon budget de voyage', de: '💴 Mein Reisebudget'},
    what: {en: 'What for? (e.g. Ramen dinner)', es: '¿En qué? (ej. Cena de ramen)', it: 'Per cosa? (es. Cena ramen)', pt: 'Com o quê? (ex. Jantar de lámen)', fr: 'Pour quoi ? (ex. Dîner ramen)', de: 'Wofür? (z. B. Ramen-Abendessen)'},
    yen: {en: 'Amount in ¥', es: 'Monto en ¥', it: 'Importo in ¥', pt: 'Valor em ¥', fr: 'Montant en ¥', de: 'Betrag in ¥'},
    paid: {en: 'Who paid?', es: '¿Quién pagó?', it: 'Chi ha pagato?', pt: 'Quem pagou?', fr: 'Qui a payé ?', de: 'Wer hat bezahlt?'},
    me: {en: 'Me', es: 'Yo', it: 'Io', pt: 'Eu', fr: 'Moi', de: 'Ich'},
    buddy: {en: 'Buddy', es: 'Compañero', it: 'Compagno', pt: 'Parceiro', fr: 'Compagnon', de: 'Buddy'},
    split: {en: 'Split 50/50', es: 'Dividir 50/50', it: 'Dividi 50/50', pt: 'Dividir 50/50', fr: 'Partager 50/50', de: '50/50 teilen'},
    total: {en: 'Spent so far', es: 'Gastado hasta ahora', it: 'Speso finora', pt: 'Gasto até agora', fr: 'Dépensé', de: 'Bisher ausgegeben'},
    iOwe: {en: 'I owe my buddy', es: 'Le debo a mi compañero', it: 'Devo al mio compagno', pt: 'Eu devo ao meu parceiro', fr: 'Je dois à mon compagnon', de: 'Ich schulde meinem Buddy'},
    theyOwe: {en: 'My buddy owes me', es: 'Mi compañero me debe', it: 'Il mio compagno mi deve', pt: 'Meu parceiro me deve', fr: 'Mon compagnon me doit', de: 'Mein Buddy schuldet mir'},
    even: {en: 'You’re even 🎉', es: 'Están a mano 🎉', it: 'Siete pari 🎉', pt: 'Vocês estão quites 🎉', fr: 'Vous êtes quittes 🎉', de: 'Ihr seid quitt 🎉'},
    none: {en: 'Nothing logged yet. Add your first expense above.', es: 'Aún no hay gastos. Agrega el primero arriba.', it: 'Ancora nessuna spesa. Aggiungi la prima sopra.', pt: 'Nada registrado ainda. Adicione o primeiro gasto acima.', fr: 'Rien pour l’instant. Ajoutez une première dépense.', de: 'Noch nichts eingetragen. Füge oben die erste Ausgabe hinzu.'},
    rateNote: {en: 'Dollars use the rate in the yen converter above.', es: 'Los dólares usan la tasa del convertidor de arriba.', it: 'I dollari usano il cambio del convertitore sopra.', pt: 'Os dólares usam a taxa do conversor acima.', fr: 'Les dollars utilisent le taux du convertisseur ci-dessus.', de: 'Dollar nutzen den Kurs im Umrechner oben.'},
    shareB: {en: '🔗 Share trip & budget', es: '🔗 Compartir viaje y presupuesto', it: '🔗 Condividi viaggio e budget', pt: '🔗 Compartilhar viagem e orçamento', fr: '🔗 Partager voyage et budget', de: '🔗 Reise & Budget teilen'},
    clear: {en: 'Clear all', es: 'Borrar todo', it: 'Cancella tutto', pt: 'Apagar tudo', fr: 'Tout effacer', de: 'Alles löschen'},
    sure: {en: 'Delete all expenses on this phone?', es: '¿Borrar todos los gastos de este teléfono?', it: 'Cancellare tutte le spese su questo telefono?', pt: 'Apagar todos os gastos deste celular?', fr: 'Supprimer toutes les dépenses sur ce téléphone ?', de: 'Alle Ausgaben auf diesem Handy löschen?'},
    pickDate: {en: 'Pick a date first, then tap 📅 Calendar.', es: 'Elige una fecha primero y luego toca 📅 Calendario.', it: 'Scegli prima una data, poi tocca 📅 Calendario.', pt: 'Escolha uma data primeiro e toque em 📅 Calendário.', fr: 'Choisissez d’abord une date, puis 📅 Calendrier.', de: 'Wähle zuerst ein Datum, dann 📅 Kalender.'}
  };
  const st = () => X().store;
  let editing = false;

  // ---------- Trip editor ----------
  function dayList() { try { const t = window.getTrip(); return (t.days[window.S.day].i || []).map(x => x.slice()); } catch (e) { return []; } }
  function saveDay(list) { const k = 'edit-' + window.S.trip, ed = st().get(k, {}); ed[window.S.day] = list; st().set(k, ed); X().render(); }
  function resetDay() { const k = 'edit-' + window.S.trip, ed = st().get(k, {}); delete ed[window.S.day]; st().set(k, ed); X().render(); }
  window.tripToolsAfterRender = function () {
    const tools = $('tripTools'); if (!tools || !X()) return;
    const mine = window.S.trip === 'mine';
    const ed = st().get('edit-' + window.S.trip, {}); const isEd = Array.isArray(ed[window.S.day]);
    tools.innerHTML = (mine ? '' : `<button class="ghost" id="ttEdit">${W(editing ? T.done : T.edit)}</button>`) + `<button class="ghost" id="ttShare">${W(T.share)}</button>`;
    const stops = [...document.querySelectorAll('#stops > .card.stop')];
    document.querySelectorAll('.tt-bar,.tt-add,.tt-flag').forEach(e => e.remove());
    if (isEd && !editing) { const f = document.createElement('p'); f.className = 'muted tt-flag'; f.textContent = W(T.edited); $('stops').prepend(f); }
    if (!editing || mine) return;
    const hint = document.createElement('p'); hint.className = 'muted tt-flag'; hint.textContent = W(T.editHint); $('stops').prepend(hint);
    stops.forEach((c, i) => {
      const bar = document.createElement('div'); bar.className = 'tt-bar';
      bar.innerHTML = `<button data-tt="up" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Move up">↑</button><button data-tt="down" data-i="${i}" ${i === stops.length - 1 ? 'disabled' : ''} aria-label="Move down">↓</button><button data-tt="del" data-i="${i}" aria-label="Remove">✕</button>`;
      c.prepend(bar);
    });
    const add = document.createElement('div'); add.className = 'card tt-add';
    add.innerHTML = `<b>${W(T.addH)}</b><div class="tt-grid"><input id="ttTime" type="time" aria-label="${W(T.time)}"><input id="ttName" placeholder="${esc(W(T.place))}"></div><input id="ttNote" placeholder="${esc(W(T.note))}"><div class="row" style="margin-top:8px"><button id="ttAdd">${W(T.add)}</button>${isEd ? `<button class="ghost" id="ttReset">${W(T.reset)}</button>` : ''}</div>`;
    $('stops').appendChild(add);
  };

  // ---------- Budget ----------
  const B = () => st().get('budget', []);
  const yen = n => '¥' + Math.round(n).toLocaleString();
  const usd = n => '$' + (n / X().rate).toFixed(2);
  function renderBudget() {
    const el = $('budget'); if (!el || !X()) return;
    const s = $('budgetSum'); if (s) s.textContent = W(T.bH) + (B().length ? ' · ' + yen(B().reduce((a, x) => a + x.y, 0)) : '');
    const list = B(); const total = list.reduce((a, x) => a + x.y, 0);
    let bal = 0; // positive: buddy owes me
    list.forEach(x => { if (!x.s) return; const half = x.y / 2; bal += x.p === 'me' ? half : -half; });
    el.innerHTML = `<div class="tt-grid"><input id="bWhat" placeholder="${esc(W(T.what))}"><input id="bYen" inputmode="numeric" placeholder="${esc(W(T.yen))}"></div>
      <div class="row" style="margin:8px 0;align-items:center;gap:8px"><span class="muted">${W(T.paid)}</span><button class="ghost" data-bp="me" aria-pressed="true">${W(T.me)}</button><button class="ghost" data-bp="buddy" aria-pressed="false">${W(T.buddy)}</button><label class="muted" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="bSplit"> ${W(T.split)}</label></div>
      <button id="bAdd">${W(T.add)}</button>
      <div class="tt-tot"><div><small>${W(T.total)}</small><b>${yen(total)}</b><span>${usd(total)}</span></div><div><small>${list.some(x => x.s) ? '👯' : ''}</small><b style="font-size:17px">${list.some(x => x.s) ? (Math.abs(bal) < 1 ? W(T.even) : (bal > 0 ? W(T.theyOwe) : W(T.iOwe))) : ''}</b><span>${list.some(x => x.s) && Math.abs(bal) >= 1 ? yen(Math.abs(bal)) + ' · ' + usd(Math.abs(bal)) : ''}</span></div></div>
      ${list.length ? list.slice().reverse().map(x => `<div class="tt-ex"><div><b>${esc(x.w || '—')}</b><small>${esc(x.d)} · ${x.p === 'me' ? W(T.me) : W(T.buddy)}${x.s ? ' · 50/50' : ''}</small></div><div class="tt-amt">${yen(x.y)}<small>${usd(x.y)}</small></div><button class="ghost" data-bdel="${x.id}" aria-label="Delete">✕</button></div>`).join('') : `<p class="muted">${W(T.none)}</p>`}
      <p class="muted" style="font-size:13px">${W(T.rateNote)}</p>
      <div class="row"><button class="ghost" id="bShare">${W(T.shareB)}</button>${list.length ? `<button class="ghost" id="bClear">${W(T.clear)}</button>` : ''}</div>`;
  }
  let payer = 'me';

  // ---------- Share link ----------
  const b64u = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64u = str => { const s = atob(str.replace(/-/g, '+').replace(/_/g, '/')); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
  async function pack(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (window.CompressionStream) { const cs = new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw')); return 'z' + b64u(new Uint8Array(await new Response(cs).arrayBuffer())); }
    return 'j' + b64u(raw);
  }
  async function unpack(str) {
    const bytes = unb64u(str.slice(1));
    if (str[0] === 'z') { const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return JSON.parse(await new Response(ds).text()); }
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  async function share() {
    const trip = window.S.trip === 'mine' ? 'japan27' : window.S.trip; // Arly's private trip is never shared
    const data = {v: 1, trip, edits: st().get('edit-' + trip, {}), budget: B()};
    const url = location.origin + location.pathname + '?share=' + (await pack(data)) + '#trips';
    const text = 'My Japan trip in the Arly Diaries app';
    try { if (navigator.share) { await navigator.share({title: text, url}); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); } catch (e) { prompt('Copy this link:', url); }
    window.flash ? flash(W(T.copied), 6000) : alert(W(T.copied));
  }
  async function checkShared() {
    const q = new URLSearchParams(location.search).get('share'); if (!q || !X()) return;
    let d; try { d = await unpack(q); } catch (e) { return; }
    if (!d || d.v !== 1) return;
    const nDays = Object.keys(d.edits || {}).length, nEx = (d.budget || []).length;
    const ban = $('shareBanner'); if (!ban) return;
    ban.hidden = false;
    ban.innerHTML = `<div class="card tt-share"><b>🔗 ${W(T.shH)}</b><p class="muted" style="margin:4px 0 10px">${nDays ? '✏️ ' + nDays + ' ' + (nDays === 1 ? 'edited day' : 'edited days') : ''}${nDays && nEx ? ' · ' : ''}${nEx ? '💴 ' + nEx + ' ' + (nEx === 1 ? 'expense' : 'expenses') : ''}</p><div class="row"><button id="shOpen">${W(T.open)}</button><button class="ghost" id="shNo">${W(T.ignore)}</button></div></div>`;
    ban._data = d;
  }
  function acceptShared() {
    const d = $('shareBanner')._data; if (!d) return;
    if (d.trip && /^[\w-]+$/.test(d.trip) && d.trip !== 'mine') { st().set('edit-' + d.trip, d.edits || {}); window.S.trip = d.trip; window.S.day = 0; }
    const have = B(), ids = new Set(have.map(x => x.id));
    (d.budget || []).forEach(x => { if (x && typeof x.y === 'number' && !ids.has(x.id)) have.push({id: String(x.id), w: String(x.w || '').slice(0, 80), y: x.y, p: x.p === 'buddy' ? 'me' : 'buddy', s: !!x.s, d: String(x.d || '').slice(0, 20)}); });
    st().set('budget', have);
    closeShared(); location.hash = '#trips'; X().render(); renderBudget();
  }
  function closeShared() { const b = $('shareBanner'); if (b) { b.hidden = true; b.innerHTML = ''; } history.replaceState(null, '', location.pathname + location.hash); }

  // ---------- Calendar reminder (.ics) ----------
  function ics(id) {
    const a = X().alerts().find(x => x.id === id); const date = (st().get('mine', {})[id] || '');
    if (!a) return; if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { window.flash ? flash(W(T.pickDate), 5000) : alert(W(T.pickDate)); return; }
    const d = date.replace(/-/g, ''); const nxt = new Date(date + 'T00:00:00'); nxt.setDate(nxt.getDate() + 1);
    const d2 = nxt.getFullYear() + String(nxt.getMonth() + 1).padStart(2, '0') + String(nxt.getDate()).padStart(2, '0');
    const clean = s => String(s || '').replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
    const title = X().tc(a.title), body = X().tc(a.why) + ' ' + (a.link || '');
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Arly Diaries//Japan Companion//EN', 'BEGIN:VEVENT', 'UID:' + id + '-' + d + '@arlydiaries', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + d2, 'SUMMARY:' + clean('🇯🇵 Book: ' + title), 'DESCRIPTION:' + clean(body), 'URL:' + (a.link || ''), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + clean(title), 'TRIGGER:-PT15H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const blob = new Blob([txt], {type: 'text/calendar'}); const u = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = u; link.download = 'Arly Diaries reminder ' + id + '.ics'; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
  }

  // ---------- Events ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !X()) return;
    if (b.id === 'ttEdit') { editing = !editing; X().render(); }
    else if (b.id === 'ttShare' || b.id === 'bShare') share();
    else if (b.dataset.tt) {
      const i = +b.dataset.i, L = dayList();
      if (b.dataset.tt === 'up' && i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]];
      else if (b.dataset.tt === 'down' && i < L.length - 1) [L[i + 1], L[i]] = [L[i], L[i + 1]];
      else if (b.dataset.tt === 'del') L.splice(i, 1);
      saveDay(L);
    }
    else if (b.id === 'ttAdd') {
      const n = ($('ttName').value || '').trim(); if (!n) { $('ttName').focus(); return; }
      const L = dayList(); L.push([$('ttTime').value || '', n, '', '', ($('ttNote').value || '').trim() || W(T.mine), n + ', Japan']); saveDay(L);
    }
    else if (b.id === 'ttReset') resetDay();
    else if (b.dataset.bp) { payer = b.dataset.bp; document.querySelectorAll('[data-bp]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    else if (b.id === 'bAdd') {
      const y = parseFloat(String($('bYen').value).replace(/[^\d.]/g, '')); if (!(y > 0)) { $('bYen').focus(); return; }
      const L = B(); const now = new Date();
      L.push({id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), w: ($('bWhat').value || '').trim().slice(0, 80), y, p: payer, s: $('bSplit').checked, d: now.toLocaleDateString(undefined, {month: 'short', day: 'numeric'})});
      st().set('budget', L); renderBudget();
    }
    else if (b.dataset.bdel) { st().set('budget', B().filter(x => x.id !== b.dataset.bdel)); renderBudget(); }
    else if (b.id === 'bClear') { if (confirm(W(T.sure))) { st().set('budget', []); renderBudget(); } }
    else if (b.id === 'shOpen') acceptShared();
    else if (b.id === 'shNo') closeShared();
    else if (b.dataset.ics) ics(b.dataset.ics);
  });

  const css = document.createElement('style');
  css.textContent = `.tt-bar{display:flex;gap:6px;justify-content:flex-end;margin:-4px 0 8px;grid-column:1/-1}.tt-bar button{min-width:44px;min-height:40px;border-radius:12px;border:1px solid var(--line);background:#fff;color:#2e251e;font-weight:700;padding:0}.tt-bar button[data-tt=del]{color:#a84a3f}.tt-bar button:disabled{opacity:.35}
.tt-add{border:1px dashed var(--line)}.tt-add input,#budget input:not([type=checkbox]){width:100%;min-height:44px;border:1px solid var(--line);border-radius:12px;padding:0 12px;font:inherit;background:#fff;margin-top:8px}
.tt-grid{display:grid;grid-template-columns:110px 1fr;gap:8px}#budget .tt-grid{grid-template-columns:1fr 130px}
.tt-tot{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}.tt-tot>div{background:#f6efe6;border-radius:14px;padding:12px}.tt-tot small{display:block;font-size:12px;color:#6b4f3a}.tt-tot b{display:block;font-size:22px}.tt-tot span{font-size:13px;color:#6b4f3a}
.tt-ex{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;border-top:1px solid var(--line);padding:10px 0}.tt-ex small{display:block;color:#6b4f3a;font-size:12px}.tt-amt{text-align:right;font-weight:700}.tt-ex button{min-height:36px;min-width:36px;padding:0}
#shareBanner{position:sticky;top:0;z-index:150;padding:8px 12px 0}.tt-share{border:2px solid #5d7254;margin:0}
[data-bp][aria-pressed=true]{background:#2e251e;color:#fff}`;
  document.head.appendChild(css);

  // Book page renders on demand; draw the budget when the page is shown and once now.
  addEventListener('hashchange', () => { if (location.hash === '#more') renderBudget(); });
  renderBudget(); checkShared();
  if (window.tripToolsAfterRender) setTimeout(() => window.tripToolsAfterRender(), 0);
})();
