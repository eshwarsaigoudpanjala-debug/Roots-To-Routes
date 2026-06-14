'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Credits from '@/components/Credits';
import ChatBot from '@/components/ChatBot';
import { useAppAuth } from '@/context/AuthProvider';

const PAGE_ORDER = [
  { href: '/', label: 'Home', match: (path: string) => path === '/' },
  { href: '/foods', label: 'Smart Search', match: (path: string) => path === '/foods' || path.startsWith('/foods/') },
  { href: '/crop-map', label: 'Crop Map', match: (path: string) => path === '/crop-map' },
  { href: '/quizzes', label: 'Quizzes', match: (path: string) => path === '/quizzes' },
  { href: '/ai-assistant', label: 'AI Assistant', match: (path: string) => path === '/ai-assistant' },
  { href: '/profile', label: 'Profile', match: (path: string) => path === '/profile' },
];

function PageStepper({ pathname }: { pathname: string }) {
  const currentIndex = PAGE_ORDER.findIndex((page) => page.match(pathname));
  if (currentIndex < 0) return null;

  const previous = currentIndex > 0 ? PAGE_ORDER[currentIndex - 1] : null;
  const next = currentIndex < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIndex + 1] : null;

  return (
    <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-8 sm:px-6 lg:px-8">
      {previous ? (
        <Link href={previous.href} className="inline-flex items-center gap-2 rounded-xl border border-emerald-700/40 bg-emerald-950/40 px-5 py-3 text-sm font-black text-emerald-100 hover:bg-emerald-900/70">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      ) : <span />}
      {next ? (
        <Link href={next.href} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-emerald-900/20 hover:bg-emerald-700">
          Next <ArrowRight className="h-4 w-4" />
        </Link>
      ) : <span />}
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isReady } = useAppAuth();
  const isLoginPage = pathname === '/login';

  useEffect(() => {
    if (!isReady) return;
    if (!user && !isLoginPage) router.replace('/login');
    if (user && isLoginPage) router.replace('/');
  }, [isLoginPage, isReady, router, user]);

  // Always show a blank loading screen until auth state is resolved.
  // This prevents any flash of protected content before the redirect fires.
  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-emerald-950">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-emerald-400" />
      </div>
    );
  }

  // Not logged in and not on login page — render nothing while redirect is in flight
  if (!user && !isLoginPage) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-emerald-950">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-emerald-400" />
      </div>
    );
  }

  if (isLoginPage) return <main className="flex min-h-screen flex-col">{children}</main>;

  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col">{children}</main>
      <ChatBot />
      <PageStepper pathname={pathname} />
      <footer style={{ background: 'linear-gradient(90deg,#052e16,#14532d)', borderTop: '1px solid rgba(255,255,255,0.08)' }} className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl border border-lime-400/30 bg-lime-400/15">
              <span className="text-lg">R</span>
            </div>
            <div>
              <p className="text-sm font-black text-white">Roots to Routes</p>
              <p className="text-xs text-emerald-400">Cultivating knowledge from seed to plate.</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-emerald-400">
            <span>22+ Crops</span>
            <span>150+ Quizzes</span>
            <span>10k+ Learners</span>
          </div>
          <div className="space-y-2 text-center md:text-right">
            <Credits />
            <p className="text-xs text-emerald-600"> 2026 Roots to Routes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}




