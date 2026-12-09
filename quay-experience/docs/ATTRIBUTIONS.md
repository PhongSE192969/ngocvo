# Research and third-party attribution

This project uses maintained packages already present in the workspace. No external demo repository was cloned and no third-party website source was copied.

## Integrated libraries

| Library | Repository / site | Use in this project | License |
| --- | --- | --- | --- |
| GSAP + ScrollTrigger | https://github.com/greensock/GSAP | Hero choreography, scroll-driven product scenes and reversible motion | GSAP Standard “no charge” license: https://gsap.com/standard-license/ |
| Lenis | https://github.com/darkroomengineering/lenis | Smooth wheel/touch scrolling synchronized with ScrollTrigger | MIT |
| Three.js | https://github.com/mrdoob/three.js | Responsive hero shader canvas and pointer-reactive ambient field | MIT |
| Lucide React | https://github.com/lucide-icons/lucide | Interface icons | ISC |
| React | https://github.com/facebook/react | Component runtime | MIT |
| Vite | https://github.com/vitejs/vite | Development and production build tooling | MIT |

Installed license texts remain in each package under node_modules/. The GSAP package declares its current standard license URL in node_modules/gsap/package.json.

## Technique research

- Codrops creative-development examples were reviewed for product-carousel, shader-reveal and scroll-storytelling patterns: https://tympanus.net/codrops/
- The implementation uses original component code and original choreography adapted to QUẨY MATCHA's supplied assets and verified product copy.
- No Codrops source code, demo assets, brand identity or protected third-party website composition was copied into the project.

## Generated image edits

OpenAI's built-in image editing workflow was used only for background extraction:

- public/images/products/peace-matcha-cutout.png
- public/images/products/quay-matcha-cutout.png

Both prompts requested a genuine transparent background and preservation of the original cup geometry, drink layers, toppings, colour, reflections and texture. The original studio images remain unchanged alongside the project assets.
