# Jaydeep & Pravalika — Wedding Invitation Website

A standalone static wedding invitation site. Vanilla HTML/CSS/JS, **no build
step, no dependencies** — what you see in this repo is exactly what gets hosted.

## Run locally

Any static server works, e.g.:

```bash
cd wedding-site-export
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly also works, but a local server matches how
guests will load it.)

## Deploy on Cloudflare Pages (free)

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**
   → pick this repository.
3. Build settings: **build command: (leave empty)**, **output directory: `/`**
   (the repo root). Production branch: `main`.
4. Deploy. Every future `git push` to `main` auto-deploys.
5. Custom domain (optional): Pages project → **Custom domains → Set up a
   custom domain**, e.g. `jaydeepandpravalika.love`, and follow the DNS steps.
   HTTPS is automatic and free.

No database or backend is needed — RSVP goes through WhatsApp links.

## Editing guide

| What to change | Where |
|---|---|
| Names, parents, family names | `config.js` → `bride` / `groom` |
| WhatsApp RSVP numbers + greetings | `config.js` → `whatsapp`, `whatsappDisplay`, `greeting` |
| Invocations | `config.js` → `invocations` (bride), `invocationsGujarati` (groom) |
| Date, time, venue, map link, meals line | `config.js` → `event` |
| Music file / start point (0:21) | `config.js` → `music`; file at `assets/music.mp3` |
| Ceremony timeline + all UI text (EN / ગુજરાતી / తెలుగు) | `app.js` → `I18N` |
| Colours, layout, animations | `styles.css` |
| Photos / artwork | `assets/` (keep the same filenames to avoid code changes) |

**Almost every content change is a `config.js` edit.** The calendar,
countdown, add-to-calendar file and WhatsApp messages all derive from it.

## How it works

- **Front stage:** bride/groom side picker. The groom idly tosses a genda
  phool (marigold); tapping either character throws it to the bride with a
  petal burst, starts the music, and enters the invitation.
- **Side-aware content:** name order, family welcome, invocations, team badge
  and the WhatsApp RSVP number/greeting flip by chosen side. Tapping the
  characters at the screen edges switches side live.
- **Languages:** EN / ગુજરાતી / తెలుగు switcher (inside only, English default).
- **Ceremony:** six-step timeline over a faded parents-at-the-mandap backdrop;
  the couple grows to stand beside their parents while it is on screen.
- **RSVP:** *Joyfully Accept* reveals Adults (1–10) and Children under 12
  (0–10) steppers, then *Send via WhatsApp* with the counts in the message.
  *Regretfully Decline* is a direct WhatsApp link. A fallback line shows the
  number if WhatsApp doesn't open.
- **Music:** invisible piano track, starts at 0:21 and loops back to 0:21,
  floating mute toggle.
- Responsive phone → desktop, respects `prefers-reduced-motion`.

## Files

```
index.html      page structure
styles.css      all styling + animations
app.js          behaviour, translations, timeline text
config.js       ← edit wedding details here
assets/         images (webp) + music.mp3
```

## Image assets

Original user-supplied artwork is stored in `assets/source/` (parents-mandap variants, garland sheet, bride/groom pose sheets). Cropped transparent derivatives used by the site live directly in `assets/` (garland strands/swag, genda flower, pose frames, responsive ceremony backgrounds).
