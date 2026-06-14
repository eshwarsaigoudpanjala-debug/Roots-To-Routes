'use client';

import React from 'react';
import Link from 'next/link';
import { Award, Bookmark, Phone, User as UserIcon } from 'lucide-react';
import { useAppAuth } from '@/context/AuthProvider';

export default function ProfilePage() {
  const { user } = useAppAuth();

  if (!user) return null;

  return (
    <div className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
      <section className="bg-white dark:bg-emerald-950/20 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-emerald-900/40 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 bg-emerald-600 dark:bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-md">
            <UserIcon className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-emerald-950 dark:text-white">{user.name}</h1>
            <p className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Phone className="h-3.5 w-3.5" /> {user.mobile}
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-amber-300/40 bg-amber-400/10 px-5 py-3 text-center">
          <p className="text-xs font-bold text-amber-600 dark:text-amber-300">XP</p>
          <p className="text-3xl font-black text-emerald-900 dark:text-white">{user.points}</p>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <Link href="/foods" className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-emerald-900/40 dark:bg-emerald-950/20">
          <Bookmark className="mb-4 h-8 w-8 text-emerald-600" />
          <h2 className="text-xl font-black text-emerald-950 dark:text-white">Saved crop learning</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Browse the crop catalog and continue exploring seed-to-plate lessons.</p>
        </Link>
        <Link href="/quizzes" className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-emerald-900/40 dark:bg-emerald-950/20">
          <Award className="mb-4 h-8 w-8 text-amber-500" />
          <h2 className="text-xl font-black text-emerald-950 dark:text-white">Certificates</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Pass quizzes to unlock printable Roots to Routes certificates.</p>
        </Link>
      </div>
    </div>
  );
}
