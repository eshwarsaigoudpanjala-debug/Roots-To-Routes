'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, Phone, RefreshCw, User as UserIcon } from 'lucide-react';
import { useAppAuth } from '@/context/AuthProvider';
import Credits from '@/components/Credits';

function makeCaptcha() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 6 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
}

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppAuth();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [capCode, setCapCode] = useState('');
  const [error, setError] = useState('');
  const [captcha, setCaptcha] = useState(() => makeCaptcha());
  const [captchaChecked, setCaptchaChecked] = useState(false);

  const cleanedMobile = useMemo(() => mobile.replace(/\D/g, ''), [mobile]);

  const generateNewCaptcha = () => {
    setCaptcha(makeCaptcha());
    setCapCode('');
    setCaptchaChecked(false);
    setError('');
  };

  const checkCaptcha = () => {
    if (capCode.trim().toUpperCase() !== captcha) {
      setCaptchaChecked(false);
      setError('Captcha code does not match. Please generate a new one and try again.');
      return;
    }

    setCaptchaChecked(true);
    setError('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (cleanedMobile.length !== 10) {
      setError('Please enter a valid 10 digit mobile number.');
      return;
    }

    if (!captchaChecked || capCode.trim().toUpperCase() !== captcha) {
      setError('Please check the captcha before entering the application.');
      return;
    }

    login({
      name: name.trim(),
      mobile: cleanedMobile,
      capCode: capCode.trim().toUpperCase(),
    });
    router.replace('/');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl shadow-emerald-950/10 dark:border-emerald-900/60 dark:bg-emerald-950/60 sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <img
            src="/roots-to-routes-logo.png"
            alt="Roots to Routes"
            className="mb-4 h-28 w-28 rounded-3xl object-contain shadow-sm"
          />
          <h1 className="text-2xl font-black text-emerald-950 dark:text-white">Roots to Routes</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-emerald-100/70">Login to start learning, playing, and discovering.</p>
        </div>

        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-800/50 dark:bg-rose-950/30 dark:text-rose-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-emerald-100">Name</label>
            <div className="relative">
              <UserIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-emerald-100">Mobile no.</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-500" />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={mobile}
                onChange={(event) => setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10 digit mobile number"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-white"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4 text-center dark:border-emerald-800 dark:bg-emerald-900/20">
            <h2 className="mb-3 text-2xl font-black text-[#e18473]">Captcha Generator</h2>
            <div className="relative mx-auto mb-4 flex h-14 max-w-xs items-center justify-center overflow-hidden rounded-xl bg-[#eee8f7] font-mono text-3xl font-black tracking-tight text-slate-950">
              <span className="absolute h-[3px] w-44 rotate-[-7deg] bg-slate-950/70" />
              <span className="relative select-none">{captcha}</span>
            </div>
            <input
              type="text"
              value={capCode}
              onChange={(event) => {
                setCapCode(event.target.value.toUpperCase());
                setCaptchaChecked(false);
              }}
              placeholder="Enter the captcha.."
              className="mx-auto block w-full max-w-xs rounded-xl border-2 border-indigo-200 bg-white py-3 px-4 text-center font-mono text-base text-slate-900 outline-none focus:border-indigo-300 dark:bg-white"
            />
            <div className="mt-4 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={checkCaptcha}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#80ec98] px-10 py-3 font-mono text-lg font-black text-slate-950 shadow-sm hover:bg-[#70e18b]"
              >
                {captchaChecked ? <CheckCircle2 className="h-5 w-5" /> : null}
                check
              </button>
              <button
                type="button"
                onClick={generateNewCaptcha}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e3826f] px-9 py-3 font-mono text-lg font-black text-slate-950 shadow-sm hover:bg-[#db7460]"
              >
                <RefreshCw className="h-5 w-5" />
                Generate New
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-black text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
          >
            Enter Application
          </button>
        </form>
      </div>
      <Credits className="mt-6 rounded-2xl bg-emerald-950/70 px-4 py-3 backdrop-blur" />
    </div>
  );
}


