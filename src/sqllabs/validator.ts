/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Query Validator
 * Runs the learner's query for real, compares the result set with the
 * expected result, and adds teaching feedback on top.
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { Challenge } from './challenges';
import { runQuery, compareResults, type QueryResult, type SqlValue } from './sqlEngine';

export interface FeedbackItem {
  message: { en: string; ar: string };
  severity: 'error' | 'warning' | 'info';
}

export interface ValidationResult {
  passed: boolean;
  score: number;          // 0-100, how close the result is to the expected one
  errors: FeedbackItem[];
  warnings: FeedbackItem[];
  isCorrect: boolean;
  /** What the learner's query actually returned, or why it failed. */
  execution?: QueryResult;
  /** Where the result differs from the expected one. */
  diff?: { kind: string; detail: { en: string; ar: string } };
  /** Structural notes that are not about correctness. */
  notes: FeedbackItem[];
}

const say = (en: string, ar: string): { en: string; ar: string } => ({ en, ar });

// ═══════════════════════════════════════════════════════════════
// STRUCTURAL NOTES (typos, clause order, quotes)
// These teach; they never decide whether the answer is right.
// ═══════════════════════════════════════════════════════════════

const TYPOS: [RegExp, string, string][] = [
  [/\bSELCT\b/, 'SELCT → SELECT', 'SELCT → SELECT'],
  [/\bSLECT\b/, 'SLECT → SELECT', 'SLECT → SELECT'],
  [/\bSELET\b/, 'SELET → SELECT', 'SELET → SELECT'],
  [/\bFORM\b/, 'FORM → FROM', 'FORM → FROM'],
  [/\bWHRE\b/, 'WHRE → WHERE', 'WHRE → WHERE'],
  [/\bWHER\b(?!E)/, 'WHER → WHERE', 'WHER → WHERE'],
  [/\bGROPU\b/, 'GROPU → GROUP', 'GROPU → GROUP'],
  [/\bORDR\b/, 'ORDR → ORDER', 'ORDR → ORDER'],
  [/\bINNER\s+JION\b/, 'JION → JOIN', 'JION → JOIN'],
  [/\bHAVIGN\b/, 'HAVIGN → HAVING', 'HAVIGN → HAVING'],
];

function structuralNotes(clean: string, upper: string): FeedbackItem[] {
  const notes: FeedbackItem[] = [];

  for (const [pattern, en, ar] of TYPOS) {
    if (pattern.test(upper)) {
      notes.push({ message: say(`Typo detected: ${en}.`, `خطأ إملائي: ${ar}.`), severity: 'error' });
    }
  }

  if (upper.includes('HAVING') && !upper.includes('GROUP BY')) {
    notes.push({
      message: say('HAVING filters groups, so it needs GROUP BY. Did you forget it?', 'HAVING يفلتر المجموعات، فيحتاج GROUP BY. هل نسيته؟'),
      severity: 'warning',
    });
  }

  if (upper.includes('ORDER BY')) {
    const orderPos = upper.indexOf('ORDER BY');
    const wherePos = upper.indexOf('WHERE');
    const groupPos = upper.indexOf('GROUP BY');
    if (wherePos > orderPos || groupPos > orderPos) {
      notes.push({
        message: say('ORDER BY must come after WHERE and GROUP BY.', 'ORDER BY يجب أن يأتي بعد WHERE و GROUP BY.'),
        severity: 'warning',
      });
    }
  }

  if (
    upper.includes('WHERE') &&
    /=\s*[A-Za-z]+\b/.test(upper) &&
    !/=\s*\d/.test(upper) &&
    !clean.includes("'") &&
    !/\b(COUNT|SUM|AVG|MIN|MAX)\b/.test(upper)
  ) {
    notes.push({
      message: say("Text values need single quotes, e.g. WHERE Grade = 'A'.", "القيم النصية تحتاج علامات اقتباس، مثال: WHERE Grade = 'A'."),
      severity: 'warning',
    });
  }

  if (upper.includes('SELECT *') && upper.includes('JOIN')) {
    notes.push({
      message: say('SELECT * with a JOIN returns duplicated columns. Name the columns you need.', 'SELECT * مع JOIN يرجّع أعمدة مكررة. اكتب أسماء الأعمدة التي تحتاجها.'),
      severity: 'info',
    });
  }

  return notes;
}

// ═══════════════════════════════════════════════════════════════
// RESULT DIFF → FEEDBACK
// ═══════════════════════════════════════════════════════════════

const fmtRow = (row: SqlValue[]): string =>
  `(${row.map((v) => (v === null || v === undefined ? 'NULL' : String(v))).join(', ')})`;

function diffFeedback(diff: ReturnType<typeof compareResults>, challenge: Challenge): { en: string; ar: string } {
  switch (diff.kind) {
    case 'columns':
      return say(
        `Your query returned ${diff.actualColumns} column${diff.actualColumns === 1 ? '' : 's'} but this challenge needs ${diff.expectedColumns}. Check which columns you SELECT.`,
        `استعلامك رجّع ${diff.actualColumns} عمود والمطلوب ${diff.expectedColumns}. راجع الأعمدة التي تختارها في SELECT.`
      );
    case 'rowcount':
      return say(
        `Your query returned ${diff.actualRows} row${diff.actualRows === 1 ? '' : 's'} but the expected result has ${diff.expectedRows}. Check your WHERE / GROUP BY / JOIN conditions.`,
        `استعلامك رجّع ${diff.actualRows} صف والمطلوب ${diff.expectedRows}. راجع شروط WHERE و GROUP BY و JOIN.`
      );
    case 'order':
      return say(
        `The rows are right, the order is not. Add or fix ORDER BY (${challenge.expectedQuery.includes('DESC') ? 'DESC for highest first' : 'the column the question asks for'}).`,
        `الصفوف صحيحة لكن الترتيب مختلف. ظبط ORDER BY (${challenge.expectedQuery.includes('DESC') ? 'استخدم DESC للأكبر أولًا' : 'العمود الذي يطلبه السؤال'}).`
      );
    case 'values':
      return diff.firstDiff
        ? say(
            `Row ${diff.firstDiff.index + 1} differs. Expected ${fmtRow(diff.firstDiff.expected)}, your query returned ${fmtRow(diff.firstDiff.actual)}.`,
            `الصف ${diff.firstDiff.index + 1} مختلف. المتوقع ${fmtRow(diff.firstDiff.expected)} واستعلامك رجّع ${fmtRow(diff.firstDiff.actual)}.`
          )
        : say('The result does not match the expected rows.', 'النتيجة لا تطابق الصفوف المتوقعة.');
    default:
      return say('The result matches the expected output.', 'النتيجة مطابقة للمخرجات المتوقعة.');
  }
}

// ═══════════════════════════════════════════════════════════════
// MAIN VALIDATOR
// ═══════════════════════════════════════════════════════════════

/**
 * Grades a learner's query by running it against the challenge data and
 * comparing the result set with the expected one.
 */
export async function validateQuery(query: string, challenge: Challenge): Promise<ValidationResult> {
  const clean = query.trim();
  const errors: FeedbackItem[] = [];
  const warnings: FeedbackItem[] = [];
  const notes: FeedbackItem[] = [];

  const empty: ValidationResult = { passed: false, score: 0, errors, warnings, isCorrect: false, notes };

  const withoutComments = clean
    .split('\n')
    .filter((line) => !line.trim().startsWith('--'))
    .join(' ')
    .trim();

  if (!withoutComments) {
    errors.push({
      message: say('Your query is empty. Write a SQL statement.', 'استعلامك فارغ. اكتب جملة SQL.'),
      severity: 'error',
    });
    return empty;
  }

  const upper = withoutComments.toUpperCase().replace(/\s+/g, ' ');
  notes.push(...structuralNotes(clean, upper));

  let execution: QueryResult;
  try {
    execution = await runQuery(clean, challenge.tables);
  } catch {
    execution = {
      ok: false,
      columns: [],
      rows: [],
      error: 'The in-browser SQL engine could not load. Check your connection and press Run again.',
      ms: 0,
    };
  }

  if (!execution.ok || execution.error) {
    errors.push({
      message: say(
        execution.error ?? 'Your query could not run.',
        execution.error ?? 'استعلامك لم يعمل.'
      ),
      severity: 'error',
    });
    return { ...empty, execution, notes };
  }

  const orderMatters = /\bORDER\s+BY\b/i.test(challenge.expectedQuery);
  const diff = compareResults(execution.rows, execution.columns, challenge.resultTable, orderMatters);
  const isCorrect = diff.kind === 'correct';

  if (!isCorrect) {
    const detail = diffFeedback(diff, challenge);
    errors.push({ message: detail, severity: 'error' });
  }

  // Keywords are a nudge, never the verdict: they only add a warning.
  const missing = challenge.requiredKeywords.filter((kw) => !upper.includes(kw.toUpperCase()));
  if (!isCorrect && missing.length > 0) {
    warnings.push({
      message: say(
        `This challenge usually needs: ${missing.join(', ')}.`,
        `هذا التحدي عادة يحتاج: ${missing.join(', ')}.`
      ),
      severity: 'warning',
    });
  }

  const score = isCorrect
    ? 100
    : diff.kind === 'order'
    ? 90
    : diff.kind === 'values'
    ? 70
    : diff.kind === 'rowcount'
    ? 50
    : 30;

  return {
    passed: execution.ok,
    score,
    errors,
    warnings,
    isCorrect,
    execution,
    diff: { kind: diff.kind, detail: diffFeedback(diff, challenge) },
    notes,
  };
}

/**
 * Plain-language summary of the attempt, for the feedback panel.
 */
export function generateFeedback(result: ValidationResult, lang: 'en' | 'ar'): string {
  if (result.isCorrect) {
    return lang === 'en'
      ? '🎉 Your query returned exactly the expected result. Well done!'
      : '🎉 استعلامك رجّع نفس النتيجة المتوقعة بالظبط. أحسنت!';
  }

  const parts: string[] = [];
  if (result.execution && result.execution.ok) {
    parts.push(
      lang === 'en'
        ? `Your query ran in ${result.execution.ms} ms and returned ${result.execution.rows.length} row(s).`
        : `استعلامك اشتغل في ${result.execution.ms} مللي ثانية ورجّع ${result.execution.rows.length} صف.`
    );
  }

  if (result.errors.length > 0) {
    parts.push(lang === 'en' ? 'What to fix:' : 'ما يحتاج إصلاح:');
    for (const err of result.errors) parts.push(`  ❌ ${err.message[lang]}`);
  }

  if (result.warnings.length > 0) {
    parts.push(lang === 'en' ? '\nNudges:' : '\nملاحظات:');
    for (const w of result.warnings) parts.push(`  ⚠️ ${w.message[lang]}`);
  }

  if (result.notes.length > 0) {
    parts.push(lang === 'en' ? '\nStyle notes:' : '\nملاحظات أسلوب:');
    for (const n of result.notes) parts.push(`  • ${n.message[lang]}`);
  }

  return parts.join('\n');
}
