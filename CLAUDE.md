# Jamie Diamonds — Project Context

Read this first whenever a new Claude session opens this folder. Keep it updated as decisions are made.

## What this is

Jamie Diamonds is **Jamie Freyne's portrait art practice**, not a jewellery business. The site is a portfolio + commissions enquiry surface — show the work, let people get in touch about commissioning a piece, link out to Instagram.

Jamie is a solo artist. The "Jamie Diamonds" brand is a personal-name brand, so anything that sounds like a multi-person company ("the team", "we", "studio staff") is wrong. Voice is first-person, warm but not gushy.

## Stack

- **Next.js (App Router)** + TypeScript + Tailwind
- **Vercel** for hosting (deployed from GitHub `main`)
- **Resend** for the contact form (transactional only)
- **GoDaddy** for the domain (`jamiediamonds.com`) and DNS

Repo lives at `~/Desktop/CLAUDE COWORK/OUTPUTS/jamie-diamonds-site`. Pushed to GitHub, auto-deploys on push to `main`.

## Live URLs

- Production: https://jamiediamonds.com (apex is primary, `www` redirects to apex)
- Instagram: https://instagram.com/jdiamonds_art

## Email setup (current)

The contact form (`app/api/contact/route.ts`) reads three Vercel env vars:

| Variable | Value | Notes |
|---|---|---|
| `RESEND_API_KEY` | (set in Vercel, marked Sensitive) | Production + Preview only — Development can't hold Sensitive vars |
| `CONTACT_TO_EMAIL` | `jamie_freyne@hotmail.co.uk` | Where form submissions land |
| `CONTACT_FROM_EMAIL` | `jamie@jamiediamonds.com` | Was `onboarding@resend.dev` initially; switched once Resend verified the domain |

`replyTo` on each email is set to the visitor's email, so hitting Reply in Hotmail goes back to the customer.

Resend domain `jamiediamonds.com` is verified (SPF/DKIM/MX records live in GoDaddy DNS).

Receiving mail at `jamie@jamiediamonds.com` is handled by **[fill in once chosen — ImprovMX free / GoDaddy forwarding / etc.]** forwarding to `jamie_freyne@hotmail.co.uk`.

## Design choices worth knowing

- Brand mark: `DiamondMark` component (diamond shape, not a literal gem — references the surname Diamonds)
- Type: serif display headings, sans body; gallery is the centrepiece
- Colour: `ink` (near-black) on `paper` (warm off-white), restrained palette
- Tailwind config holds custom tokens — don't introduce raw hex outside it

## Things NOT to change without asking

- The `mailto:` address on the site (it's the public business email — keep it `jamie@jamiediamonds.com`)
- The Instagram handle (`jdiamonds_art`)
- The "Commissions open." line in the footer (it's the call-to-action)

## Open / future ideas

- Print sales / shop page (Stripe + simple inventory) — not started
- Newsletter signup — not started
- Press / commissions log — not started
