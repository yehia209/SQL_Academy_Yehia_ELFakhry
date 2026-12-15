/**
 * ═══════════════════════════════════════════════════════════════
 * Yehia Khalaf SQL Academy
 * Interactive SQL Server Learning Platform
 * 
 * Owner: Yehia Khalaf (بشمهندس يحيي خلف)
 * University: Faculty of CS & AI — Beni Suef University
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════════════════════════
 */

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { useUserProgress } from './store/useStore';
import { enhancedLevels, totalEnhancedLessons, totalEnhancedXP, type EnhancedLesson } from './data/enhancedLessons';
import { dbFundamentalsLevels, totalDbLessons } from './data/databaseFundamentals';
import { interviewQuestions } from './data/interviewQuestions';

// Components
import Footer from './components/Footer';
import EnhancedLessonView from './components/EnhancedLessonView';
import SQLLabs from './sqllabs/SQLLabs';
import InterviewPage from './components/InterviewPage';
import AchievementsPage from './components/AchievementsPage';
import AboutPage from './components/AboutPage';

type Page = 'home' | 'lessons' | 'lesson-view' | 'playground' | 'interview' | 'achievements' | 'about';

// ═══════════════════════════════════════════════════════════════
// LOADING SCREEN
// ═══════════════════════════════════════════════════════════════

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ backgroundColor: '#0a0a1a' }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <motion.div
        className="relative z-10 text-center"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="text-7xl mb-6"
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          🎓
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl font-black mb-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          YK SQL Academy
        </motion.h1>

        <motion.p
          className="text-gray-400 text-lg mb-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          by <span className="text-cyan-400 font-semibold">Yehia Khalaf</span>
        </motion.p>

        <motion.p
          className="text-gray-500 text-sm mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Learn SQL Server from Zero to Hero 🚀
        </motion.p>

        <motion.div
          className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, delay: 0.5, ease: 'easeInOut' }}
          />
        </motion.div>

        <motion.p
          className="text-gray-600 text-xs mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          © 2026 Yehia Khalaf. All Rights Reserved.
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════════════════════════════

function Navbar({ currentPage, onNavigate, xp, level, streak }: {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  xp: number;
  level: number;
  streak: number;
}) {
  const { lang, setLang, t, isRTL } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home' as Page, label: t('nav.home'), icon: '🏠' },
    { id: 'lessons' as Page, label: t('nav.lessons'), icon: '📚' },
    { id: 'playground' as Page, label: t('nav.playground'), icon: '🧪' },
    { id: 'interview' as Page, label: t('nav.interview'), icon: '🎯' },
    { id: 'achievements' as Page, label: t('nav.progress'), icon: '🏆' },
    { id: 'about' as Page, label: t('nav.about'), icon: '👨‍💻' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`flex items-center justify-between h-16 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {/* Logo */}
          <motion.button
            onClick={() => onNavigate('home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className="text-2xl">🎓</span>
            <div>
              <span className="text-sm sm:text-lg font-bold whitespace-nowrap bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                YK SQL Academy
              </span>
            </div>
          </motion.button>

          {/* Nav Items */}
          <div className={`hidden md:flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className={isRTL ? 'ml-1' : 'mr-1'}>{item.icon}</span>
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Right Side */}
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-white text-lg cursor-pointer"
            >
              {menuOpen ? '✕' : '☰'}
            </button>

            {/* Language Toggle */}
            <motion.button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-3 py-1.5 rounded-xl glass text-sm font-bold cursor-pointer hover:bg-white/10 transition-colors"
            >
              {lang === 'en' ? '🌍 AR' : '🌍 EN'}
            </motion.button>

            {/* Stats */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <span className="text-sm">⚡</span>
                <span className="text-sm font-bold text-yellow-400">{xp}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <span className="text-sm">🎖️</span>
                <span className="text-sm font-bold text-purple-400">Lv.{level}</span>
              </div>
              {streak > 0 && (
                <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/20">
                  <span className="text-sm">🔥</span>
                  <span className="text-sm font-bold text-orange-400">{streak}</span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Mobile menu: a tappable grid instead of a strip you have to swipe */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-gray-950/95 backdrop-blur"
          >
            <div className={`px-4 py-3 grid grid-cols-2 gap-2 ${isRTL ? 'rtl' : ''}`}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setMenuOpen(false); }}
                  className={`flex items-center gap-2 px-3 py-3 rounded-xl text-sm font-semibold cursor-pointer ${
                    currentPage === item.id
                      ? 'bg-cyan-500/15 text-white border border-cyan-500/30'
                      : 'bg-white/5 text-gray-300 border border-white/10'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ═══════════════════════════════════════════════════════════════
// HOME PAGE
// ═══════════════════════════════════════════════════════════════

function HomePage({ onNavigate, xp, level, completedLessons }: {
  onNavigate: (page: Page) => void;
  xp: number;
  level: number;
  completedLessons: number;
}) {
  const { lang, t, isRTL } = useLanguage();

  const features = [
    {
      icon: '📚',
      title: t('features.lessons.title'),
      description: `${totalEnhancedLessons + totalDbLessons} ${t('features.lessons.desc')}`,
      color: 'from-cyan-500 to-blue-600',
      page: 'lessons' as Page,
    },
    {
      icon: '🧪',
      title: t('features.playground.title'),
      description: t('features.playground.desc'),
      color: 'from-purple-500 to-pink-600',
      page: 'playground' as Page,
    },
    {
      icon: '🎯',
      title: t('features.interview.title'),
      description: `${interviewQuestions.length}+ ${t('features.interview.desc')}`,
      color: 'from-orange-500 to-red-600',
      page: 'interview' as Page,
    },
    {
      icon: '🏆',
      title: t('features.gamification.title'),
      description: t('features.gamification.desc'),
      color: 'from-green-500 to-emerald-600',
      page: 'achievements' as Page,
    },
  ];

  const stats = [
    { label: t('stats.totalLessons'), value: totalEnhancedLessons + totalDbLessons, icon: '📖' },
    { label: t('stats.totalXP'), value: `${totalEnhancedXP}+`, icon: '⚡' },
    { label: t('stats.interviewQ'), value: `${interviewQuestions.length}+`, icon: '🎯' },
    { label: t('stats.skillLevels'), value: '3', icon: '🎖️' },
  ];

  return (
    <div className={`min-h-screen ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">
                {t('home.badge')} <span className="text-cyan-400 font-semibold">Yehia Khalaf</span>
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                {t('home.title1')}
              </span>
              <br />
              <span className="text-white">{t('home.title2')}</span>
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              {t('home.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                onClick={() => onNavigate('lessons')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg shadow-lg shadow-cyan-500/25 cursor-pointer hover:shadow-cyan-500/40 transition-shadow"
              >
                {t('home.startLearning')}
              </motion.button>
              <motion.button
                onClick={() => onNavigate('playground')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl glass text-white font-bold text-lg cursor-pointer hover:bg-white/10 transition-colors"
              >
                {t('home.openLab')}
              </motion.button>
            </div>
          </motion.div>

          {/* Progress */}
          {completedLessons > 0 && (
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 max-w-md mx-auto glass rounded-2xl p-6"
            >
              <h3 className="text-white font-bold mb-3">{t('home.yourProgress')}</h3>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-400">{t('home.level')} {level}</span>
                <span className="text-cyan-400 font-bold">{xp} XP</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((xp % 200) / 2, 100)}%` }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </div>
              <p className="text-gray-500 text-xs mt-2">
                {completedLessons}/{totalEnhancedLessons} {t('home.lessonsCompleted')}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass rounded-2xl p-5 text-center card-hover"
            >
              <span className="text-3xl">{stat.icon}</span>
              <p className="text-2xl font-black text-white mt-2">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              {t('features.title')}
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              {t('features.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.button
                key={feature.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(feature.page)}
                className={`glass rounded-2xl p-6 ${isRTL ? 'text-right' : 'text-left'} card-hover cursor-pointer group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              {t('roadmap.title')}
            </h2>
            <p className="text-gray-400">{t('roadmap.subtitle')}</p>
          </motion.div>

          <div className="space-y-6">
            {enhancedLevels.map((lvl, i) => (
              <motion.div
                key={lvl.level}
                initial={{ x: isRTL ? 50 : -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-4xl">{lvl.icon}</span>
                  <div>
                    <h3 className={`text-xl font-bold bg-gradient-to-r ${lvl.color} bg-clip-text text-transparent`}>
                      {lvl.title[lang]}
                    </h3>
                    <p className="text-gray-400 text-sm">{lvl.description[lang]}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {lvl.lessons.map((lesson) => (
                    <span
                      key={lesson.id}
                      className="px-3 py-1 rounded-lg bg-white/5 text-gray-300 text-xs border border-white/10"
                    >
                      {lesson.icon} {lesson.title[lang]}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center glass rounded-3xl p-10"
        >
          <span className="text-5xl mb-4 block">🚀</span>
          <h2 className="text-3xl font-black text-white mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-gray-400 mb-8">
            {t('cta.subtitle')}
          </p>
          <motion.button
            onClick={() => onNavigate('lessons')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-lg shadow-lg shadow-purple-500/25 cursor-pointer"
          >
            {t('cta.button')}
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// LESSONS PAGE
// ═══════════════════════════════════════════════════════════════

function LessonsPage({ completedLessons, onSelectLesson }: {
  completedLessons: string[];
  onSelectLesson: (lesson: EnhancedLesson) => void;
}) {
  const { lang, t, isRTL } = useLanguage();
  const [track, setTrack] = useState<'sql' | 'db'>('sql');
  const levels = track === 'sql' ? enhancedLevels : dbFundamentalsLevels;

  const trackOptions = [
    {
      id: 'sql' as const,
      icon: '🧪',
      label: lang === 'ar' ? 'مسار SQL' : 'SQL track',
      count: totalEnhancedLessons,
    },
    {
      id: 'db' as const,
      icon: '🗄️',
      label: lang === 'ar' ? 'أساسيات قواعد البيانات' : 'Database Fundamentals',
      count: totalDbLessons,
    },
  ];

  return (
    <div className={`min-h-screen pt-28 pb-16 px-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t('lessons.title')}
          </h1>
          <p className="text-gray-400 text-lg">{t('lessons.subtitle')}</p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <span className="text-green-400 text-sm font-bold">
              {completedLessons.length} / {levels.reduce((a, l) => a + l.lessons.length, 0)} {t('lessons.completed')}
            </span>
          </div>
        </motion.div>

        {/* Track switcher: SQL Academy vs Database Fundamentals */}
        <div className={`flex flex-wrap items-center justify-center gap-2 mb-10 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {trackOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setTrack(option.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all border ${
                track === option.id
                  ? 'bg-cyan-500/15 text-white border-cyan-500/40'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:text-white'
              }`}
            >
              <span className="mr-1">{option.icon}</span>
              {option.label}
              <span className="text-gray-500 font-normal"> ({option.count})</span>
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {levels.map((levelGroup, groupIdx) => {
            const completedInGroup = levelGroup.lessons.filter(l =>
              completedLessons.includes(l.id)
            ).length;
            const progress = levelGroup.lessons.length > 0 
              ? (completedInGroup / levelGroup.lessons.length) * 100 
              : 0;

            return (
              <motion.div
                key={levelGroup.level}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: groupIdx * 0.2 }}
              >
                <div className={`flex items-center gap-4 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-4xl">{levelGroup.icon}</span>
                  <div className="flex-1">
                    <h2 className={`text-2xl font-bold bg-gradient-to-r ${levelGroup.color} bg-clip-text text-transparent`}>
                      {levelGroup.title[lang]}
                    </h2>
                    <p className="text-gray-500 text-sm">{levelGroup.description[lang]}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex-1 max-w-xs h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${levelGroup.color} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1, delay: groupIdx * 0.3 }}
                        />
                      </div>
                      <span className="text-gray-500 text-xs">
                        {completedInGroup}/{levelGroup.lessons.length}
                      </span>
                    </div>
                  </div>
                </div>

                {levelGroup.lessons.length === 0 ? (
                  <div className="glass rounded-2xl p-8 text-center">
                    <span className="text-4xl block mb-3">🚧</span>
                    <p className="text-gray-400">
                      {lang === 'ar' ? 'قريبًا...' : 'Coming Soon...'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {levelGroup.lessons.map((lesson, i) => {
                      const isCompleted = completedLessons.includes(lesson.id);

                      return (
                        <motion.button
                          key={lesson.id}
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: groupIdx * 0.2 + i * 0.1 }}
                          whileHover={{ scale: 1.03, y: -4 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onSelectLesson(lesson)}
                          className={`relative glass rounded-2xl p-5 ${isRTL ? 'text-right' : 'text-left'} transition-all cursor-pointer ${
                            isCompleted ? 'border-green-500/30 bg-green-500/5' : 'hover:bg-white/5'
                          }`}
                        >
                          <div className={`absolute top-3 ${isRTL ? 'left-3' : 'right-3'}`}>
                            {isCompleted ? (
                              <span className="px-2 py-1 rounded-lg bg-green-500/20 text-green-400 text-xs font-bold">
                                ✓ {t('lessons.completed')}
                              </span>
                            ) : (
                              <span className="px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 text-xs font-bold">
                                {t('lessons.new')}
                              </span>
                            )}
                          </div>

                          <span className="text-3xl block mb-3">{lesson.icon}</span>
                          <h3 className={`text-white font-bold text-lg mb-1 ${isRTL ? 'pl-16' : 'pr-16'}`}>
                            {lesson.title[lang]}
                          </h3>
                          <p className="text-gray-500 text-sm mb-3">
                            {lesson.description[lang]}
                          </p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2 py-1 rounded-lg bg-yellow-500/10 text-yellow-400 text-xs font-bold">
                              ⚡ {lesson.xp} {t('lessons.xp')}
                            </span>
                            <span className="px-2 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-bold">
                              ⏱️ {lesson.duration}
                            </span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedLesson, setSelectedLesson] = useState<EnhancedLesson | null>(null);

  const { progress, addXP, completeLesson, completeChallenge } = useUserProgress();

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    setSelectedLesson(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectLesson = useCallback((lesson: EnhancedLesson) => {
    setSelectedLesson(lesson);
    setCurrentPage('lesson-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCompleteLesson = useCallback((lessonId: string, xp: number) => {
    completeLesson(lessonId);
    completeChallenge(lessonId);
    addXP(xp);
  }, [completeLesson, completeChallenge, addXP]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigate}
            xp={progress.xp}
            level={progress.level}
            completedLessons={progress.completedLessons.length}
          />
        );
      case 'lessons':
        return (
          <LessonsPage
            completedLessons={progress.completedLessons}
            onSelectLesson={handleSelectLesson}
          />
        );
      case 'lesson-view':
        if (!selectedLesson) {
          setCurrentPage('lessons');
          return null;
        }
        return (
          <EnhancedLessonView
            lesson={selectedLesson}
            isCompleted={progress.completedLessons.includes(selectedLesson.id)}
            onComplete={handleCompleteLesson}
            onBack={() => navigate('lessons')}
          />
        );
      case 'playground':
        return <SQLLabs />;
      case 'interview':
        return <InterviewPage />;
      case 'achievements':
        return <AchievementsPage progress={progress} />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={navigate} xp={progress.xp} level={progress.level} completedLessons={progress.completedLessons.length} />;
    }
  };

  return (
    <div className="min-h-screen text-white font-sans" style={{ backgroundColor: '#0a0a1a' }}>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar
            currentPage={currentPage}
            onNavigate={navigate}
            xp={progress.xp}
            level={progress.level}
            streak={progress.streak}
          />

          <main className="relative">
            <AnimatePresence mode="wait">
              <div key={currentPage + (selectedLesson?.id || '')}>
                {renderPage()}
              </div>
            </AnimatePresence>
          </main>

          <Footer onNavigate={(page) => navigate(page as Page)} />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
