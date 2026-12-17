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
import { enhancedLevels, totalEnhancedLessons, type EnhancedLesson } from './data/enhancedLessons';
import { dbFundamentalsLevels, totalDbLessons } from './data/databaseFundamentals';
import { dbDesignLevels, totalDbDesignLessons } from './data/databaseDesign';
import { dbDesignLevels2, totalDbDesign2Lessons } from './data/databaseDesign2';
import { dbDesignLevels3, totalDbDesign3Lessons } from './data/databaseDesign3';
import { dbDesignLevels4, totalDbDesign4Lessons } from './data/databaseDesign4';
import { LESSON_XP, LEVEL_BONUS_XP, lessonXp, levelOfLesson, totalLessons, totalAvailableXP } from './lib/xp';
import { findLessonById, lessonHash, labsHash, pageHash, readHash, revisionHash } from './lib/links';

const dbExtraLessons = totalDbDesignLessons + totalDbDesign2Lessons + totalDbDesign3Lessons + totalDbDesign4Lessons;
import { interviewQuestions } from './data/interviewQuestions';

// Components
import Footer from './components/Footer';
import Icon, { type IconName } from './components/Icon';
import EnhancedLessonView from './components/EnhancedLessonView';
import SQLLabs from './sqllabs/SQLLabs';
import InterviewPage from './components/InterviewPage';
import RevisionPage from './components/RevisionPage';
import AchievementCardsPage from './components/AchievementCardsPage';
import DailyPage from './components/DailyPage';
import AchievementsPage from './components/AchievementsPage';
import AboutPage from './components/AboutPage';

type Page = 'home' | 'lessons' | 'lesson-view' | 'revision' | 'cards' | 'daily' | 'playground' | 'interview' | 'achievements' | 'about';

const UNIT_ICONS: IconName[] = ['layers', 'table', 'code', 'database', 'terminal', 'chart'];

// ═══════════════════════════════════════════════════════════════
// LOADING SCREEN
// ═══════════════════════════════════════════════════════════════

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--bg)' }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="icon-tile icon-tile-lg mb-5" style={{ color: 'var(--accent)' }}>
          <Icon name="cap" size={22} />
        </div>
        <p className="text-lg font-semibold tracking-tight">YK SQL Academy</p>
        <p className="text-sm mt-1 faint">by Yehia Khalaf</p>
        <div className="track w-48 mt-6">
          <motion.span
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            style={{ display: 'block', height: '100%', background: 'var(--accent)', borderRadius: 999 }}
          />
        </div>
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

  const navItems: { id: Page; label: string; icon: IconName }[] = [
    { id: 'home', label: t('nav.home'), icon: 'home' },
    { id: 'lessons', label: t('nav.lessons'), icon: 'bookOpen' },
    { id: 'revision', label: t('nav.revision'), icon: 'layers' },
    { id: 'daily', label: t('nav.daily'), icon: 'bulb' },
    { id: 'playground', label: t('nav.playground'), icon: 'flask' },
    { id: 'interview', label: t('nav.interview'), icon: 'target' },
    { id: 'achievements', label: t('nav.progress'), icon: 'trophy' },
    { id: 'about', label: t('nav.about'), icon: 'user' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`flex items-center justify-between h-16 ${isRTL ? 'flex-row-reverse' : ''}`}>

          {/* Brand */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <span
              className="icon-tile icon-tile-sm"
              style={{ color: 'var(--accent)', background: 'var(--accent-soft)', borderColor: 'var(--accent-line)' }}
            >
              <Icon name="cap" size={16} />
            </span>
            <span className="text-[15px] font-semibold tracking-tight whitespace-nowrap">
              YK SQL Academy
            </span>
          </button>

          {/* Desktop nav */}
          <div className={`hidden md:flex items-center gap-0.5 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {navItems.map((item) => {
              const active = currentPage === item.id || (currentPage === 'lesson-view' && item.id === 'lessons');
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-3 h-9 rounded-lg text-[13.5px] font-medium cursor-pointer transition-colors ${
                    active ? 'text-white' : 'muted hover:text-white'
                  }`}
                  style={active ? { background: 'var(--surface-2)', color: 'var(--text)' } : undefined}
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right side */}
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={17} />
            </button>

            <span className="hidden sm:inline-flex">
              <button
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="btn btn-sm btn-ghost"
                aria-label="Switch language"
              >
                <Icon name="globe" size={15} />
                {lang === 'en' ? 'AR' : 'EN'}
              </button>
            </span>

            <div className="flex items-center gap-1.5">
              <span className="badge badge-warning mono" title="XP">
                <Icon name="zap" size={13} />
                {xp}
              </span>
              <span className="hidden sm:inline-flex badge badge-violet mono" title="Level">
                <Icon name="award" size={13} />
                {level}
              </span>
              {streak > 0 && (
                <span className="badge hidden sm:inline-flex mono" title="Streak" style={{ color: 'var(--warning)' }}>
                  <Icon name="flame" size={13} />
                  {streak}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="md:hidden overflow-hidden"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <div className={`px-4 py-3 grid grid-cols-2 gap-2 ${isRTL ? 'rtl' : ''}`}>
              {navItems.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { onNavigate(item.id); setMenuOpen(false); }}
                    className={`flex items-center gap-2 px-3 h-11 rounded-lg text-sm font-medium cursor-pointer ${
                      active ? 'text-white' : 'muted'
                    }`}
                    style={{
                      background: active ? 'var(--accent-soft)' : 'var(--surface-2)',
                      border: `1px solid ${active ? 'var(--accent-line)' : 'var(--border)'}`,
                    }}
                  >
                    <Icon name={item.icon} size={16} />
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className={`px-4 pb-4 ${isRTL ? 'rtl' : ''}`}>
              <button
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="btn w-full justify-between"
              >
                <span className="flex items-center gap-2">
                  <Icon name="globe" size={15} />
                  {lang === 'en' ? 'العربية' : 'English'}
                </span>
                <span className="mono text-xs faint">{lang === 'en' ? 'AR' : 'EN'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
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

  const features: { icon: IconName; title: string; description: string; page: Page }[] = [
    {
      icon: 'bookOpen',
      title: t('features.lessons.title'),
      description: `${totalEnhancedLessons + totalDbLessons + dbExtraLessons} ${t('features.lessons.desc')}`,
      page: 'lessons',
    },
    {
      icon: 'flask',
      title: t('features.playground.title'),
      description: t('features.playground.desc'),
      page: 'playground',
    },
    {
      icon: 'target',
      title: t('features.interview.title'),
      description: `${interviewQuestions.length}+ ${t('features.interview.desc')}`,
      page: 'interview',
    },
    {
      icon: 'trophy',
      title: t('features.gamification.title'),
      description: t('features.gamification.desc'),
      page: 'achievements',
    },
  ];

  const stats: { label: string; value: string | number; icon: IconName }[] = [
    { label: t('stats.totalLessons'), value: totalLessons, icon: 'book' },
    { label: t('stats.totalXP'), value: `${totalAvailableXP}+`, icon: 'zap' },
    { label: t('stats.interviewQ'), value: `${interviewQuestions.length}+`, icon: 'target' },
    { label: t('stats.skillLevels'), value: '3', icon: 'award' },
  ];

  return (
    <div className={`min-h-screen ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className={`grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center ${isRTL ? 'text-right' : ''}`}>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge badge-accent mb-6">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--success)' }} />
                {t('home.badge')}
              </span>

              <h1 className="display mb-5">
                {t('home.title1')}
                <br />
                <span style={{ color: 'var(--text-muted)' }}>{t('home.title2')}</span>
              </h1>

              <p className="lead max-w-xl mb-8">{t('home.subtitle').replace('{n}', String(totalLessons))}</p>

              <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                <button onClick={() => onNavigate('lessons')} className="btn btn-primary btn-lg">
                  {t('home.startLearning')}
                  <Icon name="arrowRight" size={17} />
                </button>
                <button onClick={() => onNavigate('playground')} className="btn btn-lg">
                  <Icon name="flask" size={17} />
                  {t('home.openLab')}
                </button>
              </div>
            </motion.div>

            {/* Code panel */}
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="panel overflow-hidden hidden lg:block"
            >
              <div className="flex items-center gap-2 px-4 h-10" style={{ borderBottom: '1px solid var(--border)' }}>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3a4150' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3a4150' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#3a4150' }} />
                <span className="ml-2 text-xs faint mono">query.sql</span>
              </div>
              <pre className="p-5 mono text-[13px] leading-6 overflow-x-auto" style={{ color: 'var(--text-muted)' }}>
{`SELECT   s.FirstName,
         COUNT(c.CourseID) AS Courses
FROM     Students s
JOIN     Enrollments e ON e.StudentID = s.StudentID
JOIN     Courses c     ON c.CourseID  = e.CourseID
GROUP BY s.FirstName
ORDER BY Courses DESC;`}
              </pre>
              <div className="px-5 py-3 flex items-center gap-2" style={{ borderTop: '1px solid var(--border)' }}>
                <span className="badge badge-success">
                  <Icon name="check" size={13} />
                  8 rows · 2 ms
                </span>
                <span className="text-xs faint">graded on the real engine</span>
              </div>
            </motion.div>
          </div>

          {/* Progress */}
          {completedLessons > 0 && (
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="panel p-5 mt-10 max-w-xl"
            >
              <div className={`flex items-center justify-between mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <h3 className="h3">{t('home.yourProgress')}</h3>
                <span className="badge mono">
                  {t('home.level')} {level} · {xp} XP
                </span>
              </div>
              <div className="track">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((xp % 200) / 2, 100)}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
              <p className="text-xs faint mt-2">
                {completedLessons}/{totalEnhancedLessons} {t('home.lessonsCompleted')}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto panel grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.08 + i * 0.04 }}
              className="p-5"
              style={{
                borderColor: 'var(--border)',
                borderTop: i > 1 ? '1px solid var(--border)' : undefined,
                borderLeft: i % 2 === 1 ? '1px solid var(--border)' : undefined,
              }}
            >
              <div className="flex items-center gap-2 faint">
                <Icon name={stat.icon} size={14} />
                <span className="kpi-label">{stat.label}</span>
              </div>
              <p className="kpi mt-2.5">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow mb-3">Platform</p>
            <h2 className="h2 mb-3">{t('features.title')}</h2>
            <p className="muted">{t('features.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {features.map((feature, i) => {
              const featured = i === 0;
              return (
                <motion.button
                  key={feature.title}
                  initial={{ y: 12, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => onNavigate(feature.page)}
                  className={`panel panel-hover cursor-pointer group ${
                    featured ? 'md:col-span-2 p-7' : 'p-6'
                  } ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  <div className={`flex items-start justify-between gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="min-w-0">
                      <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="icon-tile">
                          <Icon name={feature.icon} size={19} />
                        </span>
                        <h3 className={featured ? 'text-[19px] font-semibold tracking-tight' : 'h3'}>{feature.title}</h3>
                      </div>
                      <p className={`text-sm muted leading-relaxed ${featured ? 'mt-3 max-w-xl' : 'mt-2.5'}`}>
                        {feature.description}
                      </p>
                      {featured && (
                        <div className={`flex flex-wrap gap-1.5 mt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <span className="badge badge-accent mono">{totalEnhancedLessons} SQL</span>
                          <span className="badge badge-accent mono">{totalDbLessons + dbExtraLessons} Database</span>
                        </div>
                      )}
                    </div>
                    <span className="faint transition-transform group-hover:translate-x-0.5 flex-none mt-1" style={isRTL ? { transform: 'scaleX(-1)' } : undefined}>
                      <Icon name="arrowRight" size={18} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <p className="eyebrow mb-3">Roadmap</p>
            <h2 className="h2 mb-3">{t('roadmap.title')}</h2>
            <p className="muted">{t('roadmap.subtitle')}</p>
          </div>

          <div className="space-y-3">
            {enhancedLevels.map((lvl, i) => (
              <motion.div
                key={lvl.level}
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="panel p-5"
              >
                <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="icon-tile icon-tile-sm mono text-xs font-semibold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="h3">{lvl.title[lang]}</h3>
                    <p className="text-sm muted mt-1">{lvl.description[lang]}</p>
                    <div className={`flex flex-wrap gap-1.5 mt-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {lvl.lessons.map((lesson) => (
                        <span key={lesson.id} className="badge font-normal">
                          {lesson.title[lang]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto panel p-10 text-center"
          style={{ background: 'linear-gradient(180deg, rgba(34,211,238,0.06), transparent 60%), var(--surface)' }}
        >
          <span className="icon-tile icon-tile-lg mx-auto mb-5">
            <Icon name="sparkles" size={20} />
          </span>
          <h2 className="h2 mb-3">{t('cta.title')}</h2>
          <p className="muted max-w-lg mx-auto mb-7">{t('cta.subtitle')}</p>
          <button onClick={() => onNavigate('lessons')} className="btn btn-primary btn-lg">
            {t('cta.button')}
            <Icon name="arrowRight" size={17} />
          </button>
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
  const levels = track === 'sql'
    ? enhancedLevels
    : [...dbFundamentalsLevels, ...dbDesignLevels, ...dbDesignLevels2, ...dbDesignLevels3, ...dbDesignLevels4];

  // the single card the page is really about: where to go next in this track
  const nextLesson = levels
    .flatMap((group) => group.lessons)
    .find((lesson) => !completedLessons.includes(lesson.id));

  const trackOptions: { id: 'sql' | 'db'; icon: IconName; label: string; desc: string; count: number }[] = [
    {
      id: 'sql',
      icon: 'flask',
      label: lang === 'ar' ? 'مسار SQL' : 'SQL track',
      desc: lang === 'ar' ? 'تكتب الاستعلام وتشغّله وتشوف النتيجة.' : 'Write queries, run them, get graded on the result.',
      count: totalEnhancedLessons,
    },
    {
      id: 'db',
      icon: 'database',
      label: lang === 'ar' ? 'أساسيات قواعد البيانات' : 'Database Fundamentals',
      desc: lang === 'ar' ? 'مفاهيم قواعد البيانات من سلايدات المادة والكتاب.' : 'Database concepts from the course slides and the textbook.',
      count: totalDbLessons + dbExtraLessons,
    },
  ];

  const totalInTrack = levels.reduce((a, l) => a + l.lessons.length, 0);
  const completedInTrack = levels.reduce(
    (a, l) => a + l.lessons.filter((lesson) => completedLessons.includes(lesson.id)).length,
    0,
  );

  return (
    <div className={`min-h-screen pt-28 pb-16 px-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`mb-8 ${isRTL ? 'text-right' : ''}`}
        >
          <p className="eyebrow mb-3">{t('nav.lessons')}</p>
          <div className={`flex flex-wrap items-end justify-between gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div>
              <h1 className="h2 mb-2" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}>
                {t('lessons.title')}
              </h1>
              <p className="muted">{t('lessons.subtitle')}</p>
            </div>
            <span className="badge badge-success mono">
              <Icon name="check" size={13} />
              {completedInTrack} / {totalInTrack} {t('lessons.completed')}
            </span>
          </div>
        </motion.div>

        {/* Track switcher */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 ${isRTL ? 'text-right' : ''}`}
        >
          {trackOptions.map((option) => {
            const active = track === option.id;
            return (
              <button
                key={option.id}
                onClick={() => setTrack(option.id)}
                className={`panel panel-hover p-4 cursor-pointer flex items-center gap-3 ${
                  isRTL ? 'flex-row-reverse text-right' : 'text-left'
                }`}
                style={
                  active
                    ? { borderColor: 'var(--accent-line)', background: 'var(--accent-soft)' }
                    : undefined
                }
              >
                <span className="icon-tile" style={active ? { color: 'var(--accent)', background: 'rgba(34,211,238,0.14)', borderColor: 'var(--accent-line)' } : undefined}>
                  <Icon name={option.icon} size={18} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold truncate">{option.label}</span>
                  <span className="block text-xs faint mono mt-0.5">{option.count} {lang === 'ar' ? 'درس' : 'lessons'}</span>
                  <span className="block text-[11px] muted mt-1 leading-snug">{option.desc}</span>
                </span>
                {active && (
                  <span style={{ color: 'var(--accent)' }}>
                    <Icon name="check" size={17} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {nextLesson && (
          <motion.button
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={() => onSelectLesson(nextLesson)}
            className={`panel panel-hover panel-hero w-full p-4 mb-10 flex items-center gap-4 cursor-pointer ${
              isRTL ? 'flex-row-reverse text-right' : 'text-left'
            }`}
          >
            <span className="icon-tile" style={{ color: 'var(--accent)', background: 'rgba(34,211,238,0.14)', borderColor: 'var(--accent-line)' }}>
              <Icon name="play" size={15} />
            </span>
            <span className="flex-1 min-w-0">
              <span className="kpi-label block">{lang === 'ar' ? 'التالي' : 'Next up'}</span>
              <span className="block text-[15px] font-semibold mt-1 leading-snug">{nextLesson.title[lang]}</span>
              <span className="rule block mt-0.5">{nextLesson.description[lang]}</span>
            </span>
            <span className="badge mono flex-shrink-0 hidden sm:inline-flex">
              <Icon name="zap" size={12} />
              {lessonXp()} XP
            </span>
            <span style={{ color: 'var(--accent)' }} className="flex-shrink-0">
              <Icon name={isRTL ? 'arrowLeft' : 'arrowRight'} size={17} />
            </span>
          </motion.button>
        )}

        <div className="space-y-10">
          {levels.map((levelGroup, groupIdx) => {
            const completedInGroup = levelGroup.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const progress = levelGroup.lessons.length > 0
              ? (completedInGroup / levelGroup.lessons.length) * 100
              : 0;

            return (
              <motion.div
                key={levelGroup.level}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: groupIdx * 0.05 }}
              >
                <div className={`flex items-start gap-4 mb-5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="icon-tile">
                    <Icon name={UNIT_ICONS[groupIdx % UNIT_ICONS.length]} size={18} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className={`flex items-baseline justify-between gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <h2 className="h3">{levelGroup.title[lang]}</h2>
                      <span className="text-xs faint mono">{completedInGroup}/{levelGroup.lessons.length}</span>
                    </div>
                    <p className="text-sm muted mt-1">{levelGroup.description[lang]}</p>
                    <div className="track mt-3">
                      <motion.span
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.6, delay: groupIdx * 0.05 }}
                      />
                    </div>
                  </div>
                </div>

                {levelGroup.lessons.length === 0 ? (
                  <div className="panel p-8 text-center">
                    <span className="icon-tile mx-auto mb-3">
                      <Icon name="clock" size={18} />
                    </span>
                    <p className="muted text-sm">
                      {lang === 'ar' ? 'قريبًا...' : 'Coming soon'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {levelGroup.lessons.map((lesson, i) => {
                      const isCompleted = completedLessons.includes(lesson.id);
                      return (
                        <motion.button
                          key={lesson.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: Math.min(groupIdx * 0.05 + i * 0.02, 0.3) }}
                          onClick={() => onSelectLesson(lesson)}
                          className={`panel panel-hover p-4 cursor-pointer flex flex-col ${
                            isRTL ? 'text-right' : 'text-left'
                          }`}
                          style={isCompleted ? { borderColor: 'rgba(52,211,153,.28)' } : undefined}
                        >
                          <div className={`flex items-start justify-between gap-3 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <span className="icon-tile icon-tile-sm">
                              <Icon name={track === 'db' ? 'database' : 'table'} size={15} />
                            </span>
                            {isCompleted && (
                              <span className="badge badge-success">
                                <Icon name="check" size={12} />
                                {t('lessons.completed')}
                              </span>
                            )}
                          </div>

                          <h3 className="text-[15px] font-semibold leading-snug mb-1.5">
                            {lesson.title[lang]}
                          </h3>
                          <p className="text-[13px] muted leading-relaxed flex-1">
                            {lesson.description[lang]}
                          </p>

                          <div className={`flex items-center gap-2 mt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <span className="badge mono">
                              <Icon name="zap" size={12} />
                              {lessonXp()} {t('lessons.xp')}
                            </span>
                            <span className="badge mono">
                              <Icon name="clock" size={12} />
                              {lesson.duration}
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
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    const route = readHash();
    if (route.page === 'lesson') return 'lesson-view';
    if (route.page === 'labs') return 'playground';
    return route.page as Page;
  });
  const [selectedLesson, setSelectedLesson] = useState<EnhancedLesson | null>(() => {
    const route = readHash();
    return route.page === 'lesson' ? findLessonById(route.lessonId) ?? null : null;
  });
  const [dailyDate, setDailyDate] = useState<string | undefined>(() => {
    const route = readHash();
    return route.page === 'daily' ? route.dateSlug : undefined;
  });
  const [revisionUnit, setRevisionUnit] = useState<string | undefined>(() => {
    const route = readHash();
    return route.page === 'revision' ? route.unitSlug : undefined;
  });
  const [labChallengeId, setLabChallengeId] = useState<string | undefined>(() => {
    const route = readHash();
    return route.page === 'labs' ? route.challengeId : undefined;
  });

  const { progress, addXP, completeLesson, completeChallenge } = useUserProgress();

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    setSelectedLesson(null);
    window.history.replaceState(null, '', pageHash(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectLesson = useCallback((lesson: EnhancedLesson) => {
    setSelectedLesson(lesson);
    setCurrentPage('lesson-view');
    window.history.replaceState(null, '', lessonHash(lesson.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // a link opened (or edited) in the address bar lands on its lesson or challenge
  useEffect(() => {
    const onHashChange = () => {
      const route = readHash();
      if (route.page === 'lesson') {
        const lesson = findLessonById(route.lessonId);
        if (lesson) {
          setSelectedLesson(lesson);
          setCurrentPage('lesson-view');
          return;
        }
      }
      if (route.page === 'labs') {
        setLabChallengeId(route.challengeId);
        setCurrentPage('playground');
        return;
      }
      if (route.page === 'daily') {
        setDailyDate(route.dateSlug);
        setCurrentPage('daily');
        return;
      }
      if (route.page === 'revision') {
        setRevisionUnit(route.unitSlug);
        setCurrentPage('revision');
        return;
      }
      setSelectedLesson(null);
      setCurrentPage(route.page as Page);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleCompleteLesson = useCallback((lessonId: string) => {
    completeLesson(lessonId);
    completeChallenge(lessonId);
    addXP(LESSON_XP);

    // 50 XP more the moment the level this lesson belongs to reaches 100%
    const level = levelOfLesson(lessonId);
    const levelIsFull = level && level.lessons.every(
      (l) => l.id === lessonId || progress.completedLessons.includes(l.id)
    );
    if (levelIsFull) addXP(LEVEL_BONUS_XP);
  }, [completeLesson, completeChallenge, addXP, progress.completedLessons]);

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
        return (
          <SQLLabs
            initialChallengeId={labChallengeId}
            onChallengeChange={(id) => window.history.replaceState(null, '', labsHash(id))}
          />
        );
      case 'revision':
        return (
          <RevisionPage
            unitSlug={revisionUnit}
            completedLessons={progress.completedLessons}
            onSelectLesson={handleSelectLesson}
            onSelectUnit={(slug) => {
              setRevisionUnit(slug);
              window.history.replaceState(null, '', revisionHash(slug));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'cards':
        return <AchievementCardsPage progress={progress} />;
      case 'daily':
        return <DailyPage dateSlug={dailyDate} onSelectLesson={handleSelectLesson} />;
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
    <div className="min-h-screen font-sans" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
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
