# Roots to Routes 🌱

**Roots to Routes** is a production-ready, AI-powered educational web application designed to teach children and adults the complete journey of food from seed to plate. Explore biological profiles, interactive growth timelines, nutrition parameters, and regional cropping maps of India, paired with educational games and quiz certification rewards.

---

## 🛠️ Tech Stack
* **Framework**: Next.js 15 (App Router, dynamic page routing)
* **Frontend Library**: React 19 + TypeScript
* **Styling**: Tailwind CSS v4 (Nature-inspired organic green themes)
* **Database**: MongoDB (Mongoose Object Modeling)
* **Authentication**: NextAuth.js (Credentials Provider, custom session profiles)
* **Animations**: Framer Motion (Transitions, sliding indicators, card floats)
* **Data Visualization**: Chart.js + React-Chartjs-2 (Macronutrient ratios, calories)
* **i18n & Localization**: Multilingual Context supporting English, Hindi (हिन्दी), and Telugu (తెలుగు)
* **Accessibility**: Child Mode typography, High Contrast stylesheet variables, and Speech Synthesis (Text-to-Speech)

---

## 💡 Key Features
1. **Modern Landing Page**: Dynamic search bar supporting voice inputs, featured seasonal crop carousels, category selectors, and database telemetry statistics.
2. **Interactive India Crop Map**: Clickable state markers detailing regional produce, soil preferences, and season calendars (Rabi, Kharif, Zaid).
3. **Food Catalogue & Details**: Filterable crop lists linking to detailed pages with 10-stage growing timelines, pests and disease logs, and farm-to-table steps.
4. **Interactive Timeline**: Click growth stages to view instructions and farming tips. Authenticated users earn 10 XP per unlocked stage.
5. **AI Chatbot**: Voice-searchable assistant powered by Gemini API, with a smart local keyword fallback engine when API keys are not provided.
6. **7 Educational Games**:
   * *Food Detective* (riddle solving)
   * *Crop Matching* (scientific name pairs)
   * *Seed-to-Plant Puzzle* (chronological sorting)
   * *Farm Simulator* (irrigation, sun, and manure management)
   * *Nutrition Challenge* (macronutrient basket balancing)
   * *Seasonal Quiz* (sowing crop calendars)
   * *Timeline Race* (speed-based botany MCQ run)
7. **Quiz Portal & printable Certification**: MCQ exams which unlock custom PDF/Print certificates upon scoring 80% or higher.
8. **Admin Control Console**: System statistics board, database seeding triggers, and custom crop submission forms.

---

## 🚀 Getting Started

### 📋 Prerequisites
* [Node.js](https://nodejs.org/) (v20+ recommended)
* [MongoDB](https://www.mongodb.com/try/download/community) (Running locally or a MongoDB Atlas connection string)

### ⚙️ Setup Instructions
1. **Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure Environment Variables**:
   Create a `.env` file at the root directory of your project (copying `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Provide your MongoDB Connection URI:
   ```env
   MONGODB_URI=mongodb://localhost:27017/roots_to_routes
   NEXTAUTH_SECRET=supersecretrootsrouteskey
   NEXTAUTH_URL=http://localhost:3000
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Seed the Database**:
   * Visit the app at `http://localhost:3000`
   * Log in with the Administrator credentials:
     * **Email**: `admin@roots.com`
     * **Password**: `admin123`
   * Go to the **Admin Control Panel** in the top navigation or via `/admin`
   * Click **Seed Database** to automatically populate 22 detailed crops, MCQ quizzes, and test profiles.

---

## 🧑‍🌾 Sandbox Accounts
Two default credentials are automatically populated upon seeding:
* **Administrator**:
  * Email: `admin@roots.com`
  * Password: `admin123`
* **Standard User**:
  * Email: `user@roots.com`
  * Password: `user123`
