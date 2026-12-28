export const BRAND = {
  name: 'NEXVARO DIGITAL',
  displayName: 'Nexvaro Digital',
  tagline: 'Complete Designing & Printing Solutions',
  designer: 'Azan Rajpoot',
  designerTitle: 'Graphic Designer',
  designerStatement: 'Creative Designing & Professional Printing Solutions',
  location: 'Gujranwala, Pakistan',
  whatsappDisplay: '0311-6262420',
  whatsappRaw: '03116262420',
  whatsappIntl: '923116262420',
  email: 'nexvarodigital@gmail.com',
  instagramHandle: '@nexvarodigital.pk',
  instagramUrl: 'https://www.instagram.com/nexvarodigital.pk/',
  logoSrc: '/assets/aistudio/Nexvaro_Digital_Glossy_Blue_Logo_c9963302.png',
} as const;

export type DesignCategory = 'All' | 'Social Media' | 'Logos & Brand' | 'Print Layouts' | 'Labels & Packaging';

export interface GraphicDesignService {
  id: string;
  index: string;
  title: string;
  category: Exclude<DesignCategory, 'All'>;
  description: string;
  suggestedSize: string;
  quantityApplicable: boolean;
}

export const DESIGN_CATEGORIES: DesignCategory[] = [
  'All',
  'Social Media',
  'Logos & Brand',
  'Print Layouts',
  'Labels & Packaging',
];

export const GRAPHIC_DESIGN_SERVICES: GraphicDesignService[] = [
  {
    id: 'social-media-posts',
    index: '01',
    title: 'Social Media Posts',
    category: 'Social Media',
    description: 'Clean, scroll-ready post layouts structured around your brand colors, message, and visual hierarchy.',
    suggestedSize: '1080 × 1080 px or 1080 × 1350 px',
    quantityApplicable: true,
  },
  {
    id: 'instagram-posts',
    index: '02',
    title: 'Instagram Posts',
    category: 'Social Media',
    description: 'Square, portrait, and carousel post designs tailored for crisp presentation on Instagram feeds.',
    suggestedSize: '1080 × 1350 px (Portrait) / 1080 × 1080 px',
    quantityApplicable: true,
  },
  {
    id: 'instagram-stories',
    index: '03',
    title: 'Instagram Stories',
    category: 'Social Media',
    description: 'Vertical story graphics sized accurately for mobile full-screen viewing with safe text margins.',
    suggestedSize: '1080 × 1920 px (9:16)',
    quantityApplicable: true,
  },
  {
    id: 'facebook-ad-creatives',
    index: '04',
    title: 'Facebook Ad Creatives',
    category: 'Social Media',
    description: 'Focused promotional graphics crafted strictly as visual design deliverables for Facebook placements.',
    suggestedSize: '1080 × 1080 px / 1200 × 628 px',
    quantityApplicable: true,
  },
  {
    id: 'youtube-thumbnails',
    index: '05',
    title: 'YouTube Thumbnails',
    category: 'Social Media',
    description: 'High-contrast video thumbnails engineered for clear readability on desktop and small mobile screens.',
    suggestedSize: '1280 × 720 px (16:9)',
    quantityApplicable: true,
  },
  {
    id: 'logo-designing',
    index: '06',
    title: 'Logo Designing',
    category: 'Logos & Brand',
    description: 'Original brand marks and wordmarks balanced for both screen display and commercial print reproduction.',
    suggestedSize: 'Scalable Vector (AI / PDF / PNG)',
    quantityApplicable: false,
  },
  {
    id: '2d-logo-designing',
    index: '07',
    title: '2D Logo Designing',
    category: 'Logos & Brand',
    description: 'Flat, sharp, geometric and typographic 2D logo marks ideal for stamps, stationery, packaging, and signage.',
    suggestedSize: 'Scalable Vector (AI / PDF / PNG)',
    quantityApplicable: false,
  },
  {
    id: '3d-logo-designing',
    index: '08',
    title: '3D Logo Designing',
    category: 'Logos & Brand',
    description: 'Dimensional logo artwork with crisp lighting, depth, and metallic or glossy surface styling.',
    suggestedSize: 'High-Resolution PNG / PSD / PDF',
    quantityApplicable: false,
  },
  {
    id: 'business-card-designing',
    index: '09',
    title: 'Business Card Designing',
    category: 'Print Layouts',
    description: 'Print-ready single or double-sided card layouts prepared with accurate bleed and safe margins.',
    suggestedSize: '3.5 × 2 inches',
    quantityApplicable: false,
  },
  {
    id: 'flyer-designing',
    index: '10',
    title: 'Flyer Designing',
    category: 'Print Layouts',
    description: 'Structured promotional and informational flyer layouts optimized for sharp offset and digital printing.',
    suggestedSize: 'A4 / A5 / A6 / Custom Size',
    quantityApplicable: false,
  },
  {
    id: 'brochure-designing',
    index: '11',
    title: 'Brochure Designing',
    category: 'Print Layouts',
    description: 'Bi-fold, tri-fold, and multi-panel brochure layouts with clean typography and exact fold-line alignment.',
    suggestedSize: 'A4 Tri-Fold / Bi-Fold / Custom',
    quantityApplicable: false,
  },
  {
    id: 'restaurant-menu-designing',
    index: '12',
    title: 'Restaurant Menu Designing',
    category: 'Print Layouts',
    description: 'Easy-to-scan dine-in, takeaway, and table-tent menus designed for food businesses and cafes.',
    suggestedSize: 'A4 / A3 / Folded / Custom Size',
    quantityApplicable: true,
  },
  {
    id: 'product-label-designing',
    index: '13',
    title: 'Product Label Designing',
    category: 'Labels & Packaging',
    description: 'Accurate jar, bottle, pouch, and container label artwork prepared to exact die-line dimensions.',
    suggestedSize: 'Custom Label Dimensions',
    quantityApplicable: false,
  },
  {
    id: 'packaging-designing',
    index: '14',
    title: 'Packaging Designing',
    category: 'Labels & Packaging',
    description: 'Retail boxes, sleeves, paper bags, and carton layouts aligned to structural cutting and creasing lines.',
    suggestedSize: 'Custom Box / Bag Die-Line',
    quantityApplicable: false,
  },
  {
    id: 'banner-designing',
    index: '15',
    title: 'Banner Designing',
    category: 'Print Layouts',
    description: 'Large-format flex, panaflex, shop fascia, and roll-up banner artwork set at sharp print scale.',
    suggestedSize: 'Custom Width × Height (ft / in)',
    quantityApplicable: false,
  },
  {
    id: 'promotional-advertisement-designing',
    index: '16',
    title: 'Promotional Advertisement Designing',
    category: 'Social Media',
    description: 'Campaign visuals for seasonal offers, product launches, store openings, and event announcements.',
    suggestedSize: 'Print or Digital Custom Size',
    quantityApplicable: true,
  },
  {
    id: 'brand-identity-designing',
    index: '17',
    title: 'Brand Identity Designing',
    category: 'Logos & Brand',
    description: 'Cohesive visual systems uniting logo usage, color direction, typography, and business stationery design.',
    suggestedSize: 'Complete Brand File Package',
    quantityApplicable: false,
  },
];

// ============================================================
// BUSINESS CARDS — EXACT MATERIAL & GSM SPECIFICATIONS ONLY
// ============================================================
export interface BusinessCardMaterial {
  id: string;
  name: string;
  gsm: string;
  sidesMode: 'selectable' | 'fixed-double';
  defaultSides: 'Single Side' | 'Double Side';
  finishNote: string;
}

export const BUSINESS_CARD_FIXED_SIZE = '3.5 × 2 inches';
export const BUSINESS_CARD_MIN_QTY = 1000;

export const BUSINESS_CARD_MATERIALS: BusinessCardMaterial[] = [
  {
    id: 'shine-card',
    name: 'Shine Card',
    gsm: '300 GSM',
    sidesMode: 'selectable',
    defaultSides: 'Double Side',
    finishNote: 'High-gloss reflective surface',
  },
  {
    id: 'mate-card',
    name: 'Mate Card',
    gsm: '300 GSM',
    sidesMode: 'selectable',
    defaultSides: 'Single Side',
    finishNote: 'Smooth non-reflective matte surface',
  },
  {
    id: 'mate-card-dside',
    name: 'Mate Card D/Side',
    gsm: '350 GSM',
    sidesMode: 'fixed-double',
    defaultSides: 'Double Side',
    finishNote: 'Matte finish printed on both sides',
  },
  {
    id: 'uv-card',
    name: 'UV Card',
    gsm: '350 GSM',
    sidesMode: 'selectable',
    defaultSides: 'Single Side',
    finishNote: 'Raised spot UV highlight coating',
  },
  {
    id: 'uv-card-dside',
    name: 'UV Card D/Side',
    gsm: '350 GSM',
    sidesMode: 'fixed-double',
    defaultSides: 'Double Side',
    finishNote: 'Spot UV finish on both sides',
  },
  {
    id: 'emboss-uv-card',
    name: 'Emboss + UV Card',
    gsm: '350 GSM',
    sidesMode: 'selectable',
    defaultSides: 'Double Side',
    finishNote: 'Tactile embossed detail with spot UV',
  },
  {
    id: 'foil-uv-card',
    name: 'Foil + UV Card',
    gsm: '350 GSM',
    sidesMode: 'selectable',
    defaultSides: 'Double Side',
    finishNote: 'Metallic foil stamping paired with spot UV',
  },
  {
    id: 'uv-pasting-card',
    name: 'UV Pasting Card',
    gsm: '600 GSM',
    sidesMode: 'selectable',
    defaultSides: 'Double Side',
    finishNote: 'Thick duplex-pasted card with spot UV',
  },
  {
    id: 'foil-uv-pasting-card',
    name: 'Foil + UV Pasting Card',
    gsm: '600 GSM',
    sidesMode: 'selectable',
    defaultSides: 'Double Side',
    finishNote: 'Thick duplex-pasted card with foil and UV',
  },
];

// ============================================================
// FLEX / PANAFLEX MATERIAL & APPLICABLE GSM CATALOG
// ============================================================
export interface FlexMaterial {
  id: string;
  name: string;
  gsmOptions: string[];
  description: string;
}

export const FLEX_MATERIALS: FlexMaterial[] = [
  {
    id: 'china-flex',
    name: 'China Flex',
    gsmOptions: ['240 GSM', '280 GSM', '320 GSM', '340 GSM'],
    description: 'Standard outdoor and event banner flex.',
  },
  {
    id: 'hd-star-flex',
    name: 'HD Star Flex',
    gsmOptions: ['320 GSM', '380 GSM', '440 GSM'],
    description: 'Smooth high-definition surface for sharp ink density.',
  },
  {
    id: 'star-flex',
    name: 'Star Flex',
    gsmOptions: ['280 GSM', '320 GSM', '380 GSM', '440 GSM'],
    description: 'Durable frontlit material for long-term shopfronts.',
  },
  {
    id: 'korean-star-flex',
    name: 'Korean Star Flex',
    gsmOptions: ['440 GSM', '510 GSM'],
    description: 'Heavy-duty matte-smooth grade for premium outdoor signage.',
  },
  {
    id: 'backlit-flex',
    name: 'Backlit Flex',
    gsmOptions: ['440 GSM', '510 GSM', '550 GSM'],
    description: 'Translucent light-diffusing media for illuminated signboards.',
  },
  {
    id: 'mesh-flex',
    name: 'Mesh Flex',
    gsmOptions: ['280 GSM', '340 GSM', '380 GSM'],
    description: 'Perforated wind-permeable flex for high outdoor frames.',
  },
  {
    id: 'blockout-flex',
    name: 'Blockout Flex',
    gsmOptions: ['440 GSM', '510 GSM', '610 GSM'],
    description: 'Opaque black-core layer preventing light bleed-through.',
  },
];

// ============================================================
// STICKERS & LABELS MATERIAL CATALOG
// ============================================================
export const STICKER_MATERIALS = [
  'Paper Sticker',
  'Gloss Sticker',
  'Matte Sticker',
  'Transparent Vinyl',
  'White Vinyl',
] as const;

export const STICKER_SHAPES = [
  'Rectangle',
  'Square',
  'Circle / Round',
  'Oval',
  'Die-Cut / Custom Shape',
] as const;

export const STICKER_FINISHINGS = [
  'Standard Cut',
  'Die-Cut Sheet',
  'Roll Format',
  'Gloss Lamination',
  'Matte Lamination',
  'Spot UV',
] as const;

// ============================================================
// PAPER & PRINTING MATERIALS (SEPARATE FROM BUSINESS CARDS)
// ============================================================
export interface PaperMaterialGroup {
  name: string;
  gsmOptions: string[];
}

export const PAPER_MATERIALS: Record<string, PaperMaterialGroup> = {
  'Art Paper': {
    name: 'Art Paper',
    gsmOptions: ['115 GSM', '130 GSM', '150 GSM', '170 GSM', '200 GSM', '250 GSM', '300 GSM'],
  },
  'Art Card': {
    name: 'Art Card',
    gsmOptions: ['230 GSM', '250 GSM', '300 GSM', '350 GSM'],
  },
  'Offset Paper': {
    name: 'Offset Paper',
    gsmOptions: ['70 GSM', '80 GSM', '90 GSM', '100 GSM'],
  },
  'Ivory Card': {
    name: 'Ivory Card',
    gsmOptions: ['250 GSM', '300 GSM', '350 GSM'],
  },
  'Kraft Paper': {
    name: 'Kraft Paper',
    gsmOptions: ['100 GSM', '120 GSM', '150 GSM', '200 GSM'],
  },
};

export type PaperMaterialKey = keyof typeof PAPER_MATERIALS;

// ============================================================
// 12 PRINTING PRODUCTS CATALOG
// ============================================================
export type PrintingProductId =
  | 'business-cards'
  | 'flex-panaflex'
  | 'banners'
  | 'bill-books'
  | 'flyers'
  | 'brochures'
  | 'stickers'
  | 'labels'
  | 'posters'
  | 'paper-bags'
  | 'packaging-boxes'
  | 'custom-printing';

export interface PrintingProduct {
  id: PrintingProductId;
  index: string;
  name: string;
  shortDesc: string;
  specHighlight: string;
  minQuantity: number | null; // null = no fixed minimum invented
  sizeLabel: string;
  categoryGroup: 'Commercial Cards & Stationery' | 'Large Format' | 'Marketing Print' | 'Stickers & Packaging' | 'Custom';
}

export const PRINTING_PRODUCTS: PrintingProduct[] = [
  {
    id: 'business-cards',
    index: '01',
    name: 'Business Cards',
    shortDesc: '9 exact card categories from 300 GSM Shine & Mate to 600 GSM UV and Foil pasting cards.',
    specHighlight: '3.5 × 2 in · Min 1,000',
    minQuantity: 1000,
    sizeLabel: 'Fixed: 3.5 × 2 inches',
    categoryGroup: 'Commercial Cards & Stationery',
  },
  {
    id: 'flex-panaflex',
    index: '02',
    name: 'Flex / Panaflex',
    shortDesc: 'Custom-size shopfronts, signboards, backlit displays, and outdoor hoardings across 7 flex grades.',
    specHighlight: 'Custom ft / in · 7 Flex Grades',
    minQuantity: null,
    sizeLabel: 'Custom Width × Height',
    categoryGroup: 'Large Format',
  },
  {
    id: 'banners',
    index: '03',
    name: 'Banners',
    shortDesc: 'Event, exhibition, hanging, and promotional banners printed to your exact custom dimensions.',
    specHighlight: 'Custom Size · Indoor / Outdoor',
    minQuantity: null,
    sizeLabel: 'Custom Width × Height',
    categoryGroup: 'Large Format',
  },
  {
    id: 'bill-books',
    index: '04',
    name: 'Bill Books',
    shortDesc: 'Single or multi-part invoice books, receipt pads, and delivery challans on Offset Paper.',
    specHighlight: 'Offset 70–100 GSM · Min 1,000',
    minQuantity: 1000,
    sizeLabel: 'Custom Size',
    categoryGroup: 'Commercial Cards & Stationery',
  },
  {
    id: 'flyers',
    index: '05',
    name: 'Flyers',
    shortDesc: 'Single or double-sided promotional handouts on Art Paper or Offset Paper with matte or gloss finish.',
    specHighlight: 'Matte / Gloss · Min 1,000',
    minQuantity: 1000,
    sizeLabel: 'Custom Size',
    categoryGroup: 'Marketing Print',
  },
  {
    id: 'brochures',
    index: '06',
    name: 'Brochures',
    shortDesc: 'Folded catalogs and company profiles on Art Paper or Art Card with precise crease alignment.',
    specHighlight: 'Bi / Tri / Z-Fold · Min 1,000',
    minQuantity: 1000,
    sizeLabel: 'Custom Dimensions',
    categoryGroup: 'Marketing Print',
  },
  {
    id: 'stickers',
    index: '07',
    name: 'Stickers',
    shortDesc: 'Custom-cut paper, gloss, matte, transparent vinyl, and white vinyl stickers in any shape.',
    specHighlight: '5 Sticker Media · Min 1,000',
    minQuantity: 1000,
    sizeLabel: 'Custom Size',
    categoryGroup: 'Stickers & Packaging',
  },
  {
    id: 'labels',
    index: '08',
    name: 'Labels',
    shortDesc: 'Product, jar, bottle, and packaging labels produced in sheets, rolls, or exact die-cut shapes.',
    specHighlight: 'Paper & Vinyl · Min 1,000',
    minQuantity: 1000,
    sizeLabel: 'Custom Size',
    categoryGroup: 'Stickers & Packaging',
  },
  {
    id: 'posters',
    index: '09',
    name: 'Posters',
    shortDesc: 'High-clarity wall, retail display, and announcement posters on Art Paper or Art Card.',
    specHighlight: 'Art Paper / Card · Custom Size',
    minQuantity: null,
    sizeLabel: 'Custom Width × Height',
    categoryGroup: 'Marketing Print',
  },
  {
    id: 'paper-bags',
    index: '10',
    name: 'Paper Bags',
    shortDesc: 'Branded retail carry bags printed on Kraft Paper, Art Card, or Ivory Card stocks.',
    specHighlight: 'Kraft / Art / Ivory Card',
    minQuantity: null,
    sizeLabel: 'Custom Bag Dimensions',
    categoryGroup: 'Stickers & Packaging',
  },
  {
    id: 'packaging-boxes',
    index: '11',
    name: 'Packaging Boxes',
    shortDesc: 'Custom retail cartons, sleeves, and product boxes on Art Card, Ivory Card, or Kraft stock.',
    specHighlight: 'Art / Ivory / Kraft · Die-Cut',
    minQuantity: null,
    sizeLabel: 'Custom Box Dimensions',
    categoryGroup: 'Stickers & Packaging',
  },
  {
    id: 'custom-printing',
    index: '12',
    name: 'Custom Printing',
    shortDesc: 'Tailored commercial printing specifications across paper, card, vinyl, and flex substrates.',
    specHighlight: 'Full Paper & Flex Range',
    minQuantity: null,
    sizeLabel: 'Custom Width × Height',
    categoryGroup: 'Custom',
  },
];

export const BILL_BOOK_BINDINGS = [
  'Top Glue Pad',
  'Perforated Book',
  'Hard Cover Book',
  'Spiral / Wire-O',
] as const;

export const BILL_BOOK_PARTS = [
  'Single Copy (1-Part)',
  'Duplicate (2-Part)',
  'Triplicate (3-Part)',
  'Quadruplicate (4-Part)',
] as const;

export const BROCHURE_FOLDS = [
  'No Fold (Flat)',
  'Half-Fold (Bi-Fold)',
  'Tri-Fold',
  'Z-Fold',
  'Gate Fold',
] as const;

export const FLEX_REQUIREMENTS = [
  'Standard Cut',
  'Eyelets / Metal Rings',
  'Hemming / Pole Pockets',
  'Wooden / Iron Frame Ready',
  'Backlit Lightbox Mounting',
] as const;

export const OTHER_PRODUCT_PAPER_OPTIONS: Record<
  'posters' | 'paper-bags' | 'packaging-boxes' | 'custom-printing',
  PaperMaterialKey[]
> = {
  posters: ['Art Paper', 'Art Card'],
  'paper-bags': ['Kraft Paper', 'Art Card', 'Ivory Card'],
  'packaging-boxes': ['Art Card', 'Ivory Card', 'Kraft Paper'],
  'custom-printing': ['Art Paper', 'Art Card', 'Offset Paper', 'Ivory Card', 'Kraft Paper'],
};

export const OTHER_PRODUCT_FINISHINGS: Record<
  'banners' | 'posters' | 'paper-bags' | 'packaging-boxes' | 'custom-printing',
  string[]
> = {
  banners: ['Eyelets / Rings', 'Hemming / Pockets', 'Standard Cut', 'Roll-Up Ready'],
  posters: ['None (Raw Print)', 'Matte Lamination', 'Gloss Lamination', 'UV Coating'],
  'paper-bags': ['Matte Lamination', 'Gloss Lamination', 'Rope Handle', 'Ribbon Handle', 'Die-Cut Handle'],
  'packaging-boxes': ['Matte Lamination', 'Gloss Lamination', 'Spot UV', 'Embossing', 'Foil Stamping', 'Window Cut-Out'],
  'custom-printing': ['None', 'Matte Lamination', 'Gloss Lamination', 'Spot UV', 'Die-Cut', 'Scoring / Folding', 'Numbering / Perforation'],
};

export const ACCEPTED_ARTWORK_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
export const ACCEPTED_ARTWORK_EXTENSIONS = '.pdf,.jpg,.jpeg,.png';

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
