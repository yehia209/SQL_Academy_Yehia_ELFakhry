/**
 * Text helpers shared by the UI.
 * Lesson content was written with decorative emoji; the interface now uses
 * real icons, so emoji are stripped before text reaches the screen.
 */

const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{2190}-\u{21FF}]/gu;

export function stripEmoji(value: string): string {
  if (!value) return value;
  return value
    .replace(EMOJI, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/^[ \t]+/gm, '')
    .trim();
}

/** Strips emoji and leaves single spaces around punctuation intact. */
export function plain(value: string | undefined | null): string {
  return value ? stripEmoji(value) : '';
}
