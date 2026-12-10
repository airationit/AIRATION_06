# Hirance Website Changes — Campus Ambassador Links

**Domains:** `https://hirance.com`, `https://www.hirance.com` | **Package:** `com.hirance`  
**Backend Base URL:** `https://api.hirance.com/api/v1`

---

## 1. Supported Invite Routes

Support **both** `GET /j/:code` and `GET /?ref=:code` (extract `:code` and validate against `/^[a-zA-Z0-9_-]{4,24}$/`).  
**Privacy rule:** Never show any referrer name in the URL, page text, or Open Graph preview.

| Request Type | Action |
| :--- | :--- |
| **Preview Bots** (`WhatsApp`, `facebookexternalhit`, `TelegramBot`, `Slackbot`, `Twitterbot`) | Return `200 OK` HTML with generic Hirance `og:title`, `og:description`, `og:image`. **Do not call click API. Do not redirect.** |
| **Mobile Browser** | Call click API (`platform: "android"`) → `302` redirect to Play Store URL (below). |
| **Desktop Browser** | Call click API (`platform: "web"`) → show Play Store button & QR code pointing to Play Store URL (below). |
| **Invalid `:code`** | Redirect to `https://play.google.com/store/apps/details?id=com.hirance` (no `referrer`). |

---

## 2. Click API & Play Store Redirect Format

Before redirecting a real user, call:

```http
POST https://api.hirance.com/api/v1/candidate/campus-ambassador/referrals/click/
Content-Type: application/json

{
  "referral_code": ":code",
  "visitor_id": "<browser-uuid>",
  "event_id": "<unique-uuid-per-click>",
  "platform": "android"
}
```
*(Use a persistent browser cookie UUID for `visitor_id`, a new UUID per click for `event_id`, and `"web"` on desktop.)*

* **If API returns `data.click_id`** (preferred):
  ```text
  https://play.google.com/store/apps/details?id=com.hirance&referrer=click_id%3D<click_id>%26referral_code%3D:code%26visitor_id%3D<visitor_id>
  ```
* **Fallback if API fails/times out:**
  ```text
  https://play.google.com/store/apps/details?id=com.hirance&referrer=c%3D:code
  ```

---

## 3. Server & Caching Rules

* **No caching on invite routes:** Set `Cache-Control: no-store, no-cache, must-revalidate` on `/j/*` and `/?ref=*` so clicks always hit the server.
* **Keep `/.well-known/assetlinks.json` live** (`200 OK`, no redirect) on both `hirance.com` and `www.hirance.com` for `com.hirance` so Android opens the installed app directly.
* **Do not block preview bots** in WAF/Cloudflare/`robots.txt`.

---

## 4. App-Only Fallback Pages

Show the standard *"Open in Hirance Android App"* Play Store page for:
* `/campus-ambassador`
* `/campus-ambassador/apply`
