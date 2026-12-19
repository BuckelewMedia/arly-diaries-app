# Free AI helper (Cloudflare Worker + Google Gemini)

Keeps the AI key secret, so the public app never shows it. Both services have free plans.

1. **Get a free AI key:** sign in at https://aistudio.google.com/apikey and create an API key.
   Keep it private. Don't paste it in chats, emails or this repository.
2. **Create a free Cloudflare account:** https://dash.cloudflare.com/sign-up
3. In Cloudflare: **Workers & Pages → Create → Create Worker**, name it `arly-ai`, then **Deploy**.
4. Tap **Edit code**, replace everything with the contents of `worker.js` from this folder, then **Deploy**.
5. Go to the worker's **Settings → Variables and Secrets**:
   - Add **Secret** `GEMINI_API_KEY` = your key from step 1
   - Add **Text** `ALLOWED_ORIGIN` = `https://buckelewmedia.github.io`
**Prefer Claude as the AI?** In step 5 add the secret `ANTHROPIC_API_KEY` (from https://console.anthropic.com) instead of, or as well as, the Gemini key. Claude has no free plan: it's pay-per-use, so set a monthly spending limit in the Anthropic console.

6. Copy the worker address (looks like `https://arly-ai.YOURNAME.workers.dev`) and put it in
   `config.js` as `AI_URL`.

Note: free AI plans have daily limits and may use requests to improve their service.
Fine for a beta with friends; switch to a paid plan before a public launch.

## Beta testers (version 5): first 100 free forever

1. Cloudflare → Storage & Databases → Workers KV → Create a namespace named `arly-testers`.
2. Workers & Pages → arly-ai → Settings → Bindings → Add → KV namespace. Variable name `TESTERS`, namespace `arly-testers`.
3. Settings → Variables and Secrets → Add → Secret named `ADMIN_KEY`, with a private password only you know.
4. Edit code → paste the latest `worker.js` → Deploy.
5. Open `admin.html` on the web app, enter the ADMIN_KEY, and tap "Unlock the app on this phone".
6. On the same page, upload the private content file ("Arly Diaries app content.json"). Testers receive the full itineraries, guides, shopping list and tips from the helper; everyone else sees a preview. That file is never stored in this public project.

Until steps 1–2 are done the app stays open for everyone, so nothing breaks while you set it up.
Optional text variable `MAX_TESTERS` changes the 100 limit.
