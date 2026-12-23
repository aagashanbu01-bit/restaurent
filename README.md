# SALEM VS BIRIYANI — Premium 3D Restaurant Website

A luxury dark editorial single-page restaurant website built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber / Drei, GSAP ScrollTrigger, Framer Motion, and Lucide React.

## Customization Guide (All Client Content Is Editable)

| Content | File | Notes |
| --- | --- | --- |
| Brand copy, outlets, WhatsApp numbers, Instagram, verified reviews | `src/data/restaurant.ts` | No branch is marked primary until confirmed. `testimonials` is intentionally empty until genuine reviews are added. |
| Menu categories, dishes, slideshow items, featured stories | `src/data/menu.ts` | Prices are `null` until verified directly by the client. |
| Gallery photography & categories | `src/data/gallery.ts` | Supports `All`, `Food`, `Restaurant`, `Events` + fullscreen slideshow lightbox. |
| Food & restaurant photos | `public/images/` | Replace temporary art-directed photography with official Salem VS Biriyani shots using the same filenames (or update paths in `src/data/`). |
| 3D hero biriyani top-down texture | `public/textures/biriyani-topdown.jpg` | Used on the sculpted 3D platter mound in `src/components/Hero3D.tsx`. |
| Optional 3D GLB/GLTF model | `public/models/` | Ready if a custom photogrammetry/GLB biriyani model is supplied later. |

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm start
```

## Notes on Content Integrity

- Public directory branch details are flagged pending client confirmation inside `src/data/restaurant.ts`.
- Unverified menu prices are omitted rather than fabricated.
- No fake customer reviews, awards, or historical claims are included.
- Every navigation link, filter tab, slideshow control, gallery lightbox control, contact form (WhatsApp dispatch), and Order Now flow is interactive and functional.
