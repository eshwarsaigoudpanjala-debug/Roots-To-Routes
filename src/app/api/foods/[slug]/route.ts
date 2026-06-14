import { NextResponse } from 'next/server';
import { enrichFood, getFoodBySlug } from '@/lib/foodPresentation';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const food = getFoodBySlug(slug);

  if (!food) {
    return NextResponse.json({ error: 'Food not found' }, { status: 404 });
  }

  return NextResponse.json(enrichFood(food));
}
