# Prince Gola — Portfolio

A minimal, premium portfolio for a Senior Software Engineer.
Dark theme · Inter + JetBrains Mono · subtle terminal-green accent · motion-first.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion

---

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Edit content

**All copy lives in one file:** [`lib/content.ts`](./lib/content.ts).

Want to change a headline, add a case study, update a job bullet, swap an email? Edit that file. Nothing else needs to change.

Structure of `lib/content.ts`:

| Export        | What it controls                                 |
| ------------- | ------------------------------------------------ |
| `profile`     | name, role, email, socials, status line          |
| `hero`        | eyebrow, headline (multi-line), subtext, stats   |
| `about`       | about paragraphs (last line becomes pull-quote)  |
| `work`        | Selected Work case studies                       |
| `experience`  | role entries with bullets                        |
| `skills`      | grouped skill categories                         |
| `education`   | degree, school, period                           |
| `recognition` | awards & publications                            |

To add a new case study, append an object to the `work` array using the same shape.

---

## Deploy to Vercel (3 minutes)

### Option A — GitHub → Vercel (recommended)

1. Create a new GitHub repo (e.g. `prince-gola-portfolio`).
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin git@github.com:<your-username>/prince-gola-portfolio.git
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new), import the repo.
4. Click **Deploy**. Zero config needed — Vercel auto-detects Next.js.

You get a `*.vercel.app` URL immediately. Add a custom domain from Project → Settings → Domains.

### Option B — Vercel CLI (no GitHub needed)

```bash
npm i -g vercel
vercel
```

Answer the prompts; deploys in ~30 seconds.

---

## Customization quick-ref

| To change…                | Edit                                     |
| ------------------------- | ---------------------------------------- |
| Any text / bullet / link  | `lib/content.ts`                         |
| Accent green color        | `tailwind.config.ts` → `colors.accent`   |
| Fonts                     | `app/layout.tsx`                         |
| Section order             | `app/page.tsx`                           |
| OG image                  | `app/opengraph-image.tsx`                |
| Favicon                   | `app/icon.tsx`                           |
| SEO metadata              | `app/layout.tsx` → `metadata`            |
| Domain in sitemap/robots  | `app/sitemap.ts`, `app/robots.ts`        |

---

## Performance

- Static-first rendering; only motion-wrapped components are client-side
- `next/font` for zero-CLS font loading
- Edge-runtime OG image and favicon
- Minimal dependencies (Next, React, Framer Motion)
- Built for 95+ Lighthouse across the board

---

## Accessibility

- Respects `prefers-reduced-motion`
- Semantic landmarks, keyboard-navigable, WCAG AA contrast
- Focus states via browser defaults

---

## License

Private portfolio — all rights reserved.
