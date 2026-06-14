import { NextResponse } from 'next/server';
import { rawFoods, type FoodData } from '@/lib/seedData';

function titleCase(value: string) {
  return value
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function normalize(value: string) {
  return decodeURIComponent(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-');
}

function findFood(value: string) {
  const normalized = normalize(value);
  if (!normalized || normalized === 'general') return null;

  return rawFoods.find((food) => {
    const names = [food.slug, food.name, food.scientificName, food.category].map(normalize);
    return names.includes(normalized);
  }) || null;
}

function uniqueValues(values: string[], fallback: string[]) {
  const clean = values.filter(Boolean);
  const merged = [...clean, ...fallback];
  return Array.from(new Set(merged));
}

function shuffledOptions(correct: string, distractors: string[]) {
  const fallback = ['Rice', 'Wheat', 'Mango', 'Turmeric', 'Cinnamon', 'Potato'];
  const options = [correct, ...uniqueValues(distractors, fallback).filter((item) => item && item !== correct)].slice(0, 4);
  while (options.length < 4) options.push(`Option ${options.length + 1}`);
  return { options, correctAnswer: Math.max(0, options.indexOf(correct)) };
}

function createCropQuiz(food: FoodData) {
  const otherFoods = rawFoods.filter((item) => item.slug !== food.slug);
  const scientificNames = otherFoods.map((item) => item.scientificName).filter(Boolean).slice(0, 12);
  const categories = Array.from(new Set(otherFoods.map((item) => item.category))).filter((item) => item !== food.category);
  const origins = otherFoods.map((item) => item.origin).filter((item) => item !== food.origin).slice(0, 12);
  const seasons = uniqueValues(
    otherFoods.flatMap((item) => [item.seasonalInfo?.sowingSeason, item.seasonalInfo?.harvestingSeason]).filter(Boolean) as string[],
    ['June - July (Kharif/Monsoon)', 'October - November (Rabi)', 'Year-round in suitable climates']
  );
  const currentPest = food.pestsAndDiseases?.[0];
  const pests = otherFoods
    .flatMap((item) => item.pestsAndDiseases || [])
    .map((item) => item.name)
    .filter((item) => item !== currentPest?.name)
    .slice(0, 12);

  const scientific = shuffledOptions(food.scientificName, scientificNames);
  const category = shuffledOptions(food.category, categories);
  const origin = shuffledOptions(food.origin, origins);
  const sowing = shuffledOptions(food.seasonalInfo.sowingSeason, seasons);
  const pestName = currentPest?.name || 'Common field pest or disease';
  const pest = shuffledOptions(pestName, pests);

  return {
    _id: `generated-${food.slug}`,
    title: `${food.name} Crop Quiz`,
    foodSlug: food.slug,
    questions: [
      {
        questionText: `What is the scientific name of ${food.name}?`,
        options: scientific.options,
        correctAnswer: scientific.correctAnswer,
        explanation: `${food.name} is scientifically known as ${food.scientificName}.`,
      },
      {
        questionText: `Which crop category does ${food.name} belong to?`,
        options: category.options,
        correctAnswer: category.correctAnswer,
        explanation: `${food.name} is listed in the ${food.category} category.`,
      },
      {
        questionText: `Where did ${food.name} originate?`,
        options: origin.options,
        correctAnswer: origin.correctAnswer,
        explanation: `The origin recorded for ${food.name} is ${food.origin}.`,
      },
      {
        questionText: `What is the sowing or planting season for ${food.name}?`,
        options: sowing.options,
        correctAnswer: sowing.correctAnswer,
        explanation: `${food.name} is usually sown or planted during: ${food.seasonalInfo.sowingSeason}.`,
      },
      {
        questionText: `Which pest or disease is associated with ${food.name}?`,
        options: pest.options,
        correctAnswer: pest.correctAnswer,
        explanation: `${pestName} is one listed issue for ${food.name}. Prevention: ${currentPest?.prevention || 'Use clean planting material, regular scouting, and good field hygiene.'}`,
      },
    ],
  };
}

function createTopicQuiz(topic: string) {
  const label = titleCase(topic || 'general agriculture');
  return {
    _id: `generated-topic-${normalize(topic || 'general')}`,
    title: `${label} Quiz`,
    foodSlug: normalize(topic || 'general'),
    questions: [
      { questionText: `What should you check first when learning about ${label}?`, options: ['Soil, season, and water needs', 'Only market price', 'Only plate color', 'Only package size'], correctAnswer: 0, explanation: 'Good crop learning starts with soil, season, water, and climate needs.' },
      { questionText: `Why are crop-specific quizzes useful for ${label}?`, options: ['They connect facts to the exact crop', 'They avoid learning details', 'They remove cultivation context', 'They only test spelling'], correctAnswer: 0, explanation: 'Crop-specific quizzes connect origin, seasons, nutrition, pests, and uses to one crop.' },
      { questionText: `Which practice helps most crops stay healthy?`, options: ['Regular scouting and clean field hygiene', 'Ignoring pests', 'Overwatering daily', 'Harvesting before maturity'], correctAnswer: 0, explanation: 'Regular scouting and clean field hygiene reduce pest and disease pressure.' },
      { questionText: `Which information belongs in a crop profile?`, options: ['Scientific name, origin, seasons, nutrition', 'Only the crop color', 'Only a game score', 'Only a random image'], correctAnswer: 0, explanation: 'A useful crop profile includes scientific name, origin, season, nutrition, and cultivation facts.' },
      { questionText: `What is the best way to improve after a quiz?`, options: ['Review the crop facts and try again', 'Skip the explanations', 'Choose answers randomly', 'Refresh without reading'], correctAnswer: 0, explanation: 'Reviewing explanations helps connect the answer to the crop facts.' },
    ],
  };
}

const GENERAL_QUIZ = createTopicQuiz('general agriculture');

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const requested = searchParams.get('food') || searchParams.get('foodSlug') || searchParams.get('slug') || searchParams.get('name') || 'general';
  const food = findFood(requested);

  if (food) return NextResponse.json(createCropQuiz(food));
  if (normalize(requested) === 'general') return NextResponse.json(GENERAL_QUIZ);

  try {
    const dbConnect = (await import('@/lib/db')).default;
    const { Quiz } = await import('@/models/Quiz');
    await Promise.race([dbConnect(), new Promise((_, reject) => setTimeout(() => reject(new Error('DB timeout')), 2500))]);
    const quiz = await Quiz.findOne({ foodSlug: normalize(requested) });
    if (quiz?.questions?.length) return NextResponse.json(quiz);
  } catch (err) {
    console.warn('MongoDB unavailable, returning generated quiz');
  }

  return NextResponse.json(createTopicQuiz(requested));
}
