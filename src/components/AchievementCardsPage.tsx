/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Achievement cards
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 *
 * Turns something the visitor has actually finished into a card image they can
 * save or send themselves. Only earned things get a card: nothing is shown for
 * work that is not done, and every number on the card is one the site really
 * paid out under the XP rule.
 */

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import Icon from './Icon';
import { plain } from '../utils/text';
import type { UserProgress } from '../store/useStore';
import { units, unitXP } from '../lib/units';
import { LESSON_XP } from '../lib/xp';
import { shareUrl } from '../lib/links';

interface CardData {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  xp: number;
}

const SITE = 'Yehia Khalaf SQL Academy';
const SITE_URL = 'sql-academy-yehia-el-fakhry.vercel.app';

function drawCard(card: CardData, rtl: boolean): HTMLCanvasElement | null {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const background = ctx.createLinearGradient(0, 0, 1200, 630);
  background.addColorStop(0, '#0B1016');
  background.addColorStop(1, '#0E1620');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1200, 630);

  ctx.fillStyle = '#22D3EE';
  ctx.fillRect(0, 0, 1200, 6);

  const anchorX = rtl ? 1120 : 80;

  const write = (text: string, y: number, size: number, color: string, weight: number, maxWidth: number) => {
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
    lines.slice(0, 2).forEach((value, index) => ctx.fillText(value, anchorX, y + index * (size + 10)));
  };

  write(card.kicker.toUpperCase(), 150, 24, '#5EEAD4', 700, 1000);
  write(card.title, 268, 60, '#F4F7FA', 700, 1040);
  write(card.subtitle, 366, 30, '#94A3B8', 500, 1040);

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = '700 30px Urbanist, system-ui, sans-serif';
  const chipText = `+${card.xp} XP`;
  const chipWidth = ctx.measureText(chipText).width + 56;
  const chipX = rtl ? 1120 - chipWidth : 80;
  const radius = 16;
  ctx.fillStyle = 'rgba(34,211,238,0.12)';
  ctx.strokeStyle = 'rgba(34,211,238,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(chipX + radius, 430);
  ctx.arcTo(chipX + chipWidth, 430, chipX + chipWidth, 490, radius);
  ctx.arcTo(chipX + chipWidth, 490, chipX, 490, radius);
  ctx.arcTo(chipX, 490, chipX, 430, radius);
  ctx.arcTo(chipX, 430, chipX + chipWidth, 430, radius);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#67E8F9';
  ctx.fillText(chipText, chipX + 28, 470);

  ctx.fillStyle = '#64748B';
  ctx.font = '500 24px Urbanist, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(SITE, 80, 556);
  ctx.textAlign = 'right';
  ctx.fillText(SITE_URL, 1120, 556);

  // the honest line: this is browser progress, not a certificate
  ctx.fillStyle = '#52616F';
  ctx.font = '500 20px Urbanist, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    'Personal learning record - progress saved in this browser on this device - not an official certificate',
    80, 596
  );

  return canvas;
}

function downloadCard(card: CardData, rtl: boolean) {
  const canvas = drawCard(card, rtl);
  if (!canvas) return;
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sql-academy-${card.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/png');
}

export default function AchievementCardsPage({ progress }: { progress: UserProgress }) {
  const { lang, t } = useLanguage();

  const cards = useMemo<CardData[]>(() => {
    const earned: CardData[] = [];

    units.forEach((unit) => {
      const total = unit.lessons.length;
      const done = unit.lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
      if (total > 0 && done === total) {
        earned.push({
          id: `unit-${unit.level}`,
          kicker: lang === 'ar' ? 'وحدة مكتملة' : 'Unit complete',
          title: plain(unit.title[lang]),
          subtitle: lang === 'ar'
            ? `${total} دروس مكتملة، ١٠٠٪`
            : `${total} ${total === 1 ? 'lesson' : 'lessons'} completed, 100%`,
          xp: unitXP(unit),
        });
      }
    });

    units.forEach((unit) => {
      unit.lessons.forEach((lesson) => {
        if (!progress.completedLessons.includes(lesson.id)) return;
        earned.push({
          id: `lesson-${lesson.id}`,
          kicker: lang === 'ar' ? 'درس مكتمل' : 'Lesson completed',
          title: plain(lesson.title[lang]),
          subtitle: plain(unit.title[lang]),
          xp: LESSON_XP,
        });
      });
    });

    return earned;
  }, [progress.completedLessons, lang]);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-8">
          <span className="kpi-label block mb-2">{t('cards.kicker')}</span>
          <h1 className="h2 mb-2">{t('cards.title')}</h1>
          <p className="muted text-sm max-w-2xl">{t('cards.subtitle')}</p>
          <p className="muted text-xs max-w-2xl mt-2">{t('cards.disclosure')}</p>
        </motion.div>

        {cards.length === 0 ? (
          <div className="panel p-6">
            <p className="text-sm muted">{t('cards.empty')}</p>
            <a href={shareUrl('#/lessons')} className="btn btn-sm btn-primary mt-4 inline-flex">
              {t('cards.goLessons')}
              <Icon name="arrowRight" size={14} />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="panel p-5"
              >
                <span className="kpi-label block mb-2">{card.kicker}</span>
                <h3 className="text-[17px] font-semibold leading-snug mb-1">{card.title}</h3>
                <p className="muted text-[13px] mb-4">{card.subtitle}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="badge badge-warning mono">
                    <Icon name="zap" size={11} />
                    +{card.xp} XP
                  </span>
                  <button className="btn btn-sm btn-ghost" onClick={() => downloadCard(card, lang === 'ar')}>
                    {t('cards.download')}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
