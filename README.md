# Aswin Sudhakaran — Portfolio (Next.js)

Converted from the static HTML/CSS/JS site to Next.js (App Router, TypeScript).

## Setup

```bash
npm install
```

Copy your `assets/` folder from the old site into `public/assets/` (see
`public/assets/README.md` for the exact file list expected).

## Development

```bash
npm run dev
```

Visit http://localhost:3000

## Build (static export, for GitHub Pages)

```bash
npm run build
```

Output goes to the `out/` folder — same static-hosting flow as your old repo.
`public/CNAME` is already in place for `aswinsudhakaran.in`.

Deploy `out/` to your GitHub Pages branch the same way you did before.

## Structure

```
src/
  app/
    layout.tsx          → fonts, Bootstrap CDN, FontAwesome, metadata
    page.tsx             → home page
    works/page.tsx        → full works page (replaces portfolio-inner.html)
    globals.css           → your original style.css, asset URLs fixed for /public
  components/
    atoms/       SocialLinks
    molecules/   NavLinks, WorkCard, DesignCard
    organisms/   Header, HeroSection, PdfSection, AboutSection,
                 ExperienceSection, WorksSection, WorksFullSection,
                 ContactSection, Footer, Preloader
  data/
    experience.ts, works.ts, designs.ts   → all card content as typed arrays
  hooks/
    useTypewriter.ts      → replaces TxtRotate class
    useScrollPosition.ts  → replaces window.onscroll
    useMobileNav.ts        → replaces the 4-element manual toggle mess
```

## Notes / follow-ups

- **Contact form** doesn't send anywhere yet — wire `ContactSection.tsx`'s
  `handleSubmit` up to Formspree, EmailJS, or an API route.
- **Bootstrap** is still pulled from CDN in `layout.tsx` for parity with the
  original — swap for `npm i bootstrap` + import in `globals.css` if you'd
  rather not depend on the CDN.
- **Tailwind migration** — not done here, kept your original CSS as-is so
  behavior/visuals match exactly. Worth doing as a separate pass later since
  it's your standard stack elsewhere.
- Images use plain `<img>` tags (not `next/image`) since `output: 'export'`
  disables Next's image optimization anyway — no loss here.
