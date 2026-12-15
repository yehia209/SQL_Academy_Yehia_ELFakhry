/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Enhanced Lesson View
 * Complete Learning Experience with Multiple Sections
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { EnhancedLesson, PracticeQuestion } from '../data/enhancedLessons';
import { runQuery, compareResults } from '../sqllabs/sqlEngine';

interface EnhancedLessonViewProps {
  lesson: EnhancedLesson;
  isCompleted: boolean;
  onComplete: (lessonId: string, xp: number) => void;
  onBack: () => void;
}

type TabId = 'learn' | 'visual' | 'examples' | 'practice' | 'quiz' | 'summary';

export default function EnhancedLessonView({ lesson, isCompleted, onComplete, onBack }: EnhancedLessonViewProps) {
  const { lang, t, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>('learn');
  const [sectionProgress, setSectionProgress] = useState<Set<TabId>>(new Set(['learn']));
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({});
  const [practiceResults, setPracticeResults] = useState<Record<string, boolean | null>>({});
  const [practiceChecking, setPracticeChecking] = useState<Record<string, boolean>>({});
  const [practiceFeedback, setPracticeFeedback] = useState<Record<string, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [showSolutions, setShowSolutions] = useState<Record<string, boolean>>({});
  const [completedTabs, setCompletedTabs] = useState(0);

  const tabs: { id: TabId; label: string; icon: string }[] = [
    { id: 'learn', label: t('lesson.tabs.learn'), icon: '📖' },
    { id: 'visual', label: t('lesson.tabs.visual'), icon: '🎨' },
    { id: 'examples', label: t('lesson.tabs.examples'), icon: '💻' },
    { id: 'practice', label: t('lesson.tabs.practice'), icon: '✏️' },
    { id: 'quiz', label: t('lesson.tabs.quiz'), icon: '❓' },
    { id: 'summary', label: t('lesson.tabs.summary'), icon: '📋' },
  ];

  // Track progress
  useEffect(() => {
    const newProgress = new Set(sectionProgress);
    newProgress.add(activeTab);
    setSectionProgress(newProgress);
    setCompletedTabs(newProgress.size);
  }, [activeTab]);

  // Check if lesson can be completed
  useEffect(() => {
    if (completedTabs >= 4 && !isCompleted) {
      // User has visited at least 4 tabs
    }
  }, [completedTabs]);

  // Render markdown-like text
  const renderText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('# ')) {
        return <h1 key={i} className="text-2xl font-black text-white mt-6 mb-4">{trimmed.slice(2)}</h1>;
      }
      if (trimmed.startsWith('## ')) {
        return <h2 key={i} className="text-xl font-bold text-white mt-5 mb-3">{trimmed.slice(3)}</h2>;
      }
      if (trimmed.startsWith('### ')) {
        return <h3 key={i} className="text-lg font-bold text-white mt-4 mb-2">{trimmed.slice(4)}</h3>;
      }
      if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
        return <p key={i} className="text-cyan-400 font-bold mt-4 mb-2">{trimmed.slice(2, -2)}</p>;
      }
      if (trimmed.startsWith('- ')) {
        const content = trimmed.slice(2);
        const hasBold = content.includes('**');
        if (hasBold) {
          const parts = content.split('**');
          return (
            <div key={i} className={`flex gap-2 mb-2 ${isRTL ? 'mr-4' : 'ml-4'}`}>
              <span className="text-cyan-400 flex-shrink-0">•</span>
              <span className="text-gray-300">
                {parts.map((part, j) => j % 2 === 1 ? <strong key={j} className="text-white">{part}</strong> : part)}
              </span>
            </div>
          );
        }
        return (
          <div key={i} className={`flex gap-2 mb-2 ${isRTL ? 'mr-4' : 'ml-4'}`}>
            <span className="text-cyan-400 flex-shrink-0">•</span>
            <span className="text-gray-300">{content}</span>
          </div>
        );
      }
      if (trimmed.startsWith('| ')) {
        const cells = trimmed.split('|').filter(c => c.trim());
        if (cells.every(c => c.trim().match(/^[-:]+$/))) return null;
        const isHeader = i === 0 || lines[i-1]?.trim().startsWith('| ');
        return (
          <div key={i} className={`flex gap-1 mb-1 ${isHeader && !lines[i+1]?.includes('---') ? 'font-bold text-cyan-400' : ''}`}>
            {cells.map((cell, j) => (
              <span key={j} className="flex-1 text-gray-300 text-sm px-2 py-1 bg-white/5 rounded">
                {cell.trim()}
              </span>
            ))}
          </div>
        );
      }
      if (trimmed.startsWith('✅') || trimmed.startsWith('❌') || trimmed.startsWith('⚠️')) {
        return <p key={i} className="text-gray-300 my-2">{trimmed}</p>;
      }
      if (trimmed === '') return <div key={i} className="h-3" />;
      if (trimmed.includes('**')) {
        const parts = trimmed.split(/\*\*(.*?)\*\*/g);
        return (
          <p key={i} className="text-gray-300 mb-2 leading-relaxed">
            {parts.map((part, j) => j % 2 === 1 ? <strong key={j} className="text-white">{part}</strong> : part)}
          </p>
        );
      }
      if (trimmed.includes('`')) {
        const parts = trimmed.split(/`(.*?)`/g);
        return (
          <p key={i} className="text-gray-300 mb-2 leading-relaxed">
            {parts.map((part, j) => j % 2 === 1 ? 
              <code key={j} className="px-1.5 py-0.5 bg-white/10 rounded text-cyan-400 text-sm font-mono">{part}</code> 
              : part
            )}
          </p>
        );
      }
      return <p key={i} className="text-gray-300 mb-2 leading-relaxed">{trimmed}</p>;
    });
  };

  // Render code block with syntax highlighting
  const renderCode = (code: string) => {
    const keywords = ['SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'BETWEEN', 'LIKE', 'IS', 'NULL',
      'CREATE', 'TABLE', 'DATABASE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'DROP', 'ALTER',
      'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'ON', 'AS', 'DISTINCT', 'TOP', 'ORDER', 'BY', 'ASC', 'DESC',
      'GROUP', 'HAVING', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES',
      'INDEX', 'VIEW', 'PROCEDURE', 'FUNCTION', 'TRIGGER', 'BEGIN', 'END', 'DECLARE', 'RETURN', 'RETURNS',
      'INT', 'NVARCHAR', 'VARCHAR', 'DECIMAL', 'FLOAT', 'BIT', 'DATETIME', 'GO', 'USE', 'EXEC'];
    
    return (
      <pre className="bg-black/50 rounded-xl p-4 overflow-x-auto border border-white/10">
        <code className="text-sm font-mono">
          {code.split('\n').map((line, i) => (
            <div key={i} className="flex">
              <span className={`w-8 text-gray-600 select-none text-xs leading-6 ${isRTL ? 'ml-4' : 'mr-4'} text-right`}>
                {i + 1}
              </span>
              <span className={
                line.trim().startsWith('--')
                  ? 'text-green-500'
                  : keywords.some(kw => line.toUpperCase().includes(kw))
                  ? 'text-cyan-400'
                  : 'text-gray-300'
              }>
                {line || '\u00A0'}
              </span>
            </div>
          ))}
        </code>
      </pre>
    );
  };

  // Check practice answer: run it on the real engine when the question has data
  const checkPracticeAnswer = async (question: PracticeQuestion) => {
    const answer = practiceAnswers[question.id] || question.starterCode || '';

    if (question.tables && question.expectedResult) {
      setPracticeChecking((prev) => ({ ...prev, [question.id]: true }));
      try {
        const exec = await runQuery(answer, question.tables);
        if (!exec.ok || exec.error) {
          setPracticeFeedback((prev) => ({ ...prev, [question.id]: exec.error || '' }));
          setPracticeResults((prev) => ({ ...prev, [question.id]: false }));
          return;
        }
        const diff = compareResults(exec.rows, exec.columns, question.expectedResult, question.orderMatters !== false);
        if (diff.kind === 'correct') {
          setPracticeFeedback((prev) => ({
            ...prev,
            [question.id]: lang === 'ar'
              ? `صحيح — استعلامك رجّع ${exec.rows.length} صف بالظبط زي المتوقع.`
              : `Correct — your query returned exactly the ${exec.rows.length} expected row(s).`,
          }));
          setPracticeResults((prev) => ({ ...prev, [question.id]: true }));
        } else {
          const message =
            diff.kind === 'rowcount'
              ? lang === 'ar'
                ? `استعلامك رجّع ${diff.actualRows} صف، والمتوقع ${diff.expectedRows}.`
                : `Your query returned ${diff.actualRows} row(s), the expected result has ${diff.expectedRows}.`
              : diff.kind === 'columns'
              ? lang === 'ar'
                ? `استعلامك رجّع ${diff.actualColumns} عمود، والمتوقع ${diff.expectedColumns}.`
                : `Your query returned ${diff.actualColumns} column(s), the expected result has ${diff.expectedColumns}.`
              : diff.kind === 'order'
              ? lang === 'ar'
                ? 'الصفوف صحيحة لكن الترتيب مختلف — راجع ORDER BY.'
                : 'The rows are right but the order differs — check ORDER BY.'
              : lang === 'ar'
              ? 'النتيجة مختلفة عن المتوقعة — قارن الأعمدة والشروط.'
              : 'The result differs from the expected one — compare the columns and conditions.';
          setPracticeFeedback((prev) => ({ ...prev, [question.id]: message }));
          setPracticeResults((prev) => ({ ...prev, [question.id]: false }));
        }
      } catch {
        setPracticeFeedback((prev) => ({
          ...prev,
          [question.id]: lang === 'ar' ? 'المحرّك لم يستطع تشغيل الاستعلام.' : 'The engine could not run the query.',
        }));
        setPracticeResults((prev) => ({ ...prev, [question.id]: false }));
      } finally {
        setPracticeChecking((prev) => ({ ...prev, [question.id]: false }));
      }
      return;
    }

    const upperAnswer = answer.toUpperCase().replace(/\s+/g, ' ').trim();
    const allKeywordsFound = question.expectedKeywords.every((kw) =>
      upperAnswer.includes(kw.toUpperCase())
    );
    setPracticeResults((prev) => ({ ...prev, [question.id]: allKeywordsFound }));
  };

  // Calculate quiz score
  const calculateQuizScore = () => {
    let correct = 0;
    lesson.quiz.forEach(q => {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    });
    return correct;
  };

  // Complete lesson
  const handleCompletelesson = () => {
    if (!isCompleted) {
      onComplete(lesson.id, lesson.xp);
    }
  };

  return (
    <div className={`min-h-screen pt-24 pb-16 px-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-5xl mx-auto">
        {/* Back & Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6"
        >
          <button
            onClick={onBack}
            className={`flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4 cursor-pointer`}
          >
            {isRTL ? '→' : '←'} {t('lesson.back')}
          </button>

          <div className="flex items-start gap-4 flex-wrap">
            <span className="text-5xl">{lesson.icon}</span>
            <div className="flex-1">
              <h1 className="text-3xl font-black text-white mb-1">{lesson.title[lang]}</h1>
              <p className="text-gray-400 mb-2">{lesson.description[lang]}</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg bg-yellow-500/10 text-yellow-400 text-sm font-bold">
                  ⚡ {lesson.xp} XP
                </span>
                <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-sm font-bold">
                  ⏱️ {lesson.duration}
                </span>
                <span className={`px-3 py-1 rounded-lg text-sm font-bold ${
                  lesson.level === 'beginner' ? 'bg-green-500/10 text-green-400' :
                  lesson.level === 'intermediate' ? 'bg-blue-500/10 text-blue-400' :
                  'bg-purple-500/10 text-purple-400'
                }`}>
                  {lesson.level}
                </span>
                {isCompleted && (
                  <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-sm font-bold">
                    {t('lesson.completed')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-4 glass rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">
                {lang === 'ar' ? 'تقدم الدرس' : 'Lesson Progress'}
              </span>
              <span className="text-sm text-cyan-400 font-bold">{completedTabs}/6</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(completedTabs / 6) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl font-medium text-sm transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-500/30'
                  : sectionProgress.has(tab.id)
                  ? 'glass text-green-400'
                  : 'glass text-gray-500 hover:text-gray-300'
              }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              {sectionProgress.has(tab.id) && activeTab !== tab.id && (
                <span className="text-green-400 text-xs">✓</span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {/* LEARN TAB */}
          {activeTab === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Introduction */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-cyan-400 mb-4">{t('section.introduction')}</h2>
                {renderText(lesson.introduction[lang])}
              </div>

              {/* Why We Need This */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-purple-400 mb-4">{t('section.whyNeed')}</h2>
                {renderText(lesson.whyWeNeed[lang])}
              </div>

              {/* Real World Analogy */}
              <div className="glass rounded-2xl p-6 border-l-4 border-yellow-500">
                <h2 className="text-xl font-bold text-yellow-400 mb-4">{t('section.realWorld')}</h2>
                {renderText(lesson.realWorldAnalogy[lang])}
              </div>

              {/* Core Concept */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-green-400 mb-4">{t('section.concept')}</h2>
                {renderText(lesson.concept[lang])}
              </div>
            </motion.div>
          )}

          {/* VISUAL TAB */}
          {activeTab === 'visual' && (
            <motion.div
              key="visual"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Syntax Breakdown */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-cyan-400 mb-4">{t('section.syntax')}</h2>
                {renderCode(lesson.syntax.template)}
                
                <h3 className="text-lg font-bold text-white mt-6 mb-4">{t('section.breakdown')}</h3>
                <div className="space-y-3">
                  {lesson.syntax.parts.map((part, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4 p-3 rounded-xl bg-white/5"
                    >
                      <code className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded text-sm font-mono flex-shrink-0">
                        {part.code}
                      </code>
                      <span className="text-gray-300 text-sm">{part.explanation[lang]}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Visual Tables */}
              {lesson.visualData?.tables && (
                <div className="glass rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-purple-400 mb-4">
                    {lang === 'ar' ? 'الجداول التوضيحية' : 'Visual Tables'}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {lesson.visualData.tables.map((table, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.2 }}
                        className="overflow-x-auto"
                      >
                        <div className="text-center text-cyan-400 font-bold mb-2">{table.name}</div>
                        <table className="w-full text-sm border border-white/10 rounded-xl overflow-hidden">
                          <thead>
                            <tr className="bg-cyan-500/10">
                              {table.columns.map((col, j) => (
                                <th key={j} className="px-3 py-2 text-cyan-400 font-bold border-b border-white/10">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {table.rows.map((row, j) => (
                              <motion.tr
                                key={j}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 + j * 0.1 }}
                                className="hover:bg-white/5"
                              >
                                {row.map((cell, k) => (
                                  <td key={k} className="px-3 py-2 text-gray-300 text-center border-b border-white/5">
                                    {cell}
                                  </td>
                                ))}
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </motion.div>
                    ))}
                  </div>

                  {/* Result Table */}
                  {lesson.visualData.resultTable && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="mt-6"
                    >
                      <div className="text-center text-green-400 font-bold mb-2">
                        ⬇️ {lesson.visualData.resultTable.name}
                      </div>
                      <table className="w-full text-sm border border-green-500/30 rounded-xl overflow-hidden">
                        <thead>
                          <tr className="bg-green-500/10">
                            {lesson.visualData.resultTable.columns.map((col, j) => (
                              <th key={j} className="px-3 py-2 text-green-400 font-bold border-b border-green-500/20">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {lesson.visualData.resultTable.rows.map((row, j) => (
                            <tr key={j} className="hover:bg-green-500/5">
                              {row.map((cell, k) => (
                                <td key={k} className="px-3 py-2 text-gray-300 text-center border-b border-green-500/10">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Common Mistakes */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-red-400 mb-4">{t('section.commonMistakes')}</h2>
                <div className="space-y-4">
                  {lesson.commonMistakes.map((mistake, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.15 }}
                      className="p-4 rounded-xl bg-red-500/5 border border-red-500/20"
                    >
                      <p className="text-red-400 font-bold mb-2">❌ {mistake.mistake[lang]}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                        <div>
                          <p className="text-red-400 text-xs mb-1">Wrong:</p>
                          <pre className="bg-black/30 rounded p-2 text-xs text-red-300 overflow-x-auto">
                            {mistake.wrong}
                          </pre>
                        </div>
                        <div>
                          <p className="text-green-400 text-xs mb-1">Correct:</p>
                          <pre className="bg-black/30 rounded p-2 text-xs text-green-300 overflow-x-auto">
                            {mistake.correct}
                          </pre>
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm">{mistake.explanation[lang]}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* EXAMPLES TAB */}
          {activeTab === 'examples' && (
            <motion.div
              key="examples"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {lesson.examples.map((example, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.15 }}
                  className="glass rounded-2xl p-6"
                >
                  <h3 className="text-lg font-bold text-white mb-2">
                    {i + 1}. {example.title[lang]}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{example.description[lang]}</p>
                  {renderCode(example.code)}
                  {example.output && (
                    <div className="mt-4">
                      <p className="text-green-400 text-sm font-bold mb-2">
                        {lang === 'ar' ? 'النتيجة:' : 'Output:'}
                      </p>
                      <table className="text-sm border border-white/10 rounded overflow-hidden">
                        <thead>
                          <tr className="bg-green-500/10">
                            {example.output[0].map((col, j) => (
                              <th key={j} className="px-3 py-1 text-green-400">{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {example.output.slice(1).map((row, j) => (
                            <tr key={j}>
                              {row.map((cell, k) => (
                                <td key={k} className="px-3 py-1 text-gray-300 border-t border-white/5">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Pro Tips */}
              <div className="glass rounded-2xl p-6 border-l-4 border-yellow-500">
                <h2 className="text-xl font-bold text-yellow-400 mb-4">{t('section.tips')}</h2>
                <div className="space-y-2">
                  {lesson.tips[lang].map((tip, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-2"
                    >
                      <span className="text-yellow-400">★</span>
                      <span className="text-gray-300 text-sm">{tip}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* PRACTICE TAB */}
          {activeTab === 'practice' && (
            <motion.div
              key="practice"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {lesson.practice.map((q, i) => (
                <motion.div
                  key={q.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass rounded-2xl p-6 ${
                    practiceResults[q.id] === true ? 'border-2 border-green-500/30' :
                    practiceResults[q.id] === false ? 'border-2 border-red-500/30' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      q.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                      q.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {t(`practice.${q.difficulty}`)}
                    </span>
                    <span className="text-gray-500 text-xs">#{i + 1}</span>
                  </div>

                  <p className="text-white font-bold mb-4">{q.question[lang]}</p>

                  <textarea
                    value={practiceAnswers[q.id] || q.starterCode}
                    onChange={(e) => {
                      setPracticeAnswers(prev => ({ ...prev, [q.id]: e.target.value }));
                      setPracticeResults(prev => ({ ...prev, [q.id]: null }));
                    }}
                    rows={6}
                    className="w-full bg-black/50 rounded-xl p-4 text-sm font-mono text-cyan-300 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500/30 border border-white/10"
                    spellCheck={false}
                    dir="ltr"
                  />

                  <div className="flex flex-wrap gap-2 mt-3">
                    <button
                      onClick={() => checkPracticeAnswer(q)}
                      disabled={practiceChecking[q.id]}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm cursor-pointer hover:opacity-90 disabled:opacity-50"
                    >
                      {practiceChecking[q.id] ? '⏳' : '▶️'} {t('practice.checkAnswer')}
                    </button>
                    <button
                      onClick={() => setShowHints(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className="px-4 py-2 rounded-lg glass text-yellow-400 font-bold text-sm cursor-pointer"
                    >
                      💡 {t('practice.showHint')}
                    </button>
                    <button
                      onClick={() => setShowSolutions(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className="px-4 py-2 rounded-lg glass text-purple-400 font-bold text-sm cursor-pointer"
                    >
                      👁️ {t('practice.showSolution')}
                    </button>
                  </div>

                  {showHints[q.id] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="mt-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20"
                    >
                      <p className="text-yellow-400 text-sm">💡 {q.hint[lang]}</p>
                    </motion.div>
                  )}

                  {showSolutions[q.id] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="mt-3 p-3 rounded-lg bg-purple-500/10 border border-purple-500/20"
                    >
                      <p className="text-purple-400 text-sm font-bold mb-2">Solution:</p>
                      <pre className="bg-black/30 rounded p-2 text-xs text-green-400 overflow-x-auto" dir="ltr">
                        {q.solution}
                      </pre>
                    </motion.div>
                  )}

                  {practiceResults[q.id] !== null && practiceResults[q.id] !== undefined && (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`mt-3 p-3 rounded-lg text-center ${
                        practiceResults[q.id] ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                      }`}
                    >
                      <p className="font-bold">
                        {practiceResults[q.id] ? t('practice.correct') : t('practice.tryAgain')}
                      </p>
                      {practiceFeedback[q.id] && (
                        <p className="text-xs mt-1 opacity-80">{practiceFeedback[q.id]}</p>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* QUIZ TAB */}
          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {lesson.quiz.map((q, i) => (
                <motion.div
                  key={q.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass rounded-2xl p-6 ${
                    quizSubmitted && quizAnswers[q.id] === q.correctIndex ? 'border-2 border-green-500/30' :
                    quizSubmitted && quizAnswers[q.id] !== q.correctIndex && quizAnswers[q.id] !== null ? 'border-2 border-red-500/30' : ''
                  }`}
                >
                  <p className="text-white font-bold mb-4">
                    {i + 1}. {q.question[lang]}
                  </p>
                  <div className="space-y-2">
                    {q.options[lang].map((option, j) => (
                      <button
                        key={j}
                        onClick={() => !quizSubmitted && setQuizAnswers(prev => ({ ...prev, [q.id]: j }))}
                        disabled={quizSubmitted}
                        className={`w-full text-left p-3 rounded-lg transition-all cursor-pointer ${
                          quizAnswers[q.id] === j
                            ? quizSubmitted
                              ? j === q.correctIndex
                                ? 'bg-green-500/20 border-2 border-green-500/50 text-green-400'
                                : 'bg-red-500/20 border-2 border-red-500/50 text-red-400'
                              : 'bg-cyan-500/20 border-2 border-cyan-500/50 text-cyan-400'
                            : quizSubmitted && j === q.correctIndex
                            ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                            : 'bg-white/5 hover:bg-white/10 text-gray-300'
                        }`}
                      >
                        <span className="font-bold mr-2">{String.fromCharCode(65 + j)}.</span>
                        {option}
                      </button>
                    ))}
                  </div>

                  {quizSubmitted && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="mt-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20"
                    >
                      <p className="text-blue-400 text-sm">{q.explanation[lang]}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {!quizSubmitted ? (
                <button
                  onClick={() => setQuizSubmitted(true)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold cursor-pointer hover:opacity-90"
                >
                  {lang === 'ar' ? 'تحقق من الإجابات' : 'Submit Quiz'}
                </button>
              ) : (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <span className="text-4xl block mb-2">
                    {calculateQuizScore() === lesson.quiz.length ? '🎉' : calculateQuizScore() >= lesson.quiz.length / 2 ? '👏' : '💪'}
                  </span>
                  <p className="text-2xl font-black text-white">
                    {calculateQuizScore()} / {lesson.quiz.length}
                  </p>
                  <p className="text-gray-400">
                    {calculateQuizScore() === lesson.quiz.length
                      ? (lang === 'ar' ? 'ممتاز! إجابات صحيحة 100%' : 'Perfect! 100% correct')
                      : calculateQuizScore() >= lesson.quiz.length / 2
                      ? (lang === 'ar' ? 'جيد جدًا! استمر' : 'Good job! Keep learning')
                      : (lang === 'ar' ? 'راجع الدرس مرة أخرى' : 'Review the lesson again')}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* SUMMARY TAB */}
          {activeTab === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Key Takeaways */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-cyan-400 mb-4">{t('section.keyTakeaways')}</h2>
                <div className="space-y-2">
                  {lesson.summary[lang].map((point, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-2 p-2"
                    >
                      {renderText(point)}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Interview Questions */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-purple-400 mb-4">
                  🎯 {lang === 'ar' ? 'أسئلة المقابلات المتعلقة' : 'Related Interview Questions'}
                </h2>
                <div className="space-y-4">
                  {lesson.interviewQuestions.map((iq, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: i * 0.15 }}
                      className="p-4 rounded-xl bg-white/5"
                    >
                      <p className="text-white font-bold mb-2">Q: {iq.question[lang]}</p>
                      <p className="text-gray-300 text-sm">A: {iq.answer[lang]}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Complete Button */}
              <motion.button
                onClick={handleCompletelesson}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isCompleted}
                className={`w-full py-4 rounded-2xl font-bold text-lg cursor-pointer ${
                  isCompleted
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90'
                }`}
              >
                {isCompleted
                  ? (lang === 'ar' ? '✓ تم إكمال الدرس' : '✓ Lesson Completed')
                  : (lang === 'ar' ? `🎉 أكمل الدرس واحصل على ${lesson.xp} XP` : `🎉 Complete Lesson & Earn ${lesson.xp} XP`)}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
