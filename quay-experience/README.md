# QUẬY — THE ULTIMATE DIGITAL BRAND EXPERIENCE

> **DON'T JUST SIP. QUẬY.**  
> *Bold flavors. Unexpected moments. Crafted to stir things up.*

A ground-up, fashion-forward F&B digital flagship experience engineered for **QUẬY** in a dedicated standalone directory (`c:\SHIPNGOC\quay-experience`).

---

## 1. Creative Direction & Brand System

- **Brand Identity**: An independent contemporary fashion house distilled into a food & beverage experience—combining editorial maximalist typography, high-contrast studio photography, real commercial video loops, and interactive WebGL/GLSL shaders.
- **Mandatory Palette**:
  - **Electric Blue**: `#0000FF`
  - **Pure White**: `#FFFFFF`
  - **Pure Black**: `#000000`
- **Official Logo Slot (Section 5 Compliant)**:
  - The header and footer preserve a dedicated, empty architectural logo container (`[data-official-logo-slot]`) ready for future integration of the finalized official QUẬY logo without inventing any placeholder symbol, mascot, or emblem.
- **Experimental Typography & Vietnamese Diacritic Precision (`QUẬY`)**:
  - All display and editorial fonts (`Unbounded`, `Syne`, `Big Shoulders Display`, `Darker Grotesque`, `Be Vietnam Pro`, `JetBrains Mono`) feature native Vietnamese glyph sets and `.vn-diacritic-safe` vertical metrics so the character **`Ậ`** (circumflex + dot below) renders sharply at every scale.

---

## 2. Verified Official Menu Architecture

### Signature Collection
- **QUẬY Matcha**: Olong matcha, milk, sea salt cream.
- **Lai Cloud**: Jasmine Olong matcha, milk, vanilla cream top.
- **Peace Matcha**: Jasmine Olong matcha, milk, marshmallow, vanilla cream top.

### Olong Matcha Collection
- **Original Olong Matcha**: Olong matcha, milk.
- **Jasmine Olong Matcha**: Jasmine Olong matcha, milk.
- **Strawberry Matcha**: Strawberry, Olong matcha, milk.
- **Coconut Matcha**: Coconut, Olong matcha, milk.
- **Milk Choices**: Whole milk or oat milk (`+$0.75` oat milk surcharge).

### Milk Tea
- **Jasmine Milk Tea.**
- **Black Milk Tea.**

### Food Collection
- Modular, editable collection schema (`src/data/menuData.ts` & `src/components/FoodCollection.tsx`) supporting product imagery, food categories, descriptions, optional price tokens, availability states, and detail drawers—presented in a restrained archive state with zero fabricated items or prices.

---

## 3. Commercial Photography, Video Reels & WebGL Shaders

- **Studio Product Photography (`public/images/products/`)**:
  - `quay-matcha.png` — Flagship QUẬY Matcha on `#0000FF` Electric Blue studio set
  - `lai-cloud.png` — Lai Cloud on `#000000` Obsidian Slate studio set
  - `peace-matcha.png` — Peace Matcha with torched marshmallow & vanilla cream top
  - `strawberry-matcha.png` — Tri-layer Strawberry Matcha editorial studio shot
  - `coconut-matcha.png` — Coconut Matcha over artisan ice spheres
  - `olong-matcha.png` — Original Olong Matcha pour into cold velvet milk
  - `milk-tea-duo.png` — Jasmine Milk Tea & Black Milk Tea campaign duo
- **Commercial Product Films (`public/videos/`)**:
  - `quay-matcha-rotation.mp4` & `quay-matcha-rotation.webm` (Seamless 180-frame 30fps studio camera-arc loop)
  - `quay-signatures-reel.mp4` & `quay-signatures-reel.webm` (Seamless 180-frame 30fps darkroom camera-arc loop)
- **External AI Video Pipeline (`scripts/ai-video-pipeline.mjs`)**:
  - Configured with the authoritative Section 13 production prompt and ready for **Google Veo 3.1**, **Runway Gen-4.5**, or **Kling AI 3.0** API credentials via server-side environment variables.
- **Custom Three.js GLSL Shaders (`src/webgl/`)**:
  - `HeroKineticFieldCanvas.tsx` — Interactive `#0000FF` / `#000000` liquid contour wave shader
  - `LiquidEditorialCanvas.tsx` — GLSL directional fluid displacement & chromatic transition canvas

---

## 4. Development & Build Commands

```bash
cd c:\SHIPNGOC\quay-experience
npm install
npm run dev
npm run build
```
