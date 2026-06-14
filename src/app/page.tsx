'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ChevronRight,
  Flame,
  HelpCircle,
  Leaf,
  Mic,
  MicOff,
  Search,
  Sprout,
  TrendingUp,
  Trophy,
  Wheat,
} from 'lucide-react';
import { CATEGORY_IMAGES, FALLBACK_REAL_IMAGE } from '@/lib/foodPresentation';

const CATEGORIES = [
  { name: 'Fruits', slug: 'Fruits', desc: 'Mangoes, apples, bananas and orchard crops' },
  { name: 'Vegetables', slug: 'Vegetables', desc: 'Tomatoes, potatoes, carrots and leafy greens' },
  { name: 'Pulses', slug: 'Pulses', desc: 'Chickpeas, lentils and protein-rich legumes' },
  { name: 'Cereals & Grains', slug: 'Cereals & Grains', desc: 'Rice, wheat, corn, millets and staple grains' },
  { name: 'Spices', slug: 'Spices', desc: 'Turmeric, chillies, pepper and aromatic roots' },
  { name: 'Dry Fruits & Nuts', slug: 'Dry Fruits & Nuts', desc: 'Almonds, cashews, coconuts and energy seeds' },
  { name: 'Herbs', slug: 'Herbs', desc: 'Mint, tulsi, coriander and medicinal plants' },
  { name: 'Plantation Crops', slug: 'Plantation Crops', desc: 'Tea, coffee, rubber and commercial crops' },
];

const FEATURED = [
  { name: 'Rice', slug: 'rice', region: 'Alluvial plains', season: 'Kharif' },
  { name: 'Mango', slug: 'mango', region: 'Tropical orchards', season: 'Summer' },
  { name: 'Turmeric', slug: 'turmeric', region: 'Warm loamy beds', season: 'Monsoon' },
  { name: 'Coffee', slug: 'coffee', region: 'Shaded highlands', season: 'Winter harvest' },
];

const FEATURED_IMAGES: Record<string, string> = {
  rice: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=900',
  mango: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=900',
  turmeric: 'https://images.unsplash.com/photo-1588252303782-cb80119cb665?q=80&w=900',
  coffee: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=900',
};

const JOURNEY = [
  { step: '01', label: 'Seed', desc: 'Dormancy, variety and soil preparation', Icon: Sprout, color: '#22c55e' },
  { step: '02', label: 'Grow', desc: 'Water, sunlight and nutrients', Icon: Leaf, color: '#f59e0b' },
  { step: '03', label: 'Harvest', desc: 'Season timing and post-harvest care', Icon: Wheat, color: '#ef4444' },
  { step: '04', label: 'Plate', desc: 'Processing, cooking and nutrition', Icon: BookOpen, color: '#8b5cf6' },
];

const STATS = [
  { value: '50+', label: 'Crops covered', Icon: Leaf, color: '#22c55e' },
  { value: '150+', label: 'Quiz questions', Icon: HelpCircle, color: '#f59e0b' },
  { value: '10k+', label: 'Active learners', Icon: Trophy, color: '#0ea5e9' },
];

export default function LandingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [currentSeason, setCurrentSeason] = useState<'Kharif' | 'Rabi' | 'Zaid'>('Rabi');
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    const month = new Date().getMonth();
    if (month >= 5 && month <= 9) setCurrentSeason('Kharif');
    else if (month >= 10 || month <= 2) setCurrentSeason('Rabi');
    else setCurrentSeason('Zaid');

    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognizer = new SpeechRecognition();
        recognizer.continuous = false;
        recognizer.lang = 'en-US';
        recognizer.interimResults = false;
        recognizer.onstart = () => setIsListening(true);
        recognizer.onend = () => setIsListening(false);
        recognizer.onresult = (event: any) => {
          const text = event.results[0][0].transcript;
          setSearchQuery(text);
          router.push(`/foods?search=${encodeURIComponent(text)}`);
        };
        setRecognition(recognizer);
      }
    }
  }, [router]);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (searchQuery.trim()) router.push(`/foods?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const toggleVoice = () => {
    if (!recognition) {
      alert('Voice search is not supported in this browser.');
      return;
    }
    isListening ? recognition.stop() : recognition.start();
  };

  return (
    <main className="min-h-screen bg-transparent">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/40 via-emerald-950/30 to-emerald-950/70" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/12 px-4 py-2 text-sm font-bold text-lime-200">
              <Sprout className="h-4 w-4" />
              {currentSeason} season is active
            </span>

            <div>
              <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Explore food from <span className="text-lime-300">seed to plate</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-100/85">
                Learn how every crop grows from soil to kitchen with clean visuals, real crop photos, and crop-specific quizzes.
              </p>
            </div>

            <form onSubmit={handleSearch} className="flex max-w-xl items-center overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-lime-300/30">
              <div className="flex flex-1 items-center gap-3 px-4">
                <Search className="h-5 w-5 shrink-0 text-emerald-600" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search crops, spices, fruits..."
                  className="w-full bg-transparent py-4 text-base text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
              <button type="button" onClick={toggleVoice} className={`px-3 py-4 ${isListening ? 'text-rose-500' : 'text-slate-400 hover:text-emerald-600'}`} aria-label="Voice search">
                {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </button>
              <button type="submit" className="bg-emerald-600 px-6 py-4 text-base font-bold text-white transition hover:bg-emerald-700">
                Search
              </button>
            </form>

            <div className="grid grid-cols-2 gap-3">
              {[
                { href: '/foods', label: 'Food Library', sub: '50+ crops', Icon: BookOpen },
                { href: '/quizzes', label: 'Take a Quiz', sub: 'Crop based', Icon: HelpCircle },
              ].map(({ href, label, sub, Icon }) => (
                <Link key={href} href={href} className="group rounded-2xl border border-white/10 bg-black/18 p-4 text-center backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
                  <Icon className="mx-auto h-7 w-7 text-lime-300" />
                  <span className="mt-2 block text-sm font-bold text-white">{label}</span>
                  <span className="text-xs text-emerald-200/80">{sub}</span>
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="rounded-3xl border border-white/10 bg-black/22 p-6 shadow-2xl backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-300">Journey board</p>
                <h2 className="mt-1 text-2xl font-black text-white">Seed to plate in 4 steps</h2>
              </div>
              <div className="rounded-2xl bg-white/12 px-4 py-3 text-center">
                <p className="text-xs text-emerald-200">Total crops</p>
                <p className="text-2xl font-black text-white">50+</p>
              </div>
            </div>

            <div className="space-y-3">
              {JOURNEY.map(({ step, label, desc, Icon, color }, index) => (
                <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + index * 0.08 }} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl shadow-lg" style={{ background: `${color}26`, border: `2px solid ${color}66` }}>
                    <Icon className="h-6 w-6" style={{ color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-black text-white">{label}</span>
                      <span className="text-xs font-bold" style={{ color }}>Step {step}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-emerald-100/75">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/foods" className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-300 py-3.5 text-sm font-black text-emerald-950 transition hover:bg-lime-200">
              Start Exploring <ChevronRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
                <Leaf className="h-3.5 w-3.5" /> Browse by type
              </span>
              <h2 className="text-3xl font-black text-white">What do you want to learn?</h2>
              <p className="mt-1 text-base text-emerald-100/70">Pick any food category to dive straight in.</p>
            </div>
            <Link href="/foods" className="flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700">
              View all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat, index) => (
              <motion.div key={cat.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.04 }}>
                <Link href={`/foods?category=${encodeURIComponent(cat.slug)}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-800/50 bg-emerald-950/70 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:border-emerald-400/60">
                  <div className="relative h-32 overflow-hidden">
                    <img src={CATEGORY_IMAGES[cat.slug] || FALLBACK_REAL_IMAGE} alt={`${cat.name} crops`} onError={(event) => { event.currentTarget.src = FALLBACK_REAL_IMAGE; }} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/20 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col gap-1 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-black text-white">{cat.name}</h3>
                      <ChevronRight className="h-4 w-4 text-emerald-300 transition group-hover:translate-x-1" />
                    </div>
                    <p className="text-sm leading-relaxed text-emerald-100/70">{cat.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-lime-300/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime-200">
                <Flame className="h-3.5 w-3.5" /> Right now
              </span>
              <h2 className="text-3xl font-black text-white">Seasonal Picks</h2>
              <p className="mt-1 text-emerald-100/70">Best crops to explore this {currentSeason} season.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/10 px-4 py-2 text-sm font-bold text-lime-200">
              <Flame className="h-4 w-4" /> {currentSeason} cycle active
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED.map((crop, index) => (
              <motion.div key={crop.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.06 }}>
                <Link href={`/foods/${crop.slug}`} className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/8 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-white/12">
                  <div className="mb-4 h-36 overflow-hidden rounded-2xl border border-white/10 shadow-lg">
                    <img src={FEATURED_IMAGES[crop.slug] || FALLBACK_REAL_IMAGE} alt={`${crop.name} crop`} onError={(event) => { event.currentTarget.src = FALLBACK_REAL_IMAGE; }} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  </div>
                  <h3 className="text-xl font-black text-white">{crop.name}</h3>
                  <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-emerald-100/70">
                    <div className="flex justify-between gap-4"><span>Region</span><span className="font-semibold text-white">{crop.region}</span></div>
                    <div className="flex justify-between gap-4"><span>Season</span><span className="font-semibold text-white">{crop.season}</span></div>
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-1 rounded-xl bg-lime-300/15 py-2 text-xs font-bold text-lime-200">
                    Learn more <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-amber-300/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
              <BookOpen className="h-3.5 w-3.5" /> How it works
            </span>
            <h2 className="text-3xl font-black text-white">Learn in 3 easy steps</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { step: '1', title: 'Pick a food', desc: 'Browse crops, spices, fruits and grains.', Icon: Search, color: '#22c55e' },
              { step: '2', title: 'Read and explore', desc: 'Discover soil, climate, harvest and nutrition.', Icon: BookOpen, color: '#0ea5e9' },
              { step: '3', title: 'Test yourself', desc: 'Take crop-specific quizzes and review explanations.', Icon: Trophy, color: '#f59e0b' },
            ].map(({ step, title, desc, Icon, color }, index) => (
              <motion.div key={step} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.08 }} className="relative rounded-2xl border border-white/10 bg-white/8 p-8 shadow-md backdrop-blur">
                <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl shadow-md" style={{ background: `${color}22` }}>
                  <Icon className="h-8 w-8" style={{ color }} />
                </div>
                <div className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-xl text-lg font-black text-white shadow" style={{ background: color }}>{step}</div>
                <h3 className="mb-2 text-xl font-black text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-emerald-100/70">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-black/20 p-8 backdrop-blur">
          <div className="mb-8 text-center">
            <h2 className="flex items-center justify-center gap-2 text-2xl font-black text-white">
              <TrendingUp className="h-6 w-6 text-lime-300" /> Platform at a glance
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map(({ value, label, Icon, color }, index) => (
              <motion.div key={label} initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.05 }} className="flex flex-col items-center gap-2 rounded-2xl border bg-white/8 py-8 backdrop-blur" style={{ borderColor: `${color}55` }}>
                <Icon className="h-8 w-8" style={{ color }} />
                <span className="text-4xl font-black text-white">{value}</span>
                <span className="text-sm font-semibold text-emerald-100/70">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-emerald-600 to-lime-500 p-10 text-center shadow-2xl">
          <Wheat className="mx-auto mb-4 h-12 w-12 text-white" />
          <h2 className="text-3xl font-black text-white">Ready to grow your knowledge?</h2>
          <p className="mt-3 text-emerald-50">Join learners exploring the world of food from farm to plate.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/foods" className="rounded-2xl bg-white px-7 py-3.5 text-base font-black text-emerald-700 shadow-lg transition hover:bg-emerald-50">
              Browse crops
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}





