/**
 * Text helpers shared by the UI.
 * Lesson content was written with decorative emoji; the interface now uses
 * real icons, so emoji are stripped before text reaches the screen.
 */

// Arrows and math symbols (U+2190-U+21FF) are database notation here, not
// decoration: "X -> Y" and "1NF => 2NF" mean something. They are kept.
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;

export function stripEmoji(value: string): string {
  if (!value) return value;
  return value
    .replace(EMOJI, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/^[ \t]+/gm, '')
    .trim();
}

/**
 * Strips emoji and leaves single spaces around punctuation intact.
 * Some lesson text carries **markdown bold** that the interface never renders,
 * so the markers are removed rather than shown to the reader as asterisks.
 */
export function plain(value: string | undefined | null): string {
  if (!value) return '';
  return stripEmoji(value).replace(/\*\*(.+?)\*\*/g, '$1');
}
