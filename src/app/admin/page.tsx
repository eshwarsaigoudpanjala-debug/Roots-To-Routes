'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Activity, Database, ShieldAlert, Sprout } from 'lucide-react';
import { rawFoods } from '@/lib/seedData';
import { useAppAuth } from '@/context/AuthProvider';

export default function AdminDashboardPage() {
  const { user } = useAppAuth();
  const [foodCount, setFoodCount] = useState(rawFoods.length);

  useEffect(() => {
    fetch('/api/foods')
      .then((res) => res.json())
      .then((foods) => setFoodCount(Array.isArray(foods) ? foods.length : rawFoods.length))
      .catch(() => setFoodCount(rawFoods.length));
  }, []);

  if (user?.role !== 'admin') {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-20 px-4">
        <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 p-6 rounded-3xl text-center max-w-sm space-y-3">
          <ShieldAlert className="h-12 w-12 text-rose-500 mx-auto" />
          <p className="font-bold">Access Restricted</p>
          <p className="text-xs">Enter ADMIN as the cap code on the login screen to open this console.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
      <div className="space-y-1 border-b border-emerald-100 pb-6 dark:border-emerald-900/40">
        <h1 className="flex items-center gap-2 text-3xl font-black text-emerald-950 dark:text-white">
          <Activity className="h-7 w-7 text-emerald-600" /> Admin Console
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Local development overview for Roots to Routes.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/20">
          <Database className="mb-4 h-8 w-8 text-emerald-600" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Crops cataloged</p>
          <p className="text-4xl font-black text-emerald-950 dark:text-white">{foodCount}</p>
        </div>
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/20">
          <Sprout className="mb-4 h-8 w-8 text-lime-500" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Mode</p>
          <p className="text-2xl font-black text-emerald-950 dark:text-white">Local data</p>
        </div>
        <Link href="/foods" className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-emerald-900/40 dark:bg-emerald-950/20">
          <p className="text-sm text-slate-500 dark:text-slate-400">Open</p>
          <p className="text-2xl font-black text-emerald-950 dark:text-white">Crop catalog</p>
        </Link>
      </div>
    </div>
  );
}

