export interface MilkOption {
  id: 'whole' | 'oat';
  label: string;
  surcharge: string | null;
  note: string;
}

export interface DrinkProduct {
  id: string;
  code: string;
  lookNumber: string;
  name: string;
  collection: 'SIGNATURE' | 'OLONG_MATCHA' | 'MILK_TEA';
  collectionLabel: string;
  ingredientsSummary: string;
  ingredientsList: string[];
  image: string;
  secondaryImage?: string;
  videoMp4?: string;
  videoWebm?: string;
  editorialTagline: string;
  campaignNote: string;
  tastingProfile: {
    structure: string;
    texture: string;
    finish: string;
  };
  themeMode: 'electric-blue' | 'pure-black' | 'pure-white';
  supportsMilkChoice: boolean;
}

export interface FoodArchiveSlot {
  id: string;
  slotCode: string;
  category: string;
  categoryVi: string;
  status: 'UNCONFIRMED_ARCHIVE' | 'COMING_SOON';
  titlePlaceholder: string;
  editorialBrief: string;
  price: null;
  isOfficialProduct: false;
  schemaFields: string[];
}

export const MILK_OPTIONS: MilkOption[] = [
  {
    id: 'whole',
    label: 'Whole Milk',
    surcharge: null,
    note: 'Standard full-bodied dairy base',
  },
  {
    id: 'oat',
    label: 'Oat Milk',
    surcharge: '+$0.75',
    note: 'Barista-grade oat milk (+$0.75 surcharge)',
  },
];

/**
 * OFFICIAL VERIFIED MENU — SECTION 17 COMPLIANT
 * Zero invented drinks or prices.
 */
export const SIGNATURE_COLLECTION: DrinkProduct[] = [
  {
    id: 'quay-matcha',
    code: 'SIG // 01',
    lookNumber: 'LOOK 01 / FLAGSHIP',
    name: 'QUẬY Matcha',
    collection: 'SIGNATURE',
    collectionLabel: 'Signature Collection',
    ingredientsSummary: 'Olong matcha, milk, sea salt cream.',
    ingredientsList: ['Olong matcha', 'Milk', 'Sea salt cream'],
    image: '/images/products/quay-matcha.png',
    secondaryImage: '/images/products/olong-matcha.png',
    videoMp4: '/videos/quay-matcha-rotation.mp4',
    videoWebm: '/videos/quay-matcha-rotation.webm',
    editorialTagline: 'THE HOUSE ICON. ROASTED OLONG DEPTH CROWNED WITH SALINE VELVET.',
    campaignNote:
      'Engineered for high-contrast palate tension: structured Olong matcha layered over cold milk and finished with a dense, savory-sweet sea salt cream cap.',
    tastingProfile: {
      structure: 'Roasted Olong Matcha Core',
      texture: 'Dense Sea Salt Cream Crown',
      finish: 'Saline Umami & Crisp Milk',
    },
    themeMode: 'electric-blue',
    supportsMilkChoice: true,
  },
  {
    id: 'lai-cloud',
    code: 'SIG // 02',
    lookNumber: 'LOOK 02 / EDITORIAL',
    name: 'Lai Cloud',
    collection: 'SIGNATURE',
    collectionLabel: 'Signature Collection',
    ingredientsSummary: 'Jasmine Olong matcha, milk, vanilla cream top.',
    ingredientsList: ['Jasmine Olong matcha', 'Milk', 'Vanilla cream top'],
    image: '/images/products/lai-cloud.png',
    secondaryImage: '/images/products/quay-matcha.png',
    videoMp4: '/videos/quay-signatures-reel.mp4',
    videoWebm: '/videos/quay-signatures-reel.webm',
    editorialTagline: 'BOTANICAL JASMINE ARCHITECTURE UNDER A WEIGHTLESS VANILLA CLOUD.',
    campaignNote:
      'High-aroma Jasmine Olong matcha suspended over chilled milk, finished with a sculptural, aerated vanilla cream top.',
    tastingProfile: {
      structure: 'Floral Jasmine Olong Matcha',
      texture: 'Aerated Vanilla Cream Top',
      finish: 'Aromatic Botanical Silk',
    },
    themeMode: 'pure-black',
    supportsMilkChoice: true,
  },
  {
    id: 'peace-matcha',
    code: 'SIG // 03',
    lookNumber: 'LOOK 03 / AVANT-GARDE',
    name: 'Peace Matcha',
    collection: 'SIGNATURE',
    collectionLabel: 'Signature Collection',
    ingredientsSummary: 'Jasmine Olong matcha, milk, marshmallow, vanilla cream top.',
    ingredientsList: ['Jasmine Olong matcha', 'Milk', 'Marshmallow', 'Vanilla cream top'],
    image: '/images/products/peace-matcha.png',
    secondaryImage: '/images/products/lai-cloud.png',
    videoMp4: '/videos/quay-signatures-reel.mp4',
    videoWebm: '/videos/quay-signatures-reel.webm',
    editorialTagline: 'MULTI-TEXTURAL HARMONY. JASMINE OLONG, VANILLA CREAM & MARSHMALLOW.',
    campaignNote:
      'A layered composition combining floral Jasmine Olong matcha and milk with a plush marshmallow element and vanilla cream top.',
    tastingProfile: {
      structure: 'Jasmine Olong Matcha & Milk',
      texture: 'Marshmallow & Vanilla Cream Top',
      finish: 'Velvety Confection & Tea Tannin',
    },
    themeMode: 'pure-white',
    supportsMilkChoice: true,
  },
];

export const OLONG_MATCHA_COLLECTION: DrinkProduct[] = [
  {
    id: 'original-olong-matcha',
    code: 'OM // 01',
    lookNumber: 'ARCHIVE 01',
    name: 'Original Olong Matcha',
    collection: 'OLONG_MATCHA',
    collectionLabel: 'Olong Matcha Collection',
    ingredientsSummary: 'Olong matcha, milk.',
    ingredientsList: ['Olong matcha', 'Milk'],
    image: '/images/products/olong-matcha.png',
    videoMp4: '/videos/quay-matcha-rotation.mp4',
    videoWebm: '/videos/quay-matcha-rotation.webm',
    editorialTagline: 'PURE UNADULTERATED STRUCTURE. ROASTED OLONG MATCHA & MILK.',
    campaignNote:
      'The foundational silhouette of the collection. Precision-whisked Olong matcha poured over chilled whole milk or oat milk (+$0.75).',
    tastingProfile: {
      structure: 'Pure Olong Matcha',
      texture: 'Silky Cold Milk Layer',
      finish: 'Clean Roasted Mineral Umami',
    },
    themeMode: 'pure-white',
    supportsMilkChoice: true,
  },
  {
    id: 'jasmine-olong-matcha',
    code: 'OM // 02',
    lookNumber: 'ARCHIVE 02',
    name: 'Jasmine Olong Matcha',
    collection: 'OLONG_MATCHA',
    collectionLabel: 'Olong Matcha Collection',
    ingredientsSummary: 'Jasmine Olong matcha, milk.',
    ingredientsList: ['Jasmine Olong matcha', 'Milk'],
    image: '/images/products/lai-cloud.png',
    editorialTagline: 'NIGHT-BLOOMING JASMINE INFUSED INTO STRUCTURED OLONG MATCHA.',
    campaignNote:
      'Fragrant Jasmine Olong matcha paired cleanly with fresh whole milk or oat milk (+$0.75) for a high-clarity botanical profile.',
    tastingProfile: {
      structure: 'Jasmine Olong Matcha',
      texture: 'Chilled Milk Integration',
      finish: 'High-Note Floral & Green Tea',
    },
    themeMode: 'pure-black',
    supportsMilkChoice: true,
  },
  {
    id: 'strawberry-matcha',
    code: 'OM // 03',
    lookNumber: 'ARCHIVE 03',
    name: 'Strawberry Matcha',
    collection: 'OLONG_MATCHA',
    collectionLabel: 'Olong Matcha Collection',
    ingredientsSummary: 'Strawberry, Olong matcha, milk.',
    ingredientsList: ['Strawberry', 'Olong matcha', 'Milk'],
    image: '/images/products/strawberry-matcha.png',
    editorialTagline: 'CHROMATIC TENSION. VIVID STRAWBERRY MEETS EMERALD OLONG MATCHA.',
    campaignNote:
      'Bright strawberry layered beneath cold milk and bold Olong matcha. Available with whole milk or oat milk (+$0.75).',
    tastingProfile: {
      structure: 'Strawberry & Olong Matcha',
      texture: 'Tri-Layer Suspension with Milk',
      finish: 'Tart Berry & Roasted Matcha',
    },
    themeMode: 'electric-blue',
    supportsMilkChoice: true,
  },
  {
    id: 'coconut-matcha',
    code: 'OM // 04',
    lookNumber: 'ARCHIVE 04',
    name: 'Coconut Matcha',
    collection: 'OLONG_MATCHA',
    collectionLabel: 'Olong Matcha Collection',
    ingredientsSummary: 'Coconut, Olong matcha, milk.',
    ingredientsList: ['Coconut', 'Olong matcha', 'Milk'],
    image: '/images/products/coconut-matcha.png',
    editorialTagline: 'TROPICAL MINIMALISM. COCONUT, OLONG MATCHA & MILK IN EQUILIBRIUM.',
    campaignNote:
      'Crisp coconut paired with rich Olong matcha and milk. Customisable with whole milk or oat milk (+$0.75).',
    tastingProfile: {
      structure: 'Coconut & Olong Matcha',
      texture: 'Lush Milk & Coconut Emulsion',
      finish: 'Cool Coconut & Deep Tea',
    },
    themeMode: 'pure-black',
    supportsMilkChoice: true,
  },
];

export const MILK_TEA_COLLECTION: DrinkProduct[] = [
  {
    id: 'jasmine-milk-tea',
    code: 'MT // 01',
    lookNumber: 'SERIES 01',
    name: 'Jasmine Milk Tea',
    collection: 'MILK_TEA',
    collectionLabel: 'Milk Tea Collection',
    ingredientsSummary: 'Jasmine Milk Tea.',
    ingredientsList: ['Jasmine Tea Infusion', 'Milk'],
    image: '/images/products/milk-tea-duo.png',
    editorialTagline: 'LUMINOUS FLORAL CLARITY. THE ESSENTIAL JASMINE MILK TEA.',
    campaignNote:
      'A refined study in aromatic restraint. High-elevation jasmine blossoms infused and balanced with velvety milk.',
    tastingProfile: {
      structure: 'Aromatic Jasmine Infusion',
      texture: 'Tempered Velvet Milk',
      finish: 'Clean Floral Resonance',
    },
    themeMode: 'pure-white',
    supportsMilkChoice: false,
  },
  {
    id: 'black-milk-tea',
    code: 'MT // 02',
    lookNumber: 'SERIES 02',
    name: 'Black Milk Tea',
    collection: 'MILK_TEA',
    collectionLabel: 'Milk Tea Collection',
    ingredientsSummary: 'Black Milk Tea.',
    ingredientsList: ['Full-Leaf Black Tea', 'Milk'],
    image: '/images/products/milk-tea-duo.png',
    editorialTagline: 'DEEP ROASTED STRUCTURE. BOLD BLACK MILK TEA WITHOUT COMPROMISE.',
    campaignNote:
      'Rich, full-bodied black tea steeped for maximum malty depth and finished with cold silky milk.',
    tastingProfile: {
      structure: 'Deep Steeped Black Tea',
      texture: 'Rich Dairy Balance',
      finish: 'Long Malty Tannin Finish',
    },
    themeMode: 'pure-black',
    supportsMilkChoice: false,
  },
];

export const ALL_DRINKS: DrinkProduct[] = [
  ...SIGNATURE_COLLECTION,
  ...OLONG_MATCHA_COLLECTION,
  ...MILK_TEA_COLLECTION,
];

/**
 * SECTION 17 & 21: FOOD COLLECTION ARCHITECTURE
 * Official food menu is not yet confirmed.
 * Do NOT invent food products, recipes, or prices.
 */
export const FOOD_ARCHIVE_SLOTS: FoodArchiveSlot[] = [
  {
    id: 'food-slot-01',
    slotCode: 'FD // SLOT 01',
    category: 'ARTISANAL PASTRY & VIENNOISERIE',
    categoryVi: 'DANH MỤC BÁNH // CHỜ CÔNG BỐ CHÍNH THỨC',
    status: 'COMING_SOON',
    titlePlaceholder: 'OFFICIAL CURATION IN PROGRESS',
    editorialBrief:
      'Dedicated editorial slot reserved for confirmed QUẬY pastry pairings. Schema supports high-resolution studio photography, allergen tags, price tokens, and detail views upon official menu release.',
    price: null,
    isOfficialProduct: false,
    schemaFields: ['productImage', 'category', 'description', 'price', 'availability', 'detailModal'],
  },
  {
    id: 'food-slot-02',
    slotCode: 'FD // SLOT 02',
    category: 'SAVORY & SMALL PLATES',
    categoryVi: 'MÓN ĂN KÈM // CHỜ CÔNG BỐ CHÍNH THỨC',
    status: 'COMING_SOON',
    titlePlaceholder: 'AWAITING VERIFIED KITCHEN RELEASE',
    editorialBrief:
      'Structured category container engineered for savory culinary drops. No unverified items, recipes, or speculative pricing are displayed prior to official brand confirmation.',
    price: null,
    isOfficialProduct: false,
    schemaFields: ['productImage', 'category', 'description', 'price', 'availability', 'detailModal'],
  },
  {
    id: 'food-slot-03',
    slotCode: 'FD // SLOT 03',
    category: 'SIGNATURE CULINARY COLLABORATIONS',
    categoryVi: 'BỘ SƯU TẬP ẨM THỰC // SẮP RA MẮT',
    status: 'COMING_SOON',
    titlePlaceholder: 'SEASONAL DROP // ARCHIVE STANDBY',
    editorialBrief:
      'Ready-to-hydrate data module for seasonal QUẬY food releases and limited-edition edible capsules.',
    price: null,
    isOfficialProduct: false,
    schemaFields: ['productImage', 'category', 'description', 'price', 'availability', 'detailModal'],
  },
];

export const OFFICIAL_AI_VIDEO_PROMPT = `Create a photorealistic luxury commercial beverage film using the provided QUẬY product images as authoritative references.

The visual style combines contemporary fashion advertising, premium product cinematography, and sophisticated beverage photography.

Show a beautifully prepared matcha drink in a professional studio.

Preserve the exact original glass proportions, beverage colors, ingredient layers, straw placement, texture details, and any visible branding.

Use a striking electric-blue background (#0000FF) with carefully controlled white rim lighting and deep black shadows.

Create elegant cinematic depth, realistic glass transparency, natural condensation, detailed reflections, and refined studio highlights.

Animate a slow controlled turntable rotation only to the extent supported by the reference imagery.

Maintain consistent product geometry and identity across all frames.

The camera movement should be smooth, deliberate, and premium.

The final video should look like an expensive international beverage advertising campaign.

Avoid cartoon styling, unrealistic materials, morphing geometry, distorted text, flickering, duplicated objects, changing ingredients, and unstable backgrounds.

Prioritize photorealism, accuracy, visual consistency, and seamless looping.`;
