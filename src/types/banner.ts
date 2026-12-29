export type BannerFormat = '16:9' | '21:9' | '4:5' | '1:1';

export type BannerTheme = 'light' | 'navy';

export interface BannerAssets {
  constructionPanel: string;
  pvcPanel: string;
  ownerBackdrop: string;
  ownerPortrait: string;
  constructionWide: string;
  pvcWide: string;
  constructionAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'construction' | 'pvc';
  categoryLabel: string;
  caption: string;
  image: string;
}

export interface BannerConfig {
  companyName: string;
  parentCompany: string;
  tagline: string;
  closingLine: string;
  ctaLabel: string;
  phoneNumber: string;
  city: string;
  ownerName: string;
  ownerRole: string;
  showPanelLabels: boolean;
  showCornerFrame: boolean;
  format: BannerFormat;
  theme: BannerTheme;
}

export interface FormatSpec {
  id: BannerFormat;
  label: string;
  dimensionsLabel: string;
  width: number;
  height: number;
  aspectClass: string;
}

export const FORMAT_SPECS: Record<BannerFormat, FormatSpec> = {
  '16:9': {
    id: '16:9',
    label: 'Wide Banner',
    dimensionsLabel: '1920 × 1080',
    width: 1920,
    height: 1080,
    aspectClass: 'aspect-[16/9]',
  },
  '21:9': {
    id: '21:9',
    label: 'Flex Hoarding',
    dimensionsLabel: '2520 × 1080',
    width: 2520,
    height: 1080,
    aspectClass: 'aspect-[21/9]',
  },
  '4:5': {
    id: '4:5',
    label: 'Social Poster',
    dimensionsLabel: '1080 × 1350',
    width: 1080,
    height: 1350,
    aspectClass: 'aspect-[4/5]',
  },
  '1:1': {
    id: '1:1',
    label: 'Square Ad',
    dimensionsLabel: '1080 × 1080',
    width: 1080,
    height: 1080,
    aspectClass: 'aspect-square',
  },
};

export const BANNER_SERVICES = [
  'Complete House Construction',
  'Labour & Material Contracts',
  'Premium PVC Ceiling & Wall Designs',
  'Complete Home Finishing',
] as const;

export const BANNER_ASSETS: BannerAssets = {
  constructionPanel: '/src/assets/images/kdn_craft_building_panel_1798467933425.jpg',
  pvcPanel: '/src/assets/images/kdn_pvc_interior_1798465392803.jpg',
  ownerBackdrop: '/src/assets/images/kdn_owner_backdrop_1798465396381.jpg',
  ownerPortrait: '/assets/aistudio/image_5f919805.png',
  constructionWide: '/src/assets/images/kdn_craft_building_wide_1798467933819.jpg',
  pvcWide: '/src/assets/images/kdn_pvc_wide_1798465395943.jpg',
  constructionAlt: '/src/assets/images/kdn_construction_wide_1798465395586.jpg',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-house-elevation',
    title: 'Two-Storey RCC Residential Build',
    category: 'construction',
    categoryLabel: 'Complete Building Construction',
    caption: 'Structural columns, cantilevered slab balcony, red-brick masonry, and site supervision.',
    image: BANNER_ASSETS.constructionWide,
  },
  {
    id: 'gal-pvc-living',
    title: 'Designer PVC Ceiling & Feature Wall',
    category: 'pvc',
    categoryLabel: 'PVC Interior & Home Finishing',
    caption: 'Geometric white and walnut PVC ceiling panels paired with recessed warm LED lighting.',
    image: BANNER_ASSETS.pvcWide,
  },
  {
    id: 'gal-masonry-work',
    title: 'Active Brick & Slab Construction',
    category: 'construction',
    categoryLabel: 'Complete Building Construction',
    caption: 'Skilled masons working with cement mortar, steel reinforcement, and safety helmets.',
    image: BANNER_ASSETS.constructionAlt,
  },
  {
    id: 'gal-pvc-detail',
    title: 'Modern Fluted Wall & Cove Ceiling',
    category: 'pvc',
    categoryLabel: 'PVC Interior & Home Finishing',
    caption: 'Clean moisture-resistant fluted wall paneling with understated brushed gold detailing.',
    image: BANNER_ASSETS.pvcPanel,
  },
];

export const DEFAULT_BANNER_CONFIG: BannerConfig = {
  companyName: 'KDN CRAFT',
  parentCompany: 'Owner & Director: SAGAR',
  tagline: 'Building Dreams, Creating Beautiful Spaces.',
  closingLine: 'YOUR DREAM HOME, OUR RESPONSIBILITY',
  ctaLabel: 'Call Now | Book Your Construction Project',
  phoneNumber: '',
  city: '',
  ownerName: 'SAGAR',
  ownerRole: 'Founder & Director – KDN CRAFT',
  showPanelLabels: true,
  showCornerFrame: false,
  format: '16:9',
  theme: 'light',
};
