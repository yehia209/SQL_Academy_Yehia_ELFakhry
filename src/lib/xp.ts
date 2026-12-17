/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — XP economy
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 *
 * One place for every XP number the site shows or awards, so a lesson added
 * anywhere moves every total on its own.
 *
 * The rule:
 *   - 10 XP for each completed lesson
 *   - 50 XP when a whole level (unit) reaches 100%
 *   - no XP for the final exam — the site has no exam page, so nothing is awarded there
 */

import { enhancedLevels, totalEnhancedLessons } from '../data/enhancedLessons';
import { dbFundamentalsLevels, totalDbLessons } from '../data/databaseFundamentals';
import { dbDesignLevels, totalDbDesignLessons } from '../data/databaseDesign';
import { dbDesignLevels2, totalDbDesign2Lessons } from '../data/databaseDesign2';
import { dbDesignLevels3, totalDbDesign3Lessons } from '../data/databaseDesign3';
import { dbDesignLevels4, totalDbDesign4Lessons } from '../data/databaseDesign4';
import { totalChallengeXP } from '../sqllabs/challenges';

export const LESSON_XP = 10;
export const LEVEL_BONUS_XP = 50;

type AnyLevel = { lessons: { id: string }[] };

export const dbExtraLevels = [
  ...dbDesignLevels,
  ...dbDesignLevels2,
  ...dbDesignLevels3,
  ...dbDesignLevels4,
] as unknown as AnyLevel[];

export const allLevels: AnyLevel[] = [
  ...(enhancedLevels as unknown as AnyLevel[]),
  ...(dbFundamentalsLevels as unknown as AnyLevel[]),
  ...dbExtraLevels,
];

export const totalLessons =
  totalEnhancedLessons +
  totalDbLessons +
  totalDbDesignLessons +
  totalDbDesign2Lessons +
  totalDbDesign3Lessons +
  totalDbDesign4Lessons;

export const totalLevels = allLevels.length;

/** Everything the site can pay out: lessons, level bonuses, and the lab challenges. */
export const totalAvailableXP =
  totalLessons * LESSON_XP + totalLevels * LEVEL_BONUS_XP + totalChallengeXP;

/** What one lesson is worth. Every lesson pays the same; the exam pays nothing. */
export const lessonXp = (): number => LESSON_XP;

/** The level (unit) a lesson belongs to. */
export const levelOfLesson = (lessonId: string): AnyLevel | undefined =>
  allLevels.find((level) => level.lessons.some((lesson) => lesson.id === lessonId));
