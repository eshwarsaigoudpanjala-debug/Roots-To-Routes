'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '@/context/LanguageContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  User as UserIcon, 
  Bot,
  HelpCircle
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  "How do I grow Mangoesc",
  "What is the nutrition value of Almondsc",
  "What are the main Rabi crops in Indiac",
  "Explain the farm-to-table journey of Rice.",
];

export default function AiAssistantPage() {
  const { t } = useTranslation();
  const { childMode, speak, stopSpeaking, isReading } = useAccessibility();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Welcome Message
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: "Hi there!  I am your Roots to Routes AI Farming Assistant. Ask me anything about how food grows, planting seasons, crop nutrition, or pests. \n\nTry clicking one of the sample questions below to start!",
        timestamp: new Date()
      }
    ]);

    // Initialize Web Speech Recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.lang = 'en-US';
        rec.interimResults = false;

        rec.onstart = () => setIsListening(true);
        rec.onend = () => setIsListening(false);
        rec.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          sendMessage(transcript);
        };
        setRecognition(rec);
      }
    }
  }, []);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textToSend: string) => {
    const query = textToSend.trim();
    if (!query) return;

    // Add user message
    const userMsgId = Math.random().toString();
    const newUserMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: query,
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, newUserMsg]);
    setInputText('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query })
      });

      if (!res.ok) throw new Error('API failed');

      const data = await res.json();
      
      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'bot',
        text: data.text || "I'm sorry, I couldn't process that question. Let's try searching for another crop!",
        timestamp: new Date()
      };
      
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'bot',
          text: "Oops! I encountered an error connecting to my database. Make sure your local MongoDB and server are running, or ask about standard crops like Rice or Mangoes.",
          timestamp: new Date()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const toggleVoiceInput = () => {
    if (!recognition) {
      alert('Voice input is not supported in this browser.');
      return;
    }
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const speakMessage = (text: string) => {
    if (isReading) {
      stopSpeaking();
    } else {
      speak(text);
    }
  };

  return (
    <div className="flex-grow flex flex-col max-w-4xl mx-auto w-full px-4 py-8 h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="text-center mb-4 flex-shrink-0">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 dark:text-white flex items-center justify-center space-x-2">
          <Sparkles className="h-6 w-6 text-emerald-600 animate-float" />
          <span>{t('aiAssistant')}</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Get instant, smart insights into planting, nutrition, and harvesting cycles.
        </p>
      </div>

      {/* Main Chat Panel */}
      <div className="flex-grow flex flex-col bg-white dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-3xl overflow-hidden shadow-sm min-h-0">
        {/* Messages scroll box */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="flex-shrink-0 h-9 w-9 bg-emerald-600 dark:bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-sm">
                    <Bot className="h-5 w-5" />
                  </div>
                )}

                <div className="flex flex-col space-y-1 max-w-[75%]">
                  <div className={`p-4 rounded-2xl text-xs md:text-sm leading-relaxed whitespace-pre-wrap relative group ${
                    msg.sender === 'user' ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-emerald-50/70 dark:bg-emerald-900/30 text-emerald-950 dark:text-emerald-100 rounded-tl-none border border-emerald-100/50 dark:border-emerald-900/20'
                  }`}>
                    {msg.text}

                    {/* TTS Button on bot messages */}
                    {msg.sender === 'bot' && (
                      <button
                        onClick={() => speakMessage(msg.text)}
                        className="absolute right-2 bottom-2 p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Read message aloud"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <span className={`text-[10px] text-slate-400 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="flex-shrink-0 h-9 w-9 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-200">
                    <UserIcon className="h-5 w-5" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          {loading && (
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 h-9 w-9 bg-emerald-600 dark:bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div className="bg-emerald-50/70 dark:bg-emerald-900/30 p-4 rounded-2xl rounded-tl-none border border-emerald-100/50 flex space-x-1 items-center">
                <div className="h-2.5 w-2.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="h-2.5 w-2.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="h-2.5 w-2.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Drawer */}
        {messages.length < 3 && (
          <div className="p-4 bg-emerald-50/30 dark:bg-emerald-950/10 border-t border-emerald-50 dark:border-emerald-900/30 flex-shrink-0">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-2 flex items-center">
              <HelpCircle className="h-3.5 w-3.5 mr-1" />
              Quick Suggestions
            </span>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="bg-white dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 font-medium px-3.5 py-2 rounded-xl text-xs hover:bg-emerald-50 dark:hover:bg-emerald-900/60 transition-colors shadow-2xs"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Text Input Footer */}
        <form 
          onSubmit={handleFormSubmit}
          className="p-4 bg-white dark:bg-emerald-950 border-t border-emerald-100 dark:border-emerald-900/40 flex-shrink-0 flex items-center space-x-2"
        >
          {/* Voice search */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`p-3 rounded-2xl transition-colors ${
              isListening ? 'bg-rose-500 text-white animate-pulse' 
                : 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 hover:bg-emerald-100'
            }`}
            title="Speech input"
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your agricultural question here..."
            className="flex-grow bg-slate-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/80 rounded-2xl px-4 py-3 text-emerald-950 dark:text-white text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || loading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-3.5 rounded-2xl disabled:bg-emerald-400 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}


