# Jamie Diamonds — portrait artist site

A minimal, gallery-first portfolio for **jamiediamonds.com**. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS. Contact form sends via Resend.

---

## Run it locally

You'll need Node 18.17+ (Node 20 recommended).

```bash
cd jamie-diamonds-site
npm install
cp .env.example .env.local   # fill in RESEND_API_KEY later (see "Email" below)
npm run dev
```

Open <http://localhost:3000>.

---

## Project layout

```
app/
  layout.tsx         # root layout, fonts, <Nav>/<Footer>
  globals.css        # Tailwind + small custom CSS
  page.tsx           # homepage
  work/page.tsx      # full gallery
  about/page.tsx     # about page
  contact/page.tsx   # contact form (client component)
  api/contact/       # server route that sends email via Resend
components/
  Nav.tsx
  Footer.tsx
  ArtworkGrid.tsx    # reusable gallery grid
lib/
  artworks.ts        # single source of truth for the gallery
public/
  art/*.jpg          # artwork images
```

### Adding a new artwork

1. Drop a JPG (or WebP/PNG) into `public/art/`. 2000px on the long edge at 85% quality is a good balance.
2. Open `lib/artworks.ts` and add a new entry — give it a `slug`, `title`, `medium`, `src`, `width`, `height`, `alt`. The width/height come from the image's real pixel dimensions; they're used so the layout doesn't jump while images load.

That's it. The homepage shows the first three entries; `/work` shows them all.

### Editing copy

- **Bio / tagline / headings** — edit `app/page.tsx` (home) and `app/about/page.tsx`.
- **Nav links** — `components/Nav.tsx`.
- **Footer links / Instagram handle** — `components/Footer.tsx`.
- **Contact email** — change `CONTACT_TO_EMAIL` in `.env.local` (and on Vercel).

---

## Email (the contact form)

The form POSTs to `/api/contact`, which uses [Resend](https://resend.com) to send the message to your inbox. Getting it working takes about 5 minutes:

1. Sign up at <https://resend.com> (free tier covers plenty).
2. In Resend dashboard → **API Keys** → create a key. Copy it.
3. In your `.env.local`:
   ```
   RESEND_API_KEY=re_xxx_your_key
   CONTACT_TO_EMAIL=jamie_freyne@hotmail.co.uk
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   ```
   `onboarding@resend.dev` is Resend's testing sender — fine while you're kicking tires.
4. Restart `npm run dev`, submit the form, check your inbox.

### Sending from your own domain (later)

Once you're happy, switch the `from` address to something like `hello@jamiediamonds.com`:

1. In Resend → **Domains** → add `jamiediamonds.com`.
2. Add the DNS records Resend shows you (SPF, DKIM, optional DMARC). On most registrars this is 3–4 TXT records.
3. Wait for verification (minutes to a few hours).
4. Change `CONTACT_FROM_EMAIL` to `hello@jamiediamonds.com`.

---

## Deploy to Vercel

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create jamie-diamonds-site --private --source=. --push
   # (or create the repo manually in GitHub and `git push` to it)
   ```
2. Go to <https://vercel.com/new> → import the repo.
3. Vercel auto-detects Next.js. Before clicking **Deploy**, add these environment variables:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
4. Click **Deploy**. You'll get a `*.vercel.app` URL within a minute.

### Point jamiediamonds.com at Vercel

1. Vercel project → **Settings** → **Domains** → add `jamiediamonds.com` and `www.jamiediamonds.com`.
2. Vercel will tell you exactly what DNS records to add at your registrar. You'll typically add:
   - An `A` record on `@` → Vercel's IP
   - A `CNAME` on `www` → `cname.vercel-dns.com`
3. Propagation is usually minutes. HTTPS is automatic.

Subsequent deploys happen on every `git push`.

---

## About the four missing artwork images

Your uploads included four HEICs that my sandbox couldn't decode (Apple's newer HDR "gain map" HEIC format — `IMG_1032`, `IMG_1128`, `IMG_1967`, `IMG_2277`). To add them:

**Quickest fix on Mac:** open the HEIC in Preview → **File → Export…** → Format **JPEG** → Quality 85% → save into `public/art/` as a new filename, then add a new entry to `lib/artworks.ts`.

Or from Photos app: **File → Export → Export 1 Photo…** → pick JPEG.

---

## Conventions / style notes

- **Typography:** Inter (sans) + Instrument Serif (display), both via `next/font/google` so they self-host and don't block render.
- **Palette:** `paper` (#fafaf7) background, `ink` (#0a0a0a) text, `muted` (#6b6b66) for secondary, `rule` (#e6e4dd) for hairlines. Defined in `tailwind.config.ts`.
- **Images:** use `next/image` everywhere with explicit `width`/`height` so layout stays stable.
- **Form:** progressively enhanced — server validates, honeypot field traps bots. If you want extra spam protection later, add [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) — it's free.

Have fun with it.
