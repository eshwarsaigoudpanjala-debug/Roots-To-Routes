import mongoose, { Schema, model, models } from 'mongoose';

const CertificateSchema = new Schema({
  foodName: { type: String, required: true },
  date: { type: Date, default: Date.now },
  score: { type: Number, required: true },
  certificateId: { type: String, required: true }
});

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  points: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  badges: { type: [String], default: [] },
  certificates: { type: [CertificateSchema], default: [] },
  savedFoods: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export const User = models.User || model('User', UserSchema);
