# Avalon Furniture Website

Marketing site for Avalon Furniture, built with [Astro](https://astro.build) and [Bun](https://bun.sh).

It is **100% static**: there is no server, no database, and no secrets. The contact form posts
straight to [Formspree](https://formspree.io), which emails each submission to the business.

## Stack

- **Astro 7** with static output
- **Tailwind CSS 4 + daisyUI 5**: the custom `avalon` theme recreates the original bumblebee look
- **astro:assets**: responsive WebP images built from the photos in `src/assets/images`
- **Astro Fonts API**: Figtree served from our own origin, with preload and size-matched fallbacks
- **Formspree** (free tier): receives form submissions, emails them, and keeps them in its dashboard

## Getting started

```sh
bun install
cp .env.example .env   # set PUBLIC_FORMSPREE_ID (and SITE_URL)
bun run dev            # http://localhost:4321
```

| Script            | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `bun run dev`     | Starts the dev server                               |
| `bun run build`   | Type-checks (`astro check`) and builds to `dist/`   |
| `bun run preview` | Serves the built site locally                       |
| `bun run audit`   | Checks dependencies for known vulnerabilities       |

## Setting up the contact form (Formspree)

1. Open this link. It creates the form with the right fields, then asks you to sign up or log in.
   Use **the business's email address** (the one that should receive enquiries), so the business
   owns the account, the data and any future bill:
   https://formspree.io/claim?name=Avalon+Furniture+Contact&project=Avalon+Furniture&field.name=text,required,maxlength:100&field.email=email,required&field.phone=text,required,maxlength:25&field.interest=text,required&field.message=text,maxlength:2000
2. Copy the form's endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
3. Set `PUBLIC_FORMSPREE_ID=abcdwxyz` in `.env` locally, and as an environment variable on the host.
4. In the form's settings on Formspree, restrict submissions to the site's domain.

The form ID is public by design: it can only submit to that one form. The free tier covers the
low volume of a brochure site; if it is ever exceeded, Formspree stops accepting submissions for
the rest of the month until the plan is upgraded.

The form works without JavaScript too: it posts to Formspree, which shows its own thank-you page.

## Deployment (Cloudflare Pages)

The site is hosted on Cloudflare Pages under our Cloudflare account. The business keeps its domain
and DNS at GoDaddy and points `www` at us.

### First deploy

```sh
bunx wrangler login                   # once, opens the browser
bunx wrangler pages project create avalon-furniture --production-branch master
bun run deploy                        # builds and uploads dist/
```

(Or skip the manual deploy and let GitHub do it; see below.) The site is then live at `https://avalon-furniture.pages.dev`. Later updates are just `bun run deploy`.
Building locally keeps the 7-day package gate and Bun version under our control.

### Automatic deploys from GitHub

`.github/workflows/deploy.yml` builds and deploys on GitHub Actions:

- **Push to `master`:** deploys to production (`www.avalonfurniture.com`).
- **Pull request:** deploys a preview at `<branch>.avalon-furniture.pages.dev`, linked from the run.

It uses the same pinned Bun version, `bun install --frozen-lockfile` with the 7-day gate, and
`bun audit` before building. Actions are pinned to commit SHAs.

One-time setup:

1. **Cloudflare API token:** dash.cloudflare.com → My Profile → API Tokens → Create Token →
   "Custom token", permission **Account → Cloudflare Pages → Edit**, limited to your account.
2. **Account ID:** shown on the Workers & Pages overview page.
3. **GitHub repo → Settings → Secrets and variables → Actions:**
   - Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
   - Variables: `SITE_URL` = `https://www.avalonfurniture.com`, `PUBLIC_FORMSPREE_ID` = your form ID
4. Create the Pages project once (`bunx wrangler pages project create avalon-furniture --production-branch master`),
   or let the first manual `bun run deploy` do it.

### Connecting avalonfurniture.com (GoDaddy DNS)

The canonical address is **`https://www.avalonfurniture.com`**. GoDaddy DNS can point a subdomain
at Cloudflare, but not the bare domain, so the bare domain redirects to `www`.

1. **Us:** Cloudflare dashboard → Workers & Pages → `avalon-furniture` → Custom domains →
   add `www.avalonfurniture.com`. Cloudflare then shows the record to create.
2. **Them, in GoDaddy DNS:**
   - Edit the existing `www` record (or add one): type **CNAME**, name **www**,
     value **avalon-furniture.pages.dev**, TTL 1 hour. Delete any other `www` A record.
   - Forwarding → forward `avalonfurniture.com` to `https://www.avalonfurniture.com`,
     **301 permanent**, "forward only" (no masking).
   - **Leave MX and TXT records alone.** They run the business's email.
3. Cloudflare checks the record and issues the HTTPS certificate, usually within minutes to a few hours.

`public/_headers` sets the security and caching headers.

## Security

- **Supply-chain gate:** `bunfig.toml` sets `minimumReleaseAge = 604800`, so Bun refuses any package
  version published less than 7 days ago. Versions are pinned exactly, and Bun runs no dependency
  lifecycle scripts unless a package is listed in `trustedDependencies`.
- **Nothing to break into:** there is no server code, database, admin panel, login or stored secret.
  The old Laravel/Filament app (open sign-up that granted admin access) has been removed entirely.
- **Content Security Policy:** generated by Astro with SHA-256 hashes for every script and style.
  It allows no `unsafe-inline`; the only outside origins are Formspree (form posts) and Google Maps
  (iframes).
- **Headers** (`public/_headers`): HSTS, `frame-ancestors 'none'`/`X-Frame-Options`,
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP.
- **Form:** field checks in the browser, plus Formspree's own validation, spam filtering and
  `_gotcha` honeypot. Messages are rendered with `textContent` only, never as HTML.

## SEO

Each page has its own title, meta description, canonical URL, and Open Graph/Twitter card
(1200×630 image). The site also has `FurnitureStore` JSON-LD with both locations, a generated
`sitemap-index.xml` and `robots.txt`, one `<h1>` per page, and descriptive image alt text.
Set `SITE_URL` before building so absolute URLs point at the production domain.
