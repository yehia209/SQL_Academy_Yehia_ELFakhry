/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — In-Browser SQL Engine
 * Runs the learner's query against the real challenge tables and returns
 * actual rows, so answers are graded on results instead of keywords.
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import initSqlJs from 'sql.js';
import type { TableData } from './challenges';

export type SqlValue = string | number | null;

export interface QueryResult {
  ok: boolean;
  columns: string[];
  rows: SqlValue[][];
  error?: string;
  ms: number;
}

type AnyDb = {
  run: (sql: string, params?: unknown[]) => void;
  exec: (sql: string) => { columns: string[]; values: SqlValue[][] }[];
  close: () => void;
};

// Relative on purpose: works at the site root (Vercel) and under a sub-path
// (GitHub Pages preview) without a rebuild.
const LOCAL_WASM =
  (typeof process !== 'undefined' && process.env && process.env.SQL_WASM_PATH) || './sql-wasm.wasm';
const CDN_WASM = 'https://cdn.jsdelivr.net/npm/sql.js@1.14.1/dist/sql-wasm.wasm';

let enginePromise: Promise<any> | undefined;

/**
 * Loads sql.js once per session. Tries the copy shipped with the site first,
 * then a CDN copy, so the lab still works if the local file is missing.
 *
 * Fetches the wasm binary ourselves and hands it to the factory. Emscripten's
 * own fetch path aborts in some browsers (it falls back to a sync XHR that the
 * page blocks), so we resolve the bytes here: the copy shipped with the site
 * first, then a CDN copy.
 */
async function fetchWasm(): Promise<ArrayBuffer | undefined> {
  for (const url of [LOCAL_WASM, CDN_WASM]) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.arrayBuffer();
    } catch {
      /* try the next source */
    }
  }
  return undefined;
}

export function loadEngine(): Promise<any> {
  if (enginePromise) return enginePromise;
  const started = fetchWasm().then((wasmBinary) =>
    wasmBinary ? initSqlJs({ wasmBinary }) : initSqlJs({ locateFile: () => CDN_WASM }),
  );
  enginePromise = started;
  return started;
}

/** True once the engine is available, so the UI can say so. */
export async function engineReady(): Promise<boolean> {
  try {
    await loadEngine();
    return true;
  } catch {
    return false;
  }
}

// ═══════════════════════════════════════════════════════════════
// T-SQL → SQLite TRANSLATION
// The sandbox is SQLite-flavoured. These are the SQL Server bits a
// beginner writes that SQLite spells differently.
// ═══════════════════════════════════════════════════════════════

const UNSUPPORTED: { pattern: RegExp; message: string }[] = [
  { pattern: /\bPIVOT\b|\bUNPIVOT\b/i, message: 'PIVOT/UNPIVOT is SQL Server only and cannot run in the browser sandbox. Solve this one without it.' },
  { pattern: /\bMERGE\b/i, message: 'MERGE is SQL Server only and cannot run in the browser sandbox.' },
  { pattern: /\bDATEADD\s*\(/i, message: 'DATEADD() is not available in the browser sandbox. Use date arithmetic instead.' },
  { pattern: /\bDATEDIFF\s*\(/i, message: 'DATEDIFF() is not available in the browser sandbox. Use date arithmetic instead.' },
  { pattern: /\bCONVERT\s*\(/i, message: 'CONVERT() is not available in the browser sandbox. Use CAST(x AS type) instead.' },
  { pattern: /\bFORMAT\s*\(/i, message: 'FORMAT() is not available in the browser sandbox.' },
  { pattern: /\bEXEC\b|\bEXECUTE\s+sp_/i, message: 'Stored procedure calls cannot run in the browser sandbox.' },
];

export function toSqliteDialect(raw: string): { sql: string; note?: string } {
  let sql = raw.trim();
  let note: string | undefined;

  // Batch separator
  sql = sql.replace(/^\s*GO\s*;?\s*$/gim, '');

  // [dbo].[Students] / [Students] → Students
  sql = sql.replace(/\[dbo\]\s*\.\s*/gi, '');
  sql = sql.replace(/\[([^\]]+)\]/g, (_m, name: string) => `"${name.trim()}"`);

  // N'text' → 'text'
  sql = sql.replace(/\bN'/g, "'");

  // SELECT TOP n … → SELECT … LIMIT n
  const topMatch = sql.match(/\bTOP\s*\(?\s*(\d+)\s*\)?\s+/i);
  if (topMatch) {
    sql = sql.replace(/\bTOP\s*\(?\s*\d+\s*\)?\s+/i, '');
    sql = sql.replace(/;\s*$/, '');
    sql = `${sql} LIMIT ${topMatch[1]}`;
    note = 'TOP was translated to LIMIT for the sandbox engine.';
  }

  // Function names SQLite spells differently
  sql = sql.replace(/\bISNULL\s*\(/gi, 'IFNULL(');
  sql = sql.replace(/\bLEN\s*\(/gi, 'LENGTH(');
  sql = sql.replace(/\bGETDATE\s*\(\s*\)/gi, 'CURRENT_TIMESTAMP');
  sql = sql.replace(/\bSYSDATETIME\s*\(\s*\)/gi, 'CURRENT_TIMESTAMP');
  sql = sql.replace(/\bIIF\s*\(/gi, 'iif(');

  return { sql, note };
}

function unsupportedMessage(raw: string): string | undefined {
  for (const item of UNSUPPORTED) {
    if (item.pattern.test(raw)) return item.message;
  }
  return undefined;
}

// ═══════════════════════════════════════════════════════════════
// SCHEMA + EXECUTION
// ═══════════════════════════════════════════════════════════════

function columnType(rows: SqlValue[][], index: number): string {
  const filled = rows.map((r) => r[index]).filter((v) => v !== null && v !== undefined);
  if (filled.length === 0) return 'TEXT';
  return filled.every((v) => typeof v === 'number') ? 'NUMERIC' : 'TEXT';
}

function buildDatabase(SQL: any, tables: TableData[]): AnyDb {
  const db = new SQL.Database() as AnyDb;
  for (const table of tables) {
    const cols = table.columns
      .map((c, i) => `"${c}" ${columnType(table.rows as SqlValue[][], i)}`)
      .join(', ');
    db.run(`CREATE TABLE "${table.name}" (${cols});`);
    const placeholders = table.columns.map(() => '?').join(', ');
    for (const row of table.rows as SqlValue[][]) {
      db.run(`INSERT INTO "${table.name}" VALUES (${placeholders});`, row);
    }
  }
  return db;
}

function friendlyError(message: string, tables: TableData[]): string {
  const names = tables.map((t) => t.name).join(', ');
  const noTable = message.match(/no such table:\s*"?([^"\n]+)"?/i);
  if (noTable) {
    return `There is no table called "${noTable[1].trim()}" in this challenge. The tables you can use: ${names}.`;
  }
  const noColumn = message.match(/no such column:\s*"?([^"\n]+)"?/i);
  if (noColumn) {
    const cols = tables
      .map((t) => `${t.name}(${t.columns.join(', ')})`)
      .join(' | ');
    return `There is no column called "${noColumn[1].trim()}". Columns available: ${cols}.`;
  }
  if (/incomplete input|near ".*": syntax error|unrecognized token/i.test(message)) {
    return `The database engine could not parse your query: ${message}. Check the clause order (SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY).`;
  }
  if (/no such function/i.test(message)) {
    return `${message}. That function does not exist in the sandbox engine.`;
  }
  return `The database engine returned an error: ${message}`;
}

/**
 * Runs the learner's query against a fresh copy of the challenge tables.
 * Each run is isolated, so a learner cannot break the next challenge.
 */
export async function runQuery(rawSql: string, tables: TableData[]): Promise<QueryResult> {
  const started = performance.now();
  const blocked = unsupportedMessage(rawSql);
  if (blocked) {
    return { ok: false, columns: [], rows: [], error: blocked, ms: 0 };
  }

  const SQL = await loadEngine();
  const { sql } = toSqliteDialect(rawSql);
  const db = buildDatabase(SQL, tables);

  try {
    const results = db.exec(sql);
    const last = [...results].reverse().find((r) => r.columns.length > 0);
    const ms = Math.round(performance.now() - started);
    if (!last) {
      return {
        ok: true,
        columns: [],
        rows: [],
        error: 'Your query ran but returned no result set. A SELECT is needed to see rows.',
        ms,
      };
    }
    return { ok: true, columns: last.columns, rows: last.values as SqlValue[][], ms };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      columns: [],
      rows: [],
      error: friendlyError(message, tables),
      ms: Math.round(performance.now() - started),
    };
  } finally {
    db.close();
  }
}

// ═══════════════════════════════════════════════════════════════
// RESULT COMPARISON
// ═══════════════════════════════════════════════════════════════

export type DiffKind = 'correct' | 'columns' | 'rowcount' | 'order' | 'values' | 'error';

export interface DiffResult {
  kind: DiffKind;
  expectedRows: number;
  actualRows: number;
  expectedColumns: number;
  actualColumns: number;
  /** First differing row, for a precise message. */
  firstDiff?: { index: number; expected: SqlValue[]; actual: SqlValue[] };
}

function normCell(value: SqlValue): string {
  if (value === null || value === undefined) return '\u2205';
  if (typeof value === 'number') return String(Number(value.toFixed(6)));
  const text = String(value).trim().replace(/\s+/g, ' ');
  if (/^-?\d+(\.\d+)?$/.test(text)) return String(Number(text));
  return text.toLowerCase();
}

function rowKey(row: SqlValue[]): string {
  return row.map(normCell).join('\u0001');
}

export function compareResults(
  actual: SqlValue[][],
  actualColumns: string[],
  expected: TableData,
  orderMatters = true
): DiffResult {
  const expectedRows = expected.rows as SqlValue[][];
  const base: DiffResult = {
    kind: 'correct',
    expectedRows: expectedRows.length,
    actualRows: actual.length,
    expectedColumns: expected.columns.length,
    actualColumns: actualColumns.length,
  };

  if (actualColumns.length !== expected.columns.length) {
    return { ...base, kind: 'columns' };
  }
  if (actual.length !== expectedRows.length) {
    return { ...base, kind: 'rowcount' };
  }

  const orderedEqual = actual.every((row, i) => rowKey(row) === rowKey(expectedRows[i]));
  if (orderedEqual) return base;

  const actualSorted = [...actual].map(rowKey).sort();
  const expectedSorted = [...expectedRows].map(rowKey).sort();
  const sameRows = actualSorted.every((key, i) => key === expectedSorted[i]);
  if (sameRows) {
    // Row order only matters when the challenge asks for an ORDER BY.
    return orderMatters ? { ...base, kind: 'order' } : base;
  }

  let index = 0;
  while (index < actual.length && rowKey(actual[index]) === rowKey(expectedRows[index])) index++;

  return {
    ...base,
    kind: 'values',
    firstDiff: { index, expected: expectedRows[index] ?? [], actual: actual[index] ?? [] },
  };
}
