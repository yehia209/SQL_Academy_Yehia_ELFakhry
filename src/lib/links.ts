/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Permanent links
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 *
 * Every lesson and every lab challenge has its own address, so a link can be
 * sent to someone and land on that exact lesson or challenge:
 *   #/lesson/<lessonId>   #/labs/<challengeId>
 */

import { allLevels } from './xp';
import type { EnhancedLesson } from '../data/enhancedLessons';

export const findLessonById = (id: string): EnhancedLesson | undefined => {
  for (const level of allLevels) {
    const found = level.lessons.find((lesson) => lesson.id === id);
    if (found) return found as unknown as EnhancedLesson;
  }
  return undefined;
};

export const lessonHash = (lessonId: string): string => `#/lesson/${lessonId}`;
export const revisionHash = (unitSlug?: string): string =>
  unitSlug ? `#/revision/${unitSlug}` : '#/revision';
export const labsHash = (challengeId?: string): string =>
  challengeId ? `#/labs/${challengeId}` : '#/labs';

const PAGE_SLUGS: Record<string, string> = {
  home: '',
  lessons: 'lessons',
  revision: 'revision',
  cards: 'cards',
  daily: 'daily',
  playground: 'labs',
  interview: 'interview',
  achievements: 'progress',
  about: 'about',
};

export const pageHash = (page: string): string => `#/${PAGE_SLUGS[page] ?? ''}`;

export type HashRoute =
  | { page: 'lesson'; lessonId: string }
  | { page: 'labs'; challengeId?: string }
  | { page: 'revision'; unitSlug?: string }
  | { page: 'cards' }
  | { page: 'daily'; dateSlug?: string }
  | { page: 'home' | 'lessons' | 'playground' | 'interview' | 'achievements' | 'about' };

export function readHash(hash: string = window.location.hash): HashRoute {
  const clean = hash.replace(/^#\/?/, '');
  const [segment, id] = clean.split('/');
  switch (segment) {
    case 'lesson':
      return { page: 'lesson', lessonId: id ?? '' };
    case 'labs':
      return { page: 'labs', challengeId: id || undefined };
    case 'lessons':
      return { page: 'lessons' };
    case 'cards':
      return { page: 'cards' };
    case 'daily':
      return { page: 'daily', dateSlug: id || undefined };
    case 'revision':
      return { page: 'revision', unitSlug: id || undefined };
    case 'interview':
      return { page: 'interview' };
    case 'progress':
      return { page: 'achievements' };
    case 'about':
      return { page: 'about' };
    default:
      return { page: 'home' };
  }
}

/** Absolute URL for something on this page, ready to paste into a message. */
export const shareUrl = (hash: string): string =>
  `${window.location.origin}${window.location.pathname}${hash}`;
