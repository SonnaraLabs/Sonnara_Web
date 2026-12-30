# CLAUDE.md

Marketing website for Sonnara Labs. Next.js App Router, React 19, TypeScript, Tailwind CSS v4. It is a fully static export: no server, API routes or database.

## Commands

Use Node 22, the version the README sets for deployment.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm start          # serves ./out, so build first
npm run logos      # regenerates the logo files (needs Python and cairosvg)
```

There are no tests and no linter. Run `npm run build` before committing, then check the changed pages in light and dark mode and at phone width.

## Static export rules

- `output: "export"` is set in `next.config.mjs`. Don't add server actions, API routes, middleware, redirects or anything that needs a server at request time.
- `sitemap.ts` and `robots.ts` need `export const dynamic = "force-static"`.
- `trailingSlash` is on. Write internal links as `/about/`, not `/about`.
- Use `asset()` from `lib/asset.ts` for files in `public/`, so a `BASE_PATH` build still works.

## Where content lives

- `lib/content.ts`: services, work, process, industries, values and other shared copy.
- `lib/service-pages.ts`: search title, description, H1 and questions for each `/expertise/<id>/` page.
- `lib/nav.ts`: header navigation, also used by the sitemap.
- `lib/seo.ts`: site name, URL and contact email, `pageMeta()` and `breadcrumbs()`.
- `app/*/page.tsx`: headings and copy used on one page only.

**Adding or renaming a service:** the `id` in `services` must have a matching key in `servicePages`, or the build fails. The page, footer link and sitemap entry follow automatically. The contact form's `serviceOptions` in `components/InquiryForm.tsx` is a separate list; update it by hand.

**Adding a page:** export `metadata = pageMeta({ title, description, path })`. Add it to `lib/nav.ts`, or directly to `app/sitemap.ts` if it doesn't belong in the header.

## Copy rules

- Never invent clients, results, testimonials or credentials. Product screens are illustrations with sample data; keep saying so.
- For AI services, promise no accuracy figures or savings, and keep saying that people approve important decisions.
- Plain, calm English in short sentences, with British spelling except "organization".

## Styling

- Use the theme tokens (`bg-page`, `bg-panel`, `bg-card`, `text-ink`, `text-muted`, `border-line`, `accent`), not fixed colours. They switch with the theme through `data-theme` on `<html>`.
- Icons come from `lucide-react`, never typed characters such as → or ✓. Each entry in `lib/content.ts` names its own `icon`. Icons are decoration, so mark them `aria-hidden` and keep the words.
- Reuse `panel`, `card`, `pillBtn`, `iconBtn`, `IconTile`, `IconRow` and `Mark` from `components/ui.tsx`, and `PageHero`, `SectionHead`, `ExploreLink` and `CtaPanel` from `components/blocks.tsx`.
- `--accent` in `app/globals.css` recolours the site and the inline logo. The files in `public/brand/`, `public/icon.png` and the `.orb` gradient have their own colour values.
- `components/mark-paths.ts` is generated. Edit `scripts/make-logos.py` instead.

## Images

- Every `.webp` passed to `srcSet()` needs a second copy named `<name>-800.webp`. A missing one breaks the image on phones without failing the build.
- `next/image` optimisation is off; the site uses plain `<img>` with `asset()` and `srcSet()`.

## Motion

- `.reveal`, `.reveal-img` and `<Words>` start hidden and are shown by `components/Reveal.tsx`. Put `data-stagger="80"` on a parent to animate its children in turn.
- Wrap above-the-fold sections in `.hero-in`, so they animate with CSS and don't wait for JavaScript.
- `data-speed` (parallax) writes an inline `transform` and measures the parent element. Put it on a wrapper, never on a `.reveal` element.
- Animate only `transform` and `opacity`. No animated or per-element `filter: blur()`, and no `backdrop-filter` on moving elements; they make scrolling stutter.
- Lenis controls scrolling. Don't add CSS `scroll-behavior: smooth`.
- Keep the `prefers-reduced-motion` handling working in anything new.
- When a heading uses the decorative `<O />`, hide that text with `aria-hidden` and add an `sr-only` copy.

## Deployment

Pushing to `main` is meant to update the live site through Cloudflare (see README), so treat a push to `main` as a release. `wrangler.jsonc` also describes a Workers static assets deploy of `./out`.

## Not finished yet

- The inquiry form posts to the back office at hq.sonnaralabs.com, which only accepts it from the live site. If sending fails, as it always does on localhost, the form prepares a summary that the visitor opens in their email app or copies. `NEXT_PUBLIC_INQUIRY_URL` overrides the address at build time.
- There is no phone number, privacy policy or terms page.
- The founder's name and title on the About page need confirming.
