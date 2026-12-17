/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Revision pages
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 *
 * One sheet per unit. Nothing here is new writing: every line is the key
 * takeaways a lesson already ends with, gathered in one place so a unit can be
 * revised before an exam without opening six lessons.
 */

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import Icon from './Icon';
import { plain } from '../utils/text';
import { enhancedLevels, type EnhancedLesson } from '../data/enhancedLessons';
import { dbFundamentalsLevels } from '../data/databaseFundamentals';
import { dbDesignLevels } from '../data/databaseDesign';
import { dbDesignLevels2 } from '../data/databaseDesign2';
import { dbDesignLevels3 } from '../data/databaseDesign3';
import { dbDesignLevels4 } from '../data/databaseDesign4';

interface UnitGroup {
  level: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  lessons: EnhancedLesson[];
}

const units: UnitGroup[] = [
  ...(enhancedLevels as unknown as UnitGroup[]),
  ...(dbFundamentalsLevels as unknown as UnitGroup[]),
  ...(dbDesignLevels as unknown as UnitGroup[]),
  ...(dbDesignLevels2 as unknown as UnitGroup[]),
  ...(dbDesignLevels3 as unknown as UnitGroup[]),
  ...(dbDesignLevels4 as unknown as UnitGroup[]),
];

interface RevisionPageProps {
  unitSlug?: string;
  completedLessons: string[];
  onSelectLesson: (lesson: EnhancedLesson) => void;
  onSelectUnit: (slug: string) => void;
}

export default function RevisionPage({ unitSlug, completedLessons, onSelectLesson, onSelectUnit }: RevisionPageProps) {
  const { lang, t, isRTL } = useLanguage();

  const activeUnit = useMemo(
    () => units.find((unit) => unit.level === unitSlug) ?? units[0],
    [unitSlug]
  );

  const done = activeUnit.lessons.filter((lesson) => completedLessons.includes(lesson.id)).length;

  return (
    <div className={`min-h-screen pt-24 pb-16 px-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-8">
          <span className="kpi-label block mb-2">{t('revision.kicker')}</span>
          <h1 className="h2 mb-2">{t('revision.title')}</h1>
          <p className="muted text-sm max-w-2xl">{t('revision.subtitle')}</p>
        </motion.div>

        {/* Unit picker */}
        <div className="flex flex-wrap gap-2 mb-8">
          {units.map((unit) => (
            <button
              key={unit.level}
              onClick={() => onSelectUnit(unit.level)}
              className={`chip h-9 ${activeUnit.level === unit.level ? 'chip-active' : ''}`}
            >
              <span>{plain(unit.title[lang])}</span>
              <span className="mono text-[11px] faint">{unit.lessons.length}</span>
            </button>
          ))}
        </div>

        {/* The sheet */}
        <motion.div key={activeUnit.level} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="panel p-5 sm:p-6">
          <div className="flex items-start gap-3 flex-wrap mb-5">
            <span className="icon-tile"><Icon name="layers" size={16} /></span>
            <div className="flex-1 min-w-0">
              <h2 className="h3 mb-1">{plain(activeUnit.title[lang])}</h2>
              <p className="muted text-sm">{plain(activeUnit.description[lang])}</p>
            </div>
            <span className="badge mono flex-shrink-0">
              {done} / {activeUnit.lessons.length} {t('revision.done')}
            </span>
          </div>

          <div className="space-y-6">
            {activeUnit.lessons.map((lesson, index) => (
              <div key={lesson.id} className="border-t border-white/5 pt-5 first:border-0 first:pt-0">
                <div className="flex items-start gap-3 flex-wrap mb-2">
                  <span className="badge mono flex-shrink-0">{index + 1}</span>
                  <h3 className="text-[15px] font-semibold leading-snug flex-1 min-w-0">
                    {plain(lesson.title[lang])}
                  </h3>
                  <button onClick={() => onSelectLesson(lesson)} className="btn btn-sm btn-ghost flex-shrink-0">
                    {t('revision.open')}
                    <Icon name={isRTL ? 'arrowLeft' : 'arrowRight'} size={14} />
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {lesson.summary[lang].map((point, i) => (
                    <li key={i} className="text-[13px] muted leading-relaxed flex gap-2">
                      <span style={{ color: 'var(--accent)' }} className="flex-shrink-0">-</span>
                      <span>{plain(point)}</span>
                    </li>
                  ))}
                </ul>
                {lesson.sourceSlides && (
                  <p className="rule text-[11px] mt-2 mono">Sources: {lesson.sourceSlides}</p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
