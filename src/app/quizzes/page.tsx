'use client';

import React, { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAppAuth } from '@/context/AuthProvider';
import { useTranslation } from '@/context/LanguageContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HelpCircle, 
  Award, 
  CheckCircle, 
  XCircle, 
  Info, 
  Printer, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

function titleCase(value: string) {
  return value
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function createFallbackQuiz(foodSlug: string) {
  const label = foodSlug === 'general' ? 'General Agriculture' : titleCase(foodSlug);
  return {
    _id: `client-generated-${foodSlug}`,
    title: `${label} Quiz`,
    foodSlug,
    questions: [
      { questionText: `What should you learn first about ${label}?`, options: ['Soil, season, water, and uses', 'Only its color', 'Only its spelling', 'Only its price'], correctAnswer: 0, explanation: 'Useful crop learning starts with soil, season, water needs, and uses.' },
      { questionText: `Why is ${label} studied in Roots to Routes?`, options: ['To connect farm facts with food knowledge', 'To avoid crop details', 'To replace field observation', 'To skip nutrition'], correctAnswer: 0, explanation: 'The app connects cultivation, harvest, nutrition, and food use.' },
      { questionText: 'Which habit helps protect crops?', options: ['Regular scouting and clean field hygiene', 'Ignoring pests', 'Overwatering every crop', 'Harvesting too early'], correctAnswer: 0, explanation: 'Regular scouting and clean hygiene reduce pest and disease damage.' },
      { questionText: 'What should you do after a wrong quiz answer?', options: ['Read the explanation and try again', 'Stop the quiz forever', 'Refresh randomly', 'Ignore the topic'], correctAnswer: 0, explanation: 'Explanations help you connect each answer to the crop profile.' },
      { questionText: `What kind of quiz should ${label} have?`, options: ['A quiz about that exact crop/topic', 'The same questions every time', 'Only unrelated questions', 'No questions'], correctAnswer: 0, explanation: 'Each quiz should focus on the crop or topic being studied.' },
    ],
  };
}

export default function QuizzesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm font-bold text-emerald-700">Loading quiz...</div>}>
      <QuizzesPageContent />
    </Suspense>
  );
}

function QuizzesPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAppAuth();
  const { t } = useTranslation();
  const { childMode } = useAccessibility();

  const foodSlug = searchParams.get('food') || 'general';

  const [quiz, setQuiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Quiz progression state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [certificateData, setCertificateData] = useState<any>(null);

  useEffect(() => {
    async function fetchQuiz() {
      try {
        setLoading(true);
        setError('');
        setCurrentQuestionIdx(0);
        setSelectedOption(null);
        setIsAnswered(false);
        setScore(0);
        setQuizFinished(false);
        setCertificateData(null);
        const res = await fetch(`/api/quizzes?food=${encodeURIComponent(foodSlug)}`);
        if (!res.ok) {
          throw new Error('Quiz not found');
        }
        const data = await res.json();
        setQuiz(data?.questions?.length ? data : createFallbackQuiz(foodSlug));
      } catch (err: any) {
        setQuiz(createFallbackQuiz(foodSlug));
        setError('');
      } finally {
        setLoading(false);
      }
    }
    fetchQuiz();
  }, [foodSlug]);

  const handleOptionSelect = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const isCorrect = optionIdx === quiz.questions[currentQuestionIdx].correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestionIdx < quiz.questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setQuizFinished(true);
    const finalScore = score;
    const maxScore = quiz.questions.length;
    const isPassed = finalScore / maxScore >= 0.8;

    // Trigger congratulations confetti
    if (isPassed) {
      confetti({ particleCount: 150, spread: 80 });
    }

    if (user && isPassed) {
      setCertificateData({
        certificateId: `CERT-${foodSlug.toUpperCase()}-${Date.now().toString().slice(-6)}`,
      });
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setCertificateData(null);
  };

  if (loading) {
    return (
      <div className="flex-grow flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="flex-grow flex flex-col justify-center items-center py-20 px-4 space-y-4">
        <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 p-6 rounded-3xl text-center max-w-md space-y-3">
          <XCircle className="h-10 w-10 text-rose-500 mx-auto" />
          <p className="font-bold">No Quiz Available</p>
          <p className="text-sm">There is no quiz seeded for this crop yet.</p>
        </div>
        <Link href="/foods" className="text-emerald-700 font-bold hover:underline">
          &larr; Back to Catalog
        </Link>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIdx];

  return (
    <div className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8 print:p-0 print:bg-white print:text-black">
      {/* Quiz Screen */}
      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key="quiz-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-white dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6 print:hidden"
          >
            {/* Header info */}
            <div className="flex justify-between items-center text-xs font-bold text-slate-500">
              <span className="bg-emerald-50 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 px-3 py-1.5 rounded-full border border-emerald-100 dark:border-emerald-800">
                {quiz.title}
              </span>
              <span>
                Question {currentQuestionIdx + 1} of {quiz.questions.length}
              </span>
            </div>

            {/* Question Text */}
            <h2 className="text-lg sm:text-2xl font-black text-emerald-950 dark:text-white leading-relaxed">
              {currentQuestion.questionText}
            </h2>

            {/* MCQ Options list */}
            <div className="grid grid-cols-1 gap-3.5">
              {currentQuestion.options.map((option: string, idx: number) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctAnswer;
                const showExplanation = isAnswered && (isSelected || isCorrect);

                let optionStyles = 'bg-emerald-50/20 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50';
                if (isAnswered) {
                  if (isCorrect) {
                    optionStyles = 'bg-emerald-600 border-transparent text-white';
                  } else if (isSelected) {
                    optionStyles = 'bg-rose-500 border-transparent text-white';
                  } else {
                    optionStyles = 'bg-slate-50 dark:bg-emerald-950/40 border-slate-100 dark:border-emerald-900/20 text-slate-400 cursor-not-allowed';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={isAnswered}
                    className={`py-4 px-5 rounded-2xl font-bold text-xs md:text-sm border text-left flex items-center justify-between transition-all ${optionStyles}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrect && <CheckCircle className="h-5 w-5 text-white" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-white" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation box */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/50 p-4 rounded-2xl flex items-start space-x-3 text-xs text-amber-800 dark:text-amber-300"
              >
                <Info className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong className="block font-bold mb-0.5">Explanation:</strong>
                  {currentQuestion.explanation}
                </div>
              </motion.div>
            )}

            {/* Navigation buttons */}
            {isAnswered && (
              <div className="flex justify-end pt-4 border-t border-emerald-50 dark:border-emerald-900/40">
                <button
                  onClick={handleNextQuestion}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-2xl text-xs flex items-center space-x-1 shadow-sm"
                >
                  <span>
                    {currentQuestionIdx < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                  </span>
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          /* Finished screen */
          <motion.div
            key="quiz-finished"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8 text-center"
          >
            {/* Standard score summary card */}
            <div className="bg-white dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 p-8 rounded-3xl shadow-sm space-y-6 print:hidden">
              <Award className="h-16 w-16 text-amber-500 mx-auto animate-bounce" />
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-emerald-950 dark:text-white">Quiz Completed!</h2>
                <p className="text-sm text-slate-500">Your score for this topic:</p>
                <span className="text-5xl font-black text-emerald-800 dark:text-emerald-300">
                  {score} / {quiz.questions.length}
                </span>
              </div>

              {score / quiz.questions.length >= 0.8 ? (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 rounded-2xl text-emerald-800 dark:text-emerald-300 text-xs font-semibold leading-relaxed max-w-md mx-auto">
                   Fantastic! You scored 80% or higher and unlocked the official **{quiz.foodSlug !== 'general' ? quiz.foodSlug.charAt(0).toUpperCase() + quiz.foodSlug.slice(1) : 'General Farming'} Certificate**!
                </div>
              ) : (
                <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-4 rounded-2xl text-amber-800 dark:text-amber-300 text-xs font-semibold leading-relaxed max-w-md mx-auto">
                   Score 80% or more to unlock your official printable certification. Try reviewing the crop facts and try again!
                </div>
              )}

              <div className="flex justify-center space-x-3 pt-4">
                <button
                  onClick={resetQuiz}
                  className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold px-6 py-3 rounded-2xl text-xs flex items-center space-x-1.5"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Retry Quiz</span>
                </button>
                <Link
                  href="/foods"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-2xl text-xs flex items-center space-x-1.5 shadow-md"
                >
                  <span>Explore Other Crops</span>
                </Link>
              </div>
            </div>

            {/* Printable Certificate rendering */}
            {score / quiz.questions.length >= 0.8 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center max-w-2xl mx-auto px-4 print:hidden">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center">
                    <Sparkles className="h-4.5 w-4.5 text-amber-500 mr-1" />
                    Unlocked Certificate
                  </span>
                  <button
                    onClick={handlePrint}
                    className="bg-amber-500 hover:bg-amber-600 text-white font-black px-5 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-md"
                  >
                    <Printer className="h-4 w-4" />
                    <span>{t('downloadCert')}</span>
                  </button>
                </div>

                {/* Main printable certificate border box */}
                <div className="max-w-2xl mx-auto bg-amber-50/10 dark:bg-emerald-950/20 p-8 rounded-3xl border-8 border-double border-amber-600/50 shadow-md text-emerald-950 dark:text-white print:border-black print:bg-white print:text-black">
                  <div className="border border-amber-600/30 p-6 flex flex-col justify-between min-h-[350px] relative">
                    
                    {/* Background seal */}
                    <div className="absolute right-6 bottom-6 opacity-10">
                      <Award className="h-44 w-44 text-amber-600" />
                    </div>

                    <div className="text-center space-y-4">
                      <h4 className="text-2xs font-extrabold uppercase tracking-widest text-amber-600">
                        Certificate of Achievement
                      </h4>
                      <h1 className="text-2xl sm:text-3xl font-black italic tracking-wide text-emerald-800 dark:text-white print:text-black">
                        Roots to Routes Academy
                      </h1>
                      <div className="h-[2px] w-24 bg-amber-500 mx-auto" />
                    </div>

                    <div className="text-center space-y-2 py-4">
                      <p className="text-xs italic text-slate-500">This certifies that</p>
                      <h3 className="text-xl font-bold underline decoration-amber-500 decoration-2">
                        {user?.name || 'Farming Apprentice'}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm mx-auto">
                        has successfully completed the curriculum and scored {score}/{quiz.questions.length} on the specialized agricultural exam for:
                      </p>
                      <span className="text-lg font-black text-emerald-700 dark:text-green-400 block pt-1.5 uppercase tracking-wide">
                        {quiz.foodSlug !== 'general' ? quiz.foodSlug.toUpperCase() : 'GENERAL AGRICULTURE'}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 pt-6">
                      <div className="text-left space-y-1">
                        <span>Date: {new Date().toLocaleDateString()}</span>
                        <span className="block text-3xs font-medium text-slate-400">Roots to Routes Academy</span>
                      </div>
                      <div className="text-right space-y-1">
                        <span>ID: {certificateData?.certificateId || 'CERT-GENERAL-SAMPLE'}</span>
                        <span className="block text-3xs font-medium text-slate-400">Authenticated Record</span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}



