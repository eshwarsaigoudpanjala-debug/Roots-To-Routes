import { NextResponse } from 'next/server';
import { rawFoods } from '@/lib/seedData';
import { enrichFood } from '@/lib/foodPresentation';

const CATEGORY_ALIASES: Record<string, string> = {
  all: '',
  fruit: 'Fruits',
  fruits: 'Fruits',
  vegetable: 'Vegetables',
  vegetables: 'Vegetables',
  veggie: 'Vegetables',
  veggies: 'Vegetables',
  pulse: 'Pulses',
  pulses: 'Pulses',
  legume: 'Pulses',
  legumes: 'Pulses',
  cereal: 'Cereals & Grains',
  cereals: 'Cereals & Grains',
  grain: 'Cereals & Grains',
  grains: 'Cereals & Grains',
  spice: 'Spices',
  spices: 'Spices',
  nut: 'Dry Fruits & Nuts',
  nuts: 'Dry Fruits & Nuts',
  'dry fruit': 'Dry Fruits & Nuts',
  'dry fruits': 'Dry Fruits & Nuts',
  herb: 'Herbs',
  herbs: 'Herbs',
  plantation: 'Plantation Crops',
  plantations: 'Plantation Crops',
};

function normalize(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function detectCategory(query: string) {
  const normalized = normalize(query);
  if (!normalized) return '';

  if (CATEGORY_ALIASES[normalized] !== undefined) return CATEGORY_ALIASES[normalized];

  const directCategory = Array.from(new Set(rawFoods.map((food) => food.category))).find(
    (category) => normalize(category) === normalized
  );
  if (directCategory) return directCategory;

  const words = normalized.split(' ');
  for (const word of words) {
    if (CATEGORY_ALIASES[word] !== undefined && CATEGORY_ALIASES[word]) return CATEGORY_ALIASES[word];
  }

  return '';
}

function scoreFood(food: typeof rawFoods[number], query: string) {
  const normalized = normalize(query);
  const haystack = [food.name, food.slug, food.scientificName, food.category, food.origin, food.description]
    .map(normalize)
    .join(' ');

  if (normalize(food.name) === normalized || normalize(food.slug) === normalized) return 100;
  if (normalize(food.name).includes(normalized) || normalize(food.slug).includes(normalized)) return 80;
  if (haystack.includes(normalized)) return 50;
  return 0;
}

function getFoods(category?: string, search?: string) {
  const query = search?.trim() || '';
  const inferredCategory = query ? detectCategory(query) : '';
  const activeCategory = category || inferredCategory;

  let results = rawFoods;
  if (activeCategory) {
    results = results.filter((food) => food.category === activeCategory);
  }

  if (query && !inferredCategory) {
    const scored = rawFoods
      .map((food) => ({ food, score: scoreFood(food, query) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.food.name.localeCompare(b.food.name));

    if (scored.length > 0) {
      const best = scored[0].food;
      const related = rawFoods.filter((food) => food.category === best.category && food.slug !== best.slug);
      results = [best, ...related];
    } else {
      results = [];
    }
  }

  return results.map(enrichFood);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') || undefined;
  const search = searchParams.get('search') || undefined;

  return NextResponse.json(getFoods(category, search));
}

export async function POST(req: Request) {
  try {
    const dbConnect = (await import('@/lib/db')).default;
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const triggerSeed = searchParams.get('seed');

    if (triggerSeed === 'true') {
      const { seedDatabase } = await import('@/lib/seed');
      const result = await seedDatabase();
      return NextResponse.json({ message: 'Database seeded successfully', ...result });
    }

    const { Food } = await import('@/models/Food');
    const body = await req.json();
    const newFood = await Food.create(body);
    return NextResponse.json(newFood, { status: 201 });
  } catch (error) {
    console.error('Seed/Create food error:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
