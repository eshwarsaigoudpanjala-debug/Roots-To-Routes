import mongoose, { Schema, model, models } from 'mongoose';

const TimelineStageSchema = new Schema({
  stage: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  tips: { type: String, required: true }
});

const PestDiseaseSchema = new Schema({
  name: { type: String, required: true },
  symptoms: { type: String, required: true },
  prevention: { type: String, required: true }
});

const GrowingConditionsSchema = new Schema({
  temperature: { type: String, required: true },
  rainfall: { type: String, required: true },
  soilType: { type: String, required: true },
  sunlight: { type: String, required: true }
});

const SeasonalInfoSchema = new Schema({
  sowingSeason: { type: String, required: true },
  harvestingSeason: { type: String, required: true },
  climateType: { type: String, required: true }
});

const NutritionSchema = new Schema({
  carbohydrates: { type: Number, required: true }, // g per 100g
  protein: { type: Number, required: true },       // g per 100g
  fat: { type: Number, required: true },           // g per 100g
  fiber: { type: Number, required: true },         // g per 100g
  calories: { type: Number, required: true },      // kcal per 100g
  vitamins: { type: [String], required: true },
  minerals: { type: [String], required: true }
});

const FoodSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  scientificName: { type: String, required: true },
  category: { type: String, required: true }, // e.g. "Fruits", "Vegetables", "Spices", etc.
  origin: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true }, // image url / path
  timeline: { type: [TimelineStageSchema], required: true },
  growingConditions: { type: GrowingConditionsSchema, required: true },
  seasonalInfo: { type: SeasonalInfoSchema, required: true },
  nutrition: { type: NutritionSchema, required: true },
  pestsAndDiseases: { type: [PestDiseaseSchema], required: true },
  funFacts: { type: [String], required: true },
  farmToTable: { type: [String], required: true },
  createdAt: { type: Date, default: Date.now }
});

export const Food = models.Food || model('Food', FoodSchema);
