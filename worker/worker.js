// Arly Diaries AI helper: a tiny free Cloudflare Worker that sits between the app
// and Google's Gemini API, so the secret API key never appears in the public app.
// Version 4: photos (menus, signs), natural voices, smart mic (audio), fast mode.
// Settings (Cloudflare dashboard → Worker → Settings → Variables):
//   GEMINI_API_KEY  (secret)  your free key from https://aistudio.google.com/apikey
//   ALLOWED_ORIGIN  (text)    https://buckelewmedia.github.io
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
    try { return json({result: JSON.parse(text), v: 4}, 200, cors); }
    catch (e) {
      const m = text.match(/[\[{][\s\S]*[\]}]/);
      try { return json({result: JSON.parse(m ? m[0] : 'null'), v: 4}, 200, cors); } catch (e2) { return json({error: 'AI reply was not JSON'}, 502, cors); }
    }
  }
};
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
      if (inl && inl.data) { const m = /rate=(\d+)/.exec(inl.mimeType || inl.mime_type || ''); return json({audio: inl.data, rate: m ? +m[1] : 24000, v: 4}, 200, cors); }
      why = 'no audio returned';
    } else { try { const e = await r.json(); why = (e.error && e.error.message) || ''; } catch (e) {} if (r.status !== 404 && r.status !== 400) break; }
  }
  return json({error: 'Voice unavailable' + (why ? ' (' + why.slice(0, 200) + ')' : '')}, 502, cors);
}
