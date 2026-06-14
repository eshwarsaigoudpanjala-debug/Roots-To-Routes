'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, ChevronDown, ExternalLink, Mic, MicOff, Send, Sparkles, User as UserIcon } from 'lucide-react';
import { useAppAuth } from '@/context/AuthProvider';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
interface Msg {
  id: string;
  role: 'user' | 'bot';
  text: string;
  action?: NavAction;
}

interface NavAction {
  label: string;
  href: string;
  external: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// Full app route registry — every page + external link the bot knows about
// ─────────────────────────────────────────────────────────────────────────────
const ROUTES: {
  keywords: RegExp;
  href: string;
  label: string;
  external: boolean;
  desc: string;
}[] = [
  {
    keywords: /\b(home|main page|landing|start|dashboard)\b/i,
    href: '/',
    label: 'Home',
    external: false,
    desc: 'The main landing page with search and crop categories.',
  },
  {
    keywords: /\b(food|foods|crop|crops|library|food library|smart search|search|browse)\b/i,
    href: '/foods',
    label: 'Food Library',
    external: false,
    desc: 'Browse 50+ crops, filter by category, search by name.',
  },
  {
    keywords: /\b(quiz|quizzes|test|exam|challenge|question)\b/i,
    href: '/quizzes',
    label: 'Quizzes',
    external: false,
    desc: 'Take crop-specific quizzes and earn certificates.',
  },
  {
    keywords: /\b(map|crop map|india map|farming map|atlas|region)\b/i,
    href: '/crop-map',
    label: 'Crop Map',
    external: false,
    desc: 'Interactive map of Indian agriculture regions and crops.',
  },
  {
    keywords: /\b(ai assistant|ai page|chatbot page|assistant page|full ai)\b/i,
    href: '/ai-assistant',
    label: 'AI Assistant Page',
    external: false,
    desc: 'Full-screen AI chat page for detailed agricultural queries.',
  },
  {
    keywords: /\b(profile|my profile|account|my account|progress|points|badges)\b/i,
    href: '/profile',
    label: 'Profile',
    external: false,
    desc: 'Your learning progress, points, and badges.',
  },
  {
    keywords: /\b(game|games|play|kids game|farm game|farming game)\b/i,
    href: '/games',
    label: 'Games',
    external: false,
    desc: 'Educational farming games for kids and learners.',
  },
  {
    keywords: /\b(login|sign in|log in)\b/i,
    href: '/login',
    label: 'Login',
    external: false,
    desc: 'Login page to enter the application.',
  },
  {
    keywords: /\b(kid|kids|kidz|kidzz|children|child|roots.*kid|kid.*roots|root to routes kid)\b/i,
    href: 'https://root-to-routes-kids.vercel.app/',
    label: 'Root to Routes – Kidzzz',
    external: true,
    desc: 'Special kids version of the app with fun games and activities.',
  },
  {
    keywords: /\b(agriculture atlas|india.*harvest|harvest.*hues|india agriculture|farming atlas|lovable)\b/i,
    href: 'https://india-harvest-hues.lovable.app/',
    label: 'Indian Agriculture Atlas',
    external: true,
    desc: 'Interactive Indian Agriculture Atlas with harvest hues.',
  },
];

// Navigation trigger words — any of these before a route keyword = nav intent
const NAV_TRIGGERS = /\b(go to|take me to|open|show me|navigate to|visit|jump to|bring me to|take me|i want to go|i want to see|switch to|load|launch|redirect|head to|let.?s go to|can you open|please open|please take|where is)\b/i;

// Also detect bare route names without triggers (for very short messages)
function detectNavIntent(text: string): NavAction | null {
  const lower = text.toLowerCase().trim();

  // Check every route
  for (const route of ROUTES) {
    if (route.keywords.test(lower)) {
      // If trigger word present → definitely navigation
      if (NAV_TRIGGERS.test(lower)) {
        return { label: route.label, href: route.href, external: route.external };
      }
      // If message is very short (≤6 words) and matches a route keyword → likely navigation
      const wordCount = lower.split(/\s+/).length;
      if (wordCount <= 6) {
        return { label: route.label, href: route.href, external: route.external };
      }
    }
  }
  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// "What pages are there?" intent
// ─────────────────────────────────────────────────────────────────────────────
function detectListPagesIntent(text: string): boolean {
  return /\b(what pages|list pages|all pages|what can you do|what sections|show pages|features|what.?s available|help|navigation|menu)\b/i.test(text);
}

function buildPagesResponse(): string {
  const internal = ROUTES.filter((r) => !r.external);
  const external = ROUTES.filter((r) => r.external);
  let out = `Here's everything I can navigate to in this app:\n\n**Pages inside the app:**\n`;
  internal.forEach((r) => {
    out += `* **${r.label}** — ${r.desc}\n`;
  });
  out += `\n**External sites:**\n`;
  external.forEach((r) => {
    out += `* **${r.label}** — ${r.desc}\n`;
  });
  out += `\nJust say something like **"Take me to Quizzes"** or **"Open the Kids app"** and I'll take you there! 🚀`;
  return out;
}

// ─────────────────────────────────────────────────────────────────────────────
// Quick prompts shown on first open
// ─────────────────────────────────────────────────────────────────────────────
const QUICK_PROMPTS = [
  'Take me to Food Library',
  'Open the Kids app',
  'Go to Quizzes',
  'What pages are there?',
  'Nutrition facts of mango',
  'How do I grow rice?',
];

// ─────────────────────────────────────────────────────────────────────────────
// Markdown renderer
// ─────────────────────────────────────────────────────────────────────────────
function boldify(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-emerald-300 font-bold">$1</strong>');
}

function RenderMarkdown({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1 text-[13px] leading-relaxed">
      {lines.map((line, i) => {
        if (/^\s*[*\-]\s/.test(line)) {
          const content = line.replace(/^\s*[*\-]\s*/, '');
          return (
            <div key={i} className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span dangerouslySetInnerHTML={{ __html: boldify(content) }} />
            </div>
          );
        }
        if (/^\s*\d+\.\s/.test(line)) {
          const match = line.match(/^(\s*\d+)\.\s(.*)$/);
          if (match) {
            return (
              <div key={i} className="flex gap-2">
                <span className="shrink-0 font-bold text-emerald-400">{match[1]}.</span>
                <span dangerouslySetInnerHTML={{ __html: boldify(match[2]) }} />
              </div>
            );
          }
        }
        if (!line.trim()) return <div key={i} className="h-1" />;
        return <p key={i} dangerouslySetInnerHTML={{ __html: boldify(line) }} />;
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main ChatBot component
// ─────────────────────────────────────────────────────────────────────────────
export default function ChatBot() {
  const router = useRouter();
  const { user } = useAppAuth();

  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [hasNew, setHasNew] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Set welcome message once user is known
  useEffect(() => {
    if (!user) return;
    setMsgs([
      {
        id: 'welcome',
        role: 'bot',
        text: `Hey **${user.name}**! 👋 I'm your Roots to Routes assistant.\n\nI can answer questions about crops, nutrition, seasons — and I can **navigate anywhere** in this app for you.\n\nTry: *"Take me to Quizzes"*, *"Open the Kids app"*, or ask me anything about farming! 🌱`,
      },
    ]);
  }, [user]);

  // Speech recognition
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.continuous = false;
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e: any) => {
      const t = e.results[0][0].transcript;
      setInput(t);
    };
    setRecognition(rec);
  }, []);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, loading]);

  // Focus input on open
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
      setHasNew(false);
    }
  }, [open]);

  const addMsg = useCallback((msg: Msg) => {
    setMsgs((prev) => [...prev, msg]);
  }, []);

  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || loading) return;

      setInput('');
      const uid = Date.now() + 'u';
      addMsg({ id: uid, role: 'user', text: q });

      // 1. Check for "list pages / help" intent
      if (detectListPagesIntent(q)) {
        addMsg({ id: Date.now() + 'b', role: 'bot', text: buildPagesResponse() });
        return;
      }

      // 2. Check for navigation intent
      const nav = detectNavIntent(q);
      if (nav) {
        const confirmMsg: Msg = {
          id: Date.now() + 'b',
          role: 'bot',
          text: nav.external
            ? `Opening **${nav.label}** in a new tab... 🚀`
            : `Taking you to **${nav.label}**... 🚀`,
          action: nav,
        };
        addMsg(confirmMsg);
        setTimeout(() => {
          if (nav.external) {
            window.open(nav.href, '_blank', 'noopener,noreferrer');
          } else {
            router.push(nav.href);
            setOpen(false);
          }
        }, 700);
        return;
      }

      // 3. Fall through to AI
      setLoading(true);
      try {
        const res = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: q }),
        });
        const data = await res.json();
        addMsg({
          id: Date.now() + 'b',
          role: 'bot',
          text: data.text ?? "Sorry, I couldn't find an answer. Try asking about a specific crop!",
        });
        if (!open) setHasNew(true);
      } catch {
        addMsg({
          id: Date.now() + 'e',
          role: 'bot',
          text: 'Oops! Something went wrong connecting to AI. Please try again.',
        });
      } finally {
        setLoading(false);
      }
    },
    [addMsg, loading, open, router]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const toggleMic = () => {
    if (!recognition) return alert('Voice input is not supported in this browser.');
    listening ? recognition.stop() : recognition.start();
  };

  if (!user) return null;

  return (
    <>
      {/* ── Floating bubble ─────────────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!open && (
            <motion.button
              key="fab"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setOpen(true)}
              aria-label="Open AI assistant"
              className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-lime-400 shadow-2xl shadow-emerald-900/60 ring-2 ring-white/20"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-20" />
              <span className="relative text-3xl select-none">🌱</span>
              {hasNew && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-black text-white ring-2 ring-emerald-950 animate-bounce">
                  !
                </span>
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ── Chat panel ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="fixed bottom-6 right-6 z-50 flex w-[min(94vw,400px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-emerald-950 shadow-2xl shadow-black/70"
            style={{ height: 'min(620px, 90vh)' }}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center gap-3 border-b border-white/10 bg-gradient-to-r from-emerald-800 to-emerald-900 px-4 py-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-lime-300 text-2xl shadow-lg">
                🌱
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-black text-white leading-tight">Roots Assistant</p>
                <p className="flex items-center gap-1 text-xs text-emerald-400">
                  <Sparkles className="h-3 w-3" />
                  Full app control · AI powered
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid h-8 w-8 place-items-center rounded-xl text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth">
              {msgs.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'bot' && (
                    <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-700">
                      <Bot className="h-4 w-4 text-emerald-200" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 ${
                      m.role === 'user'
                        ? 'rounded-br-none bg-emerald-600 text-white'
                        : 'rounded-bl-none border border-white/8 bg-emerald-900/80 text-emerald-100'
                    }`}
                  >
                    {m.role === 'bot' ? (
                      <>
                        <RenderMarkdown text={m.text} />
                        {/* Navigation action button */}
                        {m.action && (
                          <button
                            onClick={() => {
                              if (m.action!.external) {
                                window.open(m.action!.href, '_blank', 'noopener,noreferrer');
                              } else {
                                router.push(m.action!.href);
                                setOpen(false);
                              }
                            }}
                            className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
                          >
                            {m.action.external ? (
                              <ExternalLink className="h-3.5 w-3.5" />
                            ) : (
                              <Send className="h-3.5 w-3.5" />
                            )}
                            Open {m.action.label}
                          </button>
                        )}
                      </>
                    ) : (
                      <p className="text-[13px] leading-relaxed">{m.text}</p>
                    )}
                  </div>

                  {m.role === 'user' && (
                    <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-emerald-700/50">
                      <UserIcon className="h-4 w-4 text-emerald-300" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing dots */}
              {loading && (
                <div className="flex items-end gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-700">
                    <Bot className="h-4 w-4 text-emerald-200" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-none border border-white/8 bg-emerald-900/80 px-4 py-3">
                    {[0, 140, 280].map((d) => (
                      <span
                        key={d}
                        className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce"
                        style={{ animationDelay: `${d}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick prompts — shown only on first open */}
            {msgs.length <= 1 && (
              <div className="shrink-0 border-t border-white/8 bg-emerald-950/70 px-4 py-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                  Try asking…
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-xl border border-emerald-700/50 bg-emerald-900/50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 transition hover:bg-emerald-700 hover:text-white"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input bar */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 flex items-center gap-2 border-t border-white/10 bg-emerald-950 px-3 py-3"
            >
              <button
                type="button"
                onClick={toggleMic}
                aria-label="Voice input"
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition ${
                  listening
                    ? 'animate-pulse bg-rose-500 text-white'
                    : 'bg-emerald-900/60 text-emerald-400 hover:bg-emerald-800 hover:text-white'
                }`}
              >
                {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything or say 'Go to…'"
                className="flex-1 rounded-xl border border-emerald-800/60 bg-emerald-900/40 px-3 py-2.5 text-[13px] text-white placeholder-emerald-600/70 outline-none transition focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500 text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
