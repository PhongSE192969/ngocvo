# QUẨY MATCHA Canada

An immersive, product-led website for QUẨY MATCHA's Canadian launch. The experience is built as a cinematic editorial story rather than a conventional café template.

## What is implemented

- Real asset-progress preloader with cached-load fallback
- Full-viewport WebGL hero with pointer parallax and scroll choreography
- Four-scene, reversible GSAP/ScrollTrigger product showcase
- Distinct art direction for Original Oolong Matcha, Lai Cloud, Peace Matcha and QUẨY Matcha
- Responsive mobile composition with natural vertical product scenes
- Editorial product collection and full-screen product detail dialog
- Keyboard navigation, focus trap, Escape-to-close and visible focus styles
- Reduced-motion fallback, semantic headings and descriptive image text
- Canadian English metadata, Open Graph/Twitter metadata and robots file
- No invented prices, ordering, nutrition, location or contact details

## Stack

- React 18 + TypeScript + Vite
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Three.js WebGL shader canvas
- Tailwind CSS v4 utilities plus a project-specific CSS design system
- Lucide React icons

## Local development

    npm install
    npm run dev

Open http://localhost:5173.

Production validation:

    npm run build

The deployable static output is written to dist/.

## Content and assets

Product content is centralized in src/data/cinematicProducts.ts. Add or revise a drink there without restructuring the presentation components.

Primary project assets are in public/images/products/:

- original-oolong-matcha.png — supplied transparent PNG
- lai-cloud-transparent.png — supplied transparent PNG
- peace-matcha-cutout.png — transparent extraction from the existing Peace Matcha studio image
- quay-matcha-cutout.png — transparent extraction from the existing QUẨY Matcha studio image
- originals/ — untouched copies of all newly supplied PNG files

The supplied jackfruit matcha image is preserved under originals/ but intentionally not displayed: it does not match any of the four verified recipes and the brief explicitly forbids fruit in QUẨY Matcha.

## Quality assurance

Automated Chrome DevTools QA is available with:

    npm run qa

This command builds the site, serves the production output on a local Vite preview server, checks 1440×900 and 390×844, and writes screenshots and qa-browser-report.json.

Latest verified results:

- Production build: PASS
- Desktop 1440×900 and mobile 390×844: all four scene backgrounds verified, with no horizontal overflow
- Desktop scene controls reach each scene in order and return to Lai Cloud from QUẨY Matcha
- Product detail: opens and closes with Escape
- Mobile navigation: opens as a full-screen overlay
- Console errors: none
- All product sources: valid natural image dimensions
- Local preview timing is recorded in qa-browser-report.json

Screenshots created by the QA script:

- qa-desktop-hero.png
- qa-desktop-showcase.png
- qa-desktop-modal.png
- qa-mobile-hero.png
- qa-mobile-menu.png
- qa-mobile-collection.png
- qa-mobile-modal.png

## Known limitations and business inputs still needed

- No reference video was supplied in this task, so the motion system follows the written cinematic direction.
- The production domain is unknown; add a canonical URL and final sitemap after it is confirmed.
- Store address, opening hours, phone, email and verified social links were not supplied and are therefore hidden.
- French Canadian localization, ordering, payments, CMS and analytics remain future extension points.
- The two generated cutouts should receive final brand approval before a production campaign.

## Deployment

Run npm run build, then deploy the dist/ directory to Vercel, Netlify, Cloudflare Pages or another static host. Configure the final domain before adding canonical and sitemap URLs. No backend or secrets are required.

Third-party research and licensing are documented in docs/ATTRIBUTIONS.md.
