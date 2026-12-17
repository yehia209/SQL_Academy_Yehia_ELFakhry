/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Units
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 *
 * Every level of every track in one list, in the order the site shows them.
 */

import { enhancedLevels, type EnhancedLesson } from '../data/enhancedLessons';
import { dbFundamentalsLevels } from '../data/databaseFundamentals';
import { dbDesignLevels } from '../data/databaseDesign';
import { dbDesignLevels2 } from '../data/databaseDesign2';
import { dbDesignLevels3 } from '../data/databaseDesign3';
import { dbDesignLevels4 } from '../data/databaseDesign4';
import { LESSON_XP, LEVEL_BONUS_XP } from './xp';

export interface UnitGroup {
  level: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  lessons: EnhancedLesson[];
}

export const units: UnitGroup[] = [
  ...(enhancedLevels as unknown as UnitGroup[]),
  ...(dbFundamentalsLevels as unknown as UnitGroup[]),
  ...(dbDesignLevels as unknown as UnitGroup[]),
  ...(dbDesignLevels2 as unknown as UnitGroup[]),
  ...(dbDesignLevels3 as unknown as UnitGroup[]),
  ...(dbDesignLevels4 as unknown as UnitGroup[]),
];

export const unitOfLesson = (lessonId: string): UnitGroup | undefined =>
  units.find((unit) => unit.lessons.some((lesson) => lesson.id === lessonId));

/** What a whole unit pays when it reaches 100%: every lesson plus the level bonus. */
export const unitXP = (unit: UnitGroup): number => unit.lessons.length * LESSON_XP + LEVEL_BONUS_XP;
