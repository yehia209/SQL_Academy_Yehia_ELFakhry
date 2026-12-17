/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — SQL Labs
 * Challenge-based interactive SQL learning
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { challenges, challengeCategories, totalChallengeXP, type Challenge, type TableData } from './challenges';
import { validateQuery, generateFeedback, type ValidationResult } from './validator';
import Icon from '../components/Icon';
import CopyLinkButton from '../components/CopyLinkButton';
import { plain } from '../utils/text';

// ═══════════════════════════════════════════════════════════════
// SAVED STATE HELPERS
// ═══════════════════════════════════════════════════════════════

interface SavedAttempt {
  correct: boolean;
  query: string;
  tries?: number;
  revealed?: boolean;
}

function loadAttempts(): Record<string, SavedAttempt> {
  try { return JSON.parse(localStorage.getItem('yk_lab_attempts') || '{}'); } catch { return {}; }
}
function saveAttempts(a: Record<string, SavedAttempt>) {
  localStorage.setItem('yk_lab_attempts', JSON.stringify(a));
}

// ═══════════════════════════════════════════════════════════════
// MINI-TABLE RENDERER
// ═══════════════════════════════════════════════════════════════

function MiniTable({ table, compact, maxRows, highlightRows }: { table: TableData; compact?: boolean; maxRows?: number; highlightRows?: Set<number> }) {
  const rows = maxRows ? table.rows.slice(0, maxRows) : table.rows;
  const sz = compact ? 'text-[11px]' : 'text-xs';

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      {!compact && (
        <div className="px-3 py-1.5 bg-gray-800/80 border-b border-white/10">
          <span className="text-cyan-400 font-bold text-xs flex items-center gap-1.5"><Icon name="table" size={12} />{table.name}</span>
          {maxRows && table.rows.length > maxRows && (
            <span className="text-gray-600 text-[10px] ml-2">({table.rows.length} total)</span>
          )}
        </div>
      )}
      <table className={`w-full ${sz}`}>
        <thead>
          <tr className="bg-gray-800/50">
            {table.columns.map((c, i) => (
              <th key={i} className="px-2 py-1.5 text-left text-cyan-400 font-bold whitespace-nowrap border-b border-white/10">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={`border-b border-white/5 transition-colors ${
                highlightRows?.has(ri) ? 'bg-green-500/10' : 'hover:bg-white/5'
              }`}
            >
              {row.map((cell, ci) => (
                <td key={ci} className="px-2 py-1 text-gray-300 whitespace-nowrap">
                  {cell === null ? <span className="text-gray-600 italic">NULL</span> : String(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// VISUAL TRANSFORMATION
// ═══════════════════════════════════════════════════════════════

function VisualTransformation({ challenge, lang }: { challenge: Challenge; lang: 'en' | 'ar' }) {
  return (
    <div className="space-y-4">
      {/* Source tables */}
      <div className={`grid gap-3 ${challenge.tables.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
        {challenge.tables.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}>
            <MiniTable table={t} maxRows={6} />
          </motion.div>
        ))}
      </div>

      {/* Arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center py-2"
      >
        <div className="inline-flex flex-col items-center gap-1">
          <span className="text-2xl"></span>
          <span className="text-gray-500 text-xs font-mono px-3 py-1 rounded-lg bg-gray-800/50">
            {challenge.expectedQuery.length > 60 ? challenge.expectedQuery.substring(0, 57) + '…' : challenge.expectedQuery}
          </span>
        </div>
      </motion.div>

      {/* Result table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="overflow-x-auto rounded-xl border-2 border-green-500/30 bg-green-500/5">
          <div className="px-3 py-1.5 bg-green-500/10 border-b border-green-500/20">
            <span className="text-green-400 font-bold text-xs">
               {lang === 'ar' ? 'النتيجة المتوقعة' : 'Expected Result'}
            </span>
            <span className="text-gray-500 text-[10px] ml-2">({challenge.resultTable.rows.length} rows)</span>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-green-500/5">
                {challenge.resultTable.columns.map((c, i) => (
                  <th key={i} className="px-2 py-1.5 text-left text-green-400 font-bold whitespace-nowrap border-b border-green-500/10">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {challenge.resultTable.rows.slice(0, 8).map((row, ri) => (
                <tr key={ri} className="border-b border-green-500/5">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-2 py-1 text-gray-300 whitespace-nowrap">
                      {cell === null ? <span className="text-gray-600 italic">NULL</span> : String(cell)}
                    </td>
                  ))}
                </tr>
              ))}
              {challenge.resultTable.rows.length > 8 && (
                <tr><td colSpan={challenge.resultTable.columns.length} className="px-2 py-1 text-gray-600 text-center">
                  … {challenge.resultTable.rows.length - 8} {lang === 'ar' ? 'صفوف أخرى' : 'more rows'}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN SQL LABS COMPONENT
// ═══════════════════════════════════════════════════════════════

interface SQLLabsProps {
  /** Challenge named in the URL, so a shared link opens that exact one. */
  initialChallengeId?: string;
  onChallengeChange?: (challengeId: string) => void;
}

export default function SQLLabs({ initialChallengeId, onChallengeChange }: SQLLabsProps = {}) {
  const { lang, isRTL } = useLanguage();

  // State
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(
    () => challenges.find((c) => c.id === initialChallengeId) ?? challenges[0] ?? null
  );
  const [userQuery, setUserQuery] = useState(() => challenges[0]?.starterCode ?? '');
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [attempts, setAttempts] = useState<Record<string, SavedAttempt>>(loadAttempts);
  const [showSolution, setShowSolution] = useState(false);
  const [filterCat, setFilterCat] = useState<string | null>(null);
  const [filterDiff, setFilterDiff] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'tables' | 'expected' | 'explanation'>('tables');
  const [showList, setShowList] = useState(true);
  const [celebrateId, setCelebrateId] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);

  // Computed
  const solvedCount = useMemo(() => Object.values(attempts).filter(a => a.correct).length, [attempts]);
  const earnedXP = useMemo(() => {
    let xp = 0;
    for (const c of challenges) { if (attempts[c.id]?.correct) xp += c.xp; }
    return xp;
  }, [attempts]);

  const filteredChallenges = useMemo(() => {
    return challenges.filter(c => {
      if (filterCat && c.category !== filterCat) return false;
      if (filterDiff && c.difficulty !== filterDiff) return false;
      return true;
    });
  }, [filterCat, filterDiff]);

  // Select a challenge
  const selectChallenge = useCallback((c: Challenge) => {
    setCurrentChallenge(c);
    onChallengeChange?.(c.id);
    setUserQuery(c.starterCode || '');
    setValidationResult(null);
    setShowSolution(false);
    setHintLevel(0);
    setRunning(false);
    setShowList(false);
    setActiveTab('tables');
  }, []);

  // Run the query without recording an attempt
  const handleCheck = useCallback(async () => {
    if (!currentChallenge || !userQuery.trim() || running) return;
    setRunning(true);
    try {
      const result = await validateQuery(userQuery, currentChallenge);
      setValidationResult(result);
    } finally {
      setRunning(false);
    }
  }, [currentChallenge, userQuery, running]);

  // Submit: records the attempt. The learner can always try again.
  const handleSubmit = useCallback(async () => {
    if (!currentChallenge || !userQuery.trim() || running) return;
    setRunning(true);
    let result: ValidationResult;
    try {
      result = await validateQuery(userQuery, currentChallenge);
    } finally {
      setRunning(false);
    }
    setValidationResult(result);

    const prev = attempts[currentChallenge.id];
    const attempt: SavedAttempt = {
      correct: prev?.correct || result.isCorrect,
      query: userQuery.trim(),
      tries: (prev?.tries ?? 0) + 1,
      revealed: prev?.revealed,
    };
    const next = { ...attempts, [currentChallenge.id]: attempt };
    setAttempts(next);
    saveAttempts(next);

    if (result.isCorrect && !prev?.correct) {
      setCelebrateId(currentChallenge.id);
      setTimeout(() => setCelebrateId(null), 2500);
    }
  }, [currentChallenge, userQuery, attempts, running]);

  // Keyboard shortcut
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (currentChallenge) handleSubmit();
      }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [handleSubmit, currentChallenge]);

  // Status helper
  const status = (id: string) => {
    const a = attempts[id];
    if (!a) return 'new';
    return a.correct ? 'solved' : 'failed';
  };

  // ─────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────

  return (
    <div className={`min-h-screen pt-20 pb-12 px-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-[1440px] mx-auto">
        {/* ── Header ────────────────────────────────────────── */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="eyebrow mb-2">Practice</p>
              <h1 className="h2 flex items-center gap-3">
                <span className="icon-tile"><Icon name="flask" size={19} /></span>
                {lang === 'ar' ? 'معامل SQL التفاعلية' : 'SQL Labs'}
              </h1>
              <p className="muted text-sm mt-2">
                {lang === 'ar'
                  ? 'تحديات تفاعلية لبناء مهارات SQL خطوة بخطوة'
                  : 'Interactive challenges to build SQL skills step by step'}
              </p>
            </div>
            {/* Stats pills */}
            <div className="flex gap-2 flex-wrap">
              <span className="badge badge-success mono">
                <Icon name="check" size={13} />
                {solvedCount}/{challenges.length}
              </span>
              <span className="badge badge-warning mono">
                <Icon name="zap" size={13} />
                {earnedXP}/{totalChallengeXP} XP
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── Layout ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* ── Challenge List (sidebar) ────────────────────── */}
          <AnimatePresence>
            {showList && (
              <motion.aside
                initial={{ opacity: 0, x: isRTL ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isRTL ? 40 : -40 }}
                className="lg:col-span-3 glass rounded-2xl p-4 max-h-[calc(100vh-170px)] overflow-y-auto"
              >
                {/* Filters */}
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  <button onClick={() => setFilterCat(null)} className={`chip h-7 px-2.5 text-[11.5px] ${!filterCat ? 'chip-active' : ''}`}>
                    {lang === 'ar' ? 'الكل' : 'All'}
                  </button>
                  {challengeCategories.map(cat => (
                    <button key={cat} onClick={() => setFilterCat(filterCat === cat ? null : cat)} className={`chip h-7 px-2.5 text-[11.5px] ${filterCat === cat ? 'chip-active' : ''}`}>
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1.5 mb-4">
                  {['easy','medium','hard'].map(d => (
                    <button key={d} onClick={() => setFilterDiff(filterDiff === d ? null : d)}
                      className={`chip h-7 px-2.5 text-[11.5px] ${filterDiff === d ? 'chip-active' : ''}`}>
                      {d}
                    </button>
                  ))}
                </div>

                {/* Cards */}
                <div className="space-y-2">
                  {filteredChallenges.map((c) => {
                    const s = status(c.id);
                    return (
                      <motion.button
                        key={c.id}
                        whileHover={{ x: isRTL ? -4 : 4 }}
                        onClick={() => selectChallenge(c)}
                        className={`w-full text-left p-3 rounded-xl cursor-pointer transition-all ${
                          currentChallenge?.id === c.id ? 'bg-cyan-500/15 border border-cyan-500/30' :
                          s === 'solved' ? 'bg-green-500/5 hover:bg-green-500/10' :
                          s === 'failed' ? 'bg-red-500/5 hover:bg-red-500/10' :
                          'bg-gray-800/40 hover:bg-gray-700/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                            c.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                            c.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>{c.difficulty}</span>
                          <span>{s === 'solved' ? '' : s === 'failed' ? '' : ''}</span>
                        </div>
                        <h4 className="text-white text-sm font-semibold">{c.title[lang]}</h4>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[10px] text-gray-500">{c.categoryIcon} {c.category}</span>
                          <span className="text-[10px] text-yellow-500 font-bold">{c.xp}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* ── Main Area ───────────────────────────────────── */}
          <div className={showList ? 'lg:col-span-9' : 'lg:col-span-12'}>
            {!currentChallenge ? (
              /* ── Landing ──────────────────────────────────── */
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel p-8 text-center">
                <span className="icon-tile icon-tile-lg mx-auto mb-4"><Icon name="flask" size={20} /></span>
                <h2 className="text-2xl font-black text-white mb-2">
                  {lang === 'ar' ? 'اختر تحديًا للبدء!' : 'Pick a Challenge to Begin!'}
                </h2>
                <p className="text-gray-400 max-w-md mx-auto mb-6">
                  {lang === 'ar'
                    ? 'اختر من القائمة على اليمين، أو ابدأ من أول تحدي.'
                    : 'Choose from the list on the left, or start with the first challenge.'}
                </p>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  onClick={() => selectChallenge(challenges[0])}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold cursor-pointer">
                   {lang === 'ar' ? 'ابدأ التحدي الأول' : 'Start First Challenge'}
                </motion.button>
              </motion.div>
            ) : (
              /* ── Active Challenge ─────────────────────────── */
              <div className="space-y-4">
                {/* Celebrate overlay */}
                <AnimatePresence>
                  {celebrateId === currentChallenge.id && (
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                        <motion.span animate={{ scale: [1, 1.4, 1], rotate: [0, 15, -15, 0] }} transition={{ duration: 0.8, repeat: 2 }}
                          className="text-8xl block"></motion.span>
                        <p className="text-3xl font-black text-green-400 mt-4">
                          {lang === 'ar' ? 'إجابة صحيحة!' : 'Correct Answer!'}
                        </p>
                        <p className="text-yellow-400 font-bold mt-2">+{currentChallenge.xp} XP</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Challenge header */}
                <motion.div initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="panel p-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <button onClick={() => setShowList(true)} className="text-gray-400 hover:text-white cursor-pointer text-sm">
                          {isRTL ? '' : ''}
                        </button>
                        <span className={`badge ${
                          currentChallenge.difficulty === 'easy' ? 'badge-success' :
                          currentChallenge.difficulty === 'medium' ? 'badge-warning' : 'badge-danger'
                        }`}>{currentChallenge.difficulty}</span>
                        <span className="text-[12px] faint">{currentChallenge.category}</span>
                        <span className="badge badge-warning mono">
                          <Icon name="zap" size={11} />
                          {currentChallenge.xp} XP
                        </span>
                        <CopyLinkButton challengeId={currentChallenge.id} />
                      </div>
                      <h2 className="h3 mb-1">{plain(currentChallenge.title[lang])}</h2>
                      <p className="muted text-sm">{plain(currentChallenge.description[lang])}</p>
                    </div>
                    {attempts[currentChallenge.id] && (
                      <span className={`px-3 py-1.5 rounded-xl text-sm font-bold flex-shrink-0 ${
                        attempts[currentChallenge.id].correct
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {attempts[currentChallenge.id].correct
                          ? (lang === 'ar' ? ' صحيح' : ' Correct')
                          : (lang === 'ar' ? ' خطأ' : ' Incorrect')}
                      </span>
                    )}
                  </div>
                  {/* Concept callout */}
                  <div className="mt-3 px-4 py-2.5 rounded-lg flex items-start gap-2" style={{ background: 'var(--violet-soft)', border: '1px solid rgba(139,92,246,.28)' }}>
                    <span style={{ color: '#b79dff' }} className="mt-0.5"><Icon name="bulb" size={14} /></span>
                    <span className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      <span className="font-semibold" style={{ color: '#b79dff' }}>{lang === 'ar' ? 'المفهوم' : 'Concept'}: </span>
                      {plain(lang === 'ar' ? currentChallenge.conceptAr : currentChallenge.conceptEn)}
                    </span>
                  </div>
                </motion.div>

                {/* Two-column: Editor + Info */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                  {/* SQL Editor */}
                  <motion.div initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 }}
                    className="panel overflow-hidden flex flex-col">
                    {/* Editor chrome */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500/60"/><div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"/><div className="w-2.5 h-2.5 rounded-full bg-green-500/60"/></div>
                        <span className="text-gray-500 text-xs font-mono ml-1">query.sql</span>
                      </div>
                      <button onClick={() => setUserQuery(currentChallenge.starterCode || '')}
                        className="text-gray-600 hover:text-white text-xs cursor-pointer"> {lang === 'ar' ? 'إعادة' : 'Reset'}</button>
                    </div>
                    {/* Textarea */}
                    <div className="flex-1 min-h-0">
                      <textarea
                        value={userQuery}
                        onChange={e => { setUserQuery(e.target.value); setValidationResult(null); }}
                        rows={10}
                        className="w-full h-full min-h-[260px] bg-transparent p-4 text-sm font-mono text-cyan-300 resize-none focus:outline-none leading-relaxed"
                        spellCheck={false}
                        dir="ltr"
                        placeholder={lang === 'ar' ? 'اكتب استعلام SQL هنا...' : 'Write your SQL query here...'}
                      />
                    </div>
                    {/* Action bar */}
                    <div className="flex items-center gap-2 px-4 py-3 border-t border-white/10 flex-wrap">
                      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        onClick={handleCheck}
                        disabled={running}
                        className="btn btn-sm">
                        <Icon name="play" size={13} />
                        {running ? (lang === 'ar' ? 'بيشتغل' : 'Running') : (lang === 'ar' ? 'تشغيل' : 'Run')}
                      </motion.button>
                      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        onClick={handleSubmit}
                        disabled={running}
                        className="btn btn-sm btn-primary">
                         {attempts[currentChallenge.id]?.correct
                          ? (lang === 'ar' ? 'تحقق مرة أخرى' : 'Check again')
                          : (lang === 'ar' ? 'إرسال' : 'Submit')}
                      </motion.button>
                      <button
                        onClick={() => setHintLevel(h => Math.min(h + 1, currentChallenge.hints[lang].length))}
                        disabled={hintLevel >= currentChallenge.hints[lang].length}
                        className="btn btn-sm">
                        <Icon name="bulb" size={13} />
                        {lang === 'ar' ? 'تلميح' : 'Hint'}
                        {hintLevel > 0 ? ` (${hintLevel}/${currentChallenge.hints[lang].length})` : ''}
                      </button>
                      <span className="text-gray-700 text-[10px] ml-auto">Ctrl + Enter</span>
                    </div>
                    {hintLevel > 0 && (
                      <div className="px-4 pb-3 space-y-1 border-t border-white/5 pt-2">
                        {currentChallenge.hints[lang].slice(0, hintLevel).map((h, i) => (
                          <p key={i} className="text-yellow-300/90 text-xs flex gap-1.5"><Icon name="bulb" size={12} />{plain(h)}</p>
                        ))}
                      </div>
                    )}
                    <p className="px-4 pb-3 text-gray-600 text-[10px] leading-relaxed">
                      {lang === 'ar'
                        ? 'المحرر بيشغّل استعلامك فعليًا على بيانات التحدي ويقارن النتيجة بالمتوقعة، وبيقدر يوريك سبب الخطأ.'
                        : 'The editor runs your query on the challenge data and compares the result with the expected one.'}
                    </p>
                  </motion.div>

                  {/* Info Panel */}
                  <motion.div initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
                    className="panel overflow-hidden flex flex-col">
                    {/* Tabs */}
                    <div className="flex border-b border-white/10">
                      {([
                        { id: 'tables' as const, label: lang === 'ar' ? 'الجداول' : 'Tables', icon: '' },
                        { id: 'expected' as const, label: lang === 'ar' ? 'المتوقع' : 'Expected', icon: '' },
                        { id: 'explanation' as const, label: lang === 'ar' ? 'شرح' : 'Explain', icon: '' },
                      ]).map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                          className={`flex-1 px-3 py-2.5 text-sm font-medium cursor-pointer transition-colors ${
                            activeTab === tab.id ? 'text-cyan-400 border-b-2 border-cyan-400 bg-cyan-500/5' : 'text-gray-500 hover:text-gray-300'
                          }`}>
                          {tab.icon} {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto max-h-[400px]">
                      <AnimatePresence mode="wait">
                        {activeTab === 'tables' && (
                          <motion.div key="tables" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                            {currentChallenge.tables.map((t, i) => (
                              <MiniTable key={i} table={t} maxRows={6} />
                            ))}
                          </motion.div>
                        )}
                        {activeTab === 'expected' && (
                          <motion.div key="expected" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <VisualTransformation challenge={currentChallenge} lang={lang} />
                          </motion.div>
                        )}
                        {activeTab === 'explanation' && (
                          <motion.div key="explain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                              <p className="text-blue-400 font-bold text-sm mb-1 flex items-center gap-1.5"><Icon name="bookOpen" size={14} />{lang === 'ar' ? 'الشرح' : 'Explanation'}</p>
                              <p className="text-gray-300 text-sm leading-relaxed">{currentChallenge.explanation[lang]}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                              <p className="text-yellow-400 font-bold text-sm mb-2 flex items-center gap-1.5"><Icon name="bulb" size={14} />{lang === 'ar' ? 'تلميحات' : 'Hints'}</p>
                              <ul className="space-y-1">
                                {currentChallenge.hints[lang].map((h, i) => (
                                  <li key={i} className="text-gray-300 text-sm flex gap-2">
                                    <span className="text-yellow-400 flex-shrink-0">•</span>{h}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </div>

                {/* ── Feedback Panel ─────────────────────────── */}
                <AnimatePresence>
                  {validationResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className={`glass rounded-2xl p-5 border-2 ${
                        validationResult.isCorrect
                          ? 'border-green-500/30 bg-green-500/5'
                          : validationResult.errors.length > 0
                          ? 'border-red-500/30 bg-red-500/5'
                          : 'border-yellow-500/30 bg-yellow-500/5'
                      }`}
                    >
                      {/* Result match bar */}
                      <div className="flex items-center justify-between mb-3">
                        <span className={`font-bold text-sm ${validationResult.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                          {validationResult.isCorrect
                            ? (lang === 'ar' ? ' إجابة صحيحة!' : ' Correct Answer!')
                            : (lang === 'ar' ? ' ليس صحيحًا تمامًا' : ' Not quite right')}
                        </span>
                        <span className="text-gray-500 text-xs">{lang === 'ar' ? 'تطابق النتيجة' : 'Result match'}: {validationResult.score}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-800 rounded-full mb-4 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${validationResult.score}%` }}
                          className={`h-full rounded-full ${validationResult.isCorrect ? 'bg-green-500' : 'bg-cyan-500'}`}
                        />
                      </div>

                      {/* Feedback text */}
                      <pre className="text-sm whitespace-pre-wrap font-sans leading-relaxed text-gray-300">
                        {generateFeedback(validationResult, lang)}
                      </pre>

                      {/* What the learner's query actually returned */}
                      {validationResult.execution && validationResult.execution.ok && (
                        <div className="mt-4">
                          <p className="text-cyan-400 font-bold text-sm mb-2">
                             {lang === 'ar' ? 'نتيجة استعلامك' : 'Your query result'}
                            <span className="text-gray-500 font-normal">
                              {' — '}{validationResult.execution.rows.length} {lang === 'ar' ? 'صف' : 'row(s)'}
                              {validationResult.execution.ms ? ` · ${validationResult.execution.ms} ms` : ''}
                            </span>
                          </p>
                          {validationResult.execution.rows.length === 0 ? (
                            <p className="text-gray-500 text-xs">
                              {lang === 'ar' ? 'استعلامك رجّع صفر صفوف.' : 'Your query returned zero rows.'}
                            </p>
                          ) : (
                            <MiniTable
                              compact
                              table={{
                                name: 'result',
                                columns: validationResult.execution.columns,
                                rows: validationResult.execution.rows.slice(0, 10),
                              }}
                            />
                          )}
                        </div>
                      )}

                      {/* Solution stays hidden until the learner asks for it */}
                      <div className="mt-4 flex items-center gap-3 flex-wrap">
                        {!validationResult.isCorrect && !showSolution && (
                          <button
                            onClick={() => setShowSolution(true)}
                            className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-bold cursor-pointer">
                             {lang === 'ar' ? 'أرني الحل بعد ما أحاول تاني' : 'Show me the solution'}
                          </button>
                        )}
                        {!validationResult.isCorrect && (
                          <span className="text-gray-600 text-[11px]">
                            {lang === 'ar'
                              ? 'حاول تاني الأول. التلميحات موجودة فوق وبتزيد واحدة واحدة.'
                              : 'Try again first — hints appear one at a time above.'}
                          </span>
                        )}
                      </div>

                      {showSolution && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                          <p className="text-purple-400 font-bold text-sm mb-2 flex items-center gap-1.5"><Icon name="eye" size={14} />{lang === 'ar' ? 'الحل الصحيح' : 'Correct solution'}</p>
                          <pre className="bg-black/30 rounded-lg p-3 text-sm font-mono text-green-400 overflow-x-auto whitespace-pre-wrap" dir="ltr">
                            {currentChallenge.expectedQuery}
                          </pre>
                          <p className="text-gray-500 text-xs mt-2">
                            {lang === 'ar'
                              ? 'اكتبه بإيدك في المحرر وشغّله عشان تشوف النتيجة بعينك.'
                              : 'Type it into the editor and run it so you see the result yourself.'}
                          </p>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Next challenge button ──────────────────── */}
                {attempts[currentChallenge.id] && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center">
                    {(() => {
                      const idx = challenges.findIndex(c => c.id === currentChallenge.id);
                      const next = idx < challenges.length - 1 ? challenges[idx + 1] : null;
                      if (!next) return (
                        <p className="text-gray-500 text-sm">
                          {lang === 'ar' ? ' أنهيت كل التحديات!' : ' You finished all challenges!'}
                        </p>
                      );
                      return (
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={() => selectChallenge(next)}
                          className="btn btn-lg">
                          {lang === 'ar' ? 'التحدي التالي ' : 'Next Challenge '}
                        </motion.button>
                      );
                    })()}
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
