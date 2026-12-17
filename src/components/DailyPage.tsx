/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Daily question
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 *
 * One question a day, taken from the quiz the lessons already contain. The
 * question is chosen by the date itself, so every visitor sees the same one on
 * the same day, yesterday's link keeps working, and no question is written
 * twice. Nothing here awards XP: XP comes from completing lessons.
 */

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import Icon from './Icon';
import { plain } from '../utils/text';
import type { EnhancedLesson, QuizQuestion } from '../data/enhancedLessons';
import { units } from '../lib/units';
import CopyLinkButton from './CopyLinkButton';

interface PoolItem {
  lesson: EnhancedLesson;
  unitTitle: { en: string; ar: string };
  quiz: QuizQuestion;
}

const DAY_MS = 86_400_000;

const pool: PoolItem[] = units.flatMap((unit) =>
  unit.lessons.flatMap((lesson) =>
    lesson.quiz.map((quiz) => ({ lesson, unitTitle: unit.title, quiz }))
  )
);

// One calendar for everyone: the day turns over at midnight in Cairo, not in
// whatever timezone the visitor happens to be in.
const CAIRO_DAY = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit',
});

const todaySlug = (): string => CAIRO_DAY.format(new Date());

const parseSlug = (slug: string | undefined): { slug: string; dayNumber: number } => {
  const match = slug?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    const [, y, m, d] = match;
    const dayNumber = Math.floor(Date.UTC(Number(y), Number(m) - 1, Number(d)) / DAY_MS);
    if (!Number.isNaN(dayNumber)) return { slug: `${y}-${m}-${d}`, dayNumber };
  }
  const fallback = todaySlug();
  const [y, m, d] = fallback.split('-').map(Number);
  return { slug: fallback, dayNumber: Math.floor(Date.UTC(y, m - 1, d) / DAY_MS) };
};

const shiftSlug = (slug: string, days: number): string => {
  const [y, m, d] = slug.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d) + days * DAY_MS);
  const month = `${date.getUTCMonth() + 1}`.padStart(2, '0');
  const day = `${date.getUTCDate()}`.padStart(2, '0');
  return `${date.getUTCFullYear()}-${month}-${day}`;
};

const prettyDate = (slug: string, lang: 'en' | 'ar'): string => {
  const [y, m, d] = slug.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
};

/**
 * 1080x1350 share image: the question and its choices, never the answer, so a
 * shared card still needs the page to be solved.
 */
function drawShareImage(
  question: string,
  options: string[],
  dateLabel: string,
  rtl: boolean
): HTMLCanvasElement | null {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const background = ctx.createLinearGradient(0, 0, 1080, 1350);
  background.addColorStop(0, '#0B1016');
  background.addColorStop(1, '#0F1922');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = '#22D3EE';
  ctx.fillRect(0, 0, 1080, 8);

  const anchorX = rtl ? 1000 : 80;
  const wrap = (text: string, size: number, weight: number, color: string, y: number, maxWidth: number, maxLines: number) => {
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = rtl ? 'right' : 'left';
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px Urbanist, "Segoe UI", system-ui, sans-serif`;
    const words = text.split(' ');
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    lines.slice(0, maxLines).forEach((value, index) => ctx.fillText(value, anchorX, y + index * (size + 12)));
    return Math.min(lines.length, maxLines);
  };

  wrap('YK SQL ACADEMY', 26, 700, '#5EEAD4', 120, 900, 1);
  wrap(rtl ? 'سؤال اليوم' : 'DAILY QUESTION', 60, 700, '#F4F7FA', 220, 900, 1);
  wrap(dateLabel, 30, 500, '#94A3B8', 280, 900, 1);

  const questionLines = wrap(question, 44, 600, '#E7EDF3', 400, 900, 5);

  let y = 400 + questionLines * 56 + 60;
  options.slice(0, 4).forEach((option, index) => {
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = rtl ? 'right' : 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    const boxX = 80;
    const boxW = 920;
    const boxH = 118;
    const radius = 18;
    ctx.beginPath();
    ctx.moveTo(boxX + radius, y);
    ctx.arcTo(boxX + boxW, y, boxX + boxW, y + boxH, radius);
    ctx.arcTo(boxX + boxW, y + boxH, boxX, y + boxH, radius);
    ctx.arcTo(boxX, y + boxH, boxX, y, radius);
    ctx.arcTo(boxX, y, boxX + boxW, y, radius);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#5EEAD4';
    ctx.font = '700 28px Urbanist, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(String.fromCharCode(65 + index), rtl ? 940 : 110, y + 50);

    ctx.fillStyle = '#DCE5EC';
    ctx.font = '500 30px Urbanist, system-ui, sans-serif';
    ctx.textAlign = rtl ? 'right' : 'left';
    const textX = rtl ? 900 : 160;
    const words = option.split(' ');
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > 720 && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    lines.slice(0, 2).forEach((value, index2) => ctx.fillText(value, textX, y + 46 + index2 * 36));
    y += boxH + 18;
  });

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748B';
  ctx.font = '500 26px Urbanist, system-ui, sans-serif';
  ctx.fillText(rtl ? 'اختار إجابتك على الموقع' : 'Answer it on the site', 80, 1270);
  ctx.textAlign = 'right';
  ctx.fillText('sql-academy-yehia-el-fakhry.vercel.app', 1000, 1270);

  return canvas;
}

function downloadShareImage(question: string, options: string[], dateLabel: string, rtl: boolean, slug: string) {
  const canvas = drawShareImage(question, options, dateLabel, rtl);
  if (!canvas) return;
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sql-academy-daily-${slug}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/png');
}

interface DailyPageProps {
  dateSlug?: string;
  onSelectLesson: (lesson: EnhancedLesson) => void;
}

export default function DailyPage({ dateSlug, onSelectLesson }: DailyPageProps) {
  const { lang, t, isRTL } = useLanguage();
  const { slug, dayNumber } = useMemo(() => parseSlug(dateSlug), [dateSlug]);
  const [picked, setPicked] = useState<number | null>(null);

  // a different day is a different question, so the previous answer must not carry over
  useEffect(() => {
    setPicked(null);
  }, [slug]);

  const item = pool.length > 0 ? pool[((dayNumber % pool.length) + pool.length) % pool.length] : null;
  const isToday = slug === todaySlug();

  if (!item) {
    return (
      <div className={`min-h-screen pt-24 pb-16 px-4 ${isRTL ? 'rtl' : 'ltr'}`}>
        <div className="max-w-3xl mx-auto panel p-6">
          <p className="muted text-sm">{t('daily.empty')}</p>
        </div>
      </div>
    );
  }

  const { quiz, lesson, unitTitle } = item;
  const answered = picked !== null;
  const correct = answered && picked === quiz.correctIndex;
  const options = quiz.options[lang];

  return (
    <div className={`min-h-screen pt-24 pb-16 px-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-8">
          <span className="kpi-label block mb-2">{t('daily.kicker')}</span>
          <h1 className="h2 mb-2">{t('daily.title')}</h1>
          <p className="muted text-sm">{prettyDate(slug, lang)}</p>
        </motion.div>

        <motion.div key={slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="panel p-5 sm:p-6">
          <div className="flex items-center gap-2 flex-wrap mb-4">
            <span className="badge mono">{plain(unitTitle[lang])}</span>
            <span className="badge">{lesson.level}</span>
          </div>

          <h2 className="text-[17px] font-semibold leading-snug mb-5">{plain(quiz.question[lang])}</h2>

          <div className="space-y-2">
            {options.map((option, index) => {
              const isPicked = picked === index;
              const isRight = index === quiz.correctIndex;
              const tone = !answered
                ? 'border-white/10 hover:border-white/25'
                : isRight
                  ? 'border-emerald-400/40 bg-emerald-400/10'
                  : isPicked
                    ? 'border-rose-400/40 bg-rose-400/10'
                    : 'border-white/10 opacity-70';
              return (
                <button
                  key={index}
                  disabled={answered}
                  onClick={() => setPicked(index)}
                  className={`w-full text-start p-3 rounded-xl border transition-all ${tone} ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span className="text-[14px]">{plain(option)}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-5 pt-5 border-t border-white/10">
              <p className={`text-sm font-semibold mb-2 ${correct ? 'text-emerald-400' : 'text-rose-400'}`}>
                {correct ? t('daily.correct') : t('daily.wrong')}
              </p>
              <p className="muted text-[13px] leading-relaxed mb-4">{plain(quiz.explanation[lang])}</p>
              <button className="btn btn-sm btn-primary" onClick={() => onSelectLesson(lesson)}>
                {t('daily.openLesson')}
                <Icon name={isRTL ? 'arrowLeft' : 'arrowRight'} size={14} />
              </button>
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap mt-5 no-print">
            <button
              className="btn btn-sm btn-ghost"
              onClick={() => downloadShareImage(plain(quiz.question[lang]), options.map((option) => plain(option)), prettyDate(slug, lang), lang === 'ar', slug)}
            >
              {t('daily.shareImage')}
            </button>
            <CopyLinkButton
              hash={`#/daily/${slug}`}
              title={`${t('daily.title')} — ${prettyDate(slug, lang)}`}
              label={t('daily.copyLink')}
            />
          </div>

          <p className="rule text-[11px] mt-5">{t('daily.note')}</p>
        </motion.div>

        <div className="flex items-center gap-2 mt-6 flex-wrap">
          <a className="chip h-9" href={`#/daily/${shiftSlug(slug, -1)}`}>
            <Icon name={isRTL ? 'arrowRight' : 'arrowLeft'} size={13} />
            {t('daily.previous')}
          </a>
          {!isToday && (
            <a className="chip h-9" href={`#/daily/${shiftSlug(slug, 1)}`}>
              {t('daily.next')}
              <Icon name={isRTL ? 'arrowLeft' : 'arrowRight'} size={13} />
            </a>
          )}
          {!isToday && (
            <a className="chip h-9" href="#/daily">
              {t('daily.today')}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
