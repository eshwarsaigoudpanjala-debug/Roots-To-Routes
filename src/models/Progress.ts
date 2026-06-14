import mongoose, { Schema, model, models } from 'mongoose';

const QuizAttemptSchema = new Schema({
  quizId: { type: String, required: true },
  foodSlug: { type: String, required: true },
  score: { type: Number, required: true },
  maxScore: { type: Number, required: true },
  passed: { type: Boolean, default: false },
  date: { type: Date, default: Date.now }
});

const GameStatsSchema = new Schema({
  gameId: { type: String, required: true }, // e.g. 'food-detective', 'crop-matching', etc.
  highScore: { type: Number, default: 0 },
  gamesPlayed: { type: Number, default: 0 },
  lastPlayed: { type: Date, default: Date.now }
});

const ProgressSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  timelineProgress: {
    type: Map,
    of: Number, // key: foodSlug, value: last unlocked timeline stage index (0-9)
    default: {}
  },
  completedFoods: { type: [String], default: [] }, // array of food slugs
  quizAttempts: { type: [QuizAttemptSchema], default: [] },
  gameStats: { type: [GameStatsSchema], default: [] },
  updatedAt: { type: Date, default: Date.now }
});

export const Progress = models.Progress || model('Progress', ProgressSchema);
