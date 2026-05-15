/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Enhanced Lessons Part 2
 * ORDER BY, Aggregate Functions, GROUP BY
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { EnhancedLesson } from './enhancedLessons';

// ORDER BY Lesson
export const orderByLesson: EnhancedLesson = {
  id: 'order-by',
  title: {
    en: 'ORDER BY - Sorting Results',
    ar: 'ORDER BY - ترتيب النتائج',
  },
  description: {
    en: 'Learn to sort your query results in any order you want',
    ar: 'تعلم ترتيب نتائج استعلاماتك بأي طريقة تريدها',
  },
  level: 'beginner',
  xp: 75,
  icon: '📊',
  duration: '15 min',

  introduction: {
    en: `You've learned to SELECT data and filter with WHERE. But what if your results come back in a random order? 🎲

Imagine searching for products and they appear jumbled — prices mixed up, names unorganized. Not very helpful, right?

**ORDER BY** is your sorting superpower! It lets you arrange results:
- A to Z (or Z to A)
- Lowest to highest price
- Newest to oldest
- Any column, any direction!

Think of it like organizing your closet — everything in its place! 👔`,
    ar: `تعلمت كيف تختار البيانات وتصفيها مع WHERE. لكن ماذا لو جاءت نتائجك بترتيب عشوائي؟ 🎲

تخيل البحث عن منتجات وتظهر مبعثرة — الأسعار مختلطة، الأسماء غير منظمة. ليس مفيدًا جدًا، صح؟

**ORDER BY** هي قوتك الخارقة للترتيب! تسمح لك بترتيب النتائج:
- من أ إلى ي (أو العكس)
- من الأقل للأعلى سعرًا
- من الأحدث للأقدم
- أي عمود، أي اتجاه!

فكر فيه مثل تنظيم خزانتك — كل شيء في مكانه! 👔`,
  },

  whyWeNeed: {
    en: `**Without ORDER BY:**
- Results appear in unpredictable order
- Users can't find what they're looking for easily
- Reports look unprofessional
- Data analysis becomes difficult

**With ORDER BY:**
- ✅ Show newest items first (most relevant)
- ✅ Display cheapest products first (price comparison)
- ✅ List names alphabetically (easy to scan)
- ✅ Sort by multiple columns (complex organization)
- ✅ Professional, organized reports

**Real Examples:**
- 🛒 Amazon: Sort by price, rating, newest
- 📧 Email: Sort by date, sender, subject
- 📊 Reports: Sort employees by department, then by name`,
    ar: `**بدون ORDER BY:**
- النتائج تظهر بترتيب غير متوقع
- المستخدمون لا يجدون ما يبحثون عنه بسهولة
- التقارير تبدو غير احترافية
- تحليل البيانات يصبح صعبًا

**مع ORDER BY:**
- ✅ عرض الأحدث أولاً (الأكثر صلة)
- ✅ عرض الأرخص أولاً (مقارنة الأسعار)
- ✅ ترتيب الأسماء أبجديًا (سهل المسح)
- ✅ الترتيب حسب عدة أعمدة (تنظيم معقد)
- ✅ تقارير احترافية ومنظمة

**أمثلة حقيقية:**
- 🛒 أمازون: ترتيب حسب السعر، التقييم، الأحدث
- 📧 البريد: ترتيب حسب التاريخ، المرسل، الموضوع
- 📊 التقارير: ترتيب الموظفين حسب القسم، ثم الاسم`,
  },

  realWorldAnalogy: {
    en: `**Think of ORDER BY like organizing a library:**

📚 **Without organization:**
Books thrown randomly on shelves. Finding "Harry Potter" takes forever!

📖 **With ORDER BY:**
- Sort by Author (A-Z) → ASC
- Sort by Title (Z-A) → DESC
- Sort by Year (newest first) → DESC
- Sort by Category, then Author → Multiple columns

**The Librarian's Rules:**
1. You can only sort AFTER selecting all the books you want
2. ORDER BY is always the LAST clause
3. You can sort by columns not in your SELECT (tricky!)
4. NULL values go first in ASC, last in DESC`,
    ar: `**فكر في ORDER BY مثل تنظيم مكتبة:**

📚 **بدون تنظيم:**
الكتب ملقاة عشوائيًا على الرفوف. إيجاد "هاري بوتر" يستغرق وقتًا طويلاً!

📖 **مع ORDER BY:**
- ترتيب حسب المؤلف (أ-ي) ← ASC
- ترتيب حسب العنوان (ي-أ) ← DESC
- ترتيب حسب السنة (الأحدث أولاً) ← DESC
- ترتيب حسب الفئة، ثم المؤلف ← أعمدة متعددة

**قواعد أمين المكتبة:**
1. يمكنك الترتيب فقط بعد اختيار كل الكتب التي تريدها
2. ORDER BY دائمًا آخر جملة
3. يمكنك الترتيب حسب أعمدة ليست في SELECT (خدعة!)
4. قيم NULL تأتي أولاً في ASC، وآخرًا في DESC`,
  },

  concept: {
    en: `**ORDER BY Fundamentals**

| Keyword | Direction | Example |
|---------|-----------|---------|
| ASC | Ascending (A→Z, 1→9) | Default, smallest first |
| DESC | Descending (Z→A, 9→1) | Largest/newest first |

**Key Rules:**
1. ORDER BY comes **AFTER** WHERE, GROUP BY, HAVING
2. You can sort by **multiple columns**
3. Each column can have its **own direction**
4. You can sort by **column position** (number)
5. ASC is the **default** (can be omitted)

**Execution Order:**
FROM → WHERE → GROUP BY → HAVING → SELECT → **ORDER BY**

ORDER BY is processed LAST, so it sees the final result set.`,
    ar: `**أساسيات ORDER BY**

| الكلمة | الاتجاه | مثال |
|--------|---------|------|
| ASC | تصاعدي (أ→ي، 1→9) | افتراضي، الأصغر أولاً |
| DESC | تنازلي (ي→أ، 9→1) | الأكبر/الأحدث أولاً |

**القواعد الرئيسية:**
1. ORDER BY يأتي **بعد** WHERE، GROUP BY، HAVING
2. يمكنك الترتيب حسب **عدة أعمدة**
3. كل عمود يمكن أن يكون له **اتجاهه الخاص**
4. يمكنك الترتيب حسب **موقع العمود** (رقم)
5. ASC هو **الافتراضي** (يمكن حذفه)

**ترتيب التنفيذ:**
FROM ← WHERE ← GROUP BY ← HAVING ← SELECT ← **ORDER BY**

ORDER BY يُعالج أخيرًا، لذا يرى مجموعة النتائج النهائية.`,
  },

  visualData: {
    tables: [
      {
        name: 'Products (Original)',
        columns: ['ID', 'Name', 'Price', 'Category'],
        rows: [
          ['3', 'Laptop', '15000', 'Electronics'],
          ['1', 'Chair', '500', 'Furniture'],
          ['5', 'Phone', '8000', 'Electronics'],
          ['2', 'Desk', '2000', 'Furniture'],
          ['4', 'Monitor', '3000', 'Electronics'],
        ],
      },
    ],
    resultTable: {
      name: 'ORDER BY Price ASC',
      columns: ['ID', 'Name', 'Price', 'Category'],
      rows: [
        ['1', 'Chair', '500', 'Furniture'],
        ['2', 'Desk', '2000', 'Furniture'],
        ['4', 'Monitor', '3000', 'Electronics'],
        ['5', 'Phone', '8000', 'Electronics'],
        ['3', 'Laptop', '15000', 'Electronics'],
      ],
    },
  },

  syntax: {
    template: `SELECT columns
FROM table
[WHERE conditions]
ORDER BY column1 [ASC|DESC], column2 [ASC|DESC];`,
    parts: [
      {
        code: 'ORDER BY',
        explanation: {
          en: 'Starts the sorting clause - must come after WHERE',
          ar: 'يبدأ جملة الترتيب - يجب أن يأتي بعد WHERE',
        },
      },
      {
        code: 'column1',
        explanation: {
          en: 'Primary sort column - rows sorted by this first',
          ar: 'عمود الترتيب الأساسي - الصفوف ترتب حسب هذا أولاً',
        },
      },
      {
        code: 'ASC',
        explanation: {
          en: 'Ascending order (A-Z, 0-9) - this is the default',
          ar: 'ترتيب تصاعدي (أ-ي، 0-9) - هذا هو الافتراضي',
        },
      },
      {
        code: 'DESC',
        explanation: {
          en: 'Descending order (Z-A, 9-0) - must be specified',
          ar: 'ترتيب تنازلي (ي-أ، 9-0) - يجب تحديده',
        },
      },
      {
        code: 'column2',
        explanation: {
          en: 'Secondary sort - used when column1 values are equal',
          ar: 'ترتيب ثانوي - يُستخدم عندما تكون قيم العمود الأول متساوية',
        },
      },
    ],
  },

  examples: [
    {
      title: { en: 'Simple Sort (Ascending)', ar: 'ترتيب بسيط (تصاعدي)' },
      description: { en: 'Sort students by name A-Z', ar: 'ترتيب الطلاب حسب الاسم أ-ي' },
      code: `-- Sort by FirstName A to Z
SELECT FirstName, LastName, Age
FROM Students
ORDER BY FirstName;  -- ASC is default

-- Same as:
SELECT FirstName, LastName, Age
FROM Students
ORDER BY FirstName ASC;`,
      output: [
        ['FirstName', 'LastName', 'Age'],
        ['Ahmed', 'Hassan', '20'],
        ['Fatma', 'Ibrahim', '21'],
        ['Omar', 'Ali', '19'],
        ['Sara', 'Mohamed', '22'],
      ],
    },
    {
      title: { en: 'Sort Descending', ar: 'ترتيب تنازلي' },
      description: { en: 'Sort by age, oldest first', ar: 'ترتيب حسب العمر، الأكبر أولاً' },
      code: `-- Oldest students first
SELECT FirstName, Age
FROM Students
ORDER BY Age DESC;`,
      output: [
        ['FirstName', 'Age'],
        ['Sara', '22'],
        ['Fatma', '21'],
        ['Ahmed', '20'],
        ['Omar', '19'],
      ],
    },
    {
      title: { en: 'Multiple Column Sort', ar: 'ترتيب حسب عدة أعمدة' },
      description: { en: 'Sort by grade, then by age within each grade', ar: 'ترتيب حسب الدرجة، ثم العمر داخل كل درجة' },
      code: `-- Sort by Grade (A first), then by Age (oldest first)
SELECT FirstName, Grade, Age
FROM Students
ORDER BY Grade ASC, Age DESC;

-- When grades are equal, Age determines order`,
    },
    {
      title: { en: 'Sort by Column Position', ar: 'ترتيب حسب موقع العمود' },
      description: { en: 'Use column number instead of name', ar: 'استخدم رقم العمود بدلاً من الاسم' },
      code: `-- Sort by the 3rd column (Age)
SELECT FirstName, LastName, Age
FROM Students
ORDER BY 3 DESC;

-- Useful for complex expressions or long column names`,
    },
    {
      title: { en: 'Sort with WHERE', ar: 'ترتيب مع WHERE' },
      description: { en: 'Filter first, then sort', ar: 'صفِّ أولاً، ثم رتّب' },
      code: `-- Get grade A students, sorted by age
SELECT FirstName, Age, Grade
FROM Students
WHERE Grade = 'A'
ORDER BY Age DESC;`,
    },
  ],

  commonMistakes: [
    {
      mistake: { en: 'ORDER BY before WHERE', ar: 'ORDER BY قبل WHERE' },
      wrong: `SELECT * FROM Students
ORDER BY Age
WHERE Grade = 'A';  -- Error!`,
      correct: `SELECT * FROM Students
WHERE Grade = 'A'
ORDER BY Age;  -- WHERE comes first!`,
      explanation: {
        en: 'ORDER BY must always be the last clause in SELECT statement.',
        ar: 'ORDER BY يجب أن يكون دائمًا آخر جملة في SELECT.',
      },
    },
    {
      mistake: { en: 'Forgetting direction for each column', ar: 'نسيان الاتجاه لكل عمود' },
      wrong: `ORDER BY Grade, Age DESC;
-- Only Age is DESC, Grade is ASC!`,
      correct: `ORDER BY Grade DESC, Age DESC;
-- Now both are descending`,
      explanation: {
        en: 'Each column needs its own ASC/DESC. They don\'t carry over.',
        ar: 'كل عمود يحتاج ASC/DESC الخاص به. لا ينتقلون.',
      },
    },
  ],

  tips: {
    en: [
      '📊 ORDER BY is always LAST in the query',
      '⬆️ ASC is default — you can omit it',
      '🔢 You can ORDER BY columns not in SELECT',
      '📍 Use column numbers for complex expressions',
      '⚡ ORDER BY can be slow on large tables without indexes',
      '❓ NULLs appear FIRST in ASC, LAST in DESC',
    ],
    ar: [
      '📊 ORDER BY دائمًا آخر جملة في الاستعلام',
      '⬆️ ASC افتراضي — يمكنك حذفه',
      '🔢 يمكنك ORDER BY حسب أعمدة ليست في SELECT',
      '📍 استخدم أرقام الأعمدة للتعبيرات المعقدة',
      '⚡ ORDER BY قد يكون بطيئًا على الجداول الكبيرة بدون فهارس',
      '❓ NULL تظهر أولاً في ASC، وآخرًا في DESC',
    ],
  },

  practice: [
    {
      id: 'order-p1',
      difficulty: 'easy',
      question: {
        en: 'Sort all students by LastName alphabetically (A-Z)',
        ar: 'رتّب كل الطلاب حسب LastName أبجديًا (أ-ي)',
      },
      hint: { en: 'Use ORDER BY LastName', ar: 'استخدم ORDER BY LastName' },
      starterCode: '-- Sort students by last name\n',
      solution: 'SELECT * FROM Students ORDER BY LastName;',
      expectedKeywords: ['SELECT', 'FROM', 'Students', 'ORDER BY', 'LastName'],
    },
    {
      id: 'order-p2',
      difficulty: 'easy',
      question: {
        en: 'Get all students sorted by Age from oldest to youngest',
        ar: 'احصل على كل الطلاب مرتبين حسب العمر من الأكبر للأصغر',
      },
      hint: { en: 'Use DESC for descending order', ar: 'استخدم DESC للترتيب التنازلي' },
      starterCode: '-- Oldest students first\n',
      solution: 'SELECT * FROM Students ORDER BY Age DESC;',
      expectedKeywords: ['SELECT', 'FROM', 'Students', 'ORDER BY', 'Age', 'DESC'],
    },
    {
      id: 'order-p3',
      difficulty: 'medium',
      question: {
        en: 'Sort students by Grade (A first), then by FirstName within each grade',
        ar: 'رتّب الطلاب حسب الدرجة (A أولاً)، ثم حسب الاسم داخل كل درجة',
      },
      hint: { en: 'Use two columns in ORDER BY', ar: 'استخدم عمودين في ORDER BY' },
      starterCode: '-- Sort by grade then name\n',
      solution: 'SELECT * FROM Students ORDER BY Grade ASC, FirstName ASC;',
      expectedKeywords: ['SELECT', 'FROM', 'Students', 'ORDER BY', 'Grade', 'FirstName'],
    },
    {
      id: 'order-p4',
      difficulty: 'hard',
      question: {
        en: 'Get students from Cairo, sorted by Age descending, showing only FirstName and Age',
        ar: 'احصل على طلاب القاهرة، مرتبين حسب العمر تنازليًا، مع عرض FirstName و Age فقط',
      },
      hint: { en: 'Combine WHERE and ORDER BY', ar: 'اجمع WHERE و ORDER BY' },
      starterCode: '-- Cairo students sorted by age\n',
      solution: "SELECT FirstName, Age FROM Students WHERE City = 'Cairo' ORDER BY Age DESC;",
      expectedKeywords: ['SELECT', 'FirstName', 'Age', 'FROM', 'Students', 'WHERE', 'City', 'Cairo', 'ORDER BY', 'DESC'],
    },
  ],

  quiz: [
    {
      id: 'order-q1',
      question: { en: 'What is the default sort order if you don\'t specify ASC or DESC?', ar: 'ما هو الترتيب الافتراضي إذا لم تحدد ASC أو DESC؟' },
      options: {
        en: ['Descending (Z-A)', 'Ascending (A-Z)', 'Random', 'By primary key'],
        ar: ['تنازلي (ي-أ)', 'تصاعدي (أ-ي)', 'عشوائي', 'حسب المفتاح الرئيسي'],
      },
      correctIndex: 1,
      explanation: { en: 'ASC (ascending) is the default. A-Z for text, smallest to largest for numbers.', ar: 'ASC (تصاعدي) هو الافتراضي. أ-ي للنص، من الأصغر للأكبر للأرقام.' },
    },
    {
      id: 'order-q2',
      question: { en: 'Where does ORDER BY go in a SELECT statement?', ar: 'أين يوضع ORDER BY في جملة SELECT؟' },
      options: {
        en: ['After SELECT', 'After FROM', 'After WHERE', 'At the very end'],
        ar: ['بعد SELECT', 'بعد FROM', 'بعد WHERE', 'في النهاية تمامًا'],
      },
      correctIndex: 3,
      explanation: { en: 'ORDER BY is always the last clause in a SELECT statement.', ar: 'ORDER BY دائمًا آخر جملة في SELECT.' },
    },
  ],

  summary: {
    en: [
      '📊 **ORDER BY** sorts your query results',
      '⬆️ **ASC** = Ascending (A-Z, 0-9) — default',
      '⬇️ **DESC** = Descending (Z-A, 9-0)',
      '📋 Can sort by **multiple columns**',
      '🔢 Can sort by **column position** (number)',
      '📍 ORDER BY is always the **LAST clause**',
      '⚡ Works with WHERE: filter first, sort second',
    ],
    ar: [
      '📊 **ORDER BY** يرتب نتائج استعلامك',
      '⬆️ **ASC** = تصاعدي (أ-ي، 0-9) — افتراضي',
      '⬇️ **DESC** = تنازلي (ي-أ، 9-0)',
      '📋 يمكن الترتيب حسب **عدة أعمدة**',
      '🔢 يمكن الترتيب حسب **موقع العمود** (رقم)',
      '📍 ORDER BY دائمًا **آخر جملة**',
      '⚡ يعمل مع WHERE: صفِّ أولاً، رتّب ثانيًا',
    ],
  },

  interviewQuestions: [
    {
      question: { en: 'Can you ORDER BY a column that is not in the SELECT list?', ar: 'هل يمكنك ORDER BY حسب عمود ليس في قائمة SELECT؟' },
      answer: {
        en: 'Yes! SQL allows you to sort by any column in the table, even if it\'s not displayed in the results. This is because ORDER BY is processed after SELECT conceptually, but has access to all columns.',
        ar: 'نعم! SQL يسمح لك بالترتيب حسب أي عمود في الجدول، حتى لو لم يُعرض في النتائج. هذا لأن ORDER BY يُعالج بعد SELECT مفاهيميًا، لكن لديه وصول لكل الأعمدة.',
      },
    },
  ],
};

// Aggregate Functions Lesson
export const aggregateFunctionsLesson: EnhancedLesson = {
  id: 'aggregate-functions',
  title: {
    en: 'Aggregate Functions - COUNT, SUM, AVG, MIN, MAX',
    ar: 'دوال التجميع - COUNT, SUM, AVG, MIN, MAX',
  },
  description: {
    en: 'Calculate totals, averages, and statistics from your data',
    ar: 'احسب الإجماليات والمتوسطات والإحصائيات من بياناتك',
  },
  level: 'beginner',
  xp: 125,
  icon: '🔢',
  duration: '25 min',

  introduction: {
    en: `So far, you've learned to retrieve individual rows. But what if you need answers like:
- "How many students are there?" 
- "What's the average age?"
- "What's the highest salary?"

You could retrieve all rows and count them manually... but that's crazy! 🤪

**Aggregate Functions** are your calculator built into SQL! They perform calculations across multiple rows and return a single result.

Think of them as Excel formulas (SUM, AVERAGE, COUNT) but way more powerful! 💪`,
    ar: `حتى الآن، تعلمت استرجاع صفوف فردية. لكن ماذا لو احتجت إجابات مثل:
- "كم عدد الطلاب؟"
- "ما متوسط العمر؟"
- "ما أعلى راتب؟"

يمكنك استرجاع كل الصفوف وعدها يدويًا... لكن هذا جنون! 🤪

**دوال التجميع** هي حاسبتك المدمجة في SQL! تجري حسابات على عدة صفوف وتُرجع نتيجة واحدة.

فكر فيها مثل صيغ Excel (SUM, AVERAGE, COUNT) لكن أقوى بكثير! 💪`,
  },

  whyWeNeed: {
    en: `**The Manual Way (DON'T DO THIS):**
\`\`\`
SELECT * FROM Students; -- Get 10,000 rows
-- Count them manually... 😫
\`\`\`

**The Smart Way:**
\`\`\`sql
SELECT COUNT(*) FROM Students; -- Returns: 10000 instantly!
\`\`\`

**Real Business Questions:**
- 📊 "What's our total revenue this month?" → SUM(Sales)
- 👥 "How many active users?" → COUNT(*)
- 💰 "What's the average order value?" → AVG(OrderTotal)
- 📈 "What's our highest sale?" → MAX(SaleAmount)
- 📉 "What's the minimum price?" → MIN(Price)`,
    ar: `**الطريقة اليدوية (لا تفعل هذا):**
\`\`\`
SELECT * FROM Students; -- احصل على 10,000 صف
-- عدهم يدويًا... 😫
\`\`\`

**الطريقة الذكية:**
\`\`\`sql
SELECT COUNT(*) FROM Students; -- يُرجع: 10000 فورًا!
\`\`\`

**أسئلة العمل الحقيقية:**
- 📊 "ما إجمالي إيراداتنا هذا الشهر؟" ← SUM(Sales)
- 👥 "كم عدد المستخدمين النشطين؟" ← COUNT(*)
- 💰 "ما متوسط قيمة الطلب؟" ← AVG(OrderTotal)
- 📈 "ما أعلى مبيعاتنا؟" ← MAX(SaleAmount)
- 📉 "ما أقل سعر؟" ← MIN(Price)`,
  },

  realWorldAnalogy: {
    en: `**Think of aggregate functions like a calculator for your data:**

🧮 **COUNT(*)** = Counting heads in a room
"How many people are in this meeting?"

➕ **SUM()** = Adding up receipts
"What's the total of all these bills?"

📊 **AVG()** = Finding the average test score
"What's the class average on this exam?"

⬆️ **MAX()** = Finding the tallest person
"Who is the tallest in the class?"

⬇️ **MIN()** = Finding the cheapest item
"What's the lowest price on this menu?"

All these take MANY values and return ONE answer!`,
    ar: `**فكر في دوال التجميع مثل حاسبة لبياناتك:**

🧮 **COUNT(*)** = عد الرؤوس في غرفة
"كم شخص في هذا الاجتماع؟"

➕ **SUM()** = جمع الإيصالات
"ما إجمالي كل هذه الفواتير؟"

📊 **AVG()** = إيجاد متوسط درجات الاختبار
"ما متوسط الفصل في هذا الامتحان؟"

⬆️ **MAX()** = إيجاد أطول شخص
"من الأطول في الفصل؟"

⬇️ **MIN()** = إيجاد أرخص عنصر
"ما أقل سعر في هذه القائمة؟"

كلهم يأخذون قيم كثيرة ويُرجعون إجابة واحدة!`,
  },

  concept: {
    en: `**The Big Five Aggregate Functions**

| Function | Purpose | Example |
|----------|---------|---------|
| COUNT(*) | Count all rows | SELECT COUNT(*) FROM Students |
| COUNT(column) | Count non-NULL values | SELECT COUNT(Email) FROM Students |
| SUM(column) | Add up values | SELECT SUM(Salary) FROM Employees |
| AVG(column) | Calculate average | SELECT AVG(Age) FROM Students |
| MIN(column) | Find minimum | SELECT MIN(Price) FROM Products |
| MAX(column) | Find maximum | SELECT MAX(Score) FROM Exams |

**Important Rules:**
- Aggregate functions **ignore NULL values** (except COUNT(*))
- COUNT(*) counts **all rows** including NULLs
- COUNT(column) counts only **non-NULL values**
- You can use **DISTINCT** inside: COUNT(DISTINCT City)`,
    ar: `**دوال التجميع الخمس الكبرى**

| الدالة | الغرض | مثال |
|--------|-------|------|
| COUNT(*) | عد كل الصفوف | SELECT COUNT(*) FROM Students |
| COUNT(column) | عد القيم غير NULL | SELECT COUNT(Email) FROM Students |
| SUM(column) | جمع القيم | SELECT SUM(Salary) FROM Employees |
| AVG(column) | حساب المتوسط | SELECT AVG(Age) FROM Students |
| MIN(column) | إيجاد الأقل | SELECT MIN(Price) FROM Products |
| MAX(column) | إيجاد الأعلى | SELECT MAX(Score) FROM Exams |

**القواعد المهمة:**
- دوال التجميع **تتجاهل قيم NULL** (ما عدا COUNT(*))
- COUNT(*) يعد **كل الصفوف** بما فيها NULLs
- COUNT(column) يعد فقط **القيم غير NULL**
- يمكنك استخدام **DISTINCT** بداخلها: COUNT(DISTINCT City)`,
  },

  visualData: {
    tables: [
      {
        name: 'Students',
        columns: ['ID', 'Name', 'Age', 'Grade', 'Score'],
        rows: [
          ['1', 'Ahmed', '20', 'A', '95'],
          ['2', 'Sara', '22', 'B', '85'],
          ['3', 'Omar', '19', 'A', '92'],
          ['4', 'Fatma', '21', 'C', '75'],
          ['5', 'Youssef', '23', 'B', '88'],
        ],
      },
    ],
    resultTable: {
      name: 'Aggregate Results',
      columns: ['Count', 'AvgAge', 'MinScore', 'MaxScore', 'TotalScore'],
      rows: [
        ['5', '21.0', '75', '95', '435'],
      ],
    },
  },

  syntax: {
    template: `SELECT 
    COUNT(*) AS TotalRows,
    SUM(column) AS Total,
    AVG(column) AS Average,
    MIN(column) AS Minimum,
    MAX(column) AS Maximum
FROM table
[WHERE conditions];`,
    parts: [
      {
        code: 'COUNT(*)',
        explanation: { en: 'Counts all rows in the result set', ar: 'يعد كل الصفوف في مجموعة النتائج' },
      },
      {
        code: 'SUM(column)',
        explanation: { en: 'Adds up all values in the column', ar: 'يجمع كل القيم في العمود' },
      },
      {
        code: 'AVG(column)',
        explanation: { en: 'Calculates the average (mean) value', ar: 'يحسب القيمة المتوسطة' },
      },
      {
        code: 'MIN(column)',
        explanation: { en: 'Returns the smallest value', ar: 'يُرجع أصغر قيمة' },
      },
      {
        code: 'MAX(column)',
        explanation: { en: 'Returns the largest value', ar: 'يُرجع أكبر قيمة' },
      },
      {
        code: 'AS alias',
        explanation: { en: 'Gives the result a meaningful name', ar: 'يعطي النتيجة اسمًا ذا معنى' },
      },
    ],
  },

  examples: [
    {
      title: { en: 'COUNT - Counting Rows', ar: 'COUNT - عد الصفوف' },
      description: { en: 'Different ways to count', ar: 'طرق مختلفة للعد' },
      code: `-- Count ALL rows
SELECT COUNT(*) AS TotalStudents FROM Students;

-- Count non-NULL emails
SELECT COUNT(Email) AS StudentsWithEmail FROM Students;

-- Count DISTINCT cities
SELECT COUNT(DISTINCT City) AS UniqueCities FROM Students;`,
      output: [['TotalStudents'], ['8']],
    },
    {
      title: { en: 'SUM & AVG - Totals and Averages', ar: 'SUM & AVG - الإجماليات والمتوسطات' },
      description: { en: 'Calculate totals and averages', ar: 'احسب الإجماليات والمتوسطات' },
      code: `-- Total salary of all employees
SELECT SUM(Salary) AS TotalPayroll FROM Employees;

-- Average age of students
SELECT AVG(Age) AS AverageAge FROM Students;

-- Both together
SELECT 
    SUM(Salary) AS TotalSalary,
    AVG(Salary) AS AverageSalary
FROM Employees;`,
    },
    {
      title: { en: 'MIN & MAX - Extremes', ar: 'MIN & MAX - الحدود القصوى' },
      description: { en: 'Find minimum and maximum values', ar: 'إيجاد القيم الدنيا والعليا' },
      code: `-- Youngest and oldest student
SELECT 
    MIN(Age) AS Youngest,
    MAX(Age) AS Oldest
FROM Students;

-- Price range of products
SELECT 
    MIN(Price) AS CheapestProduct,
    MAX(Price) AS MostExpensive
FROM Products;`,
    },
    {
      title: { en: 'Combining with WHERE', ar: 'الدمج مع WHERE' },
      description: { en: 'Filter before aggregating', ar: 'صفِّ قبل التجميع' },
      code: `-- Average age of Grade A students only
SELECT AVG(Age) AS AvgAgeGradeA
FROM Students
WHERE Grade = 'A';

-- Total salary in IT department
SELECT SUM(Salary) AS ITBudget
FROM Employees
WHERE Department = 'IT';`,
    },
    {
      title: { en: 'Multiple Aggregates', ar: 'تجميعات متعددة' },
      description: { en: 'Get full statistics in one query', ar: 'احصل على إحصائيات كاملة في استعلام واحد' },
      code: `-- Complete statistics
SELECT 
    COUNT(*) AS TotalStudents,
    AVG(Age) AS AverageAge,
    MIN(Age) AS YoungestAge,
    MAX(Age) AS OldestAge,
    MAX(Age) - MIN(Age) AS AgeRange
FROM Students;`,
    },
  ],

  commonMistakes: [
    {
      mistake: { en: 'Mixing aggregate with non-aggregate columns', ar: 'خلط التجميع مع أعمدة غير مجمعة' },
      wrong: `SELECT FirstName, COUNT(*)  -- Error!
FROM Students;`,
      correct: `SELECT COUNT(*) FROM Students;
-- OR use GROUP BY (next lesson!)`,
      explanation: {
        en: 'You can\'t mix regular columns with aggregates without GROUP BY.',
        ar: 'لا يمكنك خلط الأعمدة العادية مع التجميعات بدون GROUP BY.',
      },
    },
    {
      mistake: { en: 'Using SUM/AVG on non-numeric columns', ar: 'استخدام SUM/AVG على أعمدة غير رقمية' },
      wrong: `SELECT SUM(FirstName) FROM Students;  -- Error!`,
      correct: `SELECT SUM(Age) FROM Students;  -- Works!`,
      explanation: {
        en: 'SUM and AVG only work on numeric columns.',
        ar: 'SUM و AVG تعملان فقط على الأعمدة الرقمية.',
      },
    },
  ],

  tips: {
    en: [
      '🔢 COUNT(*) counts all rows, COUNT(column) ignores NULLs',
      '📊 Use DISTINCT inside aggregates: COUNT(DISTINCT City)',
      '🏷️ Always use AS to give results meaningful names',
      '⚡ Aggregates with WHERE filter BEFORE calculating',
      '🔗 You\'ll need GROUP BY to combine aggregates with regular columns',
    ],
    ar: [
      '🔢 COUNT(*) يعد كل الصفوف، COUNT(column) يتجاهل NULLs',
      '📊 استخدم DISTINCT داخل التجميعات: COUNT(DISTINCT City)',
      '🏷️ دائمًا استخدم AS لإعطاء النتائج أسماء ذات معنى',
      '⚡ التجميعات مع WHERE تصفي قبل الحساب',
      '🔗 ستحتاج GROUP BY لدمج التجميعات مع الأعمدة العادية',
    ],
  },

  practice: [
    {
      id: 'agg-p1',
      difficulty: 'easy',
      question: { en: 'Count the total number of students', ar: 'عد العدد الإجمالي للطلاب' },
      hint: { en: 'Use COUNT(*)', ar: 'استخدم COUNT(*)' },
      starterCode: '-- Count all students\n',
      solution: 'SELECT COUNT(*) AS TotalStudents FROM Students;',
      expectedKeywords: ['SELECT', 'COUNT', 'FROM', 'Students'],
    },
    {
      id: 'agg-p2',
      difficulty: 'easy',
      question: { en: 'Find the average age of all students', ar: 'جد متوسط عمر كل الطلاب' },
      hint: { en: 'Use AVG(Age)', ar: 'استخدم AVG(Age)' },
      starterCode: '-- Calculate average age\n',
      solution: 'SELECT AVG(Age) AS AverageAge FROM Students;',
      expectedKeywords: ['SELECT', 'AVG', 'Age', 'FROM', 'Students'],
    },
    {
      id: 'agg-p3',
      difficulty: 'medium',
      question: { en: 'Find the youngest and oldest ages in one query', ar: 'جد أصغر وأكبر الأعمار في استعلام واحد' },
      hint: { en: 'Use MIN and MAX together', ar: 'استخدم MIN و MAX معًا' },
      starterCode: '-- Find min and max age\n',
      solution: 'SELECT MIN(Age) AS Youngest, MAX(Age) AS Oldest FROM Students;',
      expectedKeywords: ['SELECT', 'MIN', 'MAX', 'Age', 'FROM', 'Students'],
    },
    {
      id: 'agg-p4',
      difficulty: 'hard',
      question: { en: 'Count students with Grade A and find their average age', ar: 'عد الطلاب بتقدير A وجد متوسط عمرهم' },
      hint: { en: 'Use WHERE with COUNT and AVG', ar: 'استخدم WHERE مع COUNT و AVG' },
      starterCode: '-- Grade A students stats\n',
      solution: "SELECT COUNT(*) AS Count, AVG(Age) AS AvgAge FROM Students WHERE Grade = 'A';",
      expectedKeywords: ['SELECT', 'COUNT', 'AVG', 'Age', 'FROM', 'Students', 'WHERE', 'Grade'],
    },
  ],

  quiz: [
    {
      id: 'agg-q1',
      question: { en: 'What is the difference between COUNT(*) and COUNT(column)?', ar: 'ما الفرق بين COUNT(*) و COUNT(column)؟' },
      options: {
        en: ['No difference', 'COUNT(*) is faster', 'COUNT(column) ignores NULL values', 'COUNT(*) only works with numbers'],
        ar: ['لا فرق', 'COUNT(*) أسرع', 'COUNT(column) يتجاهل قيم NULL', 'COUNT(*) يعمل فقط مع الأرقام'],
      },
      correctIndex: 2,
      explanation: { en: 'COUNT(*) counts all rows including NULLs. COUNT(column) counts only non-NULL values in that column.', ar: 'COUNT(*) يعد كل الصفوف بما فيها NULLs. COUNT(column) يعد فقط القيم غير NULL في ذلك العمود.' },
    },
    {
      id: 'agg-q2',
      question: { en: 'Which function finds the average value?', ar: 'أي دالة تجد القيمة المتوسطة؟' },
      options: { en: ['MEAN()', 'AVERAGE()', 'AVG()', 'MID()'], ar: ['MEAN()', 'AVERAGE()', 'AVG()', 'MID()'] },
      correctIndex: 2,
      explanation: { en: 'AVG() is the SQL function for calculating averages.', ar: 'AVG() هي دالة SQL لحساب المتوسطات.' },
    },
  ],

  summary: {
    en: [
      '🔢 **COUNT(*)** counts all rows, **COUNT(col)** ignores NULLs',
      '➕ **SUM()** adds up numeric values',
      '📊 **AVG()** calculates the average',
      '⬇️ **MIN()** finds the smallest value',
      '⬆️ **MAX()** finds the largest value',
      '🎯 Use **DISTINCT** inside to count unique values',
      '🏷️ Always use **AS** for meaningful column names',
    ],
    ar: [
      '🔢 **COUNT(*)** يعد كل الصفوف، **COUNT(col)** يتجاهل NULLs',
      '➕ **SUM()** يجمع القيم الرقمية',
      '📊 **AVG()** يحسب المتوسط',
      '⬇️ **MIN()** يجد أصغر قيمة',
      '⬆️ **MAX()** يجد أكبر قيمة',
      '🎯 استخدم **DISTINCT** بداخلها لعد القيم الفريدة',
      '🏷️ دائمًا استخدم **AS** لأسماء أعمدة ذات معنى',
    ],
  },

  interviewQuestions: [
    {
      question: { en: 'How do aggregate functions handle NULL values?', ar: 'كيف تتعامل دوال التجميع مع قيم NULL؟' },
      answer: {
        en: 'Most aggregate functions (SUM, AVG, MIN, MAX) ignore NULL values entirely. COUNT(*) includes all rows, but COUNT(column) ignores NULLs. This is important because it affects calculations — AVG of [10, NULL, 20] is 15, not 10.',
        ar: 'معظم دوال التجميع (SUM, AVG, MIN, MAX) تتجاهل قيم NULL تمامًا. COUNT(*) يشمل كل الصفوف، لكن COUNT(column) يتجاهل NULLs. هذا مهم لأنه يؤثر على الحسابات — AVG لـ [10, NULL, 20] هو 15، وليس 10.',
      },
    },
  ],
};

// GROUP BY Lesson
export const groupByLesson: EnhancedLesson = {
  id: 'group-by',
  title: {
    en: 'GROUP BY & HAVING - Grouping Data',
    ar: 'GROUP BY & HAVING - تجميع البيانات',
  },
  description: {
    en: 'Group rows and calculate statistics for each group',
    ar: 'جمّع الصفوف واحسب إحصائيات لكل مجموعة',
  },
  level: 'intermediate',
  xp: 150,
  icon: '📦',
  duration: '30 min',

  introduction: {
    en: `You've mastered aggregate functions — COUNT, SUM, AVG. But they give you ONE answer for the ENTIRE table.

What if you need:
- "How many students in **EACH** grade?" 
- "Total sales **PER** month?"
- "Average salary **BY** department?"

**GROUP BY** is the answer! It divides your data into groups and calculates aggregates for EACH group separately.

Think of it like sorting your laundry by color, then counting each pile! 🧺`,
    ar: `أتقنت دوال التجميع — COUNT, SUM, AVG. لكنها تعطيك إجابة واحدة للجدول كله.

ماذا لو احتجت:
- "كم طالب في **كل** درجة؟"
- "إجمالي المبيعات **لكل** شهر؟"
- "متوسط الراتب **حسب** القسم؟"

**GROUP BY** هو الجواب! يقسم بياناتك إلى مجموعات ويحسب التجميعات لكل مجموعة على حدة.

فكر فيه مثل فرز ملابسك حسب اللون، ثم عد كل كومة! 🧺`,
  },

  whyWeNeed: {
    en: `**Without GROUP BY:**
\`\`\`sql
SELECT COUNT(*) FROM Students;  -- Returns: 100 (total)
\`\`\`
But I want count PER GRADE!

**With GROUP BY:**
\`\`\`sql
SELECT Grade, COUNT(*) 
FROM Students 
GROUP BY Grade;
-- Returns: A=30, B=40, C=20, D=10
\`\`\`

**Business Questions GROUP BY Solves:**
- 📊 Sales by region, by month, by product
- 👥 Employee count by department
- 📈 Average order value by customer type
- 🎓 Student count by major, by year`,
    ar: `**بدون GROUP BY:**
\`\`\`sql
SELECT COUNT(*) FROM Students;  -- يُرجع: 100 (الإجمالي)
\`\`\`
لكني أريد العدد لكل درجة!

**مع GROUP BY:**
\`\`\`sql
SELECT Grade, COUNT(*) 
FROM Students 
GROUP BY Grade;
-- يُرجع: A=30, B=40, C=20, D=10
\`\`\`

**أسئلة العمل التي يحلها GROUP BY:**
- 📊 المبيعات حسب المنطقة، الشهر، المنتج
- 👥 عدد الموظفين حسب القسم
- 📈 متوسط قيمة الطلب حسب نوع العميل
- 🎓 عدد الطلاب حسب التخصص، السنة`,
  },

  realWorldAnalogy: {
    en: `**Think of GROUP BY like organizing a party:**

🎈 **Without GROUP BY:**
"How many guests total?" → COUNT(*) = 50

🎊 **With GROUP BY:**
"How many guests from each city?"
| City | Count |
|------|-------|
| Cairo | 20 |
| Giza | 15 |
| Alex | 15 |

**HAVING is the bouncer for groups:**
- WHERE filters individual guests (before grouping)
- HAVING filters entire groups (after grouping)

"Show me only cities with MORE than 10 guests"
→ HAVING COUNT(*) > 10`,
    ar: `**فكر في GROUP BY مثل تنظيم حفلة:**

🎈 **بدون GROUP BY:**
"كم ضيف إجمالاً؟" ← COUNT(*) = 50

🎊 **مع GROUP BY:**
"كم ضيف من كل مدينة؟"
| المدينة | العدد |
|---------|-------|
| القاهرة | 20 |
| الجيزة | 15 |
| الإسكندرية | 15 |

**HAVING هو حارس المجموعات:**
- WHERE يصفي الضيوف الفرديين (قبل التجميع)
- HAVING يصفي المجموعات بأكملها (بعد التجميع)

"أرني فقط المدن التي بها أكثر من 10 ضيوف"
← HAVING COUNT(*) > 10`,
  },

  concept: {
    en: `**GROUP BY Rules**

| Rule | Explanation |
|------|-------------|
| Column Requirement | Every SELECT column must be in GROUP BY OR be an aggregate |
| Execution Order | GROUP BY happens AFTER WHERE, BEFORE HAVING |
| Multiple Columns | Can group by multiple columns |
| WHERE vs HAVING | WHERE filters rows, HAVING filters groups |

**Execution Order:**
FROM → WHERE → **GROUP BY** → **HAVING** → SELECT → ORDER BY

**The Golden Rule:**
If you use GROUP BY, every column in SELECT must either:
1. Be in the GROUP BY clause, OR
2. Be inside an aggregate function`,
    ar: `**قواعد GROUP BY**

| القاعدة | الشرح |
|---------|-------|
| متطلب العمود | كل عمود في SELECT يجب أن يكون في GROUP BY أو يكون تجميعًا |
| ترتيب التنفيذ | GROUP BY يحدث بعد WHERE، قبل HAVING |
| أعمدة متعددة | يمكن التجميع حسب عدة أعمدة |
| WHERE vs HAVING | WHERE يصفي الصفوف، HAVING يصفي المجموعات |

**ترتيب التنفيذ:**
FROM ← WHERE ← **GROUP BY** ← **HAVING** ← SELECT ← ORDER BY

**القاعدة الذهبية:**
إذا استخدمت GROUP BY، كل عمود في SELECT يجب أن:
1. يكون في جملة GROUP BY، أو
2. يكون داخل دالة تجميع`,
  },

  visualData: {
    tables: [
      {
        name: 'Students',
        columns: ['Name', 'Grade', 'Age', 'City'],
        rows: [
          ['Ahmed', 'A', '20', 'Cairo'],
          ['Sara', 'B', '22', 'Cairo'],
          ['Omar', 'A', '19', 'Giza'],
          ['Fatma', 'C', '21', 'Cairo'],
          ['Youssef', 'B', '23', 'Giza'],
          ['Nour', 'A', '20', 'Alex'],
        ],
      },
    ],
    resultTable: {
      name: 'GROUP BY Grade',
      columns: ['Grade', 'Count', 'AvgAge'],
      rows: [
        ['A', '3', '19.7'],
        ['B', '2', '22.5'],
        ['C', '1', '21.0'],
      ],
    },
  },

  syntax: {
    template: `SELECT column1, aggregate(column2)
FROM table
[WHERE conditions]
GROUP BY column1
[HAVING aggregate_condition]
[ORDER BY column];`,
    parts: [
      {
        code: 'GROUP BY column1',
        explanation: { en: 'Groups rows that have the same value in column1', ar: 'يجمع الصفوف التي لها نفس القيمة في column1' },
      },
      {
        code: 'aggregate(column2)',
        explanation: { en: 'Calculated for each group separately', ar: 'يُحسب لكل مجموعة على حدة' },
      },
      {
        code: 'HAVING condition',
        explanation: { en: 'Filters groups (like WHERE for groups)', ar: 'يصفي المجموعات (مثل WHERE للمجموعات)' },
      },
    ],
  },

  examples: [
    {
      title: { en: 'Simple GROUP BY', ar: 'GROUP BY بسيط' },
      description: { en: 'Count students per grade', ar: 'عد الطلاب لكل درجة' },
      code: `-- Count students in each grade
SELECT Grade, COUNT(*) AS StudentCount
FROM Students
GROUP BY Grade;`,
      output: [
        ['Grade', 'StudentCount'],
        ['A', '3'],
        ['B', '2'],
        ['C', '1'],
      ],
    },
    {
      title: { en: 'GROUP BY with Multiple Aggregates', ar: 'GROUP BY مع عدة تجميعات' },
      description: { en: 'Get multiple statistics per group', ar: 'احصل على عدة إحصائيات لكل مجموعة' },
      code: `-- Statistics per grade
SELECT 
    Grade,
    COUNT(*) AS Total,
    AVG(Age) AS AvgAge,
    MIN(Age) AS Youngest,
    MAX(Age) AS Oldest
FROM Students
GROUP BY Grade;`,
    },
    {
      title: { en: 'WHERE + GROUP BY', ar: 'WHERE + GROUP BY' },
      description: { en: 'Filter rows BEFORE grouping', ar: 'صفِّ الصفوف قبل التجميع' },
      code: `-- Count students per grade, but only Cairo students
SELECT Grade, COUNT(*) AS CairoStudents
FROM Students
WHERE City = 'Cairo'  -- Filter first
GROUP BY Grade;       -- Then group`,
    },
    {
      title: { en: 'HAVING - Filter Groups', ar: 'HAVING - تصفية المجموعات' },
      description: { en: 'Keep only groups that meet a condition', ar: 'احتفظ فقط بالمجموعات التي تحقق شرطًا' },
      code: `-- Only grades with more than 2 students
SELECT Grade, COUNT(*) AS StudentCount
FROM Students
GROUP BY Grade
HAVING COUNT(*) > 2;  -- Filter groups!

-- Only grades with average age > 20
SELECT Grade, AVG(Age) AS AvgAge
FROM Students
GROUP BY Grade
HAVING AVG(Age) > 20;`,
    },
    {
      title: { en: 'GROUP BY Multiple Columns', ar: 'GROUP BY عدة أعمدة' },
      description: { en: 'Create subgroups within groups', ar: 'أنشئ مجموعات فرعية داخل المجموعات' },
      code: `-- Count by City AND Grade
SELECT City, Grade, COUNT(*) AS StudentCount
FROM Students
GROUP BY City, Grade
ORDER BY City, Grade;`,
      output: [
        ['City', 'Grade', 'StudentCount'],
        ['Cairo', 'A', '1'],
        ['Cairo', 'B', '1'],
        ['Cairo', 'C', '1'],
        ['Giza', 'A', '1'],
        ['Giza', 'B', '1'],
      ],
    },
    {
      title: { en: 'Complete Example', ar: 'مثال كامل' },
      description: { en: 'Combining everything', ar: 'الجمع بين كل شيء' },
      code: `-- Students from Cairo or Giza, grouped by grade,
-- only grades with 2+ students, sorted by count
SELECT 
    Grade,
    COUNT(*) AS StudentCount,
    AVG(Age) AS AvgAge
FROM Students
WHERE City IN ('Cairo', 'Giza')      -- 1. Filter rows
GROUP BY Grade                        -- 2. Group
HAVING COUNT(*) >= 2                  -- 3. Filter groups
ORDER BY StudentCount DESC;           -- 4. Sort results`,
    },
  ],

  commonMistakes: [
    {
      mistake: { en: 'Non-aggregated column not in GROUP BY', ar: 'عمود غير مجمع ليس في GROUP BY' },
      wrong: `SELECT Grade, FirstName, COUNT(*)  -- FirstName not in GROUP BY!
FROM Students
GROUP BY Grade;`,
      correct: `SELECT Grade, COUNT(*) 
FROM Students
GROUP BY Grade;`,
      explanation: {
        en: 'Every non-aggregate column in SELECT must be in GROUP BY.',
        ar: 'كل عمود غير مجمع في SELECT يجب أن يكون في GROUP BY.',
      },
    },
    {
      mistake: { en: 'Using WHERE instead of HAVING for aggregates', ar: 'استخدام WHERE بدلاً من HAVING للتجميعات' },
      wrong: `SELECT Grade, COUNT(*) 
FROM Students
WHERE COUNT(*) > 2   -- Can't use aggregate in WHERE!
GROUP BY Grade;`,
      correct: `SELECT Grade, COUNT(*) 
FROM Students
GROUP BY Grade
HAVING COUNT(*) > 2;  -- HAVING for aggregate conditions`,
      explanation: {
        en: 'WHERE filters rows before grouping. HAVING filters groups after.',
        ar: 'WHERE يصفي الصفوف قبل التجميع. HAVING يصفي المجموعات بعد.',
      },
    },
  ],

  tips: {
    en: [
      '📦 GROUP BY = "for each" (for each grade, for each city)',
      '⚠️ Every SELECT column must be in GROUP BY or be an aggregate',
      '🔍 WHERE filters rows BEFORE grouping',
      '📊 HAVING filters groups AFTER grouping',
      '📋 HAVING can use aggregate functions, WHERE cannot',
      '🔢 You can GROUP BY column numbers: GROUP BY 1, 2',
    ],
    ar: [
      '📦 GROUP BY = "لكل" (لكل درجة، لكل مدينة)',
      '⚠️ كل عمود في SELECT يجب أن يكون في GROUP BY أو يكون تجميعًا',
      '🔍 WHERE يصفي الصفوف قبل التجميع',
      '📊 HAVING يصفي المجموعات بعد التجميع',
      '📋 HAVING يمكنه استخدام دوال التجميع، WHERE لا يمكنه',
      '🔢 يمكنك GROUP BY حسب أرقام الأعمدة: GROUP BY 1, 2',
    ],
  },

  practice: [
    {
      id: 'group-p1',
      difficulty: 'easy',
      question: { en: 'Count students per city', ar: 'عد الطلاب لكل مدينة' },
      hint: { en: 'GROUP BY City with COUNT(*)', ar: 'GROUP BY City مع COUNT(*)' },
      starterCode: '-- Students per city\n',
      solution: 'SELECT City, COUNT(*) AS StudentCount FROM Students GROUP BY City;',
      expectedKeywords: ['SELECT', 'City', 'COUNT', 'FROM', 'Students', 'GROUP BY'],
    },
    {
      id: 'group-p2',
      difficulty: 'medium',
      question: { en: 'Find the average age for each grade', ar: 'جد متوسط العمر لكل درجة' },
      hint: { en: 'GROUP BY Grade with AVG(Age)', ar: 'GROUP BY Grade مع AVG(Age)' },
      starterCode: '-- Average age per grade\n',
      solution: 'SELECT Grade, AVG(Age) AS AvgAge FROM Students GROUP BY Grade;',
      expectedKeywords: ['SELECT', 'Grade', 'AVG', 'Age', 'FROM', 'Students', 'GROUP BY'],
    },
    {
      id: 'group-p3',
      difficulty: 'hard',
      question: { en: 'Show grades that have more than 2 students, sorted by count descending', ar: 'أظهر الدرجات التي بها أكثر من طالبين، مرتبة حسب العدد تنازليًا' },
      hint: { en: 'Use HAVING COUNT(*) > 2 and ORDER BY', ar: 'استخدم HAVING COUNT(*) > 2 و ORDER BY' },
      starterCode: '-- Grades with more than 2 students\n',
      solution: 'SELECT Grade, COUNT(*) AS StudentCount FROM Students GROUP BY Grade HAVING COUNT(*) > 2 ORDER BY StudentCount DESC;',
      expectedKeywords: ['SELECT', 'Grade', 'COUNT', 'FROM', 'Students', 'GROUP BY', 'HAVING', 'ORDER BY'],
    },
  ],

  quiz: [
    {
      id: 'group-q1',
      question: { en: 'What is the difference between WHERE and HAVING?', ar: 'ما الفرق بين WHERE و HAVING؟' },
      options: {
        en: ['No difference', 'WHERE filters groups, HAVING filters rows', 'WHERE filters rows, HAVING filters groups', 'HAVING is faster'],
        ar: ['لا فرق', 'WHERE يصفي المجموعات، HAVING يصفي الصفوف', 'WHERE يصفي الصفوف، HAVING يصفي المجموعات', 'HAVING أسرع'],
      },
      correctIndex: 2,
      explanation: { en: 'WHERE filters individual rows BEFORE grouping. HAVING filters groups AFTER grouping.', ar: 'WHERE يصفي الصفوف الفردية قبل التجميع. HAVING يصفي المجموعات بعد التجميع.' },
    },
    {
      id: 'group-q2',
      question: { en: 'Can you use aggregate functions in WHERE clause?', ar: 'هل يمكنك استخدام دوال التجميع في جملة WHERE؟' },
      options: {
        en: ['Yes, always', 'No, use HAVING instead', 'Only COUNT', 'Only with GROUP BY'],
        ar: ['نعم، دائمًا', 'لا، استخدم HAVING بدلاً منه', 'فقط COUNT', 'فقط مع GROUP BY'],
      },
      correctIndex: 1,
      explanation: { en: 'WHERE cannot use aggregate functions. Use HAVING for aggregate conditions.', ar: 'WHERE لا يمكنه استخدام دوال التجميع. استخدم HAVING لشروط التجميع.' },
    },
  ],

  summary: {
    en: [
      '📦 **GROUP BY** groups rows with same values together',
      '🔢 Aggregates calculated for **each group separately**',
      '✅ Every SELECT column must be in GROUP BY or be an aggregate',
      '🔍 **WHERE** filters rows before grouping',
      '📊 **HAVING** filters groups after grouping',
      '📋 HAVING can use aggregates, WHERE cannot',
      '🔄 Execution: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
    ],
    ar: [
      '📦 **GROUP BY** يجمع الصفوف ذات القيم المتشابهة معًا',
      '🔢 التجميعات تُحسب لـ **كل مجموعة على حدة**',
      '✅ كل عمود في SELECT يجب أن يكون في GROUP BY أو يكون تجميعًا',
      '🔍 **WHERE** يصفي الصفوف قبل التجميع',
      '📊 **HAVING** يصفي المجموعات بعد التجميع',
      '📋 HAVING يمكنه استخدام التجميعات، WHERE لا يمكنه',
      '🔄 التنفيذ: FROM ← WHERE ← GROUP BY ← HAVING ← SELECT ← ORDER BY',
    ],
  },

  interviewQuestions: [
    {
      question: { en: 'What is the difference between WHERE and HAVING?', ar: 'ما الفرق بين WHERE و HAVING؟' },
      answer: {
        en: 'WHERE filters individual rows BEFORE grouping and cannot use aggregate functions. HAVING filters groups AFTER GROUP BY is applied and CAN use aggregate functions. WHERE is more efficient since it filters early, reducing the data GROUP BY has to process.',
        ar: 'WHERE يصفي الصفوف الفردية قبل التجميع ولا يمكنه استخدام دوال التجميع. HAVING يصفي المجموعات بعد تطبيق GROUP BY ويمكنه استخدام دوال التجميع. WHERE أكثر كفاءة لأنه يصفي مبكرًا، مما يقلل البيانات التي يجب على GROUP BY معالجتها.',
      },
    },
  ],
};
