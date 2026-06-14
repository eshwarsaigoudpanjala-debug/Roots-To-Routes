'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from '@/context/LanguageContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { Map, Leaf, Pin, AlertCircle, ShoppingBag, Wind } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface StateCropData {
  id: string;
  name: string;
  coords: { x: number; y: number; width?: number; height?: number };
  crops: string[];
  seasonalProduce: {
    winter: string[];
    monsoon: string[];
    summer: string[];
  };
  desc: string;
}

const STATE_DATA: StateCropData[] = [
  {
    id: 'IN-UP',
    name: 'Uttar Pradesh',
    coords: { x: 160, y: 150 },
    crops: ['Wheat', 'Rice', 'Potato', 'Mango', 'Sugarcane'],
    seasonalProduce: {
      winter: ['Wheat', 'Potato', 'Mustard'],
      monsoon: ['Rice', 'Sugarcane', 'Maize'],
      summer: ['Melons', 'Cucumber']
    },
    desc: 'The Indo-Gangetic plain makes Uttar Pradesh one of the most fertile agricultural regions in the world, leading the nation in wheat and potato production.'
  },
  {
    id: 'IN-PB',
    name: 'Punjab & Haryana',
    coords: { x: 110, y: 120 },
    crops: ['Wheat', 'Rice', 'Maize', 'Cotton'],
    seasonalProduce: {
      winter: ['Wheat', 'Barley', 'Mustard'],
      monsoon: ['Rice', 'Cotton', 'Maize'],
      summer: ['Sunflower', 'Pulses']
    },
    desc: 'Known as the Granary of India, this region pioneered the Green Revolution with high-yield wheat and intensive canal irrigation.'
  },
  {
    id: 'IN-WB',
    name: 'West Bengal',
    coords: { x: 250, y: 200 },
    crops: ['Rice', 'Potato', 'Mango', 'Coconut', 'Jute'],
    seasonalProduce: {
      winter: ['Potato', 'Oilseeds', 'Wheat'],
      monsoon: ['Rice (Aman)', 'Jute'],
      summer: ['Rice (Boro)', 'Vegetables']
    },
    desc: 'Fueled by the fertile Ganges delta, West Bengal is India\'s largest producer of rice, producing multiple crops annually.'
  },
  {
    id: 'IN-MH',
    name: 'Maharashtra',
    coords: { x: 120, y: 260 },
    crops: ['Onion', 'Mango', 'Cashew', 'Grapes', 'Cotton'],
    seasonalProduce: {
      winter: ['Wheat', 'Grapes', 'Onions'],
      monsoon: ['Rice', 'Cotton', 'Sugarcane'],
      summer: ['Groundnut', 'Maize']
    },
    desc: 'Maharashtra excels in horticulture, particularly famous for Alphonso mangoes, grapes, and onion reservoirs.'
  },
  {
    id: 'IN-KA',
    name: 'Karnataka',
    coords: { x: 120, y: 340 },
    crops: ['Coffee', 'Tea', 'Coconut', 'Maize', 'Groundnut'],
    seasonalProduce: {
      winter: ['Ragi (Millet)', 'Sunflower'],
      monsoon: ['Coffee', 'Maize', 'Groundnut'],
      summer: ['Pulses', 'Vegetables']
    },
    desc: 'Karnataka is the undisputed coffee capital of India, cultivating beans under canopy forests along the Western Ghats.'
  },
  {
    id: 'IN-KL',
    name: 'Kerala',
    coords: { x: 130, y: 410 },
    crops: ['Black Pepper', 'Coconut', 'Tea', 'Coffee', 'Cardamom'],
    seasonalProduce: {
      winter: ['Spices', 'Vegetables'],
      monsoon: ['Black Pepper', 'Coconut'],
      summer: ['Cashew', 'Rice']
    },
    desc: 'Known historically as the Spice Coast, Kerala\'s tropical climate produces premium black pepper, cardamom, and coconuts.'
  },
  {
    id: 'IN-AP',
    name: 'Andhra Pradesh & Telangana',
    coords: { x: 170, y: 320 },
    crops: ['Chilli', 'Turmeric', 'Rice', 'Groundnut', 'Cotton'],
    seasonalProduce: {
      winter: ['Groundnut', 'Bengal Gram'],
      monsoon: ['Chilli', 'Turmeric', 'Rice'],
      summer: ['Sesame', 'Millets']
    },
    desc: 'A massive hub for commercial spices, this region produces some of the world\'s hottest red chillies and finest turmeric rhizomes.'
  },
  {
    id: 'IN-GJ',
    name: 'Gujarat',
    coords: { x: 60, y: 210 },
    crops: ['Groundnut', 'Cotton', 'Onion', 'Potato'],
    seasonalProduce: {
      winter: ['Wheat', 'Mustard', 'Potato'],
      monsoon: ['Groundnut', 'Cotton'],
      summer: ['Bajra (Millet)', 'Sesame']
    },
    desc: 'With dry sandy-loam soils, Gujarat is the leading producer of groundnuts and cotton cash crops in India.'
  },
  {
    id: 'IN-RJ',
    name: 'Rajasthan',
    coords: { x: 80, y: 160 },
    crops: ['Mustard', 'Barley', 'Bajra', 'Onion'],
    seasonalProduce: {
      winter: ['Mustard', 'Barley', 'Gram'],
      monsoon: ['Bajra (Millet)', 'Guar Seed'],
      summer: ['Fodder Crops']
    },
    desc: 'Thriving in arid and semi-arid soils, Rajasthan leads in drought-resistant millets like Bajra, and mustard oilseeds.'
  },
  {
    id: 'IN-AS',
    name: 'Assam & Northeast',
    coords: { x: 320, y: 150 },
    crops: ['Tea', 'Rice', 'Banana', 'Coconut'],
    seasonalProduce: {
      winter: ['Mustard', 'Vegetables'],
      monsoon: ['Tea leaves', 'Rice'],
      summer: ['Pineapple', 'Banana']
    },
    desc: 'Assam\'s Brahmaputra valley experiences high humidity and heavy rainfall, housing the largest tea plantation network on Earth.'
  },
  {
    id: 'IN-JK',
    name: 'Jammu & Kashmir',
    coords: { x: 110, y: 60 },
    crops: ['Apple', 'Almond', 'Walnut', 'Saffron'],
    seasonalProduce: {
      winter: ['Saffron drying', 'Pruning'],
      monsoon: ['Almonds', 'Walnuts'],
      summer: ['Apples', 'Cherries']
    },
    desc: 'Cold mountain altitudes allow Kashmir to specialize in high-chilling pome fruits (apples) and premium almonds and walnuts.'
  }
];

export default function CropMapPage() {
  const { t } = useTranslation();
  const { childMode } = useAccessibility();
  const [selectedState, setSelectedState] = useState<StateCropData | null>(STATE_DATA[0]);

  return (
    <div className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950 dark:text-white flex items-center justify-center space-x-2">
          <Map className="h-8 w-8 text-emerald-600 animate-pulse" />
          <span>{childMode ? " Click the Map to Find Crops! " : "Interactive India Crop Map"}</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Hover or click on the agricultural zones of the Indian subcontinent to inspect regional cropping seasons and soil profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Map */}
        <div className="lg:col-span-7 bg-white dark:bg-emerald-950/20 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm flex justify-center items-center relative overflow-hidden">
          <div className="absolute top-4 left-4 flex flex-col space-y-1 bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 p-3 rounded-xl text-3xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span className="flex items-center"><span className="h-2.5 w-2.5 rounded-full bg-emerald-600 mr-1.5" />Grains / Staples</span>
            <span className="flex items-center"><span className="h-2.5 w-2.5 rounded-full bg-amber-500 mr-1.5" />Spices / Plantation</span>
            <span className="flex items-center"><span className="h-2.5 w-2.5 rounded-full bg-rose-500 mr-1.5" />Fruits / Nuts</span>
          </div>

          {/* SVG Map of India (Stylized Grid/Vector Representation for Reliability) */}
          <svg
            viewBox="0 0 400 480"
            className="w-full max-w-md h-auto transition-transform"
          >
            {/* Outline Map of India (Stylized Simplified Background shape) */}
            <path
              d="M 120 40 L 140 60 L 150 90 L 130 110 L 160 120 L 170 140 L 220 150 L 250 160 L 290 140 L 320 130 L 350 140 L 360 160 L 320 180 L 280 170 L 270 200 L 280 230 L 240 240 L 250 280 L 210 290 L 200 330 L 180 370 L 160 420 L 150 450 L 140 450 L 120 410 L 115 360 L 110 320 L 115 280 L 100 270 L 70 250 L 50 230 L 40 200 L 70 180 L 90 170 L 95 140 Z"
              fill="rgba(16, 185, 129, 0.04)"
              stroke="rgba(16, 185, 129, 0.2)"
              strokeWidth="2"
            />

            {/* Clickable pins and bubbles representing states */}
            {STATE_DATA.map((state) => {
              const isSelected = selectedState?.id === state.id;

              return (
                <g
                  key={state.id}
                  className="cursor-pointer group"
                  onClick={() => setSelectedState(state)}
                >
                  {/* Outer glow circle */}
                  <circle
                    cx={state.coords.x}
                    cy={state.coords.y}
                    r={isSelected ? 18 : 10}
                    fill={isSelected ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.1)'}
                    className="transition-all duration-300 group-hover:scale-125"
                  />
                  {/* Pin core */}
                  <circle
                    cx={state.coords.x}
                    cy={state.coords.y}
                    r={isSelected ? 8 : 5}
                    fill={isSelected ? '#d97706' : '#059669'}
                    className="transition-all duration-300"
                  />
                  {/* Mini Text tag */}
                  <text
                    x={state.coords.x}
                    y={state.coords.y - 12}
                    textAnchor="middle"
                    className={`text-[9px] font-black pointer-events-none fill-emerald-950 dark:fill-white transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
                    }`}
                  >
                    {state.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Column: State crop breakdown */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {selectedState ? (
              <motion.div
                key={selectedState.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-emerald-950/20 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm space-y-6"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                    <Pin className="h-4 w-4 text-amber-500 animate-bounce" />
                    <span>State Profile</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-emerald-950 dark:text-white">
                    {selectedState.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                    {selectedState.desc}
                  </p>
                </div>

                {/* Major crops list */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Core Agricultural Exports
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedState.crops.map((crop) => (
                      <Link 
                        key={crop}
                        href={`/foods?search=${encodeURIComponent(crop)}`}
                        className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100/50 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold px-3 py-1.5 rounded-xl text-xs hover:bg-emerald-600 hover:text-white transition-colors flex items-center space-x-1"
                      >
                        <Leaf className="h-3.5 w-3.5" />
                        <span>{crop}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Seasonal produce list */}
                <div className="space-y-4 pt-4 border-t border-emerald-50 dark:border-emerald-900/40">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Seasonal Produce Cycles
                  </span>

                  <div className="grid grid-cols-3 gap-3 text-2xs leading-relaxed font-bold">
                    <div className="bg-sky-50/30 dark:bg-sky-950/10 p-3 rounded-xl border border-sky-100/50 dark:border-sky-900/20 text-center">
                      <span className="text-sky-600 dark:text-sky-400 block mb-1"> Winter (Rabi)</span>
                      <p className="text-slate-600 dark:text-slate-300">{selectedState.seasonalProduce.winter.join(', ')}</p>
                    </div>
                    <div className="bg-blue-50/30 dark:bg-blue-950/10 p-3 rounded-xl border border-blue-100/50 dark:border-blue-900/20 text-center">
                      <span className="text-blue-600 dark:text-blue-400 block mb-1"> Monsoon (Kharif)</span>
                      <p className="text-slate-600 dark:text-slate-300">{selectedState.seasonalProduce.monsoon.join(', ')}</p>
                    </div>
                    <div className="bg-amber-50/30 dark:bg-amber-950/10 p-3 rounded-xl border border-amber-100/50 dark:border-amber-900/20 text-center">
                      <span className="text-amber-600 dark:text-amber-400 block mb-1"> Summer (Zaid)</span>
                      <p className="text-slate-600 dark:text-slate-300">{selectedState.seasonalProduce.summer.join(', ')}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-50 dark:bg-slate-900/10 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl text-center flex flex-col items-center justify-center h-full min-h-[300px] text-slate-500 space-y-2">
                <ShoppingBag className="h-10 w-10 text-slate-400" />
                <p className="font-bold">No state selected</p>
                <p className="text-xs">Click any state pin on the map to inspect its agricultural calendar.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

