/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Smart Query Validator
 * Pattern-matching, keyword detection, logical validation
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { Challenge } from './challenges';

export interface ValidationResult {
  passed: boolean;
  score: number;          // 0-100
  errors: FeedbackItem[];
  warnings: FeedbackItem[];
  isCorrect: boolean;
}

export interface FeedbackItem {
  message: { en: string; ar: string };
  severity: 'error' | 'warning' | 'info';
}

/**
 * Validate a user's SQL query against a challenge
 */
export function validateQuery(query: string, challenge: Challenge): ValidationResult {
  const clean = query.trim();
  // normalized form used below
  
  const errors: FeedbackItem[] = [];
  const warnings: FeedbackItem[] = [];

  // ── Empty check ────────────────────────────────────────────
  if (!clean || clean.startsWith('--') && !clean.includes('\n')) {
    errors.push({
      message: { en: 'Your query is empty. Write a SQL statement.', ar: 'استعلامك فارغ. اكتب جملة SQL.' },
      severity: 'error',
    });
    return { passed: false, score: 0, errors, warnings, isCorrect: false };
  }

  // ── Basic SQL structure ────────────────────────────────────
  // Strip comments for analysis
  const noComments = clean.split('\n').filter(l => !l.trim().startsWith('--')).join(' ').trim().toUpperCase().replace(/\s+/g, ' ');
  
  if (!noComments) {
    errors.push({
      message: { en: 'Your query only contains comments. Write actual SQL.', ar: 'استعلامك يحتوي فقط على تعليقات. اكتب SQL فعلي.' },
      severity: 'error',
    });
    return { passed: false, score: 0, errors, warnings, isCorrect: false };
  }

  // ── Typo detection ─────────────────────────────────────────
  const typos: [RegExp, string, string][] = [
    [/\bSELCT\b/, 'SELCT → SELECT', 'SELCT → SELECT'],
    [/\bSLECT\b/, 'SLECT → SELECT', 'SLECT → SELECT'],
    [/\bSELET\b/, 'SELET → SELECT', 'SELET → SELECT'],
    [/\bFORM\b/, 'FORM → FROM', 'FORM → FROM'],
    [/\bFROM(?![\s\w])/, 'Check FROM syntax', 'تحقق من صيغة FROM'],
    [/\bWHRE\b/, 'WHRE → WHERE', 'WHRE → WHERE'],
    [/\bWHER\b(?!E)/, 'WHER → WHERE', 'WHER → WHERE'],
    [/\bGROPU\b/, 'GROPU → GROUP', 'GROPU → GROUP'],
    [/\bORDR\b/, 'ORDR → ORDER', 'ORDR → ORDER'],
    [/\bINNER\s+JION\b/, 'JION → JOIN', 'JION → JOIN'],
    [/\bHAVIGN\b/, 'HAVIGN → HAVING', 'HAVIGN → HAVING'],
  ];

  for (const [pattern, enMsg, arMsg] of typos) {
    if (pattern.test(noComments)) {
      errors.push({
        message: { en: `Typo detected: ${enMsg}. Check your spelling.`, ar: `خطأ إملائي: ${arMsg}. تحقق من الإملاء.` },
        severity: 'error',
      });
    }
  }

  // ── Required keyword checks ────────────────────────────────
  let keywordsFound = 0;
  for (const kw of challenge.requiredKeywords) {
    if (noComments.includes(kw)) {
      keywordsFound++;
    }
  }

  // ── Validation rules ───────────────────────────────────────
  for (const rule of challenge.validation) {
    const ruleValue = rule.value.toUpperCase();
    
    switch (rule.type) {
      case 'keyword':
        if (!noComments.includes(ruleValue)) {
          (rule.severity === 'error' ? errors : warnings).push({
            message: rule.message,
            severity: rule.severity,
          });
        }
        break;

      case 'pattern':
        if (!noComments.includes(ruleValue)) {
          (rule.severity === 'error' ? errors : warnings).push({
            message: rule.message,
            severity: rule.severity,
          });
        }
        break;

      case 'structure':
        // Check for structural patterns
        if (ruleValue === 'HAS_FROM' && !noComments.includes('FROM')) {
          errors.push({ message: rule.message, severity: 'error' });
        }
        if (ruleValue === 'HAS_WHERE' && !noComments.includes('WHERE')) {
          errors.push({ message: rule.message, severity: 'error' });
        }
        break;

      case 'logic':
        if (ruleValue === 'NO_STAR' && noComments.includes('SELECT *') && challenge.forbiddenKeywords?.includes('*')) {
          warnings.push({ message: rule.message, severity: 'warning' });
        }
        break;
    }
  }

  // ── Forbidden keyword checks ───────────────────────────────
  if (challenge.forbiddenKeywords) {
    for (const fk of challenge.forbiddenKeywords) {
      if (noComments.includes(fk.toUpperCase())) {
        warnings.push({
          message: {
            en: `Avoid using "${fk}" in this challenge.`,
            ar: `تجنب استخدام "${fk}" في هذا التحدي.`,
          },
          severity: 'warning',
        });
      }
    }
  }

  // ── Common mistake detection ───────────────────────────────
  // Missing quotes around strings
  if (noComments.includes('WHERE') && noComments.match(/=\s*[A-Z]+\b/) && !noComments.match(/=\s*\d/) && !noComments.includes("'")) {
    const hasAggregate = /\b(COUNT|SUM|AVG|MIN|MAX)\b/.test(noComments);
    if (!hasAggregate) {
      warnings.push({
        message: { en: 'Text values need single quotes. Example: WHERE Grade = \'A\'', ar: 'القيم النصية تحتاج علامات اقتباس. مثال: WHERE Grade = \'A\'' },
        severity: 'warning',
      });
    }
  }

  // Using HAVING without GROUP BY
  if (noComments.includes('HAVING') && !noComments.includes('GROUP BY')) {
    errors.push({
      message: { en: 'HAVING requires GROUP BY. Did you forget it?', ar: 'HAVING يتطلب GROUP BY. هل نسيته؟' },
      severity: 'error',
    });
  }

  // ORDER BY not at the end
  if (noComments.includes('ORDER BY')) {
    const orderPos = noComments.indexOf('ORDER BY');
    const wherePos = noComments.indexOf('WHERE');
    const groupPos = noComments.indexOf('GROUP BY');
    if (wherePos > orderPos || groupPos > orderPos) {
      errors.push({
        message: { en: 'ORDER BY must come after WHERE and GROUP BY.', ar: 'ORDER BY يجب أن يأتي بعد WHERE و GROUP BY.' },
        severity: 'error',
      });
    }
  }

  // ── Calculate score ────────────────────────────────────────
  const keywordScore = challenge.requiredKeywords.length > 0
    ? (keywordsFound / challenge.requiredKeywords.length) * 100
    : 0;

  const hasErrors = errors.length > 0;
  const isCorrect = !hasErrors && keywordsFound === challenge.requiredKeywords.length && warnings.length === 0;

  return {
    passed: !hasErrors,
    score: Math.round(keywordScore),
    errors,
    warnings,
    isCorrect,
  };
}

/**
 * Generate a smart AI-style explanation of what went wrong
 */
export function generateFeedback(_query: string, _challenge: Challenge, result: ValidationResult, lang: 'en' | 'ar'): string {
  if (result.isCorrect) {
    return lang === 'en' 
      ? '🎉 Perfect! Your query is correct. Well done!'
      : '🎉 ممتاز! استعلامك صحيح. أحسنت!';
  }

  const parts: string[] = [];

  if (result.errors.length > 0) {
    const header = lang === 'en' ? "Here's what needs fixing:" : "إليك ما يحتاج إصلاح:";
    parts.push(header);
    for (const err of result.errors) {
      parts.push(`  ❌ ${err.message[lang]}`);
    }
  }

  if (result.warnings.length > 0) {
    const header = lang === 'en' ? '\nSuggestions:' : '\nاقتراحات:';
    parts.push(header);
    for (const w of result.warnings) {
      parts.push(`  ⚠️ ${w.message[lang]}`);
    }
  }

  if (result.score > 0 && result.score < 100) {
    const pct = lang === 'en'
      ? `\n📊 You have ${result.score}% of the required keywords.`
      : `\n📊 لديك ${result.score}% من الكلمات المطلوبة.`;
    parts.push(pct);
  }

  return parts.join('\n');
}
