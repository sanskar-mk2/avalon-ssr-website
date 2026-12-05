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

## Deployment (Cloudflare Pages, Git integration)

Cloudflare Pages is connected to this GitHub repository and builds the site itself:

- **Push to `master`:** builds and deploys production (`www.avalonfurniture.com`).
- **Push to any other branch / pull request:** builds a preview at `<branch>.avalon-furniture.pages.dev`.

### One-time setup

Cloudflare dashboard → Workers & Pages → Create → **Pages** → **Connect to Git** → pick this repo, then:

| Setting                | Value                                              |
| ---------------------- | -------------------------------------------------- |
| Project name           | `avalon-furniture`                                 |
| Production branch      | `master`                                           |
| Framework preset       | None                                               |
| Build command          | `bun install --frozen-lockfile && bun run build`   |
| Build output directory | `dist`                                             |

Environment variables (Settings → Variables and Secrets, for both Production and Preview):

| Name                  | Value                              |
| --------------------- | ---------------------------------- |
| `BUN_VERSION`         | `1.4.5`                            |
| `SITE_URL`            | `https://www.avalonfurniture.com`  |
| `PUBLIC_FORMSPREE_ID` | your Formspree form ID             |

`bunfig.toml` is read by `bun install` on Cloudflare too, so the 7-day package gate and the
frozen lockfile apply to every build there.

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
