export type ProductId = 'original-oolong' | 'lai-cloud' | 'peace-matcha' | 'quay-matcha';

export interface CinematicProduct {
  id: ProductId;
  scene: string;
  name: string;
  displayName: [string, string?];
  tagline: string;
  ingredients: string[];
  description: string;
  image: string;
  imageAlt: string;
  palette: {
    background: string;
    foreground: string;
    accent: string;
    soft: string;
  };
  atmosphere: string;
  motif: 'leaves' | 'clouds' | 'marshmallows' | 'energy';
}

export const CINEMATIC_PRODUCTS: CinematicProduct[] = [
  {
    id: 'original-oolong',
    scene: '01',
    name: 'Original Oolong Matcha',
    displayName: ['Original', 'Oolong'],
    tagline: 'Pure. Smooth. Timeless.',
    ingredients: ['Oolong matcha', 'Milk'],
    description:
      'A smooth blend of oolong matcha and creamy milk, celebrating the simplicity of matcha.',
    image: '/images/products/original-oolong-matcha.png',
    imageAlt: 'Original Oolong Matcha with marbled green matcha and milk over ice',
    palette: {
      background: 'var(--brand-blue)',
      foreground: 'var(--brand-white)',
      accent: 'var(--brand-blue-light)',
      soft: 'var(--brand-blue-bright)',
    },
    atmosphere: 'Tea leaves · milk ribbons · matcha dust',
    motif: 'leaves',
  },
  {
    id: 'lai-cloud',
    scene: '02',
    name: 'Lai Cloud',
    displayName: ['Lai', 'Cloud'],
    tagline: 'A Little Taste of Heaven.',
    ingredients: ['Jasmine oolong matcha', 'Milk', 'Vanilla cream top'],
    description:
      'Jasmine oolong matcha meets creamy milk and a soft layer of vanilla cream.',
    image: '/images/products/lai-cloud-transparent.png',
    imageAlt: 'Lai Cloud jasmine oolong matcha with a soft vanilla cream top',
    palette: {
      background: 'var(--brand-white-soft)',
      foreground: 'var(--brand-black)',
      accent: 'var(--brand-blue)',
      soft: 'var(--brand-blue-light)',
    },
    atmosphere: 'Jasmine · vanilla cloud · soft light',
    motif: 'clouds',
  },
  {
    id: 'peace-matcha',
    scene: '03',
    name: 'Peace Matcha',
    displayName: ['Peace', 'Matcha'],
    tagline: 'Sip Into Your Soft Era.',
    ingredients: ['Jasmine oolong matcha', 'Milk', 'Marshmallow', 'Vanilla cream top'],
    description:
      'A comforting combination of jasmine oolong matcha, creamy milk, fluffy marshmallow and vanilla cream.',
    image: '/images/products/peace-matcha-cutout.png',
    imageAlt: 'Peace Matcha with vanilla cream and a toasted marshmallow',
    palette: {
      background: 'var(--brand-black)',
      foreground: 'var(--brand-white)',
      accent: 'var(--brand-blue-bright)',
      soft: 'var(--brand-blue-deep)',
    },
    atmosphere: 'Marshmallow · vanilla cream · soft focus',
    motif: 'marshmallows',
  },
  {
    id: 'quay-matcha',
    scene: '04',
    name: 'QUẨY Matcha',
    displayName: ['QUẨY', 'Matcha'],
    tagline: 'Bold Flavour. Unforgettable Energy.',
    ingredients: ['Oolong matcha', 'Milk', 'Sea salt cream'],
    description:
      'Oolong matcha and creamy milk finished with a rich sea salt cream topping.',
    image: '/images/products/quay-matcha-cutout.png',
    imageAlt: 'QUẨY Matcha with oolong matcha, milk and sea salt cream',
    palette: {
      background: 'var(--brand-blue-deep)',
      foreground: 'var(--brand-white)',
      accent: 'var(--brand-blue-bright)',
      soft: 'var(--brand-blue-bright)',
    },
    atmosphere: 'Matcha powder · cream waves · electric energy',
    motif: 'energy',
  },
];

export const PRODUCT_BY_ID = Object.fromEntries(
  CINEMATIC_PRODUCTS.map((product) => [product.id, product]),
) as Record<ProductId, CinematicProduct>;
