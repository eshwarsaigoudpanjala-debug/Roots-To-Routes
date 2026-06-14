import { rawFoods, generateTimeline, type FoodData } from '@/lib/seedData';

export const CATEGORY_IMAGES: Record<string, string> = {
  'Fruits': 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200',
  'Vegetables': 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?q=80&w=1200',
  'Pulses': 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Mung_beans.jpg',
  'Cereals & Grains': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=1200',
  'Spices': 'https://commons.wikimedia.org/wiki/Special:FilePath/Ground%20Cinnamon%20Powder%20and%20a%20Cinnamon%20Stick.jpg',
  'Dry Fruits & Nuts': 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=1200',
  'Herbs': 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?q=80&w=1200',
  'Plantation Crops': 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200',
};

const CROP_IMAGE_OVERRIDES: Record<string, string> = {
  grapes: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Pione_Grapes.jpg',
  litchi: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Litchi_chinensis_fruits.JPG',
  onion: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Onion_on_White.JPG',
  cauliflower: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Cauliflower.JPG',
  tomato: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Tomato_je.jpg',
  chickpea: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Chickpea_BNC.jpg',
  lentil: 'https://upload.wikimedia.org/wikipedia/commons/d/da/3_types_of_lentil.jpg',
  'black-gram': 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Black_gram.jpg',
  'kidney-bean': 'https://upload.wikimedia.org/wikipedia/commons/0/09/Red_kidney_beans.jpg',
  maize: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Corncobs.jpg',
  barley: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Barley.jpg',
  'pearl-millet': 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Pearl_millet_grain.jpg',
  chilli: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Chilli_paper_bd.jpg',
  ginger: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Ginger_picture.jpg',
  cardamom: 'https://upload.wikimedia.org/wikipedia/commons/6/66/02017_0119_Kardamom%2C_Winter_in_den_Beskiden.jpg',
  cashew: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Cashew_nuts.JPG',
  groundnut: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/ARS_peanuts.jpg',
  brinjal: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Aubergine.jpg',
  coconut: 'https://upload.wikimedia.org/wikipedia/commons/8/89/JfBohol7038naturefvf_39.JPG',
  mint: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Minze.jpg',
  sugarcane: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Sugar_Cane.jpg',
  pomegranate: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Pomegranate_fruit_-_whole_and_piece_with_arils.jpg',
  lemon: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Lemon.jpg',
  'green-gram': 'https://upload.wikimedia.org/wikipedia/commons/0/09/Green_gram.jpg',
  lemongrass: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cymbopogon%20citratus.jpg',
  cinnamon: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ground%20Cinnamon%20Powder%20and%20a%20Cinnamon%20Stick.jpg',
  clove: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Dried_cloves.jpg',
  coriander: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coriander%20seeds.jpg',
  turmeric: 'https://commons.wikimedia.org/wiki/Special:FilePath/Turmeric%20rhizome.jpg',
  'black-pepper': 'https://commons.wikimedia.org/wiki/Special:FilePath/Black%20Pepper%20(Piper%20nigrum).jpg',
  walnut: 'https://commons.wikimedia.org/wiki/Special:FilePath/Walnuts%20-%20whole%20and%20open%20with%20halved%20kernel.jpg',
  pistachio: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pistachios%20in%20shells.jpg',
  raisin: 'https://commons.wikimedia.org/wiki/Special:FilePath/Raisins.jpg',
  tulsi: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ocimum%20tenuiflorum2.jpg',
  fenugreek: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fenugreek%20seeds.jpg',
  rubber: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rubber%20tree%20tapping.jpg',
  cocoa: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cocoa%20Pods.JPG',
  peas: 'https://commons.wikimedia.org/wiki/Special:FilePath/Peas%20in%20pods%20-%20Studio.jpg',
};
export const FALLBACK_REAL_IMAGE = 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?q=80&w=1200';

function isBadImageUrl(url: string | undefined) {
  return !url || url.includes('source.unsplash.com');
}

export function getFoodBySlug(slug: string) {
  return rawFoods.find((food) => food.slug === slug);
}

export function getCropImageUrl(food: Pick<FoodData, 'name' | 'slug' | 'category' | 'image'>) {
  if (CROP_IMAGE_OVERRIDES[food.slug]) return CROP_IMAGE_OVERRIDES[food.slug];
  return isBadImageUrl(food.image) ? FALLBACK_REAL_IMAGE : food.image;
}

export function enrichFood(food: FoodData) {
  return {
    ...food,
    image: getCropImageUrl(food),
    fallbackImage: CATEGORY_IMAGES[food.category] || FALLBACK_REAL_IMAGE,
    timeline: food.timeline && food.timeline.length > 0 ? food.timeline
      : generateTimeline(food.name, food.category, food.slug),
  };
}



