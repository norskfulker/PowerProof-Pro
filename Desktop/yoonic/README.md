# yoonic — marketing site

React 18 + TypeScript + Vite + Tailwind CSS v4 + Lucide. No animation library: transitions are CSS-only.

```bash
npm install
npm run dev      # http://localhost:5190
npm run build    # type-check + production build to dist/
```

## Settings (`.env`)

All contact details, the Cal.com booking link and social profiles come from environment variables —
see `.env.example`. Copy it to `.env`, fill it in, and restart the dev server (or rebuild).

| Variable | What it controls |
|---|---|
| `VITE_CAL_LINK` | Cal.com booking shown on every "Schedule a Call" click. Path (`yoonic/intro`) or full URL. Empty = email fallback. |
| `VITE_CONTACT_EMAIL` | Footer + booking fallback |
| `VITE_ADDRESS` | Footer office addresses, separated by `\|`. Each links to Google Maps automatically. |
| `VITE_WEBSITE_URL` | Footer website link |
| `VITE_SOCIAL_*` | LinkedIn, X, Instagram, Facebook, YouTube, GitHub icons — only filled ones show |

On a host like Vercel/Netlify, set the same variables in the project settings.

## Structure

- `src/config.ts` — reads the settings above.
- `src/i18n/` — **all site copy**, one file per language: `en` (source), `es`, `nl`, `ja`, `ko`, `ar` (right-to-left), `zh`.
  Edit `en.ts` first; the other files are type-checked against it, so a missing key fails the build.
  The visitor's language is picked from their browser on first visit and remembered after they choose one in the navbar.
- `src/data/services.ts` — service structure only (anchors and icons); their text lives in `src/i18n/`.
- `src/components/ServiceSection.tsx` — each service's dedicated section; `ServiceVisual.tsx` holds the
  animated illustrations (they assemble once when scrolled into view; reduced-motion users see them static).
  `CapabilityBars.tsx` is the "What's included" list, whose bars fill behind the text as you scroll.
- `src/components/Dialog.tsx` — the reusable modal; `BookingDialog.tsx` renders Cal.com inside it.
- Brand tokens live in `@theme` in `src/styles/globals.css`.

## Before launch

- `.env` still holds **placeholder** social links and no Cal.com link — fill them in.
- **Testimonials**: add real, client-approved quotes to `src/data/testimonials.ts`, then mount `<Testimonials />` in `App.tsx`.
- **Fonts**: confirm the Aeonik licence covers web embedding.
