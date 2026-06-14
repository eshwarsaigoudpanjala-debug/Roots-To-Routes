import dbConnect from './db';
import { Food } from '../models/Food';
import { Quiz } from '../models/Quiz';
import { User } from '../models/User';
import { rawFoods, generateTimeline, seedQuizzes } from './seedData';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  await dbConnect();

  console.log('Clearing existing database collections...');
  await Food.deleteMany({});
  await Quiz.deleteMany({});

  // Seed Foods
  console.log('Seeding food items...');
  const populatedFoods = rawFoods.map((f) => {
    return {
      ...f,
      timeline: generateTimeline(f.name, f.category, f.slug),
    };
  });

  const insertedFoods = await Food.insertMany(populatedFoods);
  console.log(`Successfully seeded ${insertedFoods.length} food items.`);

  // Seed Quizzes
  console.log('Seeding quizzes...');
  const insertedQuizzes = await Quiz.insertMany(seedQuizzes);
  console.log(`Successfully seeded ${insertedQuizzes.length} quizzes.`);

  // Seed default admin and sample user if not already present
  console.log('Checking default users...');
  const adminEmail = 'admin@roots.com';
  const existingAdmin = await User.findOne({ email: adminEmail });
  
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Roots Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
      points: 1000,
      level: 5,
      badges: ['pioneer', 'quiz_master'],
    });
    console.log('Created default admin: admin@roots.com / admin123');
  } else {
    console.log('Admin user already exists.');
  }

  const sampleUserEmail = 'user@roots.com';
  const existingUser = await User.findOne({ email: sampleUserEmail });
  
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('user123', 10);
    await User.create({
      name: 'Farmer Joe',
      email: sampleUserEmail,
      password: hashedPassword,
      role: 'user',
      points: 150,
      level: 1,
      badges: ['first_steps'],
    });
    console.log('Created default user: user@roots.com / user123');
  } else {
    console.log('Sample user already exists.');
  }

  return {
    foodsSeeded: insertedFoods.length,
    quizzesSeeded: insertedQuizzes.length,
  };
}
