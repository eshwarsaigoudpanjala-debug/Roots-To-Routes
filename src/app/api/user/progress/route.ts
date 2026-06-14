import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { User } from '@/models/User';
import { Progress } from '@/models/Progress';
import { getServerSession } from 'next-auth';

// Define NextAuth option signature or simple helper
const authOptions = {
  secret: process.env.NEXTAUTH_SECRET || "supersecretrootsrouteskey"
};

export async function GET(req: Request) {
  try {
    const session = await getServerSession();
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    let progress = await Progress.findOne({ userId: user._id });
    if (!progress) {
      progress = await Progress.create({ userId: user._id });
    }

    return NextResponse.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        points: user.points,
        level: user.level,
        badges: user.badges,
        certificates: user.certificates,
        savedFoods: user.savedFoods
      },
      progress: {
        timelineProgress: progress.timelineProgress,
        completedFoods: progress.completedFoods,
        quizAttempts: progress.quizAttempts,
        gameStats: progress.gameStats
      }
    });
  } catch (error: any) {
    console.error('Progress GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession();
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { 
      pointsToAdd, 
      action, // 'quiz', 'game', 'timeline', 'save-food'
      foodSlug,
      quizId,
      score,
      maxScore,
      gameId,
      highScore,
      timelineStageIndex
    } = body;

    await dbConnect();
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    let progress = await Progress.findOne({ userId: user._id });
    if (!progress) {
      progress = await Progress.create({ userId: user._id });
    }

    // Update Points & Levels
    if (pointsToAdd) {
      user.points += pointsToAdd;
      // Level up formula: level * 200 points
      const nextLevelThreshold = user.level * 200;
      if (user.points >= nextLevelThreshold) {
        user.level += 1;
        // Unlock level-up badge
        const levelBadge = `level_${user.level}`;
        if (!user.badges.includes(levelBadge)) {
          user.badges.push(levelBadge);
        }
      }
    }

    // Save action details
    if (action === 'save-food' && foodSlug) {
      if (!user.savedFoods.includes(foodSlug)) {
        user.savedFoods.push(foodSlug);
      } else {
        // Toggle off if already saved
        user.savedFoods = user.savedFoods.filter((s: string) => s !== foodSlug);
      }
    }

    if (action === 'timeline' && foodSlug && typeof timelineStageIndex === 'number') {
      const currentStage = progress.timelineProgress.get(foodSlug) || 0;
      if (timelineStageIndex > currentStage) {
        progress.timelineProgress.set(foodSlug, timelineStageIndex);
      }
      
      // If reached stage 9 (harvesting), mark food as completed
      if (timelineStageIndex === 9 && !progress.completedFoods.includes(foodSlug)) {
        progress.completedFoods.push(foodSlug);
        
        // Unlock crop-specific badge
        const cropBadge = `${foodSlug}_expert`;
        if (!user.badges.includes(cropBadge)) {
          user.badges.push(cropBadge);
        }
      }
    }

    if (action === 'quiz' && quizId && foodSlug && typeof score === 'number' && typeof maxScore === 'number') {
      const passed = score / maxScore >= 0.8;
      progress.quizAttempts.push({
        quizId,
        foodSlug,
        score,
        maxScore,
        passed,
        date: new Date()
      });

      // Unlock quiz expert badge
      if (!user.badges.includes('quiz_wizard')) {
        user.badges.push('quiz_wizard');
      }

      // Unlock certificate if passed (80% score)
      if (passed) {
        const hasCertificate = user.certificates.some((c: any) => c.foodName.toLowerCase() === foodSlug.toLowerCase());
        if (!hasCertificate) {
          user.certificates.push({
            foodName: foodSlug.charAt(0).toUpperCase() + foodSlug.slice(1),
            date: new Date(),
            score: Math.round((score / maxScore) * 100),
            certificateId: `CERT-${foodSlug.toUpperCase()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
          });
        }
      }
    }

    if (action === 'game' && gameId && typeof highScore === 'number') {
      const existingStatIndex = progress.gameStats.findIndex((g: any) => g.gameId === gameId);
      if (existingStatIndex > -1) {
        const stat = progress.gameStats[existingStatIndex];
        stat.gamesPlayed += 1;
        if (highScore > stat.highScore) {
          stat.highScore = highScore;
        }
        stat.lastPlayed = new Date();
      } else {
        progress.gameStats.push({
          gameId,
          highScore,
          gamesPlayed: 1,
          lastPlayed: new Date()
        });
      }

      if (!user.badges.includes('gamer')) {
        user.badges.push('gamer');
      }
    }

    progress.updatedAt = new Date();
    await user.save();
    await progress.save();

    return NextResponse.json({
      success: true,
      user: {
        points: user.points,
        level: user.level,
        badges: user.badges,
        certificates: user.certificates,
        savedFoods: user.savedFoods
      },
      progress: {
        timelineProgress: progress.timelineProgress,
        completedFoods: progress.completedFoods,
        quizAttempts: progress.quizAttempts,
        gameStats: progress.gameStats
      }
    });
  } catch (error: any) {
    console.error('Progress POST error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
