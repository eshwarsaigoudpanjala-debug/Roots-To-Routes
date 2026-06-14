'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookOpen,
  ExternalLink,
  Home,
  LogOut,
  MapPinned,
  Menu,
  Search,
  User,
  X,
} from 'lucide-react';
import { useAppAuth } from '@/context/AuthProvider';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: Home, external: false },
  { href: '/foods', label: 'Smart Search', icon: Search, external: false },
  {
    href: 'https://india-harvest-hues.lovable.app/',
    label: 'Indian Agriculture Atlas',
    icon: MapPinned,
    external: true,
  },
  {
    href: 'https://root-to-routes-kids.vercel.app/',
    label: 'Root to Routes – Kidzzz',
    icon: BookOpen,
    external: true,
  },
];

export const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAppAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const close = () => setDrawerOpen(false);

  const handleLogout = () => {
    close();
    logout();
    router.replace('/login');
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-emerald-950/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 group"
            onClick={close}
          >
            <div className="grid h-9 w-9 place-items-center rounded-xl border border-lime-400/40 bg-lime-400/15 transition-colors group-hover:bg-lime-400/25">
              <BookOpen className="h-5 w-5 text-lime-300" />
            </div>
            <span className="text-base font-black tracking-tight text-white">
              Roots to Routes
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ href, label, icon: Icon, external }) => {
              const active = !external && isActive(href);
              const baseClass =
                'inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors';
              const activeClass = 'bg-emerald-700/60 text-white';
              const inactiveClass =
                'text-emerald-100/80 hover:bg-white/10 hover:text-white';

              if (external) {
                return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${baseClass} ${inactiveClass}`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                );
              }

              return (
                <Link
                  key={href}
                  href={href}
                  className={`${baseClass} ${active ? activeClass : inactiveClass}`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Right side: user + hamburger */}
          <div className="flex items-center gap-2">
            {/* User chip (desktop) */}
            {user && (
              <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/8 px-3 py-1.5 md:flex">
                <div className="grid h-6 w-6 place-items-center rounded-full bg-emerald-600">
                  <User className="h-3.5 w-3.5 text-white" />
                </div>
                <span className="max-w-[120px] truncate text-sm font-semibold text-emerald-100">
                  {user.name}
                </span>
              </div>
            )}

            {/* Logout (desktop) */}
            <button
              type="button"
              onClick={handleLogout}
              title="Log out"
              className="hidden items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold text-emerald-100/80 transition-colors hover:bg-rose-600/20 hover:text-rose-300 md:inline-flex"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>

            {/* Hamburger (mobile) */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/10 text-emerald-100 transition-colors hover:bg-white/20 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={close}
          />

          {/* Panel */}
          <aside className="relative ml-auto flex h-full w-[min(85vw,320px)] flex-col bg-emerald-950 shadow-2xl">
            {/* Header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
              <div className="flex items-center gap-2">
                <div className="grid h-8 w-8 place-items-center rounded-lg border border-lime-400/40 bg-lime-400/15">
                  <BookOpen className="h-4 w-4 text-lime-300" />
                </div>
                <span className="text-sm font-black text-white">Roots to Routes</span>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-xl text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-emerald-500">
                Navigation
              </p>
              <div className="space-y-0.5">
                {NAV_LINKS.map(({ href, label, icon: Icon, external }) => {
                  const active = !external && isActive(href);
                  const baseClass =
                    'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors';
                  const activeClass = 'bg-emerald-700/60 text-white';
                  const inactiveClass = 'text-emerald-100/80 hover:bg-white/8 hover:text-white';

                  if (external) {
                    return (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={close}
                        className={`${baseClass} ${inactiveClass}`}
                      >
                        <Icon className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span className="flex-1">{label}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-emerald-500" />
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={close}
                      className={`${baseClass} ${active ? activeClass : inactiveClass}`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="flex-1">{label}</span>
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Footer: user + logout */}
            <div className="shrink-0 border-t border-white/10 px-3 py-4">
              {user && (
                <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/6 px-3 py-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-600">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">{user.name}</p>
                    <p className="text-xs text-emerald-400">Logged in</p>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-300 transition-colors hover:bg-rose-600/15"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                Log out
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
