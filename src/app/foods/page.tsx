'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslation } from '@/context/LanguageContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { motion } from 'framer-motion';
import { Search, MapPin, Sparkles, BookOpen, AlertCircle, HelpCircle } from 'lucide-react';

const CATEGORIES = [
  { name: 'All', slug: '' },
  { name: 'Fruits', slug: 'Fruits' },
  { name: 'Vegetables', slug: 'Vegetables' },
  { name: 'Pulses', slug: 'Pulses' },
  { name: 'Cereals & Grains', slug: 'Cereals & Grains' },
  { name: 'Spices', slug: 'Spices' },
  { name: 'Dry Fruits & Nuts', slug: 'Dry Fruits & Nuts' },
  { name: 'Herbs', slug: 'Herbs' },
  { name: 'Plantation Crops', slug: 'Plantation Crops' },
];

export default function FoodsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm font-bold text-emerald-700">Loading crops...</div>}>
      <FoodsPageContent />
    </Suspense>
  );
}

function FoodsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { t } = useTranslation();
  const { childMode } = useAccessibility();

  const [foods, setFoods] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Read initial filter from URL params
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchText, setSearchText] = useState(searchParam);

  // Sync state if URL changes
  useEffect(() => {
    setSelectedCategory(categoryParam);
    setSearchText(searchParam);
  }, [categoryParam, searchParam]);

  // Fetch foods matching selected filters
  useEffect(() => {
    async function fetchFoods() {
      setLoading(true);
      setError('');
      try {
        const url = new URL('/api/foods', window.location.origin);
        if (selectedCategory) {
          url.searchParams.append('category', selectedCategory);
        }
        if (searchText) {
          url.searchParams.append('search', searchText);
        }

        const res = await fetch(url.toString());
        if (!res.ok) {
          throw new Error('Failed to fetch crops');
        }
        const data = await res.json();
        setFoods(data);
      } catch (err: any) {
        setError(err.message || 'Error fetching crops data.');
      } finally {
        setLoading(false);
      }
    }

    fetchFoods();
  }, [selectedCategory, searchText]);

  const updateFiltersInUrl = (category: string, search: string) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (search) params.set('search', search);
    router.replace(`/foods?${params.toString()}`);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    updateFiltersInUrl(category, searchText);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setSearchText(text);
    // Debounce or update on typing is fine
    updateFiltersInUrl(selectedCategory, text);
  };

  return (
    <div className="flex-grow py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 shadow-sm">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            {childMode ? ' Pick a Food to Study! ' : 'Agricultural Crop Catalog'}
          </h1>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl">
          Explore biological profiles, seed timelines, nutrition stats, and growing parameters of global crops.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-center rounded-2xl border border-slate-100 bg-white p-3 shadow-sm dark:border-emerald-900/60 dark:bg-emerald-950/30">
        {/* Search */}
        <div className="relative w-full md:max-w-sm flex items-center">
          <Search className="absolute left-3.5 h-4 w-4 text-emerald-600" />
          <input
            type="text"
            value={searchText}
            onChange={handleSearchChange}
            placeholder={t('searchPlaceholder')}
            className="pl-10 w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-white dark:placeholder-emerald-600"
          />
        </div>

        {/* Categories Scroller */}
        <div className="flex overflow-x-auto w-full py-0.5 gap-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategorySelect(cat.slug)}
              className={`px-3.5 py-2 rounded-xl font-semibold text-xs whitespace-nowrap transition-all border ${
                selectedCategory === cat.slug ? 'bg-emerald-600 border-transparent text-white shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-300'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-emerald-600" />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center dark:border-rose-900 dark:bg-rose-950/20">
          <AlertCircle className="h-8 w-8 text-rose-500" />
          <p className="font-bold text-rose-800 dark:text-rose-200">Error loading crops</p>
          <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>
        </div>
      ) : foods.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-12 text-center dark:border-emerald-800 dark:bg-emerald-950/20">
          <p className="text-slate-500">No crops matched your filters.</p>
          <button
            onClick={() => { setSelectedCategory(''); setSearchText(''); updateFiltersInUrl('', ''); }}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 shadow-sm"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {foods.map((food, idx) => (
            <motion.div
              key={food.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              role="link"
              tabIndex={0}
              onClick={() => router.push(`/foods/${food.slug}`)}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") router.push(`/foods/${food.slug}`); }}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all dark:border-emerald-900/50 dark:bg-emerald-950/30 flex flex-col"
            >
              <div className="flex flex-col flex-grow">
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    onError={(event) => { event.currentTarget.src = food.fallbackImage || '/app-background.png'; }}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-emerald-600/90 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                    {food.category}
                  </span>
                </div>
                <div className="flex flex-col flex-grow justify-between gap-3 p-5">
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-snug">{food.name}</h3>
                    <p className="text-xs italic text-emerald-600 dark:text-emerald-400">{food.scientificName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed pt-1">{food.description}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-emerald-900/40">
                    <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                      {food.origin}
                    </span>
                    <div className="flex items-center gap-2">
                      <Link href={`/foods/${food.slug}`} onClick={(event) => event.stopPropagation()} className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-600 hover:text-white dark:text-emerald-400">
                        Study <Sparkles className="h-3 w-3" />
                      </Link>
                      <Link href={`/quizzes?food=${food.slug}`} onClick={(event) => event.stopPropagation()} className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-lime-700 transition hover:bg-lime-300 hover:text-emerald-950 dark:text-lime-300">
                        Quiz <HelpCircle className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}






