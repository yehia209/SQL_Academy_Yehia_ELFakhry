/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — SQL Labs Challenges
 * Challenge data with visual tables & smart validation
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

export interface TableData {
  name: string;
  columns: string[];
  rows: (string | number | null)[][];
  highlight?: number[];          // highlighted row indices (for visual)
}

export interface Challenge {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  categoryIcon: string;
  xp: number;
  tables: TableData[];
  resultTable: TableData;
  expectedQuery: string;
  requiredKeywords: string[];
  forbiddenKeywords?: string[];
  validation: ValidationRule[];
  hints: { en: string[]; ar: string[] };
  explanation: { en: string; ar: string };
  starterCode: string;
  conceptAr: string;
  conceptEn: string;
}

export interface ValidationRule {
  type: 'keyword' | 'pattern' | 'structure' | 'logic';
  value: string;
  message: { en: string; ar: string };
  severity: 'error' | 'warning';
}

// ═══════════════════════════════════════════════════════════════

const TABLES = {
  students: {
    name: 'Students',
    columns: ['StudentID', 'FirstName', 'LastName', 'Age', 'Grade', 'City'],
    rows: [
      [1, 'Ahmed', 'Hassan', 20, 'A', 'Cairo'],
      [2, 'Sara', 'Mohamed', 22, 'B', 'Giza'],
      [3, 'Omar', 'Ali', 19, 'A', 'Cairo'],
      [4, 'Fatma', 'Ibrahim', 21, 'C', 'Alexandria'],
      [5, 'Youssef', 'Ahmed', 23, 'B', 'Cairo'],
      [6, 'Nour', 'Khalil', 20, 'A', 'Luxor'],
      [7, 'Mohamed', 'Sayed', 24, 'B', 'Aswan'],
      [8, 'Mariam', 'Fathy', 19, 'A', 'Cairo'],
    ],
  } satisfies TableData,
  courses: {
    name: 'Courses',
    columns: ['CourseID', 'CourseName', 'Credits', 'Department'],
    rows: [
      [101, 'Mathematics', 3, 'Science'],
      [102, 'Physics', 4, 'Science'],
      [103, 'Computer Science', 4, 'Engineering'],
      [104, 'English', 2, 'Arts'],
      [105, 'History', 3, 'Arts'],
    ],
  } satisfies TableData,
  enrollments: {
    name: 'Enrollments',
    columns: ['EnrollID', 'StudentID', 'CourseID', 'Score'],
    rows: [
      [1, 1, 101, 95],
      [2, 1, 103, 88],
      [3, 2, 101, 82],
      [4, 2, 102, 78],
      [5, 3, 103, 92],
      [6, 4, 104, 75],
      [7, 5, 101, 85],
      [8, 5, 105, 90],
      [9, 6, 102, 88],
      [10, 8, 103, 94],
    ],
  } satisfies TableData,
  employees: {
    name: 'Employees',
    columns: ['EmpID', 'Name', 'Department', 'Salary', 'ManagerID'],
    rows: [
      [1, 'Yehia Khalaf', 'IT', 15000, null],
      [2, 'Ahmed Ali', 'IT', 8000, 1],
      [3, 'Sara Hassan', 'HR', 7500, 1],
      [4, 'Omar Sayed', 'IT', 9000, 2],
      [5, 'Fatma Nour', 'Finance', 8500, 1],
      [6, 'Mohamed Fathy', 'Marketing', 7000, 1],
      [7, 'Nour Ahmed', 'IT', 6500, 2],
      [8, 'Ali Hassan', 'Marketing', 7200, 6],
    ],
  } satisfies TableData,
  products: {
    name: 'Products',
    columns: ['ProductID', 'ProductName', 'Category', 'Price', 'Stock'],
    rows: [
      [1, 'Laptop', 'Electronics', 15000, 50],
      [2, 'Phone', 'Electronics', 8000, 100],
      [3, 'Desk', 'Furniture', 2500, 30],
      [4, 'Chair', 'Furniture', 1500, 45],
      [5, 'Monitor', 'Electronics', 5000, 25],
      [6, 'Headphones', 'Electronics', 500, 150],
      [7, 'T-Shirt', 'Clothing', 200, 200],
      [8, 'SQL Book', 'Books', 350, 80],
    ],
  } satisfies TableData,
};

// ═══════════════════════════════════════════════════════════════

export const challenges: Challenge[] = [
  // ── SELECT BASICS ──────────────────────────────────────────
  {
    id: 'select-all',
    title: { en: 'Select Everything', ar: 'اختر كل شيء' },
    description: {
      en: 'Retrieve ALL columns and ALL rows from the Students table.',
      ar: 'استرجع كل الأعمدة وكل الصفوف من جدول Students.',
    },
    difficulty: 'easy', category: 'SELECT', categoryIcon: '🔍', xp: 10,
    tables: [TABLES.students],
    resultTable: { ...TABLES.students },
    expectedQuery: 'SELECT * FROM Students;',
    requiredKeywords: ['SELECT', '*', 'FROM', 'STUDENTS'],
    validation: [
      { type: 'keyword', value: 'SELECT', message: { en: 'You need the SELECT keyword.', ar: 'تحتاج كلمة SELECT.' }, severity: 'error' },
      { type: 'keyword', value: 'FROM', message: { en: 'You need the FROM keyword to specify the table.', ar: 'تحتاج كلمة FROM لتحديد الجدول.' }, severity: 'error' },
      { type: 'keyword', value: '*', message: { en: 'Use * to select all columns.', ar: 'استخدم * لاختيار كل الأعمدة.' }, severity: 'error' },
      { type: 'pattern', value: 'STUDENTS', message: { en: 'The table name is Students.', ar: 'اسم الجدول هو Students.' }, severity: 'error' },
    ],
    hints: { en: ['Use SELECT * FROM table_name', 'The table is called Students'], ar: ['استخدم SELECT * FROM table_name', 'الجدول اسمه Students'] },
    explanation: {
      en: 'SELECT * retrieves every column. The asterisk (*) means "everything". While handy for quick exploration, always specify exact columns in production for better performance.',
      ar: 'SELECT * يسترجع كل الأعمدة. النجمة (*) تعني "كل شيء". مفيد للاستكشاف السريع، لكن دائمًا حدد الأعمدة في الإنتاج لأداء أفضل.',
    },
    starterCode: '-- Select all data from Students\n',
    conceptEn: 'SELECT * means "give me everything from this table".',
    conceptAr: 'SELECT * تعني "أعطني كل شيء من هذا الجدول".',
  },
  {
    id: 'select-columns',
    title: { en: 'Pick Specific Columns', ar: 'اختر أعمدة محددة' },
    description: {
      en: 'Select only the FirstName and City columns from Students.',
      ar: 'اختر فقط عمودي FirstName و City من Students.',
    },
    difficulty: 'easy', category: 'SELECT', categoryIcon: '🔍', xp: 10,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: ['FirstName', 'City'],
      rows: TABLES.students.rows.map(r => [r[1], r[5]]),
    },
    expectedQuery: 'SELECT FirstName, City FROM Students;',
    requiredKeywords: ['SELECT', 'FIRSTNAME', 'CITY', 'FROM', 'STUDENTS'],
    forbiddenKeywords: ['*'],
    validation: [
      { type: 'keyword', value: 'FIRSTNAME', message: { en: 'Include the FirstName column.', ar: 'اشمل عمود FirstName.' }, severity: 'error' },
      { type: 'keyword', value: 'CITY', message: { en: 'Include the City column.', ar: 'اشمل عمود City.' }, severity: 'error' },
      { type: 'logic', value: 'NO_STAR', message: { en: 'Don\'t use * — select specific columns.', ar: 'لا تستخدم * — اختر أعمدة محددة.' }, severity: 'warning' },
    ],
    hints: { en: ['List columns separated by commas', 'SELECT col1, col2 FROM table'], ar: ['اذكر الأعمدة مفصولة بفواصل', 'SELECT col1, col2 FROM table'] },
    explanation: {
      en: 'Selecting specific columns is more efficient. It reduces the amount of data transferred and makes your query\'s purpose clearer.',
      ar: 'اختيار أعمدة محددة أكثر كفاءة. يقلل كمية البيانات المنقولة ويوضح هدف استعلامك.',
    },
    starterCode: '-- Select only FirstName and City\n',
    conceptEn: 'Only ask for what you need — it\'s faster and cleaner.',
    conceptAr: 'اطلب فقط ما تحتاجه — أسرع وأنظف.',
  },
  {
    id: 'select-distinct',
    title: { en: 'Unique Cities', ar: 'المدن الفريدة' },
    description: {
      en: 'Get a list of all UNIQUE cities from the Students table — no duplicates!',
      ar: 'احصل على قائمة بكل المدن الفريدة من جدول Students — بدون تكرار!',
    },
    difficulty: 'easy', category: 'SELECT', categoryIcon: '🔍', xp: 15,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: ['City'],
      rows: [['Cairo'], ['Giza'], ['Alexandria'], ['Luxor'], ['Aswan']],
    },
    expectedQuery: 'SELECT DISTINCT City FROM Students;',
    requiredKeywords: ['SELECT', 'DISTINCT', 'CITY', 'FROM', 'STUDENTS'],
    validation: [
      { type: 'keyword', value: 'DISTINCT', message: { en: 'Use DISTINCT to remove duplicate values.', ar: 'استخدم DISTINCT لإزالة القيم المكررة.' }, severity: 'error' },
      { type: 'keyword', value: 'CITY', message: { en: 'You need to select the City column.', ar: 'تحتاج اختيار عمود City.' }, severity: 'error' },
    ],
    hints: { en: ['DISTINCT removes duplicates', 'SELECT DISTINCT column FROM table'], ar: ['DISTINCT يزيل التكرار', 'SELECT DISTINCT column FROM table'] },
    explanation: {
      en: 'DISTINCT filters out duplicate values. If "Cairo" appears 4 times, it shows once. Useful for understanding what unique values exist in a column.',
      ar: 'DISTINCT يصفي القيم المكررة. لو "Cairo" تظهر 4 مرات، تُعرض مرة واحدة. مفيد لمعرفة القيم الفريدة في عمود.',
    },
    starterCode: '-- Get unique cities\n',
    conceptEn: 'DISTINCT = "show each value only once".',
    conceptAr: 'DISTINCT = "اعرض كل قيمة مرة واحدة فقط".',
  },

  // ── WHERE CLAUSE ───────────────────────────────────────────
  {
    id: 'where-grade',
    title: { en: 'Grade A Students', ar: 'طلاب الامتياز' },
    description: {
      en: 'Select all students who have Grade "A".',
      ar: 'اختر كل الطلاب الذين لديهم تقدير "A".',
    },
    difficulty: 'easy', category: 'WHERE', categoryIcon: '🎯', xp: 15,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: TABLES.students.columns,
      rows: TABLES.students.rows.filter(r => r[4] === 'A'),
    },
    expectedQuery: "SELECT * FROM Students WHERE Grade = 'A';",
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'WHERE', 'GRADE'],
    validation: [
      { type: 'keyword', value: 'WHERE', message: { en: 'You need WHERE to filter rows.', ar: 'تحتاج WHERE لتصفية الصفوف.' }, severity: 'error' },
      { type: 'keyword', value: 'GRADE', message: { en: 'Filter by the Grade column.', ar: 'صفِّ حسب عمود Grade.' }, severity: 'error' },
      { type: 'pattern', value: "'A'", message: { en: "Text values need single quotes: 'A'", ar: "القيم النصية تحتاج علامات اقتباس: 'A'" }, severity: 'error' },
    ],
    hints: { en: ["Use WHERE Grade = 'A'", 'String values need quotes'], ar: ["استخدم WHERE Grade = 'A'", 'القيم النصية تحتاج علامات اقتباس'] },
    explanation: {
      en: 'WHERE filters rows based on a condition. Only rows matching the condition appear in results. String comparisons use single quotes.',
      ar: 'WHERE يصفي الصفوف بناءً على شرط. فقط الصفوف المطابقة للشرط تظهر في النتائج. مقارنة النصوص تستخدم علامات اقتباس مفردة.',
    },
    starterCode: "-- Select students with Grade A\n",
    conceptEn: 'WHERE acts like a filter — only rows that pass the test are included.',
    conceptAr: 'WHERE يعمل كفلتر — فقط الصفوف التي تجتاز الاختبار تُشمل.',
  },
  {
    id: 'where-age',
    title: { en: 'Older Than 20', ar: 'أكبر من 20' },
    description: {
      en: 'Find all students who are older than 20 years.',
      ar: 'جد كل الطلاب الأكبر من 20 سنة.',
    },
    difficulty: 'easy', category: 'WHERE', categoryIcon: '🎯', xp: 15,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: TABLES.students.columns,
      rows: TABLES.students.rows.filter(r => (r[3] as number) > 20),
    },
    expectedQuery: 'SELECT * FROM Students WHERE Age > 20;',
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'WHERE', 'AGE', '>'],
    validation: [
      { type: 'keyword', value: 'WHERE', message: { en: 'Use WHERE to filter.', ar: 'استخدم WHERE للتصفية.' }, severity: 'error' },
      { type: 'keyword', value: 'AGE', message: { en: 'Filter on the Age column.', ar: 'صفِّ حسب عمود Age.' }, severity: 'error' },
      { type: 'pattern', value: '>', message: { en: 'Use the > operator for "greater than".', ar: 'استخدم > لـ "أكبر من".' }, severity: 'error' },
    ],
    hints: { en: ['Use > for greater than', 'Numbers don\'t need quotes'], ar: ['استخدم > للأكبر من', 'الأرقام لا تحتاج علامات اقتباس'] },
    explanation: {
      en: 'Comparison operators work on numbers. Use >, <, >=, <=, =, <> (or !=). Numeric values do NOT need quotes.',
      ar: 'معاملات المقارنة تعمل على الأرقام. استخدم >, <, >=, <=, =, <> (أو !=). القيم الرقمية لا تحتاج علامات اقتباس.',
    },
    starterCode: '-- Students older than 20\n',
    conceptEn: 'Numbers never get quotes. Quotes are for text only.',
    conceptAr: 'الأرقام لا تأخذ علامات اقتباس. العلامات للنصوص فقط.',
  },
  {
    id: 'where-and',
    title: { en: 'Cairo + Grade A', ar: 'القاهرة + تقدير A' },
    description: {
      en: 'Find students who live in Cairo AND have Grade "A".',
      ar: 'جد الطلاب الذين يعيشون في القاهرة ولديهم تقدير "A".',
    },
    difficulty: 'medium', category: 'WHERE', categoryIcon: '🎯', xp: 20,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: TABLES.students.columns,
      rows: TABLES.students.rows.filter(r => r[5] === 'Cairo' && r[4] === 'A'),
    },
    expectedQuery: "SELECT * FROM Students WHERE City = 'Cairo' AND Grade = 'A';",
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'WHERE', 'AND', 'CITY', 'GRADE'],
    validation: [
      { type: 'keyword', value: 'AND', message: { en: 'Use AND to combine two conditions.', ar: 'استخدم AND لدمج شرطين.' }, severity: 'error' },
      { type: 'keyword', value: 'CITY', message: { en: 'Include the City condition.', ar: 'اشمل شرط City.' }, severity: 'error' },
      { type: 'keyword', value: 'GRADE', message: { en: 'Include the Grade condition.', ar: 'اشمل شرط Grade.' }, severity: 'error' },
    ],
    hints: { en: ['AND means both conditions must be true', "WHERE col1 = 'X' AND col2 = 'Y'"], ar: ['AND تعني كلا الشرطين يجب أن يكونا صحيحين', "WHERE col1 = 'X' AND col2 = 'Y'"] },
    explanation: {
      en: 'AND requires ALL conditions to be true. A row must match every single condition to be included. OR would include rows matching any condition.',
      ar: 'AND يتطلب أن تكون كل الشروط صحيحة. الصف يجب أن يطابق كل شرط ليُشمل. OR يشمل الصفوف المطابقة لأي شرط.',
    },
    starterCode: "-- Cairo students with Grade A\n",
    conceptEn: 'AND = "both must be true". OR = "at least one must be true".',
    conceptAr: 'AND = "كلاهما يجب أن يكون صحيحًا". OR = "واحد على الأقل يجب أن يكون صحيحًا".',
  },
  {
    id: 'where-like',
    title: { en: 'Names Starting with M', ar: 'أسماء تبدأ بـ M' },
    description: {
      en: 'Find students whose FirstName starts with the letter "M".',
      ar: 'جد الطلاب الذين يبدأ اسمهم الأول بحرف "M".',
    },
    difficulty: 'medium', category: 'WHERE', categoryIcon: '🎯', xp: 20,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: TABLES.students.columns,
      rows: TABLES.students.rows.filter(r => (r[1] as string).startsWith('M')),
    },
    expectedQuery: "SELECT * FROM Students WHERE FirstName LIKE 'M%';",
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'WHERE', 'LIKE', 'FIRSTNAME'],
    validation: [
      { type: 'keyword', value: 'LIKE', message: { en: 'Use LIKE for pattern matching.', ar: 'استخدم LIKE لمطابقة الأنماط.' }, severity: 'error' },
      { type: 'pattern', value: "M%", message: { en: "Use 'M%' — the % matches any following characters.", ar: "استخدم 'M%' — الـ % يطابق أي أحرف تالية." }, severity: 'error' },
    ],
    hints: { en: ['% matches any number of characters', "LIKE 'M%' means starts with M"], ar: ['% يطابق أي عدد من الأحرف', "LIKE 'M%' تعني يبدأ بـ M"] },
    explanation: {
      en: 'LIKE enables wildcard searching. % matches zero or more characters. _ matches exactly one character. "M%" means "starts with M", "%a" means "ends with a".',
      ar: 'LIKE يمكّن البحث بأحرف البدل. % يطابق صفر أو أكثر من الأحرف. _ يطابق حرفًا واحدًا بالضبط. "M%" تعني "يبدأ بـ M"، "%a" تعني "ينتهي بـ a".',
    },
    starterCode: "-- Names starting with M\n",
    conceptEn: '% is a wildcard — it stands in for any number of characters.',
    conceptAr: '% هو حرف بدل — يقف مكان أي عدد من الأحرف.',
  },

  // ── ORDER BY ───────────────────────────────────────────────
  {
    id: 'order-by-age',
    title: { en: 'Sort by Age', ar: 'رتّب حسب العمر' },
    description: {
      en: 'Show all students sorted by Age from oldest to youngest.',
      ar: 'أظهر كل الطلاب مرتبين حسب العمر من الأكبر للأصغر.',
    },
    difficulty: 'easy', category: 'ORDER BY', categoryIcon: '📊', xp: 15,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: TABLES.students.columns,
      rows: [...TABLES.students.rows].sort((a, b) => (b[3] as number) - (a[3] as number)),
    },
    expectedQuery: 'SELECT * FROM Students ORDER BY Age DESC;',
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'ORDER', 'BY', 'AGE', 'DESC'],
    validation: [
      { type: 'keyword', value: 'ORDER', message: { en: 'Use ORDER BY to sort results.', ar: 'استخدم ORDER BY لترتيب النتائج.' }, severity: 'error' },
      { type: 'keyword', value: 'DESC', message: { en: 'DESC = descending (highest first).', ar: 'DESC = تنازلي (الأعلى أولاً).' }, severity: 'error' },
    ],
    hints: { en: ['ORDER BY column DESC', 'DESC means highest/newest first'], ar: ['ORDER BY column DESC', 'DESC تعني الأعلى/الأحدث أولاً'] },
    explanation: {
      en: 'ORDER BY sorts your results. ASC = ascending (default, A→Z, 1→9). DESC = descending (Z→A, 9→1). Always put ORDER BY at the END of your query.',
      ar: 'ORDER BY يرتب نتائجك. ASC = تصاعدي (افتراضي، أ→ي، 1→9). DESC = تنازلي (ي→أ، 9→1). دائمًا ضع ORDER BY في نهاية استعلامك.',
    },
    starterCode: '-- Sort students by age, oldest first\n',
    conceptEn: 'ASC = going up (A-Z). DESC = going down (Z-A). Default is ASC.',
    conceptAr: 'ASC = تصاعدي (أ-ي). DESC = تنازلي (ي-أ). الافتراضي هو ASC.',
  },

  // ── AGGREGATE ──────────────────────────────────────────────
  {
    id: 'count-all',
    title: { en: 'Count Students', ar: 'عد الطلاب' },
    description: {
      en: 'How many students are in the Students table?',
      ar: 'كم عدد الطلاب في جدول Students؟',
    },
    difficulty: 'easy', category: 'Aggregates', categoryIcon: '🔢', xp: 15,
    tables: [TABLES.students],
    resultTable: { name: 'Result', columns: ['COUNT(*)'], rows: [[8]] },
    expectedQuery: 'SELECT COUNT(*) FROM Students;',
    requiredKeywords: ['SELECT', 'COUNT', 'FROM', 'STUDENTS'],
    validation: [
      { type: 'keyword', value: 'COUNT', message: { en: 'Use COUNT() to count rows.', ar: 'استخدم COUNT() لعد الصفوف.' }, severity: 'error' },
    ],
    hints: { en: ['COUNT(*) counts all rows', 'No GROUP BY needed for a total'], ar: ['COUNT(*) يعد كل الصفوف', 'لا حاجة لـ GROUP BY للإجمالي'] },
    explanation: {
      en: 'COUNT(*) returns the number of rows. COUNT(column) counts non-NULL values only. It\'s the simplest aggregate function.',
      ar: 'COUNT(*) يُرجع عدد الصفوف. COUNT(column) يعد القيم غير NULL فقط. إنها أبسط دالة تجميع.',
    },
    starterCode: '-- Count total students\n',
    conceptEn: 'COUNT(*) = "how many rows are there?"',
    conceptAr: 'COUNT(*) = "كم صف يوجد؟"',
  },
  {
    id: 'avg-age',
    title: { en: 'Average Age', ar: 'متوسط العمر' },
    description: {
      en: 'What is the average age of all students?',
      ar: 'ما متوسط عمر كل الطلاب؟',
    },
    difficulty: 'easy', category: 'Aggregates', categoryIcon: '🔢', xp: 15,
    tables: [TABLES.students],
    resultTable: { name: 'Result', columns: ['AVG(Age)'], rows: [[21.0]] },
    expectedQuery: 'SELECT AVG(Age) FROM Students;',
    requiredKeywords: ['SELECT', 'AVG', 'AGE', 'FROM', 'STUDENTS'],
    validation: [
      { type: 'keyword', value: 'AVG', message: { en: 'Use AVG() to calculate the average.', ar: 'استخدم AVG() لحساب المتوسط.' }, severity: 'error' },
      { type: 'keyword', value: 'AGE', message: { en: 'Average the Age column.', ar: 'احسب متوسط عمود Age.' }, severity: 'error' },
    ],
    hints: { en: ['AVG(column) calculates the mean', 'Only works on numeric columns'], ar: ['AVG(column) يحسب المتوسط', 'يعمل فقط على الأعمدة الرقمية'] },
    explanation: {
      en: 'AVG() calculates the arithmetic mean. It automatically ignores NULL values. Works on numeric columns only.',
      ar: 'AVG() يحسب المتوسط الحسابي. يتجاهل قيم NULL تلقائيًا. يعمل على الأعمدة الرقمية فقط.',
    },
    starterCode: '-- Average student age\n',
    conceptEn: 'AVG ignores NULLs — it only averages actual values.',
    conceptAr: 'AVG يتجاهل NULLs — يحسب متوسط القيم الفعلية فقط.',
  },

  // ── GROUP BY ───────────────────────────────────────────────
  {
    id: 'group-grade',
    title: { en: 'Count Per Grade', ar: 'عد لكل درجة' },
    description: {
      en: 'Count how many students are in each Grade. Show Grade and the count.',
      ar: 'عد كم طالب في كل درجة. أظهر Grade والعدد.',
    },
    difficulty: 'medium', category: 'GROUP BY', categoryIcon: '📦', xp: 25,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: ['Grade', 'COUNT(*)'],
      rows: [['A', 4], ['B', 3], ['C', 1]],
    },
    expectedQuery: 'SELECT Grade, COUNT(*) FROM Students GROUP BY Grade;',
    requiredKeywords: ['SELECT', 'GRADE', 'COUNT', 'FROM', 'STUDENTS', 'GROUP', 'BY'],
    validation: [
      { type: 'keyword', value: 'GROUP', message: { en: 'Use GROUP BY to group by Grade.', ar: 'استخدم GROUP BY للتجميع حسب Grade.' }, severity: 'error' },
      { type: 'keyword', value: 'COUNT', message: { en: 'Use COUNT(*) to count each group.', ar: 'استخدم COUNT(*) لعد كل مجموعة.' }, severity: 'error' },
      { type: 'keyword', value: 'GRADE', message: { en: 'Group by the Grade column.', ar: 'جمّع حسب عمود Grade.' }, severity: 'error' },
    ],
    hints: { en: ['SELECT col, COUNT(*) FROM table GROUP BY col', 'Every non-aggregate column in SELECT must be in GROUP BY'], ar: ['SELECT col, COUNT(*) FROM table GROUP BY col', 'كل عمود غير مجمع في SELECT يجب أن يكون في GROUP BY'] },
    explanation: {
      en: 'GROUP BY divides rows into groups. Then aggregate functions (COUNT, SUM, AVG) calculate per group rather than for the whole table.',
      ar: 'GROUP BY يقسم الصفوف إلى مجموعات. ثم دوال التجميع (COUNT, SUM, AVG) تحسب لكل مجموعة بدلاً من الجدول كله.',
    },
    starterCode: '-- Count students per grade\n',
    conceptEn: 'GROUP BY = "for each …" — it creates separate buckets.',
    conceptAr: 'GROUP BY = "لكل …" — ينشئ دلاء منفصلة.',
  },
  {
    id: 'having-clause',
    title: { en: 'Popular Grades Only', ar: 'الدرجات الشائعة فقط' },
    description: {
      en: 'Show only grades that have more than 2 students.',
      ar: 'أظهر فقط الدرجات التي بها أكثر من طالبين.',
    },
    difficulty: 'medium', category: 'GROUP BY', categoryIcon: '📦', xp: 30,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: ['Grade', 'COUNT(*)'],
      rows: [['A', 4], ['B', 3]],
    },
    expectedQuery: 'SELECT Grade, COUNT(*) FROM Students GROUP BY Grade HAVING COUNT(*) > 2;',
    requiredKeywords: ['SELECT', 'GRADE', 'COUNT', 'FROM', 'STUDENTS', 'GROUP', 'BY', 'HAVING'],
    validation: [
      { type: 'keyword', value: 'GROUP', message: { en: 'You need GROUP BY first.', ar: 'تحتاج GROUP BY أولاً.' }, severity: 'error' },
      { type: 'keyword', value: 'HAVING', message: { en: 'Use HAVING to filter groups (not WHERE).', ar: 'استخدم HAVING لتصفية المجموعات (ليس WHERE).' }, severity: 'error' },
      { type: 'pattern', value: '> 2', message: { en: 'The condition should be COUNT(*) > 2.', ar: 'الشرط يجب أن يكون COUNT(*) > 2.' }, severity: 'error' },
    ],
    hints: { en: ['HAVING filters groups (after GROUP BY)', 'WHERE filters rows, HAVING filters groups'], ar: ['HAVING يصفي المجموعات (بعد GROUP BY)', 'WHERE يصفي الصفوف، HAVING يصفي المجموعات'] },
    explanation: {
      en: 'HAVING is WHERE for groups. WHERE filters individual rows before grouping. HAVING filters groups after grouping. HAVING can use aggregate functions, WHERE cannot.',
      ar: 'HAVING هو WHERE للمجموعات. WHERE يصفي الصفوف الفردية قبل التجميع. HAVING يصفي المجموعات بعد التجميع. HAVING يمكنه استخدام دوال التجميع، WHERE لا يمكنه.',
    },
    starterCode: '-- Grades with more than 2 students\n',
    conceptEn: 'WHERE = filter rows. HAVING = filter groups. Don\'t mix them up!',
    conceptAr: 'WHERE = صفِّ الصفوف. HAVING = صفِّ المجموعات. لا تخلط بينهما!',
  },

  // ── JOINs ──────────────────────────────────────────────────
  {
    id: 'inner-join',
    title: { en: 'Students & Their Scores', ar: 'الطلاب ودرجاتهم' },
    description: {
      en: 'Show student FirstName alongside their enrollment Score. Use INNER JOIN between Students and Enrollments.',
      ar: 'أظهر FirstName للطالب بجانب Score تسجيله. استخدم INNER JOIN بين Students و Enrollments.',
    },
    difficulty: 'medium', category: 'JOINs', categoryIcon: '🔗', xp: 30,
    tables: [TABLES.students, TABLES.enrollments],
    resultTable: {
      name: 'Result', columns: ['FirstName', 'Score'],
      rows: [['Ahmed',95],['Ahmed',88],['Sara',82],['Sara',78],['Omar',92],['Fatma',75],['Youssef',85],['Youssef',90],['Nour',88],['Mariam',94]],
    },
    expectedQuery: 'SELECT s.FirstName, e.Score FROM Students s INNER JOIN Enrollments e ON s.StudentID = e.StudentID;',
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'JOIN', 'ENROLLMENTS', 'ON', 'STUDENTID'],
    validation: [
      { type: 'keyword', value: 'JOIN', message: { en: 'Use JOIN to connect the two tables.', ar: 'استخدم JOIN لربط الجدولين.' }, severity: 'error' },
      { type: 'keyword', value: 'ON', message: { en: 'Use ON to specify the join condition.', ar: 'استخدم ON لتحديد شرط الربط.' }, severity: 'error' },
      { type: 'keyword', value: 'STUDENTID', message: { en: 'Match on StudentID.', ar: 'طابق على StudentID.' }, severity: 'error' },
    ],
    hints: { en: ['JOIN connects related tables', 'ON specifies which columns match', 'Use table aliases: s, e'], ar: ['JOIN يربط الجداول المرتبطة', 'ON يحدد أي أعمدة تتطابق', 'استخدم أسماء مستعارة: s, e'] },
    explanation: {
      en: 'INNER JOIN returns only rows with matches in BOTH tables. Think of it as finding the intersection. Rows without a match in either table are excluded.',
      ar: 'INNER JOIN يُرجع فقط الصفوف المتطابقة في كلا الجدولين. فكر فيه كإيجاد التقاطع. الصفوف بدون تطابق في أي جدول تُستبعد.',
    },
    starterCode: '-- Join Students with Enrollments\n',
    conceptEn: 'JOIN = "combine rows from two tables where a condition matches".',
    conceptAr: 'JOIN = "اجمع صفوف من جدولين حيث يتطابق شرط".',
  },
  {
    id: 'three-table-join',
    title: { en: 'Full Course Details', ar: 'تفاصيل المواد الكاملة' },
    description: {
      en: 'Show each student\'s FirstName with the CourseName they enrolled in. Join Students → Enrollments → Courses.',
      ar: 'أظهر FirstName لكل طالب مع CourseName المسجل فيها. اربط Students → Enrollments → Courses.',
    },
    difficulty: 'hard', category: 'JOINs', categoryIcon: '🔗', xp: 40,
    tables: [TABLES.students, TABLES.enrollments, TABLES.courses],
    resultTable: {
      name: 'Result', columns: ['FirstName', 'CourseName'],
      rows: [['Ahmed','Mathematics'],['Ahmed','Computer Science'],['Sara','Mathematics'],['Sara','Physics'],['Omar','Computer Science'],['Fatma','English'],['Youssef','Mathematics'],['Youssef','History'],['Nour','Physics'],['Mariam','Computer Science']],
    },
    expectedQuery: `SELECT s.FirstName, c.CourseName FROM Students s INNER JOIN Enrollments e ON s.StudentID = e.StudentID INNER JOIN Courses c ON e.CourseID = c.CourseID;`,
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'JOIN', 'ENROLLMENTS', 'COURSES', 'ON', 'STUDENTID', 'COURSEID'],
    validation: [
      { type: 'pattern', value: 'COURSES', message: { en: 'You need to join with the Courses table too.', ar: 'تحتاج ربط جدول Courses أيضًا.' }, severity: 'error' },
      { type: 'keyword', value: 'COURSEID', message: { en: 'Match Enrollments with Courses on CourseID.', ar: 'طابق Enrollments مع Courses على CourseID.' }, severity: 'error' },
    ],
    hints: { en: ['Chain two JOINs: Students → Enrollments → Courses', 'First JOIN on StudentID, second on CourseID'], ar: ['سلسل اثنين من JOINs: Students → Enrollments → Courses', 'أول JOIN على StudentID، الثاني على CourseID'] },
    explanation: {
      en: 'You can chain multiple JOINs. Each one connects two tables through a shared column. The "bridge table" (Enrollments) connects Students to Courses.',
      ar: 'يمكنك تسلسل عدة JOINs. كل واحد يربط جدولين من خلال عمود مشترك. "جدول الجسر" (Enrollments) يربط Students بـ Courses.',
    },
    starterCode: '-- Join 3 tables to get student names with their courses\n',
    conceptEn: 'Bridge tables connect two entities — that\'s how many-to-many relationships work.',
    conceptAr: 'جداول الجسر تربط كيانين — هكذا تعمل علاقات كثير-لكثير.',
  },

  // ── SUBQUERIES ─────────────────────────────────────────────
  {
    id: 'subquery-avg',
    title: { en: 'Above Average', ar: 'فوق المتوسط' },
    description: {
      en: 'Find all students whose Age is above the average age of all students. Use a subquery.',
      ar: 'جد كل الطلاب الذين عمرهم فوق متوسط عمر كل الطلاب. استخدم استعلامًا فرعيًا.',
    },
    difficulty: 'hard', category: 'Subqueries', categoryIcon: '🎭', xp: 40,
    tables: [TABLES.students],
    resultTable: {
      name: 'Result', columns: TABLES.students.columns,
      rows: TABLES.students.rows.filter(r => (r[3] as number) > 21),
    },
    expectedQuery: 'SELECT * FROM Students WHERE Age > (SELECT AVG(Age) FROM Students);',
    requiredKeywords: ['SELECT', 'FROM', 'STUDENTS', 'WHERE', 'AGE', '>', 'AVG'],
    validation: [
      { type: 'pattern', value: '(SELECT', message: { en: 'Use a subquery inside parentheses (SELECT …).', ar: 'استخدم استعلامًا فرعيًا داخل أقواس (SELECT …).' }, severity: 'error' },
      { type: 'keyword', value: 'AVG', message: { en: 'Calculate the average inside the subquery.', ar: 'احسب المتوسط داخل الاستعلام الفرعي.' }, severity: 'error' },
    ],
    hints: { en: ['Put AVG(Age) inside a subquery', 'WHERE Age > (SELECT AVG(Age) FROM Students)'], ar: ['ضع AVG(Age) داخل استعلام فرعي', 'WHERE Age > (SELECT AVG(Age) FROM Students)'] },
    explanation: {
      en: 'A subquery calculates a value dynamically. The database first evaluates the inner query (average age = 21.0), then uses that value in the outer WHERE clause.',
      ar: 'الاستعلام الفرعي يحسب قيمة ديناميكيًا. قاعدة البيانات أولاً تقيّم الاستعلام الداخلي (متوسط العمر = 21.0)، ثم تستخدم تلك القيمة في جملة WHERE الخارجية.',
    },
    starterCode: '-- Students above average age\n',
    conceptEn: 'Subquery = a question inside a question. The inner one answers first.',
    conceptAr: 'الاستعلام الفرعي = سؤال داخل سؤال. الداخلي يُجيب أولاً.',
  },

  // ── COMPANY CHALLENGES ────────────────────────────────────
  {
    id: 'emp-salary',
    title: { en: 'High Earners', ar: 'أصحاب الدخل العالي' },
    description: {
      en: 'Find all employees with Salary greater than 8000.',
      ar: 'جد كل الموظفين براتب أكبر من 8000.',
    },
    difficulty: 'easy', category: 'WHERE', categoryIcon: '🎯', xp: 15,
    tables: [TABLES.employees],
    resultTable: {
      name: 'Result', columns: TABLES.employees.columns,
      rows: TABLES.employees.rows.filter(r => (r[3] as number) > 8000),
    },
    expectedQuery: 'SELECT * FROM Employees WHERE Salary > 8000;',
    requiredKeywords: ['SELECT', 'FROM', 'EMPLOYEES', 'WHERE', 'SALARY', '>'],
    validation: [
      { type: 'keyword', value: 'WHERE', message: { en: 'Filter with WHERE.', ar: 'صفِّ بـ WHERE.' }, severity: 'error' },
      { type: 'keyword', value: 'SALARY', message: { en: 'Filter on Salary.', ar: 'صفِّ حسب Salary.' }, severity: 'error' },
    ],
    hints: { en: ['WHERE Salary > 8000'], ar: ['WHERE Salary > 8000'] },
    explanation: { en: 'Simple numeric comparison on the Salary column.', ar: 'مقارنة رقمية بسيطة على عمود Salary.' },
    starterCode: '-- Employees earning over 8000\n',
    conceptEn: 'Numeric filters are straightforward — just use comparison operators.',
    conceptAr: 'فلاتر الأرقام مباشرة — فقط استخدم معاملات المقارنة.',
  },
  {
    id: 'salary-by-dept',
    title: { en: 'Department Budgets', ar: 'ميزانيات الأقسام' },
    description: {
      en: 'Calculate the total salary for each Department.',
      ar: 'احسب إجمالي الراتب لكل قسم.',
    },
    difficulty: 'medium', category: 'GROUP BY', categoryIcon: '📦', xp: 25,
    tables: [TABLES.employees],
    resultTable: {
      name: 'Result', columns: ['Department', 'SUM(Salary)'],
      rows: [['IT', 38500], ['HR', 7500], ['Finance', 8500], ['Marketing', 14200]],
    },
    expectedQuery: 'SELECT Department, SUM(Salary) FROM Employees GROUP BY Department;',
    requiredKeywords: ['SELECT', 'DEPARTMENT', 'SUM', 'SALARY', 'FROM', 'EMPLOYEES', 'GROUP', 'BY'],
    validation: [
      { type: 'keyword', value: 'SUM', message: { en: 'Use SUM() to total the salaries.', ar: 'استخدم SUM() لجمع الرواتب.' }, severity: 'error' },
      { type: 'keyword', value: 'GROUP', message: { en: 'GROUP BY Department.', ar: 'GROUP BY Department.' }, severity: 'error' },
    ],
    hints: { en: ['SUM(Salary) + GROUP BY Department'], ar: ['SUM(Salary) + GROUP BY Department'] },
    explanation: { en: 'SUM() adds up values per group when combined with GROUP BY.', ar: 'SUM() يجمع القيم لكل مجموعة عند دمجه مع GROUP BY.' },
    starterCode: '-- Total salary per department\n',
    conceptEn: 'SUM + GROUP BY = total per category. Very common in business reports.',
    conceptAr: 'SUM + GROUP BY = إجمالي لكل فئة. شائع جدًا في تقارير الأعمال.',
  },
  {
    id: 'products-sort-price',
    title: { en: 'Price List', ar: 'قائمة الأسعار' },
    description: {
      en: 'Show all products sorted by Price from most expensive to cheapest.',
      ar: 'أظهر كل المنتجات مرتبة حسب السعر من الأغلى للأرخص.',
    },
    difficulty: 'easy', category: 'ORDER BY', categoryIcon: '📊', xp: 15,
    tables: [TABLES.products],
    resultTable: {
      name: 'Result', columns: TABLES.products.columns,
      rows: [...TABLES.products.rows].sort((a, b) => (b[3] as number) - (a[3] as number)),
    },
    expectedQuery: 'SELECT * FROM Products ORDER BY Price DESC;',
    requiredKeywords: ['SELECT', 'FROM', 'PRODUCTS', 'ORDER', 'BY', 'PRICE', 'DESC'],
    validation: [
      { type: 'keyword', value: 'ORDER', message: { en: 'Use ORDER BY.', ar: 'استخدم ORDER BY.' }, severity: 'error' },
      { type: 'keyword', value: 'DESC', message: { en: 'Use DESC for most expensive first.', ar: 'استخدم DESC للأغلى أولاً.' }, severity: 'error' },
    ],
    hints: { en: ['ORDER BY Price DESC'], ar: ['ORDER BY Price DESC'] },
    explanation: { en: 'ORDER BY Price DESC puts the highest-priced products at the top.', ar: 'ORDER BY Price DESC يضع المنتجات الأعلى سعرًا في الأعلى.' },
    starterCode: '-- Products by price, expensive first\n',
    conceptEn: 'DESC = descending = from big to small.',
    conceptAr: 'DESC = تنازلي = من الكبير للصغير.',
  },
];

export const challengeCategories = [...new Set(challenges.map(c => c.category))];
export const challengesByCategory = (cat: string) => challenges.filter(c => c.category === cat);
export const totalChallengeXP = challenges.reduce((s, c) => s + c.xp, 0);
