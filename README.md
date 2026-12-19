# Niranjan Kumar — 3D Artist Portfolio

Cinematic, responsive portfolio built with **Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger · Three.js / React Three Fiber · Lucide**.

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
npm run typecheck
```

Copy `.env.example` to `.env.local` and set values (optional for local dev).

## Where to edit content (nothing is hard-coded in components)

| What | File |
|---|---|
| Name, tagline, SEO, email, WhatsApp, phone, resume PDF, showreel URL, portrait | `src/config/portfolio.ts` |
| Social profile URLs | `src/config/social.ts` |
| Portfolio projects, categories, images, videos | `src/data/projects.ts` |
| Experience timeline (roles/descriptions are blank placeholders) | `src/data/experience.ts` |
| Software groups | `src/data/skills.ts` |
| Expertise cards / process steps / education | `src/data/expertise.ts`, `process.ts`, `education.ts` |

### Replacing placeholders
- **Project artwork:** put images in `public/projects/`, set `image` in `projects.ts`, and set `demo: false` to remove the "DEMO CONCEPT" label. Add `video: "<mp4 | YouTube | Vimeo URL>"` for video items.
- **Portrait:** add `public/portrait.jpg`, set `portrait.src`.
- **Resume:** add `public/resume.pdf`, set `resumeUrl: "/resume.pdf"`. Until then buttons show "(SOON)".
- **Showreel:** set `showreel.videoUrl` and `showreel.thumbnail`.
- **Unset links** (socials, email, WhatsApp) render as disabled placeholders — nothing is invented.

### Contact form
Posts to `/api/contact` (`src/app/api/contact/route.ts`), validated client- and server-side. Set `CONTACT_WEBHOOK_URL` (Formspree, Make, Zapier, Slack, your own mailer…) to receive `{name,email,subject,message}` as JSON. Without it the API returns 501 and the UI shows a "not connected" error — **a success message is only shown on a real 2xx response**. A honeypot field filters basic bots.

## Features
- Dark/Light theme (`#08090D`/`#B8FF4A` and `#F5F5F2`/`#779C25`), system preference on first visit, persisted in `localStorage`, no flash on load.
- Hero with interactive chrome torus-knot + particles (lazy-loaded, paused off-screen, lighter geometry on mobile/low-power, static fallback for `prefers-reduced-motion`).
- Portfolio: category filter, animated masonry-style grid, full-screen modal with image zoom, video support, keyboard ←/→/Esc.
- Showreel modal (YouTube/Vimeo/mp4), GSAP-driven timeline and process connectors, custom cursor (fine pointers only), tilt cards, animated counters.
- SEO: metadata, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`. Set `NEXT_PUBLIC_SITE_URL` in production.

## Notes
- Demo project art is generated SVG placeholders; these are **not** work by Niranjan Kumar.
- Software badges are monograms, not official logos (trademark-safe); swap in official assets if licensed.
- "12 Creative Disciplines" / "4 studios" stats are derived from the supplied profile (12 expertise areas, 4 listed employers).

---

## Admin panel (dynamic content)

1. Create `.env.local`:
   ```
   ADMIN_PASSWORD=choose-a-strong-password
   ADMIN_SECRET=any-long-random-string
   ```
2. Run the site and open **`/admin`** → log in.
3. **Projects** – add/edit/delete; upload a cover image and either upload a video (MP4/WebM/MOV, up to 200 MB) or paste a YouTube/Vimeo/.mp4 URL. Uncheck "Demo concept" for real work. New projects appear first on the site immediately.
4. **Experience** – edit company, period, role, description, logo and order of the timeline.
5. **Messages** – every contact-form submission is stored here (unread badge, reply by email, delete). `CONTACT_WEBHOOK_URL` is still supported as an optional extra forward.

**Storage:** JSON files + uploads live in `.data/` (override with `DATA_DIR`). This works on a VPS/own server/Docker with a persistent disk. **Vercel/Netlify serverless have read-only, ephemeral disks** – there, swap `src/lib/store.ts` (and `/api/media`, `/api/admin/upload`) for a database + object storage (e.g. Supabase, Neon, Cloudflare R2). Back up `.data/` regularly.

Security: httpOnly signed session cookie, login rate-limit, upload type/size checks, URL allow-listing, contact-form rate-limit + honeypot. Use HTTPS in production and a strong password.

---

## SEO

Implemented: title/description, canonical + `en-IN` hreflang, keywords (`src/config/seo.ts`), robots (incl. `googlebot` max-snippet/image previews), Open Graph + Twitter cards with a generated 1200×630 image (`/opengraph-image`, `/twitter-image`), geo tags (Pune, IN-MH), web manifest, `sitemap.xml`, `robots.txt` (blocks `/api` and `/admin`), and JSON-LD (`Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`; `sameAs` is filled from your social links automatically).

**Before going live**
1. Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` **at build time** (canonical, sitemap, robots and OG URLs all depend on it).
2. In Google Search Console add the property, paste the verification token into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, then submit `https://your-domain.com/sitemap.xml`.
3. Validate with Google's Rich Results Test and the Schema Markup Validator.
4. Replace demo projects with real work (descriptive titles + alt text), add the resume PDF, and get backlinks (YouTube, Instagram, Facebook, LinkedIn/Behance/ArtStation profiles linking to the site) — this moves rankings far more than meta tags.
