// One-tap trip recap reel: a 9:16 video of the day in Arly Diaries style, made on the phone.
// Uses the day's stops and (optionally) the traveler's own photos; ends with "Planned with Arly Diaries".
(() => {
  const X = () => window.__trip;
  const $ = id => document.getElementById(id);
  const W = o => o[(X() && X().lang()) || 'en'] || o.en;
  const T = {
    btn: {en: '🎬 Make my day’s reel', es: '🎬 Crear el reel de mi día', it: '🎬 Crea il reel della giornata', pt: '🎬 Criar o reel do meu dia', fr: '🎬 Créer le reel de ma journée', de: '🎬 Reel meines Tages erstellen'},
    h: {en: 'Your day as a reel', es: 'Tu día en un reel', it: 'La tua giornata in un reel', pt: 'Seu dia em um reel', fr: 'Votre journée en reel', de: 'Dein Tag als Reel'},
    p: {en: 'Add a few photos from today (optional). The app makes a vertical video you can post to Instagram, then add music there.', es: 'Agrega algunas fotos de hoy (opcional). La app crea un video vertical para Instagram; luego agrega música allí.', it: 'Aggiungi qualche foto di oggi (facoltativo). L’app crea un video verticale per Instagram; poi aggiungi la musica lì.', pt: 'Adicione algumas fotos de hoje (opcional). O app cria um vídeo vertical para o Instagram; depois adicione música lá.', fr: 'Ajoutez quelques photos du jour (facultatif). L’app crée une vidéo verticale pour Instagram ; ajoutez la musique là-bas.', de: 'Füge ein paar Fotos von heute hinzu (optional). Die App macht ein Hochkant-Video für Instagram; Musik fügst du dort hinzu.'},
    photos: {en: '📷 Add my photos', es: '📷 Agregar mis fotos', it: '📷 Aggiungi le mie foto', pt: '📷 Adicionar minhas fotos', fr: '📷 Ajouter mes photos', de: '📷 Meine Fotos hinzufügen'},
    make: {en: '🎬 Make my reel', es: '🎬 Crear mi reel', it: '🎬 Crea il mio reel', pt: '🎬 Criar meu reel', fr: '🎬 Créer mon reel', de: '🎬 Reel erstellen'},
    making: {en: 'Making your reel… keep this screen open', es: 'Creando tu reel… deja esta pantalla abierta', it: 'Creo il reel… tieni aperta la schermata', pt: 'Criando seu reel… deixe esta tela aberta', fr: 'Création du reel… gardez l’écran ouvert', de: 'Reel wird erstellt… Bildschirm offen lassen'},
    share: {en: '📤 Share to Instagram', es: '📤 Compartir en Instagram', it: '📤 Condividi su Instagram', pt: '📤 Compartilhar no Instagram', fr: '📤 Partager sur Instagram', de: '📤 Auf Instagram teilen'},
    save: {en: '⬇️ Save video', es: '⬇️ Guardar video', it: '⬇️ Salva video', pt: '⬇️ Salvar vídeo', fr: '⬇️ Enregistrer la vidéo', de: '⬇️ Video speichern'},
    nosupport: {en: 'This browser can’t record video. Try Safari on iPhone or Chrome.', es: 'Este navegador no puede grabar video. Prueba Safari en iPhone o Chrome.', it: 'Questo browser non registra video. Prova Safari su iPhone o Chrome.', pt: 'Este navegador não grava vídeo. Tente Safari no iPhone ou Chrome.', fr: 'Ce navigateur ne peut pas enregistrer de vidéo. Essayez Safari ou Chrome.', de: 'Dieser Browser kann kein Video aufnehmen. Versuch Safari oder Chrome.'},
    nphotos: {en: '{n} photos added', es: '{n} fotos agregadas', it: '{n} foto aggiunte', pt: '{n} fotos adicionadas', fr: '{n} photos ajoutées', de: '{n} Fotos hinzugefügt'},
    planned: {en: 'Planned with', es: 'Planeado con', it: 'Pianificato con', pt: 'Planejado com', fr: 'Planifié avec', de: 'Geplant mit'},
    close: {en: 'Close', es: 'Cerrar', it: 'Chiudi', pt: 'Fechar', fr: 'Fermer', de: 'Schließen'}
  };
  const SIZE = [720, 1280], FPS = 30;
  let photos = [], hero = null, lastBlob = null, sheet = null;

  window.reelAfterRender = function () {
    const tools = $('tripTools'); if (!tools || $('reelBtn') || !window.getTrip) return;
    const b = document.createElement('button'); b.className = 'ghost'; b.id = 'reelBtn'; b.textContent = W(T.btn); tools.appendChild(b);
  };

  function dayData() {
    const t = window.getTrip(), d = t.days[window.S.day] || {};
    return {
      kicker: ('Day ' + (window.S.day + 1)).toUpperCase(),
      area: ($('tripArea') && $('tripArea').textContent.trim()) || d.a || 'Japan',
      title: ($('tripName') && $('tripName').textContent.trim()) || t.name || '',
      stops: (d.i || []).filter(s => s && s[1]).slice(0, 7).map(s => ({t: s[0] || '', n: String(s[1]).replace(/^Coffee:\s*/, ''), j: s[2] || '', note: String(s[4] || '').split(/[.·]/)[0].slice(0, 80)}))
    };
  }
  const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  function cover(g, img, x, y, w, h, zoom, panX) {
    const s = Math.max(w / img.width, h / img.height) * zoom;
    const iw = img.width * s, ih = img.height * s;
    g.drawImage(img, x + (w - iw) / 2 + panX, y + (h - ih) / 2, iw, ih);
  }
  function wrap(g, text, x, y, maxW, lh, maxLines) {
    const words = String(text).split(/\s+/); let line = '', lines = [];
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line); lines = lines.slice(0, maxLines);
    lines.forEach((l, i) => g.fillText(l, x, y + i * lh)); return lines.length;
  }
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3);

  function drawFrame(g, data, scenes, time) {
    const [Wd, Ht] = SIZE;
    let acc = 0, idx = 0; while (idx < scenes.length - 1 && time >= acc + scenes[idx].d) { acc += scenes[idx].d; idx++; }
    const sc = scenes[idx], lt = time - acc, p = lt / sc.d, inA = ease(lt / 0.5), outA = idx < scenes.length - 1 ? 1 - ease((lt - (sc.d - 0.35)) / 0.35) : 1;
    g.save(); g.fillStyle = '#1d1712'; g.fillRect(0, 0, Wd, Ht);
    const bg = sc.img || hero;
    if (bg) { cover(g, bg, 0, 0, Wd, Ht, 1.06 + p * 0.08, (sc.pan || 0) * p * 40); }
    const gr = g.createLinearGradient(0, 0, 0, Ht); gr.addColorStop(0, 'rgba(29,23,18,.25)'); gr.addColorStop(.55, 'rgba(29,23,18,.45)'); gr.addColorStop(1, 'rgba(29,23,18,.9)');
    g.fillStyle = gr; g.fillRect(0, 0, Wd, Ht);
    g.globalAlpha = inA * outA; g.textBaseline = 'alphabetic';
    const L = 60, R = Wd - 90; // keep clear of Instagram buttons on the right
    if (sc.kind === 'intro') {
      g.fillStyle = '#f0dbd2'; g.font = '600 24px Inter, sans-serif'; g.fillText('ARLY DIARIES · ' + data.kicker, L, 520);
      g.fillStyle = '#fffaf3'; g.font = '700 92px "Cormorant Garamond", serif'; wrap(g, data.area, L, 620, R - L, 92, 2);
      g.fillStyle = '#e8ddd0'; g.font = '500 32px Inter, sans-serif'; wrap(g, data.title, L, 760, R - L, 42, 2);
      g.fillStyle = '#5d7254'; g.fillRect(L, 830, 80 * ease(lt / 0.9), 5);
    } else if (sc.kind === 'stop') {
      const s = sc.stop, y0 = 470 + (1 - inA) * 24;
      g.fillStyle = '#fffaf3'; g.beginPath(); g.arc(L + 30, y0, 30, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2e251e'; g.font = '700 30px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(String(sc.n), L + 30, y0 + 11); g.textAlign = 'left';
      if (s.t) { g.fillStyle = '#f0dbd2'; g.font = '600 28px Inter, sans-serif'; g.fillText(s.t, L + 80, y0 + 10); }
      g.fillStyle = '#fffaf3'; g.font = '700 72px "Cormorant Garamond", serif'; const n = wrap(g, s.n, L, y0 + 110, R - L, 74, 3);
      let y = y0 + 110 + n * 74;
      if (s.j) { g.fillStyle = '#f0dbd2'; g.font = '500 36px "Noto Sans JP", sans-serif'; g.fillText(s.j, L, y + 6); y += 56; }
      if (s.note) { g.fillStyle = '#e8ddd0'; g.font = '400 28px Inter, sans-serif'; wrap(g, s.note, L, y + 14, R - L, 38, 2); }
      // progress dots
      const total = scenes.filter(x => x.kind === 'stop').length;
      for (let i = 0; i < total; i++) { g.fillStyle = i < sc.n ? '#fffaf3' : 'rgba(255,250,243,.35)'; g.fillRect(L + i * 34, 300, 24, 5); }
    } else {
      g.fillStyle = '#e8ddd0'; g.font = '500 30px Inter, sans-serif'; g.fillText(W(T.planned), L, 560);
      g.fillStyle = '#fffaf3'; g.font = '700 96px "Cormorant Garamond", serif'; g.fillText('Arly Diaries', L, 660);
      g.fillStyle = '#5d7254'; g.fillRect(L, 700, 120, 5);
      g.fillStyle = '#f0dbd2'; g.font = '600 26px Inter, sans-serif'; g.fillText('Japan companion app · @arlydiaries', L, 760);
      g.fillStyle = '#e8ddd0'; g.font = '400 24px Inter, sans-serif'; g.fillText('buckelewmedia.github.io/arly-diaries-app', L, 800);
    }
    g.restore();
  }

  function pickType() {
    const c = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
    return window.MediaRecorder ? c.find(t => MediaRecorder.isTypeSupported(t)) : null;
  }
  async function make() {
    const cv = $('reelCanvas'), msg = $('reelMsg'); if (!cv) return;
    const type = pickType(); if (!type || !cv.captureStream) { msg.textContent = W(T.nosupport); return; }
    $('reelMake').disabled = true; msg.textContent = W(T.making);
    try { await Promise.all(['700 72px "Cormorant Garamond"', '500 30px Inter', '500 36px "Noto Sans JP"'].map(f => document.fonts.load(f))); } catch (e) {}
    if (!hero) hero = await loadImg('hero-kyoto.jpg');
    const imgs = []; for (const f of photos.slice(0, 8)) { const u = URL.createObjectURL(f); const i = await loadImg(u); if (i) imgs.push(i); }
    const data = dayData();
    const scenes = [{kind: 'intro', d: 2.6, img: imgs[0] || hero, pan: -1}];
    data.stops.forEach((s, i) => scenes.push({kind: 'stop', d: 2.3, stop: s, n: i + 1, img: imgs.length ? imgs[(i + 1) % imgs.length] : null, pan: i % 2 ? 1 : -1}));
    scenes.push({kind: 'end', d: 2.8, img: hero});
    const total = scenes.reduce((a, s) => a + s.d, 0);
    const g = cv.getContext('2d'); cv.width = SIZE[0]; cv.height = SIZE[1];
    drawFrame(g, data, scenes, 0);
    const stream = cv.captureStream(FPS); const rec = new MediaRecorder(stream, {mimeType: type, videoBitsPerSecond: 6000000}); const chunks = [];
    rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
    const done = new Promise(r => rec.onstop = r);
    rec.start(250); const t0 = performance.now();
    await new Promise(res => { const step = () => { const t = (performance.now() - t0) / 1000; drawFrame(g, data, scenes, Math.min(t, total - 0.001)); msg.textContent = W(T.making) + ' ' + Math.min(100, Math.round(t / total * 100)) + '%'; if (t < total) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); });
    rec.stop(); await done;
    lastBlob = new Blob(chunks, {type: type.split(';')[0]});
    msg.textContent = ''; $('reelMake').disabled = false;
    $('reelOut').innerHTML = `<div class="row" style="gap:8px;margin-top:8px"><button id="reelShare">${W(T.share)}</button><button class="ghost" id="reelSave">${W(T.save)}</button></div>`;
  }
  function fileName() { const d = dayData(); return ('Arly Diaries ' + d.area + ' ' + d.kicker.toLowerCase()).replace(/[^\w\s-]/g, '').replace(/\s+/g, ' ').trim() + (lastBlob.type.includes('mp4') ? '.mp4' : '.webm'); }
  async function share() {
    if (!lastBlob) return; const f = new File([lastBlob], fileName(), {type: lastBlob.type});
    try { if (navigator.canShare && navigator.canShare({files: [f]})) { await navigator.share({files: [f], title: 'My day in Japan'}); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    save();
  }
  function save() { if (!lastBlob) return; const u = URL.createObjectURL(lastBlob); const a = document.createElement('a'); a.href = u; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
  function open() {
    if (sheet) return; photos = []; lastBlob = null;
    sheet = document.createElement('div'); sheet.id = 'reelSheet'; sheet.className = 'aa-like';
    sheet.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:400;background:var(--card);border-radius:24px 24px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.25);max-height:88vh;overflow:auto;padding:12px 18px calc(18px + env(safe-area-inset-bottom))';
    sheet.innerHTML = `<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0;font-size:24px">${W(T.h)}</h3><button class="ghost" id="reelClose" aria-label="${W(T.close)}" style="min-height:40px;min-width:40px;padding:0">✕</button></div>
      <p class="muted" style="margin:6px 0 10px">${W(T.p)}</p>
      <div class="row" style="gap:8px"><label class="ghost" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:999px;cursor:pointer;font-weight:600">${W(T.photos)}<input type="file" id="reelPhotos" accept="image/*" multiple hidden></label><button id="reelMake">${W(T.make)}</button></div>
      <p class="muted" id="reelMsg" role="status" style="margin:8px 0 0"></p><canvas id="reelCanvas" width="720" height="1280"></canvas><div id="reelOut"></div>`;
    document.body.appendChild(sheet);
    loadImg('hero-kyoto.jpg').then(i => { hero = i; const cv = $('reelCanvas'); if (cv) { const d = dayData(); drawFrame(cv.getContext('2d'), d, [{kind: 'intro', d: 3, img: hero}], 2); } });
  }
  function close() { if (sheet) { sheet.remove(); sheet = null; } }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'reelBtn') open(); else if (b.id === 'reelClose') close(); else if (b.id === 'reelMake') make(); else if (b.id === 'reelShare') share(); else if (b.id === 'reelSave') save();
  });
  document.addEventListener('change', e => { if (e.target.id === 'reelPhotos') { photos = [...e.target.files].filter(f => /^image\//.test(f.type)); $('reelMsg').textContent = W(T.nphotos).replace('{n}', photos.length); } });
})();
