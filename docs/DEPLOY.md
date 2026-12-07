# Running SafroQuest on a phone, and hosting it

Two goals, two paths:

| Goal | Path | Time | Cost |
|---|---|---|---|
| Try the app on your phone **today** | HTTPS tunnel to your PC (section 1) | 5 minutes | Free |
| Let other people use it | Web on **Vercel**, API on **Render**, data on **Neon** (section 2) | 30 minutes | Free tiers |

The showcase site and blog stay on GitHub Pages. Only the app needs the steps below.

> Why HTTPS matters: the wallet vault uses the browser's WebCrypto, which only works on HTTPS or on `localhost`. `http://192.168.x.x:5173` shows the layout but cannot create a wallet.

## 1. Try it on your phone today (tunnel)

Keep `npm run dev` running on your PC, with the tunnel flag, so the dev server accepts the tunnel's host name:

```bash
# PowerShell
$env:VITE_ALLOW_TUNNEL="1"; npm run dev
# bash / WSL
VITE_ALLOW_TUNNEL=1 npm run dev
```

In another terminal, open a tunnel to port 5173. Only this one port is needed, because the dev server forwards `/api` to the API.

**Cloudflare Tunnel (no account needed for a quick tunnel):**
```bash
winget install Cloudflare.cloudflared      # Windows, once
cloudflared tunnel --url http://localhost:5173
```
It prints an address like `https://something-random.trycloudflare.com`. Open it on your phone.

**Alternatives:** `ngrok http 5173` (free account and token needed), or, on Android with USB debugging, `adb reverse tcp:5173 tcp:5173` and then open `http://localhost:5173` on the phone.

Good to know:
- The tunnel address changes each time. Your wallet vault is stored per address, so use "Restore with my secret phrase" if you reopen on a new one.
- Browser extensions (EightSaf, Keplr extension) do not exist on phone browsers. On the phone, test the **SafroQuest wallet**, or open the address inside a wallet's built-in browser (Keplr mobile has one), or use Zunia on phone (QR).
- Stop the tunnel when you are done: anyone with the address can reach your dev server while it runs.

## 2. Host it for real

### 2.1 Database (Neon, free)
The API keeps all data in one row of a Postgres table. Without a database, a free host erases your data on every restart.
1. Create a project on <https://neon.tech> and copy the **connection string** (it starts with `postgresql://`).
2. Keep it secret. Never commit it.

### 2.2 API on Render
1. <https://render.com>, New, **Blueprint**, pick your repository. It reads `render.yaml`.
2. Fill the three secrets it asks for:
   - `DATABASE_URL`: the Neon string.
   - `CORS_ORIGINS`: your web address, for example `https://safroquest.vercel.app` (you can fill it after step 2.3 and redeploy).
   - `ADMIN_ADDRESSES`: your wallet address (`addr_safro1...`, visible in the app's Wallet tab). That account becomes admin at its next sign-in.
3. When it is live, open `https://<your-service>.onrender.com/api/health`. You should see `{"ok":true,...}`.

Free Render services go to sleep after a while without traffic and take up to a minute to wake: the first request after a pause is slow.

### 2.3 Web app on Vercel
1. <https://vercel.com>, Add New, Project, pick the repository.
2. **Root Directory:** `apps/web`. Keep "Include source files outside of the Root Directory" enabled. `apps/web/vercel.json` sets the install and build commands.
3. **Environment variable:** `VITE_API_URL` = your Render address, without a trailing slash (for example `https://safroquest-api.onrender.com`).
4. Deploy, then put the Vercel address into `CORS_ORIGINS` on Render and redeploy the API.

### 2.4 Use it on your phone
Open the Vercel address on your phone. In Chrome, menu, "Add to Home screen" or "Install app". It opens like an app. The same address works for a Telegram Mini App later.//

## 3. Checks and fixes

| Symptom | Likely cause and fix |
|---|---|
| "Something went wrong" right after sign-in | `VITE_API_URL` missing or wrong. Rebuild on Vercel after changing it |
| Browser console: CORS error | The web address is not in `CORS_ORIGINS` (exact match, no trailing slash) |
| Everything works once, data gone after a while | `DATABASE_URL` not set: the API is using a local file |
| API logs: `self-signed certificate in certificate chain` | Use Neon's string, or remove `sslmode=` from a Supabase string |
| First request takes a minute | Render free service waking up |
| You are not admin in production | Your address is not in `ADMIN_ADDRESSES`, or you have not signed in again since adding it |

## 4. Limits of this setup (be honest with testers)

- All data is one JSON document in one row. It is fine for a pilot of a few hundred players, not for thousands. The next step is real tables.
- Free tiers have limits and can change. Check them before announcing the app.
- Sessions live 7 days and are stored in the database, so they survive restarts.
- The wallet vault lives in each person's browser. Clearing site data removes it, so players must keep their secret phrase on paper.
