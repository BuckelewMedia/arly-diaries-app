// Arly Diaries AI helper: a tiny free Cloudflare Worker that sits between the app
// and Google's Gemini API, so the secret API key never appears in the public app.
// Version 7: feedback notes saved under each tester on the owner page.
// Version 6: Arly's private personal trip, sent only to the owner key.
// Version 5: beta tester spots (first 100 free forever), waitlist, AI only for testers.
// Version 4: photos (menus, signs), natural voices, smart mic (audio), fast mode.
// Settings (Cloudflare dashboard → Worker → Settings → Variables):
//   GEMINI_API_KEY  (secret)  your free key from https://aistudio.google.com/apikey
//   ALLOWED_ORIGIN  (text)    https://buckelewmedia.github.io
//   ADMIN_KEY       (secret)  your own private password for the owner page (admin.html)
//   MAX_TESTERS     (text)    optional, defaults to 100
// Storage binding (Worker → Settings → Bindings → KV namespace): variable name TESTERS
//   GEMINI_MODEL    (text)    optional, defaults to gemini-4-hydrogen
//   GEMINI_FAST_MODEL (text)  optional, for live conversation; defaults to gemini-flash-lite-latest
// Prefer Claude? Add the secret ANTHROPIC_API_KEY instead (from https://console.anthropic.com).
// Claude is pay-per-use (no free plan); if both keys are set, Claude is used.
//   CLAUDE_MODEL    (text)    optional, defaults to claude-haiku-5-5
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
    const ok = allowed.length === 0 || allowed.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin || '*' : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, {headers: cors});
    if (request.method !== 'POST' || !ok) return json({error: 'Not allowed'}, 403, cors);

    let prompt = '', fast = false, audio = null, images = [], body = {};
    try {
      const b = body = await request.json(); prompt = String(b.prompt || ''); fast = !!b.fast;
      // Optional photos (menus, signs, labels): [{data: base64, mime: 'image/jpeg'}], up to 3
      if (Array.isArray(b.images)) images = b.images.filter(x => x && typeof x.data === 'string' && /^image\/(jpeg|png|webp)$/i.test(x.mime || '') && x.data.length < 4000000).slice(0, 3);
      // Optional recorded speech for the smart mic: {data: base64, mime: 'audio/wav'}
      if (b.audio && typeof b.audio.data === 'string' && /^audio\/[a-z0-9.+-]+$/i.test(b.audio.mime || '') && b.audio.data.length < 3000000) audio = {data: b.audio.data, mime: b.audio.mime};
    } catch (e) {}
    // Beta testers: join, check, owner list. Without the TESTERS storage the app stays open (setup not finished).
    if (body && (body.join || body.check || body.admin || body.content || body.feedback)) return beta(body, env, cors);
    if (env.TESTERS) {
      const pass = String(body.pass || '');
      const isOwner = env.ADMIN_KEY && pass === env.ADMIN_KEY;
      if (!isOwner && !(pass && await env.TESTERS.get('t:' + pass))) return json({error: 'pass', v: 5}, 403, cors);
    }
    // Natural voice: {tts: {text, lang}} -> {audio: base64 PCM, rate}
    if (body && body.tts && typeof body.tts.text === 'string') return speakIt(body.tts, env, cors);
    if (!prompt || prompt.length > 12000) return json({error: 'Bad request'}, 400, cors);
    if (env.ANTHROPIC_API_KEY && !audio && !images.length) return claude(prompt, env, cors);
    if (!env.GEMINI_API_KEY) return json({error: 'AI key not set'}, 500, cors);

    // Fast turns (live conversation) use Google's quickest model with thinking switched off.
    const main = [env.GEMINI_MODEL || 'gemini-4-hydrogen', 'gemini-flash-latest', 'gemini-2.5-flash'];
    const models = fast ? [env.GEMINI_FAST_MODEL || 'gemini-flash-lite-latest', ...main] : main;
    const thinking = fast ? [{thinkingLevel: 'minimal'}, {thinkingBudget: 0}, null] : [null];
    let r, why = '';
    outer: for (const model of models) {
      for (const tc of thinking) {
        const generationConfig = {responseMimeType: 'application/json', temperature: 0.3};
        if (tc) generationConfig.thinkingConfig = tc;
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY.trim()},
          body: JSON.stringify({contents: [{role: 'user', parts: [...(audio ? [{inline_data: {mime_type: audio.mime, data: audio.data}}] : []), ...images.map(im => ({inline_data: {mime_type: im.mime, data: im.data}})), {text: prompt}]}], generationConfig})
        });
        if (r.ok) break outer;
        try { const e = await r.json(); why = (e.error && (e.error.status + ': ' + e.error.message)) || ''; } catch (e) {}
        if (r.status === 400 && tc) continue; // this model doesn't take that thinking setting; try the next one
        if (r.status === 404 || r.status === 400) continue outer; // model name not available; try the next model
        break outer;
      }
    }
    if (!r.ok) return json({error: 'AI service error ' + r.status + (why ? ' (' + why.slice(0, 300) + ')' : '')}, 502, cors);
    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    try { return json({result: JSON.parse(text), v: 5}, 200, cors); }
    catch (e) {
      const m = text.match(/[\[{][\s\S]*[\]}]/);
      try { return json({result: JSON.parse(m ? m[0] : 'null'), v: 5}, 200, cors); } catch (e2) { return json({error: 'AI reply was not JSON'}, 502, cors); }
    }
  }
};
async function beta(b, env, cors) {
  const KV = env.TESTERS, MAX = parseInt(env.MAX_TESTERS || '100', 10) || 100;
  if (!KV) return json({setup: false, v: 5}, 200, cors);
  if (b.check) {
    const pass = String(b.check);
    if (env.ADMIN_KEY && pass === env.ADMIN_KEY) return json({ok: true, spot: 0, owner: true, v: 5}, 200, cors);
    const t = await KV.get('t:' + pass, 'json');
    return json(t ? {ok: true, spot: t.n, v: 5} : {ok: false, v: 5}, 200, cors);
  }
  if (b.feedback) {
    // A tester's answers from the app's Feedback tab, saved under their name on the owner page.
    // Sending again replaces their earlier app answers (they can update them anytime).
    const pass = String(b.feedback.pass || ''), t = pass && await KV.get('t:' + pass, 'json');
    if (!t) return json({error: 'pass', v: 7}, 403, cors);
    const text = String(b.feedback.text || '').trim().slice(0, 6000);
    if (!text) return json({error: 'Nothing to send.', v: 7}, 400, cors);
    const notes = ((await KV.get('n:' + pass, 'json')) || []).filter(n => n.src !== 'app');
    notes.push({text, ts: Date.now(), src: 'app'});
    await KV.put('n:' + pass, JSON.stringify(notes));
    return json({ok: true, v: 7}, 200, cors);
  }
  if (b.content) {
    // The full itineraries, guides, shopping list and tips: only for testers (or the owner).
    const pass = String(b.content), owner = env.ADMIN_KEY && pass === env.ADMIN_KEY;
    if (!owner && !(await KV.get('t:' + pass))) return json({error: 'pass', v: 5}, 403, cors);
    const c = await KV.get('content', 'json');
    // Arly's own private trip goes only to the owner key, never to testers.
    if (owner) return json({content: c || null, owner: true, personal: (await KV.get('personal', 'json')) || null, v: 6}, 200, cors);
    return json({content: c || null, v: 6}, 200, cors);
  }
  if (b.join) {
    const name = String(b.join.name || '').trim().slice(0, 80), email = String(b.join.email || '').trim().toLowerCase().slice(0, 120);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({error: 'details', v: 5}, 400, cors);
    const lang = String(b.join.lang || 'en').slice(0, 5);
    const had = await KV.get('e:' + email);
    if (had) { const t = await KV.get('t:' + had, 'json'); if (t) return json({pass: had, spot: t.n, back: true, v: 5}, 200, cors); }
    const count = parseInt(await KV.get('count') || '0', 10), active = parseInt(await KV.get('active') || String(count), 10);
    if (active >= MAX) {
      await KV.put('w:' + email, '1', {metadata: {name, email, lang, ts: Date.now()}});
      return json({full: true, v: 5}, 200, cors);
    }
    const n = count + 1, pass = crypto.randomUUID(), rec = {n, name, email, lang, ts: Date.now()};
    await KV.put('count', String(n)); await KV.put('active', String(active + 1));
    await KV.delete('w:' + email);
    await KV.put('t:' + pass, JSON.stringify(rec), {metadata: rec});
    await KV.put('e:' + email, pass);
    return json({pass, spot: n, v: 5}, 200, cors);
  }
  if (b.admin) {
    if (!env.ADMIN_KEY || String(b.admin.key || '') !== env.ADMIN_KEY) return json({error: 'key', v: 5}, 403, cors);
    if (b.admin.upload) {
      const u = b.admin.upload;
      if (!u || typeof u !== 'object' || !Array.isArray(u.TRIP_GEN) || !u.GUIDES || !Array.isArray(u.SHOP) || !Array.isArray(u.TIPS)) return json({error: 'That file doesn’t look like the app content file.', v: 5}, 400, cors);
      u.uploaded = Date.now();
      await KV.put('content', JSON.stringify(u));
      return json({ok: true, days: u.TRIP_GEN.length, guides: Object.keys(u.GUIDES).length, shop: u.SHOP.length, tips: u.TIPS.length, v: 5}, 200, cors);
    }
    if (b.admin.personal) {
      const p = b.admin.personal;
      if (!p || typeof p !== 'object' || !Array.isArray(p.trip) || !p.trip.length) return json({error: 'That file doesn’t look like your personal trip file.', v: 6}, 400, cors);
      p.uploaded = Date.now();
      await KV.put('personal', JSON.stringify(p));
      return json({ok: true, days: p.trip.length, alerts: Array.isArray(p.alerts) ? p.alerts.length : 0, v: 6}, 200, cors);
    }
    if (b.admin.note) {
      // Arly's own notes of what a tester told her (text, Slack, in person), kept under that tester
      const nt = b.admin.note, pass = String(nt.pass || '');
      if (!(await KV.get('t:' + pass))) return json({error: 'That tester wasn’t found.', v: 7}, 404, cors);
      const notes = (await KV.get('n:' + pass, 'json')) || [];
      if (nt.del != null) notes.splice(+nt.del, 1);
      else { const text = String(nt.text || '').trim().slice(0, 4000); if (!text) return json({error: 'Nothing to save.', v: 7}, 400, cors); notes.push({text, ts: Date.now()}); }
      await KV.put('n:' + pass, JSON.stringify(notes));
      return json({ok: true, notes, v: 7}, 200, cors);
    }
    if (b.admin.remove) {
      const t = await KV.get('t:' + b.admin.remove, 'json');
      if (t) { await KV.delete('t:' + b.admin.remove); await KV.delete('e:' + t.email); await KV.delete('n:' + b.admin.remove); const a = parseInt(await KV.get('active') || '1', 10); await KV.put('active', String(Math.max(0, a - 1))); }
      return json({ok: true, v: 5}, 200, cors);
    }
    const all = async prefix => { let out = [], cursor; do { const r = await KV.list({prefix, cursor}); out = out.concat(r.keys); cursor = r.list_complete ? null : r.cursor; } while (cursor); return out; };
    const testers = (await all('t:')).map(k => ({pass: k.name.slice(2), ...(k.metadata || {})})).sort((a, b) => a.n - b.n);
    await Promise.all(testers.map(async t => { t.notes = (await KV.get('n:' + t.pass, 'json')) || []; }));
    const waitlist = (await all('w:')).map(k => k.metadata || {email: k.name.slice(2)}).sort((a, b) => a.ts - b.ts);
    const c = await KV.get('content', 'json');
    const pt = await KV.get('personal', 'json');
    return json({max: MAX, given: testers.length, content: c ? {uploaded: c.uploaded, ver: c.ver || ''} : null, personal: pt ? {uploaded: pt.uploaded, days: pt.trip.length} : null, testers, waitlist, v: 7}, 200, cors);
  }
}
function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), {status, headers: {...headers, 'Content-Type': 'application/json'}});
}

async function claude(prompt, env, cors) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01'},
    body: JSON.stringify({
      model: env.CLAUDE_MODEL || 'claude-haiku-5-5',
      max_tokens: 1500,
      system: 'Reply with valid JSON only, no other text.',
      messages: [{role: 'user', content: prompt}]
    })
  });
  if (!r.ok) { let why = ''; try { const e = await r.json(); why = e.error && e.error.message || ''; } catch (e) {} return json({error: 'AI service error ' + r.status + (why ? ' (' + why.slice(0, 300) + ')' : '')}, 502, cors); }
  const data = await r.json();
  const text = (data.content || []).map(c => c.text || '').join('');
  const m = text.match(/[\[{][\s\S]*[\]}]/);
  try { return json({result: JSON.parse(m ? m[0] : text)}, 200, cors); }
  catch (e) { return json({error: 'AI reply was not JSON'}, 502, cors); }
}

// Natural voices with Gemini text-to-speech. Returns raw 16-bit PCM (24 kHz) that the app plays.
async function speakIt(t, env, cors) {
  const text = String(t.text || '').slice(0, 600);
  if (!text || !env.GEMINI_API_KEY) return json({error: 'Bad request'}, 400, cors);
  const voice = t.lang === 'ja' ? (env.TTS_VOICE_JA || 'Kore') : (env.TTS_VOICE || 'Aoede');
  const say = t.lang === 'ja' ? 'Say this in natural, polite Japanese, clearly and at a calm pace: ' + text : 'Say this warmly and clearly: ' + text;
  const models = [env.GEMINI_TTS_MODEL, 'gemini-flash-tts-latest', 'gemini-2.5-flash-tts', 'gemini-2.5-flash-preview-tts'].filter(Boolean);
  let why = '';
  for (const model of models) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY.trim()},
      body: JSON.stringify({contents: [{role: 'user', parts: [{text: say}]}], generationConfig: {responseModalities: ['AUDIO'], speechConfig: {voiceConfig: {prebuiltVoiceConfig: {voiceName: voice}}}}})
    });
    if (r.ok) {
      const d = await r.json();
      const part = (d?.candidates?.[0]?.content?.parts || []).find(p => p.inlineData || p.inline_data);
      const inl = part && (part.inlineData || part.inline_data);
      if (inl && inl.data) { const m = /rate=(\d+)/.exec(inl.mimeType || inl.mime_type || ''); return json({audio: inl.data, rate: m ? +m[1] : 24000, v: 5}, 200, cors); }
      why = 'no audio returned';
    } else { try { const e = await r.json(); why = (e.error && e.error.message) || ''; } catch (e) {} if (r.status !== 404 && r.status !== 400) break; }
  }
  return json({error: 'Voice unavailable' + (why ? ' (' + why.slice(0, 200) + ')' : '')}, 502, cors);
}
