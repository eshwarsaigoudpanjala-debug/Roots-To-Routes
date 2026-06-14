import { NextResponse } from 'next/server';
import { rawFoods } from '@/lib/seedData';

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Invalid prompt' }, { status: 400 });
    }

    const geminiApiKey = process.env.GEMINI_API_KEY;

    if (geminiApiKey) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are the Roots to Routes AI Assistant — a friendly, knowledgeable guide built into the Roots to Routes web application. You help users with two things:

1. **Agricultural knowledge**: crops, farming, nutrition, seasons, pests, seed-to-plate journeys, Indian agriculture.
2. **App navigation**: You know every page of the Roots to Routes app:
   - Home (/) — landing page with search and crop categories
   - Food Library (/foods) — browse 50+ crops by category
   - Quizzes (/quizzes) — crop-specific quizzes and certificates
   - Crop Map (/crop-map) — interactive India agriculture map
   - AI Assistant (/ai-assistant) — full-screen AI chat page
   - Profile (/profile) — user progress, points, badges
   - Games (/games) — educational farming games
   - Root to Routes – Kidzzz (https://root-to-routes-kids.vercel.app/) — external kids version
   - Indian Agriculture Atlas (https://india-harvest-hues.lovable.app/) — external atlas

If a user asks about navigation or "where to go", mention the relevant page name clearly.

Keep answers structured, encouraging, and easy to understand. Under 250 words. Use markdown with bold and bullet points.

User Question: ${prompt}`
                  }
                ]
              }
            ]
          })
        });

        if (response.ok) {
          const data = await response.json();
          const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (textResponse) {
            return NextResponse.json({ text: textResponse });
          }
        }
      } catch (err) {
        console.error('Gemini API request failed, falling back to local engine:', err);
      }
    }

    // Smart Local Fallback
    const query = prompt.toLowerCase();
    
    // Find matching crop in our dataset
    const matchedCrop = rawFoods.find(
      (f) => query.includes(f.name.toLowerCase()) || query.includes(f.slug)
    );

    if (matchedCrop) {
      if (query.includes('nutrition') || query.includes('calories') || query.includes('vitamin') || query.includes('mineral')) {
        return NextResponse.json({
          text: `Here is the nutrition breakdown for **${matchedCrop.name}** (${matchedCrop.scientificName}):\n\n` +
            `* **Calories**: ${matchedCrop.nutrition.calories} kcal per 100g\n` +
            `* **Carbohydrates**: ${matchedCrop.nutrition.carbohydrates}g\n` +
            `* **Protein**: ${matchedCrop.nutrition.protein}g\n` +
            `* **Fat**: ${matchedCrop.nutrition.fat}g\n` +
            `* **Dietary Fiber**: ${matchedCrop.nutrition.fiber}g\n\n` +
            `**Key Vitamins**: ${matchedCrop.nutrition.vitamins.join(', ')}\n` +
            `**Key Minerals**: ${matchedCrop.nutrition.minerals.join(', ')}\n\n` +
            ` *Fun Fact:* ${matchedCrop.funFacts[0]}`
        });
      }

      if (query.includes('grow') || query.includes('condition') || query.includes('soil') || query.includes('temperature') || query.includes('water') || query.includes('rainfall')) {
        return NextResponse.json({
          text: `To grow healthy **${matchedCrop.name}**, you need the following conditions:\n\n` +
            `* **Ideal Temperature**: ${matchedCrop.growingConditions.temperature}\n` +
            `* **Water / Rainfall**: ${matchedCrop.growingConditions.rainfall}\n` +
            `* **Soil Preference**: ${matchedCrop.growingConditions.soilType}\n` +
            `* **Sunlight Needed**: ${matchedCrop.growingConditions.sunlight}\n\n` +
            ` **Sowing Season**: ${matchedCrop.seasonalInfo.sowingSeason}\n` +
            ` **Harvest Season**: ${matchedCrop.seasonalInfo.harvestingSeason}\n\n` +
            `Try growing this in your farm simulator!`
        });
      }

      if (query.includes('pest') || query.includes('disease') || query.includes('bug') || query.includes('rot') || query.includes('blight')) {
        const pestStr = matchedCrop.pestsAndDiseases
          .map((p) => `* **${p.name}**:\n  - *Symptoms:* ${p.symptoms}\n  - *Prevention:* ${p.prevention}`)
          .join('\n');
        return NextResponse.json({
          text: `Common pests and diseases affecting **${matchedCrop.name}** and how to manage them:\n\n${pestStr}`
        });
      }

      if (query.includes('fact') || query.includes('trivia') || query.includes('story')) {
        const factsStr = matchedCrop.funFacts.map((f) => `* ${f}`).join('\n');
        return NextResponse.json({
          text: `Here are some amazing fun facts about **${matchedCrop.name}**:\n\n${factsStr}`
        });
      }

      if (query.includes('farm to table') || query.includes('journey') || query.includes('process') || query.includes('plate') || query.includes('harvest')) {
        const stepStr = matchedCrop.farmToTable.map((step, idx) => `${idx + 1}. ${step}`).join('\n');
        return NextResponse.json({
          text: `Here is the farm-to-table journey of **${matchedCrop.name}**:\n\n${stepStr}\n\nIsn't it amazing how much effort goes into getting food to our platesc`
        });
      }

      // Default crop answer
      return NextResponse.json({
        text: `**${matchedCrop.name}** (${matchedCrop.scientificName}) is a member of the **${matchedCrop.category}** family originating from ${matchedCrop.origin}.\n\n` +
          `* ${matchedCrop.description}\n\n` +
          `Would you like to know about its **growing conditions**, **nutrition**, **pests & diseases**, **farm-to-table journey**, or **fun facts**c Just ask!`
      });
    }

    // Generic fallbacks for keyword searches
    if (query.includes('season') || query.includes('month') || query.includes('rabi') || query.includes('kharif')) {
      return NextResponse.json({
        text: `In India, farming is divided into three primary seasons:\n\n` +
          `1. **Kharif (Monsoon Season)**: June to October. Crops like Rice, Maize, and Groundnut are sown. They need warm weather and plenty of water.\n` +
          `2. **Rabi (Winter Season)**: October to March. Crops like Wheat, Chickpeas, and Carrots are grown in cool, dry conditions.\n` +
          `3. **Zaid (Summer Season)**: March to June. Short crops like melons, cucumber, and green gram are grown during hot summer months.\n\n` +
          `Which crop season would you like to explore nextc`
      });
    }

    if (query.includes('category') || query.includes('type') || query.includes('group')) {
      return NextResponse.json({
        text: `Roots to Routes teaches you about 8 main food categories:\n\n` +
          `* **Cereals & Grains** (Rice, Wheat, Maize)\n` +
          `* **Fruits** (Mango, Banana, Apple)\n` +
          `* **Vegetables** (Tomato, Potato, Onion, Carrot)\n` +
          `* **Pulses** (Chickpea, Green Gram)\n` +
          `* **Spices** (Turmeric, Chilli, Black Pepper)\n` +
          `* **Dry Fruits & Nuts** (Almond, Cashew, Groundnut)\n` +
          `* **Plantation Crops** (Tea, Coffee, Coconut)\n` +
          `* **Herbs** (Mint)\n\n` +
          `Which category interest you the mostc`
      });
    }

    // Fallback response when no keywords match
    return NextResponse.json({
      text: `Hello! I am the Roots to Routes AI Assistant.\n\n` +
        `I can answer questions about crops (e.g. **Rice**, **Mango**, **Turmeric**, **Almonds**), their growing seasons, farming practices, nutrition values, or pests.\n\n` +
        `Try asking me something like:\n` +
        `* *\"How do I grow tomatoesc\"*\n` +
        `* *\"What are the nutrition benefits of almondsc\"*\n` +
        `* *\"Tell me some fun facts about coconuts!\"*\n` +
        `* *\"What are Rabi and Kharif cropsc\"*`
    });
  } catch (error: any) {
    console.error('AI chat error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

