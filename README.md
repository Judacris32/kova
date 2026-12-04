# Kova

Global accounts for freelancers, agencies and remote teams. Hold USD, GBP, EUR and CAD, send payouts, and convert at the rate you see.

A concept product designed and built by **JayDev Studio** for the portfolio. It isn't a bank, and no real money moves.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

Deploy: push to GitHub and import the repo in Vercel. Add these environment variables in Vercel (see `.env.example`):

| Variable | What it does |
|---|---|
| `KOVA_SESSION_SECRET` | Signs the login cookie. Use any long random string. |
| `NEXT_PUBLIC_SITE_URL` | Your live URL, used for SEO tags and the sitemap. |

## Demo login

- **Email:** `demo@kova.app`
- **Password:** `kova1234`

There's also an "Explore with the demo account" button on the login page, and `/login?demo=1` fills the details in.

Sign-ups work too. New accounts are saved in the visitor's own browser, with the password stored as a SHA-256 hash.

## How login works without a backend

- `POST /api/auth/session` checks the demo account, or accepts a sign-up that the browser has already verified. It then sets an **httpOnly cookie signed with HMAC-SHA256** (`lib/session.ts`).
- `middleware.ts` verifies the signature on every `/dashboard` request and sends logged-out visitors to `/login?next=…`.
- Dashboard data (balances, payments, conversions) lives in a Zustand store saved to `localStorage` (`lib/store.ts`). Money is stored as integer cents.
- **Settings → Reset demo** puts everything back to the starting data.

To switch to Supabase later, replace `lib/session.ts`, `lib/accounts.ts` and `lib/store.ts`. The components don't need to change.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Zustand · Fontsource (Sora, Inter, Caveat) · `next/image` (AVIF/WebP).

## Pages

| Route | What it is |
|---|---|
| `/` | Home: hero slideshow, live FX ticker, how it works, features, who it's for, security, FAQ, CTA |
| `/login`, `/signup` | Authentication |
| `/dashboard` | Overview: total balance, Receive dialog, wallets, money in vs out chart, invoices, recent transactions |
| `/dashboard/send` | Send money: pick a recipient, review, done (updates balances) |
| `/dashboard/convert` | Convert between wallets with the rate and fee shown first |
| `/dashboard/transactions` | Filters, search and CSV export |
| `/dashboard/settings` | Profile, Reset demo, log out |
| `/dashboard/wallets`, `/invoices`, `/cards` | "Coming in the next update" screens |
| 404 | Custom not-found page |

## Structure

```
app/                     routes (marketing, auth and dashboard groups), API, icons, sitemap, robots
components/home/         home page sections
components/layout/       Navbar, Footer, CtaBanner
components/dashboard/    Shell (sidebar and mobile tab bar), Overview, forms, Dialog, chart, tables
components/auth/         AuthShell, LoginForm, SignupForm
components/illustrations SVG art for cards, and currency flags
components/ui/           Button, Logo, Container, SectionHeading, Kicker, Marker
components/motion/       Reveal and Stagger (shared easing curve)
content/home.ts          all home page copy: slides, people, FAQs, security items
lib/                     money maths, session signing, demo accounts, store
public/images/           photography (AI-generated, supplied by JayDev Studio)
```

## Brand

| Token | Hex | Used for |
|---|---|---|
| Midnight | `#0B0F1F` | Dark sections, sidebar |
| Kova Mint | `#20DFA8` | Primary buttons, money in |
| Electric Blue | `#477BFF` | Secondary, charts |
| Deep Mint | `#087F65` | Mint text on light backgrounds |
| Soft Mint | `#A7F3DC` | Highlighter accents |
| Ice Blue | `#EAF0FF` | Light panels |
| Cloud | `#F8FAFC` | Page background |

Text on Mint or Blue buttons is always Midnight, never white. The tokens live in `tailwind.config.ts`.

## Live rates

The home page strip uses TradingView's free ticker tape widget (`components/home/RatesTicker.tsx`), with the required TradingView credit link. If the widget is blocked, a static "sample rates" strip shows instead. Conversions inside the demo use fixed sample rates (`lib/money.ts`).

## Before launch

- [ ] Set `KOVA_SESSION_SECRET` and `NEXT_PUBLIC_SITE_URL` in Vercel
- [ ] Swap the Remote teams photo (`public/images/people-remote.jpg`) for a different person, so the same face doesn't appear twice
- [ ] Build Wallets, Invoices and Cards (next update)
- [ ] Add the project to the JayDev Studio site's `projects.ts`, with screenshots
