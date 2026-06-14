import mongoose, { Schema, model, models } from 'mongoose';

const QuestionSchema = new Schema({
  questionText: { type: String, required: true },
  options: { type: [String], required: true },
  correctAnswer: { type: Number, required: true }, // index of correct option (0-3)
  explanation: { type: String, required: true }
});

const QuizSchema = new Schema({
  title: { type: String, required: true },
  foodSlug: { type: String, required: true, index: true }, // slug or 'general'
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
  questions: { type: [QuestionSchema], required: true },
  pointsAwarded: { type: Number, default: 50 },
  createdAt: { type: Date, default: Date.now }
});

export const Quiz = models.Quiz || model('Quiz', QuizSchema);
