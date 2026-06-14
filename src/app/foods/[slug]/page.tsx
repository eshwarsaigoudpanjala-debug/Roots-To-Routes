'use client';

import React, { useState, useEffect, use } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppAuth } from '@/context/AuthProvider';
import { generateTimeline } from '@/lib/seedData';
import { useTranslation } from '@/context/LanguageContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  MapPin, 
  Thermometer, 
  Droplets, 
  Calendar, 
  Bookmark, 
  Award, 
  Play, 
  Volume2, 
  VolumeX, 
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  Truck,
  CheckCircle,
  Lock,
  ChevronRight,
  Sprout
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Import NutritionChart dynamically to avoid SSR canvas errors
const NutritionChart = dynamic(() => import('@/components/NutritionChart'), { ssr: false });

export default function FoodDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const { user } = useAppAuth();
  const { t } = useTranslation();
  const { childMode, speak, stopSpeaking, isReading } = useAccessibility();

  const [food, setFood] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Game/Timeline Progression State
  const [activeTimelineStage, setActiveTimelineStage] = useState(0);
  const [unlockedStages, setUnlockedStages] = useState<number[]>([0]); // Always start with Stage 0 unlocked
  const [isSaved, setIsSaved] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Fetch food details
        const res = await fetch(`/api/foods/${slug}`);
        if (!res.ok) {
          throw new Error('Crop details not found');
        }
        const data = await res.json();
        setFood(data);

      } catch (err: any) {
        setError(err.message || 'Error loading data');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug]);

  const toggleSaveFood = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsSaved(!isSaved);
    confetti({ particleCount: 30, spread: 40 });
  };

  const handleUnlockNextStage = async (stageIndex: number) => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (unlockedStages.includes(stageIndex)) return;

    setSavingProgress(true);
    try {
      setUnlockedStages([...unlockedStages, stageIndex]);
      setActiveTimelineStage(stageIndex);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });

      if (stageIndex === 9) {
        confetti({ particleCount: 150, spread: 80 });
        alert(`Congratulations! You have finished the complete growing timeline of ${food.name} and unlocked the "${food.name} Expert" badge!`);
      }
    } catch (err) {
      console.error('Failed to unlock timeline progress:', err);
    } finally {
      setSavingProgress(false);
    }
  };

  const handleReadAloud = () => {
    if (isReading) {
      stopSpeaking();
    } else {
      const text = `${food.name}, scientific name ${food.scientificName}, is categorized as ${food.category}. Originating from ${food.origin}. ${food.description}`;
      speak(text);
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (error || !food) {
    return (
      <div className="flex-grow flex flex-col justify-center items-center py-20 px-4 space-y-4">
        <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 p-6 rounded-3xl text-center max-w-md space-y-3">
          <AlertTriangle className="h-10 w-10 text-rose-500 mx-auto" />
          <p className="font-bold">Oops! Something went wrong</p>
          <p className="text-sm">{error || 'Crop details not found.'}</p>
        </div>
        <Link href="/foods" className="text-emerald-700 font-bold hover:underline">
          &larr; Back to Catalog
        </Link>
      </div>
    );
  }

  const timeline = Array.isArray(food.timeline) && food.timeline.length > 0 ? food.timeline
    : generateTimeline(food.name, food.category, food.slug);
  const safeStage = Math.min(activeTimelineStage, timeline.length - 1);

  return (
    <div className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Navigation Header */}
      <div className="flex items-center justify-between border-b border-emerald-100 dark:border-emerald-900/40 pb-4">
        <Link 
          href="/foods" 
          className="flex items-center space-x-1 font-semibold text-emerald-800 dark:text-emerald-300 hover:text-emerald-600"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('backToCatalog')}</span>
        </Link>

        <div className="flex items-center space-x-2">
          {/* TTS Toggle */}
          <button
            onClick={handleReadAloud}
            className={`p-2.5 rounded-xl border flex items-center space-x-1 text-sm font-bold transition-all ${
              isReading ? 'bg-rose-500 border-transparent text-white' 
                : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100'
            }`}
          >
            {isReading ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{isReading ? t('stopReading') : t('readAloud')}</span>
          </button>

          {/* Bookmark Toggle */}
          <button
            onClick={toggleSaveFood}
            className={`p-2.5 rounded-xl border transition-colors ${
              isSaved ? 'bg-amber-500 border-transparent text-white' 
                : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100'
            }`}
            title="Save to My Farm"
          >
            <Bookmark className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Overview Block */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white dark:bg-emerald-950/20 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm">
        {/* Left: Image */}
        <div className="lg:col-span-5 relative h-72 lg:h-full rounded-2xl overflow-hidden shadow-md">
          <img
            src={food.image}
            alt={food.name}
            onError={(event) => { event.currentTarget.src = food.fallbackImage || '/app-background.png'; }}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-emerald-600/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-sm">
            {food.category}
          </div>
        </div>

        {/* Right: Biological Stats & Descriptions */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl font-black text-emerald-950 dark:text-white leading-tight">
                {food.name}
              </h1>
              <p className="text-lg italic font-semibold text-emerald-600 dark:text-green-400">
                {food.scientificName}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
              <span className="flex items-center space-x-1 bg-slate-50 dark:bg-emerald-900/10 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-emerald-900/20">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                <span>Origin: {food.origin}</span>
              </span>
            </div>

            <p className={`text-slate-600 dark:text-slate-300 leading-relaxed ${childMode ? 'text-lg font-medium' : 'text-sm'}`}>
              {food.description}
            </p>
          </div>

          {/* Quick Climate Parameters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-emerald-50/50 dark:bg-emerald-900/10 p-4 rounded-2xl border border-emerald-100/60 dark:border-emerald-900/30 text-xs font-bold">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-slate-400 block font-medium uppercase tracking-wider">Temperature</span>
              <span className="text-emerald-800 dark:text-emerald-300 text-sm flex items-center justify-center sm:justify-start">
                <Thermometer className="h-4 w-4 mr-1 text-rose-500" />
                {food.growingConditions.temperature}
              </span>
            </div>
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-slate-400 block font-medium uppercase tracking-wider">Rainfall</span>
              <span className="text-emerald-800 dark:text-emerald-300 text-sm flex items-center justify-center sm:justify-start">
                <Droplets className="h-4 w-4 mr-1 text-blue-500" />
                {food.growingConditions.rainfall}
              </span>
            </div>
            <div className="space-y-1 text-center sm:text-left col-span-2">
              <span className="text-slate-400 block font-medium uppercase tracking-wider">Sowing Season</span>
              <span className="text-emerald-800 dark:text-emerald-300 text-sm flex items-center justify-center sm:justify-start">
                <Calendar className="h-4 w-4 mr-1 text-amber-500" />
                {food.seasonalInfo.sowingSeason}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Seed-to-Plant Interactive Timeline */}
      <section className="bg-white dark:bg-emerald-950/20 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 dark:text-white flex items-center justify-center space-x-2">
            <Sprout className="h-6 w-6 text-emerald-600 animate-pulse" />
            <span>{t('timeline')}</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click each stage to learn how seeds grow. Click &quot;Unlock Next Stage&quot; to earn XP points!
          </p>
        </div>

        {/* 10-Stage Progression Bar */}
        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-emerald-50 dark:border-emerald-900/40 pb-6 overflow-x-auto">
          {timeline.map((item: any, idx: number) => {
            const isUnlocked = unlockedStages.includes(idx);
            const isActive = activeTimelineStage === idx;
            const isFinished = isUnlocked && unlockedStages.includes(idx + 1);

            return (
              <button
                key={item.stage}
                onClick={() => {
                  if (isUnlocked) {
                    setActiveTimelineStage(idx);
                  }
                }}
                disabled={!isUnlocked}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isActive ? 'bg-emerald-600 border-transparent text-white shadow-sm'
                    : isUnlocked ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100'
                      : 'bg-slate-100 dark:bg-emerald-950/40 border-slate-200 dark:border-emerald-900/20 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[10px]">
                  {idx + 1}
                </span>
                <span>{item.stage}</span>
                {!isUnlocked && <Lock className="h-3 w-3 text-slate-400 ml-1" />}
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detail Display */}
        <div className="bg-emerald-50/30 dark:bg-emerald-900/10 p-6 rounded-2xl border border-emerald-100/60 dark:border-emerald-900/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTimelineStage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-8 space-y-4">
                <div className="space-y-1">
                  <span className="text-2xs font-extrabold text-emerald-600 uppercase tracking-widest block">
                    Stage {safeStage + 1}: {timeline[safeStage].stage}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-emerald-950 dark:text-white">
                    {timeline[safeStage].title}
                  </h3>
                </div>

                <div className="flex space-x-4 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span>Duration: <strong className="text-emerald-700 dark:text-green-400">{timeline[safeStage].duration}</strong></span>
                </div>

                <p className={`text-slate-600 dark:text-slate-300 leading-relaxed ${childMode ? 'text-lg' : 'text-sm'}`}>
                  {timeline[safeStage].description}
                </p>

                {/* Farming Tips */}
                <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/50 p-4 rounded-xl flex items-start space-x-3">
                  <Lightbulb className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                    <strong className="block font-bold mb-0.5">Farming Tip:</strong>
                    {timeline[safeStage].tips}
                  </div>
                </div>
              </div>

              {/* Right: Unlock Button widget */}
              <div className="md:col-span-4 flex flex-col items-center justify-center space-y-3 bg-white dark:bg-emerald-950/40 p-6 rounded-2xl border border-emerald-50 dark:border-emerald-800">
                <Award className="h-10 w-10 text-amber-600 animate-bounce" />
                <span className="text-xs font-semibold text-slate-500 text-center">Reward for unlocking:</span>
                <span className="text-2xl font-black text-emerald-800 dark:text-emerald-300">+10 XP</span>
                
                {unlockedStages.includes(activeTimelineStage + 1) || activeTimelineStage === 9 ? (
                  <div className="flex items-center space-x-1 text-emerald-600 font-bold text-xs">
                    <CheckCircle className="h-4 w-4" />
                    <span>Unlocked & Completed</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleUnlockNextStage(activeTimelineStage + 1)}
                    disabled={savingProgress}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors disabled:bg-emerald-400 flex items-center justify-center space-x-1.5 shadow-sm"
                  >
                    <span>{savingProgress ? 'Saving...' : 'Unlock Next Stage'}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Two Columns: Growing Conditions vs Nutrition Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Growing conditions + Pests */}
        <div className="lg:col-span-6 space-y-8">
          {/* Detailed Growing conditions */}
          <section className="bg-white dark:bg-emerald-950/20 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-6">
            <h3 className="font-extrabold text-xl text-emerald-950 dark:text-white flex items-center space-x-2 border-b border-emerald-50 dark:border-emerald-900/40 pb-3">
              <Thermometer className="h-5 w-5 text-emerald-600" />
              <span>{t('growingConditions')}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
              <div className="bg-emerald-50/20 dark:bg-emerald-900/5 p-4 rounded-xl border border-emerald-50 dark:border-emerald-900/20">
                <span className="text-slate-400 block font-bold mb-1 uppercase tracking-wider">Soil Structure</span>
                <p className="text-emerald-900 dark:text-emerald-300 font-semibold">{food.growingConditions.soilType}</p>
              </div>
              <div className="bg-emerald-50/20 dark:bg-emerald-900/5 p-4 rounded-xl border border-emerald-50 dark:border-emerald-900/20">
                <span className="text-slate-400 block font-bold mb-1 uppercase tracking-wider">Sunlight Requirement</span>
                <p className="text-emerald-900 dark:text-emerald-300 font-semibold">{food.growingConditions.sunlight}</p>
              </div>
              <div className="bg-emerald-50/20 dark:bg-emerald-900/5 p-4 rounded-xl border border-emerald-50 dark:border-emerald-900/20">
                <span className="text-slate-400 block font-bold mb-1 uppercase tracking-wider">Sowing season calendar</span>
                <p className="text-emerald-900 dark:text-emerald-300 font-semibold">{food.seasonalInfo.sowingSeason}</p>
              </div>
              <div className="bg-emerald-50/20 dark:bg-emerald-900/5 p-4 rounded-xl border border-emerald-50 dark:border-emerald-900/20">
                <span className="text-slate-400 block font-bold mb-1 uppercase tracking-wider">Harvesting signals</span>
                <p className="text-emerald-900 dark:text-emerald-300 font-semibold">{food.seasonalInfo.harvestingSeason}</p>
              </div>
            </div>
          </section>

          {/* Pests & Diseases */}
          <section className="bg-white dark:bg-emerald-950/20 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4">
            <h3 className="font-extrabold text-xl text-emerald-950 dark:text-white flex items-center space-x-2 border-b border-emerald-50 dark:border-emerald-900/40 pb-3">
              <AlertTriangle className="h-5 w-5 text-rose-500 animate-pulse" />
              <span>{t('pests')}</span>
            </h3>

            <div className="space-y-4">
              {food.pestsAndDiseases.map((pest: any) => (
                <div key={pest.name} className="border-l-4 border-rose-500 pl-4 space-y-1 text-xs">
                  <h4 className="font-bold text-emerald-900 dark:text-white text-sm">{pest.name}</h4>
                  <p className="text-slate-600 dark:text-slate-300">
                    <strong className="text-rose-600 font-bold">Symptoms: </strong>
                    {pest.symptoms}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    <strong className="text-emerald-600 dark:text-green-400 font-bold">Control: </strong>
                    {pest.prevention}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Nutrition Dashboard (ChartJS) */}
        <div className="lg:col-span-6 space-y-8">
          <section className="bg-white dark:bg-emerald-950/20 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-6">
            <h3 className="font-extrabold text-xl text-emerald-950 dark:text-white flex items-center space-x-2 border-b border-emerald-50 dark:border-emerald-900/40 pb-3">
              <Award className="h-5 w-5 text-amber-500" />
              <span>{t('nutrition')}</span>
            </h3>

            {/* Render Client Chart */}
            <NutritionChart nutrition={food.nutrition} name={food.name} />

            <div className="grid grid-cols-2 gap-4 text-xs font-bold mt-4 pt-4 border-t border-emerald-50 dark:border-emerald-900/40">
              <div className="space-y-1">
                <span className="text-slate-400 block font-semibold">Rich in Vitamins</span>
                <p className="text-emerald-800 dark:text-emerald-300">{food.nutrition.vitamins.join(', ')}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 block font-semibold">Rich in Minerals</span>
                <p className="text-emerald-800 dark:text-emerald-300">{food.nutrition.minerals.join(', ')}</p>
              </div>
            </div>
          </section>

          {/* Fun facts list */}
          <section className="bg-white dark:bg-emerald-950/20 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-4">
            <h3 className="font-extrabold text-xl text-emerald-950 dark:text-white flex items-center space-x-2 border-b border-emerald-50 dark:border-emerald-900/40 pb-3">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              <span>{t('funFacts')}</span>
            </h3>

            <ul className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {food.funFacts.map((fact: string, idx: number) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-base mt-0.5"></span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Farm to table step block */}
      <section className="bg-white dark:bg-emerald-950/20 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-6">
        <h3 className="font-extrabold text-xl text-emerald-950 dark:text-white flex items-center space-x-2 border-b border-emerald-50 dark:border-emerald-900/40 pb-3 justify-center">
          <Truck className="h-6 w-6 text-emerald-600" />
          <span>{t('farmToTable')} Journey</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 text-center">
          {food.farmToTable.map((step: string, idx: number) => (
            <div 
              key={idx} 
              className="bg-emerald-50/30 dark:bg-emerald-900/5 p-4 rounded-2xl border border-emerald-50 dark:border-emerald-800 flex flex-col justify-between space-y-3"
            >
              <span className="text-3xl mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white font-black text-sm shadow-md">
                {idx + 1}
              </span>
              <p className="text-2xs text-slate-600 dark:text-slate-300 font-semibold leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer link to Quiz */}
      <section className="text-center bg-gradient-to-r from-emerald-600 to-green-600 p-8 rounded-3xl text-white shadow-lg space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold">Ready to test your knowledge about {food.name}?</h3>
        <p className="text-sm text-emerald-100 max-w-md mx-auto">
          Pass the crop quiz to earn badges, certificate records, and 100 XP points!
        </p>
        <Link 
          href={`/quizzes?food=${food.slug}`}
          className="inline-flex items-center space-x-2 bg-amber-500 hover:bg-amber-600 text-white font-black px-8 py-3.5 rounded-2xl shadow-md transition-all border border-amber-400"
        >
          <HelpCircle className="h-5 w-5 animate-pulse" />
          <span>Take Crop Quiz</span>
        </Link>
      </section>
    </div>
  );
}



