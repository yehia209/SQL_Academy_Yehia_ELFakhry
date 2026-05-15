/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Enhanced Lessons Part 3
 * Subqueries, Views, Stored Procedures, Advanced
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { EnhancedLesson } from './enhancedLessons';

// Subqueries Lesson
export const subqueriesLesson: EnhancedLesson = {
  id: 'subqueries',
  title: {
    en: 'Subqueries - Queries Inside Queries',
    ar: 'الاستعلامات الفرعية - استعلامات داخل استعلامات',
  },
  description: {
    en: 'Use the result of one query inside another query',
    ar: 'استخدم نتيجة استعلام داخل استعلام آخر',
  },
  level: 'intermediate',
  xp: 175,
  icon: '🎭',
  duration: '30 min',

  introduction: {
    en: `Sometimes you need to use the result of one query to answer another question. That's where **Subqueries** come in!

**Example problem:**
"Find all students who scored **above average**"

You need to:
1. First calculate the average score
2. Then find students above that average

Without subqueries, you'd need two separate queries. With subqueries, you can do it all in ONE! 🎯

Think of it like Russian nesting dolls 🪆 — a query inside a query!`,
    ar: `أحيانًا تحتاج استخدام نتيجة استعلام للإجابة على سؤال آخر. هنا تأتي **الاستعلامات الفرعية**!

**مثال للمشكلة:**
"جد كل الطلاب الذين سجلوا **فوق المتوسط**"

تحتاج أن:
1. أولاً تحسب متوسط الدرجات
2. ثم تجد الطلاب فوق ذلك المتوسط

بدون الاستعلامات الفرعية، ستحتاج استعلامين منفصلين. معها، يمكنك فعلها في واحد! 🎯

فكر فيها مثل الدمى الروسية المتداخلة 🪆 — استعلام داخل استعلام!`,
  },

  whyWeNeed: {
    en: `**Without Subqueries (Two Steps):**
\`\`\`sql
-- Step 1: Find average
SELECT AVG(Score) FROM Students;  -- Returns: 85

-- Step 2: Use that value manually
SELECT * FROM Students WHERE Score > 85;
\`\`\`

**With Subqueries (One Query!):**
\`\`\`sql
SELECT * FROM Students 
WHERE Score > (SELECT AVG(Score) FROM Students);
\`\`\`

**Real-World Uses:**
- 📊 Find above/below average performers
- 🛒 Products priced above category average
- 👥 Employees earning more than their department average
- 📈 Sales higher than previous period`,
    ar: `**بدون استعلامات فرعية (خطوتين):**
\`\`\`sql
-- الخطوة 1: جد المتوسط
SELECT AVG(Score) FROM Students;  -- يُرجع: 85

-- الخطوة 2: استخدم القيمة يدويًا
SELECT * FROM Students WHERE Score > 85;
\`\`\`

**مع استعلامات فرعية (استعلام واحد!):**
\`\`\`sql
SELECT * FROM Students 
WHERE Score > (SELECT AVG(Score) FROM Students);
\`\`\`

**استخدامات في الواقع:**
- 📊 إيجاد الأداء فوق/تحت المتوسط
- 🛒 منتجات بأسعار فوق متوسط الفئة
- 👥 موظفون يكسبون أكثر من متوسط قسمهم
- 📈 مبيعات أعلى من الفترة السابقة`,
  },

  realWorldAnalogy: {
    en: `**Think of subqueries like a two-step question:**

❓ **Main Question:** "Who are the tall students?"
📏 **Sub-question:** "What's the average height?"

It's like asking:
"Show me everyone taller than [whatever the average is]"

The database:
1. First calculates the average (inner query)
2. Then uses that answer in the outer query

**Types of Subqueries:**
🔹 **Scalar**: Returns ONE value (like average)
🔹 **Row**: Returns ONE row
🔹 **Table**: Returns multiple rows/columns
🔹 **Correlated**: References the outer query`,
    ar: `**فكر في الاستعلامات الفرعية مثل سؤال من خطوتين:**

❓ **السؤال الرئيسي:** "من هم الطلاب الطوال؟"
📏 **السؤال الفرعي:** "ما متوسط الطول؟"

مثل أن تسأل:
"أرني كل شخص أطول من [مهما كان المتوسط]"

قاعدة البيانات:
1. أولاً تحسب المتوسط (الاستعلام الداخلي)
2. ثم تستخدم تلك الإجابة في الاستعلام الخارجي

**أنواع الاستعلامات الفرعية:**
🔹 **Scalar**: يُرجع قيمة واحدة (مثل المتوسط)
🔹 **Row**: يُرجع صف واحد
🔹 **Table**: يُرجع عدة صفوف/أعمدة
🔹 **Correlated**: يشير للاستعلام الخارجي`,
  },

  concept: {
    en: `**Types of Subqueries**

| Type | Returns | Example Use |
|------|---------|-------------|
| Scalar | Single value | WHERE col > (SELECT AVG...) |
| List | Multiple values | WHERE col IN (SELECT...) |
| Table | Result set | FROM (SELECT...) AS t |
| Correlated | References outer | WHERE EXISTS (SELECT...) |

**Where Can You Use Subqueries?**
- In **WHERE** clause (most common)
- In **FROM** clause (derived tables)
- In **SELECT** clause (calculated columns)
- In **HAVING** clause
- With **IN**, **EXISTS**, **ANY**, **ALL**`,
    ar: `**أنواع الاستعلامات الفرعية**

| النوع | يُرجع | مثال الاستخدام |
|-------|-------|----------------|
| Scalar | قيمة واحدة | WHERE col > (SELECT AVG...) |
| List | عدة قيم | WHERE col IN (SELECT...) |
| Table | مجموعة نتائج | FROM (SELECT...) AS t |
| Correlated | يشير للخارجي | WHERE EXISTS (SELECT...) |

**أين يمكنك استخدام الاستعلامات الفرعية؟**
- في جملة **WHERE** (الأكثر شيوعًا)
- في جملة **FROM** (الجداول المشتقة)
- في جملة **SELECT** (أعمدة محسوبة)
- في جملة **HAVING**
- مع **IN**، **EXISTS**، **ANY**، **ALL**`,
  },

  visualData: {
    tables: [
      {
        name: 'Students',
        columns: ['ID', 'Name', 'Score'],
        rows: [
          ['1', 'Ahmed', '95'],
          ['2', 'Sara', '85'],
          ['3', 'Omar', '75'],
          ['4', 'Fatma', '90'],
        ],
      },
    ],
    resultTable: {
      name: 'WHERE Score > (SELECT AVG(Score))',
      columns: ['ID', 'Name', 'Score'],
      rows: [
        ['1', 'Ahmed', '95'],
        ['4', 'Fatma', '90'],
      ],
    },
  },

  syntax: {
    template: `-- Scalar subquery
SELECT * FROM table1
WHERE column > (SELECT aggregate FROM table2);

-- IN subquery
SELECT * FROM table1
WHERE column IN (SELECT column FROM table2);

-- EXISTS subquery
SELECT * FROM table1 t1
WHERE EXISTS (SELECT 1 FROM table2 t2 WHERE t2.id = t1.id);`,
    parts: [
      {
        code: '(SELECT ... FROM ...)',
        explanation: { en: 'The inner query - runs first, produces a result', ar: 'الاستعلام الداخلي - يعمل أولاً، ينتج نتيجة' },
      },
      {
        code: 'WHERE col > (subquery)',
        explanation: { en: 'Compare column to subquery result', ar: 'قارن العمود بنتيجة الاستعلام الفرعي' },
      },
      {
        code: 'IN (subquery)',
        explanation: { en: 'Check if value is in the subquery results', ar: 'تحقق إذا كانت القيمة في نتائج الاستعلام الفرعي' },
      },
      {
        code: 'EXISTS (subquery)',
        explanation: { en: 'Check if subquery returns any rows', ar: 'تحقق إذا كان الاستعلام الفرعي يُرجع أي صفوف' },
      },
    ],
  },

  examples: [
    {
      title: { en: 'Scalar Subquery - Compare to Average', ar: 'استعلام فرعي Scalar - مقارنة بالمتوسط' },
      description: { en: 'Find students above average score', ar: 'جد الطلاب فوق متوسط الدرجات' },
      code: `-- Students with score above average
SELECT Name, Score
FROM Students
WHERE Score > (SELECT AVG(Score) FROM Students);

-- The subquery returns ONE value: the average`,
      output: [['Name', 'Score'], ['Ahmed', '95'], ['Fatma', '90']],
    },
    {
      title: { en: 'IN Subquery - List Matching', ar: 'استعلام IN الفرعي - مطابقة القائمة' },
      description: { en: 'Find students enrolled in specific courses', ar: 'جد الطلاب المسجلين في مواد معينة' },
      code: `-- Students enrolled in Math courses
SELECT Name FROM Students
WHERE StudentID IN (
    SELECT StudentID FROM Enrollments
    WHERE CourseID IN (
        SELECT CourseID FROM Courses
        WHERE CourseName LIKE '%Math%'
    )
);`,
    },
    {
      title: { en: 'EXISTS Subquery - Check Existence', ar: 'استعلام EXISTS الفرعي - تحقق من الوجود' },
      description: { en: 'Find students who have enrolled in at least one course', ar: 'جد الطلاب المسجلين في مادة واحدة على الأقل' },
      code: `-- Students with at least one enrollment
SELECT s.Name
FROM Students s
WHERE EXISTS (
    SELECT 1 FROM Enrollments e
    WHERE e.StudentID = s.StudentID
);

-- EXISTS is often faster than IN for large datasets`,
    },
    {
      title: { en: 'Subquery in FROM (Derived Table)', ar: 'استعلام فرعي في FROM (جدول مشتق)' },
      description: { en: 'Use subquery result as a temporary table', ar: 'استخدم نتيجة الاستعلام الفرعي كجدول مؤقت' },
      code: `-- Get stats about grade distribution
SELECT GradeStats.Grade, GradeStats.Total
FROM (
    SELECT Grade, COUNT(*) AS Total
    FROM Students
    GROUP BY Grade
) AS GradeStats
WHERE GradeStats.Total > 5;`,
    },
    {
      title: { en: 'Correlated Subquery', ar: 'استعلام فرعي مترابط' },
      description: { en: 'Subquery that references outer query', ar: 'استعلام فرعي يشير للاستعلام الخارجي' },
      code: `-- Students scoring above their grade's average
SELECT s.Name, s.Score, s.Grade
FROM Students s
WHERE s.Score > (
    SELECT AVG(s2.Score)
    FROM Students s2
    WHERE s2.Grade = s.Grade  -- References outer query!
);`,
    },
  ],

  commonMistakes: [
    {
      mistake: { en: 'Subquery returns multiple values where one expected', ar: 'الاستعلام الفرعي يُرجع عدة قيم حيث يُتوقع واحدة' },
      wrong: `SELECT * FROM Students
WHERE Score > (SELECT Score FROM Students);  -- Returns multiple!`,
      correct: `SELECT * FROM Students
WHERE Score > (SELECT AVG(Score) FROM Students);  -- Returns one value`,
      explanation: {
        en: 'When using > or = with a subquery, it must return exactly ONE value.',
        ar: 'عند استخدام > أو = مع استعلام فرعي، يجب أن يُرجع قيمة واحدة بالضبط.',
      },
    },
  ],

  tips: {
    en: [
      '🎯 Scalar subqueries must return exactly ONE value',
      '📋 Use IN when subquery returns multiple values',
      '⚡ EXISTS is often faster than IN for large tables',
      '🔗 Correlated subqueries run once per outer row (can be slow)',
      '📊 You can nest subqueries, but keep it readable',
    ],
    ar: [
      '🎯 الاستعلامات الفرعية Scalar يجب أن تُرجع قيمة واحدة بالضبط',
      '📋 استخدم IN عندما يُرجع الاستعلام الفرعي عدة قيم',
      '⚡ EXISTS غالبًا أسرع من IN للجداول الكبيرة',
      '🔗 الاستعلامات الفرعية المترابطة تعمل مرة لكل صف خارجي (قد تكون بطيئة)',
      '📊 يمكنك تداخل الاستعلامات الفرعية، لكن اجعلها قابلة للقراءة',
    ],
  },

  practice: [
    {
      id: 'sub-p1',
      difficulty: 'easy',
      question: { en: 'Find students with age above the average age', ar: 'جد الطلاب بعمر فوق متوسط العمر' },
      hint: { en: 'Use WHERE Age > (SELECT AVG(Age)...)', ar: 'استخدم WHERE Age > (SELECT AVG(Age)...)' },
      starterCode: '-- Students above average age\n',
      solution: 'SELECT * FROM Students WHERE Age > (SELECT AVG(Age) FROM Students);',
      expectedKeywords: ['SELECT', 'FROM', 'Students', 'WHERE', 'Age', 'AVG'],
    },
    {
      id: 'sub-p2',
      difficulty: 'medium',
      question: { en: 'Find students enrolled in at least one course (use EXISTS)', ar: 'جد الطلاب المسجلين في مادة واحدة على الأقل (استخدم EXISTS)' },
      hint: { en: 'Use WHERE EXISTS with a correlated subquery', ar: 'استخدم WHERE EXISTS مع استعلام فرعي مترابط' },
      starterCode: '-- Students with enrollments\n',
      solution: 'SELECT * FROM Students s WHERE EXISTS (SELECT 1 FROM Enrollments e WHERE e.StudentID = s.StudentID);',
      expectedKeywords: ['SELECT', 'FROM', 'Students', 'WHERE', 'EXISTS', 'Enrollments'],
    },
  ],

  quiz: [
    {
      id: 'sub-q1',
      question: { en: 'What must a scalar subquery return?', ar: 'ماذا يجب أن يُرجع الاستعلام الفرعي Scalar؟' },
      options: {
        en: ['Multiple rows', 'Exactly one value', 'A table', 'Nothing'],
        ar: ['عدة صفوف', 'قيمة واحدة بالضبط', 'جدول', 'لا شيء'],
      },
      correctIndex: 1,
      explanation: { en: 'Scalar subqueries used with comparison operators (>, <, =) must return exactly one value.', ar: 'الاستعلامات الفرعية Scalar المستخدمة مع معاملات المقارنة (>, <, =) يجب أن تُرجع قيمة واحدة بالضبط.' },
    },
  ],

  summary: {
    en: [
      '🎭 **Subqueries** are queries nested inside other queries',
      '📏 **Scalar subqueries** return one value (use with >, <, =)',
      '📋 **List subqueries** return multiple values (use with IN)',
      '✅ **EXISTS** checks if subquery returns any rows',
      '🔗 **Correlated subqueries** reference the outer query',
      '📊 Can use subqueries in WHERE, FROM, SELECT, HAVING',
    ],
    ar: [
      '🎭 **الاستعلامات الفرعية** هي استعلامات متداخلة داخل استعلامات أخرى',
      '📏 **الاستعلامات الفرعية Scalar** تُرجع قيمة واحدة (استخدم مع >, <, =)',
      '📋 **استعلامات القائمة الفرعية** تُرجع عدة قيم (استخدم مع IN)',
      '✅ **EXISTS** يتحقق إذا كان الاستعلام الفرعي يُرجع أي صفوف',
      '🔗 **الاستعلامات الفرعية المترابطة** تشير للاستعلام الخارجي',
      '📊 يمكن استخدام الاستعلامات الفرعية في WHERE، FROM، SELECT، HAVING',
    ],
  },

  interviewQuestions: [
    {
      question: { en: 'What is the difference between a correlated and non-correlated subquery?', ar: 'ما الفرق بين الاستعلام الفرعي المترابط وغير المترابط؟' },
      answer: {
        en: 'A non-correlated subquery runs once and its result is used by the outer query. A correlated subquery references columns from the outer query and runs once for each row of the outer query, making it slower but more flexible.',
        ar: 'الاستعلام الفرعي غير المترابط يعمل مرة واحدة ونتيجته تُستخدم من الاستعلام الخارجي. الاستعلام الفرعي المترابط يشير لأعمدة من الاستعلام الخارجي ويعمل مرة لكل صف من الاستعلام الخارجي، مما يجعله أبطأ لكن أكثر مرونة.',
      },
    },
  ],
};

// Stored Procedures Lesson
export const storedProceduresLesson: EnhancedLesson = {
  id: 'stored-procedures',
  title: {
    en: 'Stored Procedures - Reusable SQL Programs',
    ar: 'الإجراءات المخزنة - برامج SQL قابلة لإعادة الاستخدام',
  },
  description: {
    en: 'Create saved SQL programs that can be executed with one command',
    ar: 'أنشئ برامج SQL محفوظة يمكن تنفيذها بأمر واحد',
  },
  level: 'advanced',
  xp: 200,
  icon: '⚙️',
  duration: '35 min',

  introduction: {
    en: `Imagine you have a complex report that requires 50 lines of SQL. Every time you need it, you copy-paste all that code. Annoying, right? 😤

**Stored Procedures** are like saving your SQL code in a reusable package! 📦

Think of them like functions in programming:
- Give it a name
- Add parameters (optional)
- Write the logic once
- Call it anytime with: EXEC GetReport

They're the **backbone of database applications** — used for:
- Business logic
- Data validation
- Complex operations
- Security (users call procedures, not direct tables)`,
    ar: `تخيل لديك تقرير معقد يتطلب 50 سطر من SQL. كل مرة تحتاجه، تنسخ كل ذلك الكود. مزعج، صح؟ 😤

**الإجراءات المخزنة** مثل حفظ كود SQL في حزمة قابلة لإعادة الاستخدام! 📦

فكر فيها مثل الدوال في البرمجة:
- أعطها اسمًا
- أضف معاملات (اختياري)
- اكتب المنطق مرة واحدة
- استدعها في أي وقت بـ: EXEC GetReport

إنها **العمود الفقري لتطبيقات قواعد البيانات** — تُستخدم لـ:
- منطق العمل
- التحقق من البيانات
- العمليات المعقدة
- الأمان (المستخدمون يستدعون الإجراءات، ليس الجداول مباشرة)`,
  },

  whyWeNeed: {
    en: `**Without Stored Procedures:**
- Copy-paste SQL everywhere
- Hard to maintain (fix bug in 10 places!)
- Security risk (direct table access)
- No parameter validation

**With Stored Procedures:**
- ✅ Write once, use everywhere
- ✅ Single point of maintenance
- ✅ Compiled & cached (faster!)
- ✅ Secure parameterized queries
- ✅ Transaction management
- ✅ Error handling`,
    ar: `**بدون الإجراءات المخزنة:**
- نسخ ولصق SQL في كل مكان
- صعب الصيانة (إصلاح خطأ في 10 أماكن!)
- خطر أمني (وصول مباشر للجداول)
- لا تحقق من المعاملات

**مع الإجراءات المخزنة:**
- ✅ اكتب مرة، استخدم في كل مكان
- ✅ نقطة صيانة واحدة
- ✅ مترجم ومخزن مؤقتًا (أسرع!)
- ✅ استعلامات معاملات آمنة
- ✅ إدارة المعاملات
- ✅ معالجة الأخطاء`,
  },

  realWorldAnalogy: {
    en: `**Think of Stored Procedures like a recipe:**

📖 **Recipe (Stored Procedure):**
- Has a name: "Chocolate Cake"
- Lists ingredients (parameters): flour, sugar, eggs
- Has steps (SQL statements)
- Can be followed anytime

👨‍🍳 **Calling the procedure:**
"Make me a chocolate cake with 2 cups sugar"
= EXEC MakeChocolateCake @Sugar = 2

**Types of Parameters:**
- **INPUT**: Ingredients you provide
- **OUTPUT**: Results you get back
- **Default**: "Use 1 cup if not specified"`,
    ar: `**فكر في الإجراءات المخزنة مثل وصفة:**

📖 **الوصفة (الإجراء المخزن):**
- لها اسم: "كيكة شوكولاتة"
- تسرد المكونات (المعاملات): دقيق، سكر، بيض
- لها خطوات (جمل SQL)
- يمكن اتباعها في أي وقت

👨‍🍳 **استدعاء الإجراء:**
"اصنع لي كيكة شوكولاتة بكوبين سكر"
= EXEC MakeChocolateCake @Sugar = 2

**أنواع المعاملات:**
- **INPUT**: المكونات التي تقدمها
- **OUTPUT**: النتائج التي تحصل عليها
- **Default**: "استخدم كوب إذا لم يُحدد"`,
  },

  concept: {
    en: `**Stored Procedure Components**

| Component | Purpose |
|-----------|---------|
| CREATE PROCEDURE | Define a new procedure |
| Parameters (@) | Input/output values |
| AS BEGIN...END | Procedure body |
| EXEC / EXECUTE | Run the procedure |
| ALTER PROCEDURE | Modify existing |
| DROP PROCEDURE | Delete procedure |

**Parameter Types:**
- **Input**: Pass values IN (default)
- **Output**: Get values OUT
- **Input/Output**: Both ways`,
    ar: `**مكونات الإجراء المخزن**

| المكون | الغرض |
|--------|-------|
| CREATE PROCEDURE | تعريف إجراء جديد |
| Parameters (@) | قيم الإدخال/الإخراج |
| AS BEGIN...END | جسم الإجراء |
| EXEC / EXECUTE | تشغيل الإجراء |
| ALTER PROCEDURE | تعديل الموجود |
| DROP PROCEDURE | حذف الإجراء |

**أنواع المعاملات:**
- **Input**: تمرير قيم للداخل (افتراضي)
- **Output**: الحصول على قيم للخارج
- **Input/Output**: كلا الاتجاهين`,
  },

  visualData: {
    tables: [
      {
        name: 'Example Procedure Flow',
        columns: ['Step', 'Action'],
        rows: [
          ['1', 'EXEC sp_GetStudents @Grade = "A"'],
          ['2', 'Procedure receives @Grade parameter'],
          ['3', 'Runs SELECT with WHERE Grade = @Grade'],
          ['4', 'Returns result set to caller'],
        ],
      },
    ],
  },

  syntax: {
    template: `-- Create a stored procedure
CREATE PROCEDURE sp_ProcedureName
    @Parameter1 DataType,
    @Parameter2 DataType = DefaultValue,
    @OutputParam DataType OUTPUT
AS
BEGIN
    -- Your SQL code here
    SELECT * FROM Table WHERE Column = @Parameter1;
    
    SET @OutputParam = 'Result';
END;

-- Execute it
EXEC sp_ProcedureName @Parameter1 = 'Value';`,
    parts: [
      {
        code: 'CREATE PROCEDURE',
        explanation: { en: 'Defines a new stored procedure', ar: 'يعرّف إجراء مخزن جديد' },
      },
      {
        code: 'sp_ProcedureName',
        explanation: { en: 'Procedure name (sp_ prefix is convention)', ar: 'اسم الإجراء (البادئة sp_ اتفاقية)' },
      },
      {
        code: '@Parameter1 DataType',
        explanation: { en: 'Input parameter with its data type', ar: 'معامل إدخال مع نوع بياناته' },
      },
      {
        code: '= DefaultValue',
        explanation: { en: 'Optional default value if not provided', ar: 'قيمة افتراضية اختيارية إذا لم تُقدم' },
      },
      {
        code: 'OUTPUT',
        explanation: { en: 'Marks parameter as output', ar: 'يحدد المعامل كمخرج' },
      },
      {
        code: 'AS BEGIN...END',
        explanation: { en: 'Contains the procedure logic', ar: 'يحتوي منطق الإجراء' },
      },
      {
        code: 'EXEC',
        explanation: { en: 'Executes the stored procedure', ar: 'ينفذ الإجراء المخزن' },
      },
    ],
  },

  examples: [
    {
      title: { en: 'Simple Procedure - No Parameters', ar: 'إجراء بسيط - بدون معاملات' },
      description: { en: 'A basic procedure that returns all students', ar: 'إجراء أساسي يُرجع كل الطلاب' },
      code: `-- Create
CREATE PROCEDURE sp_GetAllStudents
AS
BEGIN
    SELECT * FROM Students
    ORDER BY LastName;
END;

-- Execute
EXEC sp_GetAllStudents;`,
    },
    {
      title: { en: 'Procedure with Input Parameter', ar: 'إجراء مع معامل إدخال' },
      description: { en: 'Filter results based on parameter', ar: 'صفِّ النتائج بناءً على المعامل' },
      code: `CREATE PROCEDURE sp_GetStudentsByGrade
    @Grade NVARCHAR(2)
AS
BEGIN
    SELECT FirstName, LastName, Age
    FROM Students
    WHERE Grade = @Grade;
END;

-- Execute
EXEC sp_GetStudentsByGrade @Grade = 'A';
EXEC sp_GetStudentsByGrade 'B';  -- Also valid`,
    },
    {
      title: { en: 'Procedure with Output Parameter', ar: 'إجراء مع معامل إخراج' },
      description: { en: 'Return a value to the caller', ar: 'أرجع قيمة للمستدعي' },
      code: `CREATE PROCEDURE sp_CountStudentsByGrade
    @Grade NVARCHAR(2),
    @StudentCount INT OUTPUT
AS
BEGIN
    SELECT @StudentCount = COUNT(*)
    FROM Students
    WHERE Grade = @Grade;
END;

-- Execute and capture output
DECLARE @Result INT;
EXEC sp_CountStudentsByGrade @Grade = 'A', @StudentCount = @Result OUTPUT;
SELECT @Result AS TotalAStudents;`,
    },
    {
      title: { en: 'Procedure with Error Handling', ar: 'إجراء مع معالجة الأخطاء' },
      description: { en: 'Handle errors gracefully', ar: 'تعامل مع الأخطاء بأناقة' },
      code: `CREATE PROCEDURE sp_InsertStudent
    @FirstName NVARCHAR(50),
    @LastName NVARCHAR(50),
    @Age INT
AS
BEGIN
    BEGIN TRY
        INSERT INTO Students (FirstName, LastName, Age)
        VALUES (@FirstName, @LastName, @Age);
        
        PRINT 'Student inserted successfully!';
    END TRY
    BEGIN CATCH
        PRINT 'Error: ' + ERROR_MESSAGE();
    END CATCH
END;`,
    },
    {
      title: { en: 'Procedure with Transaction', ar: 'إجراء مع معاملة' },
      description: { en: 'Ensure all-or-nothing execution', ar: 'تأكد من تنفيذ الكل أو لا شيء' },
      code: `CREATE PROCEDURE sp_TransferCredits
    @FromStudentID INT,
    @ToStudentID INT,
    @Credits INT
AS
BEGIN
    BEGIN TRANSACTION;
    BEGIN TRY
        UPDATE Students SET Credits = Credits - @Credits
        WHERE StudentID = @FromStudentID;
        
        UPDATE Students SET Credits = Credits + @Credits
        WHERE StudentID = @ToStudentID;
        
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;`,
    },
  ],

  commonMistakes: [
    {
      mistake: { en: 'Forgetting OUTPUT keyword when calling', ar: 'نسيان كلمة OUTPUT عند الاستدعاء' },
      wrong: `DECLARE @Count INT;
EXEC sp_CountStudents @Count;  -- Missing OUTPUT!`,
      correct: `DECLARE @Count INT;
EXEC sp_CountStudents @Count OUTPUT;`,
      explanation: {
        en: 'You must specify OUTPUT both in the procedure definition AND when calling it.',
        ar: 'يجب تحديد OUTPUT في تعريف الإجراء وعند استدعائه.',
      },
    },
  ],

  tips: {
    en: [
      '📦 Use sp_ prefix for stored procedures (convention)',
      '🔒 Always use parameters for user input (prevents SQL injection)',
      '⚡ Procedures are compiled & cached — faster on repeated calls',
      '🔄 Use transactions for multi-step operations',
      '❌ Use TRY...CATCH for error handling',
    ],
    ar: [
      '📦 استخدم بادئة sp_ للإجراءات المخزنة (اتفاقية)',
      '🔒 دائمًا استخدم المعاملات لمدخلات المستخدم (تمنع SQL injection)',
      '⚡ الإجراءات مترجمة ومخزنة مؤقتًا — أسرع في الاستدعاءات المتكررة',
      '🔄 استخدم المعاملات للعمليات متعددة الخطوات',
      '❌ استخدم TRY...CATCH لمعالجة الأخطاء',
    ],
  },

  practice: [
    {
      id: 'sp-p1',
      difficulty: 'easy',
      question: { en: 'Create a procedure called sp_GetAllEmployees that selects all from Employees', ar: 'أنشئ إجراء اسمه sp_GetAllEmployees يختار كل شيء من Employees' },
      hint: { en: 'Use CREATE PROCEDURE with SELECT * FROM Employees', ar: 'استخدم CREATE PROCEDURE مع SELECT * FROM Employees' },
      starterCode: '-- Create the procedure\n',
      solution: `CREATE PROCEDURE sp_GetAllEmployees
AS
BEGIN
    SELECT * FROM Employees;
END;`,
      expectedKeywords: ['CREATE', 'PROCEDURE', 'sp_GetAllEmployees', 'SELECT', 'FROM', 'Employees'],
    },
    {
      id: 'sp-p2',
      difficulty: 'medium',
      question: { en: 'Create a procedure sp_GetStudentsByCity that takes @City parameter', ar: 'أنشئ إجراء sp_GetStudentsByCity يأخذ معامل @City' },
      hint: { en: 'Add @City NVARCHAR(50) as parameter', ar: 'أضف @City NVARCHAR(50) كمعامل' },
      starterCode: '-- Procedure with city parameter\n',
      solution: `CREATE PROCEDURE sp_GetStudentsByCity
    @City NVARCHAR(50)
AS
BEGIN
    SELECT * FROM Students WHERE City = @City;
END;`,
      expectedKeywords: ['CREATE', 'PROCEDURE', '@City', 'SELECT', 'FROM', 'Students', 'WHERE'],
    },
  ],

  quiz: [
    {
      id: 'sp-q1',
      question: { en: 'What keyword is used to run a stored procedure?', ar: 'ما الكلمة المستخدمة لتشغيل إجراء مخزن؟' },
      options: { en: ['RUN', 'CALL', 'EXEC', 'START'], ar: ['RUN', 'CALL', 'EXEC', 'START'] },
      correctIndex: 2,
      explanation: { en: 'EXEC or EXECUTE is used to run stored procedures in SQL Server.', ar: 'EXEC أو EXECUTE يُستخدم لتشغيل الإجراءات المخزنة في SQL Server.' },
    },
  ],

  summary: {
    en: [
      '⚙️ **Stored Procedures** are saved SQL programs',
      '📦 **CREATE PROCEDURE** defines a new procedure',
      '🎯 **Parameters** can be INPUT, OUTPUT, or both',
      '▶️ **EXEC** runs the procedure',
      '🔒 Procedures **prevent SQL injection** when using parameters',
      '⚡ They are **compiled & cached** for better performance',
      '🔄 Can include **transactions** and **error handling**',
    ],
    ar: [
      '⚙️ **الإجراءات المخزنة** هي برامج SQL محفوظة',
      '📦 **CREATE PROCEDURE** يعرّف إجراء جديد',
      '🎯 **المعاملات** يمكن أن تكون INPUT، OUTPUT، أو كلاهما',
      '▶️ **EXEC** يشغل الإجراء',
      '🔒 الإجراءات **تمنع SQL injection** عند استخدام المعاملات',
      '⚡ إنها **مترجمة ومخزنة مؤقتًا** لأداء أفضل',
      '🔄 يمكن أن تشمل **المعاملات** و **معالجة الأخطاء**',
    ],
  },

  interviewQuestions: [
    {
      question: { en: 'What is the difference between a Stored Procedure and a Function?', ar: 'ما الفرق بين الإجراء المخزن والدالة؟' },
      answer: {
        en: 'Functions MUST return a value and can be used in SELECT/WHERE. Procedures may or may not return values and cannot be used in SELECT. Functions cannot perform DML (INSERT/UPDATE/DELETE) or use transactions, while procedures can. Functions are typically for calculations, procedures for business logic.',
        ar: 'الدوال يجب أن تُرجع قيمة ويمكن استخدامها في SELECT/WHERE. الإجراءات قد تُرجع قيم أو لا ولا يمكن استخدامها في SELECT. الدوال لا يمكنها تنفيذ DML (INSERT/UPDATE/DELETE) أو استخدام المعاملات، بينما الإجراءات تستطيع. الدوال عادة للحسابات، الإجراءات لمنطق العمل.',
      },
    },
  ],
};

// Indexes Lesson
export const indexesLesson: EnhancedLesson = {
  id: 'indexes',
  title: {
    en: 'Indexes - Supercharge Your Queries',
    ar: 'الفهارس - شحن استعلاماتك بالطاقة',
  },
  description: {
    en: 'Make your queries lightning fast with proper indexing',
    ar: 'اجعل استعلاماتك سريعة كالبرق مع الفهرسة الصحيحة',
  },
  level: 'advanced',
  xp: 175,
  icon: '🚀',
  duration: '30 min',

  introduction: {
    en: `Your query works... but it takes 30 seconds. On a table with millions of rows, that's a disaster! 🐌

**Indexes** are the solution! They're like the index at the back of a book — instead of reading every page to find "SQL", you look it up and jump directly there.

Without index: Scan ALL 10 million rows 😫
With index: Jump directly to matching rows! ⚡

Indexes can make your queries **100x to 1000x faster**! But they're not free — they take space and slow down writes. Learning when and how to use them is a **key skill** for any database professional.`,
    ar: `استعلامك يعمل... لكنه يستغرق 30 ثانية. على جدول بملايين الصفوف، هذه كارثة! 🐌

**الفهارس** هي الحل! إنها مثل الفهرس في نهاية الكتاب — بدلاً من قراءة كل صفحة لإيجاد "SQL"، تبحث عنها وتقفز مباشرة هناك.

بدون فهرس: مسح كل 10 مليون صف 😫
مع فهرس: القفز مباشرة للصفوف المطابقة! ⚡

الفهارس يمكن أن تجعل استعلاماتك **أسرع 100 إلى 1000 مرة**! لكنها ليست مجانية — تأخذ مساحة وتبطئ الكتابة. تعلم متى وكيف تستخدمها هو **مهارة رئيسية** لأي محترف قواعد بيانات.`,
  },

  whyWeNeed: {
    en: `**Without Indexes (Full Table Scan):**
Looking for Ahmed in 1 million students:
→ Check row 1... nope
→ Check row 2... nope
→ ... check ALL rows 😴
→ Found at row 847,291!
Time: 30 seconds

**With Index on Name:**
→ Look up "Ahmed" in index
→ Jump directly to rows 5, 891, 847291
Time: 0.01 seconds! ⚡`,
    ar: `**بدون فهارس (مسح الجدول الكامل):**
البحث عن أحمد في مليون طالب:
← فحص الصف 1... لا
← فحص الصف 2... لا
← ... فحص كل الصفوف 😴
← وجدناه في الصف 847,291!
الوقت: 30 ثانية

**مع فهرس على Name:**
← ابحث عن "أحمد" في الفهرس
← اقفز مباشرة للصفوف 5، 891، 847291
الوقت: 0.01 ثانية! ⚡`,
  },

  realWorldAnalogy: {
    en: `**Think of a phone book (remember those? 📞):**

📖 **Without index (unsorted):**
Names randomly placed. To find "Yehia Khalaf", read every name from start to finish. Nightmare!

📚 **With index (sorted by name):**
Names are alphabetical. Jump to "K" section, then "Kh", then "Khalaf". Found in seconds!

**Types of Indexes:**
- **Clustered**: The phone book itself (sorted by name) — only ONE!
- **Non-Clustered**: A separate index card with pointers — multiple allowed`,
    ar: `**فكر في دليل الهاتف (تتذكره؟ 📞):**

📖 **بدون فهرس (غير مرتب):**
الأسماء موضوعة عشوائيًا. لإيجاد "يحيي خلف"، اقرأ كل اسم من البداية للنهاية. كابوس!

📚 **مع فهرس (مرتب حسب الاسم):**
الأسماء أبجدية. اقفز لقسم "خ"، ثم "خل"، ثم "خلف". وُجد في ثواني!

**أنواع الفهارس:**
- **Clustered**: دليل الهاتف نفسه (مرتب حسب الاسم) — واحد فقط!
- **Non-Clustered**: بطاقة فهرس منفصلة مع مؤشرات — متعددة مسموحة`,
  },

  concept: {
    en: `**Clustered vs Non-Clustered**

| Feature | Clustered | Non-Clustered |
|---------|-----------|---------------|
| Count per table | ONE only | Multiple (999 max) |
| Data storage | Sorts actual data | Separate structure |
| Speed | Fastest for range | Fast for lookups |
| Size | No extra space | Uses additional space |
| Created by | PRIMARY KEY | CREATE INDEX |

**When to Create Indexes:**
✅ Columns in WHERE clauses
✅ Columns in JOIN conditions
✅ Columns in ORDER BY
✅ Foreign key columns
❌ Small tables (< 1000 rows)
❌ Heavily updated columns
❌ Columns with few unique values`,
    ar: `**Clustered مقابل Non-Clustered**

| الميزة | Clustered | Non-Clustered |
|--------|-----------|---------------|
| العدد لكل جدول | واحد فقط | متعدد (999 كحد أقصى) |
| تخزين البيانات | يرتب البيانات الفعلية | هيكل منفصل |
| السرعة | الأسرع للنطاقات | سريع للبحث |
| الحجم | لا مساحة إضافية | يستخدم مساحة إضافية |
| أُنشئ بواسطة | PRIMARY KEY | CREATE INDEX |

**متى تنشئ فهارس:**
✅ الأعمدة في جمل WHERE
✅ الأعمدة في شروط JOIN
✅ الأعمدة في ORDER BY
✅ أعمدة المفاتيح الخارجية
❌ الجداول الصغيرة (< 1000 صف)
❌ الأعمدة المُحدثة كثيرًا
❌ الأعمدة بقيم فريدة قليلة`,
  },

  visualData: {
    tables: [
      {
        name: 'Index Types Comparison',
        columns: ['Type', 'Description', 'Use Case'],
        rows: [
          ['Clustered', 'Sorts physical data', 'Primary key, range queries'],
          ['Non-Clustered', 'Separate lookup table', 'Search columns, foreign keys'],
          ['Unique', 'No duplicates allowed', 'Unique constraints'],
          ['Composite', 'Multiple columns', 'Multi-column searches'],
        ],
      },
    ],
  },

  syntax: {
    template: `-- Create non-clustered index
CREATE INDEX IX_TableName_ColumnName
ON TableName (ColumnName);

-- Create unique index
CREATE UNIQUE INDEX IX_TableName_Email
ON TableName (Email);

-- Create composite index
CREATE INDEX IX_TableName_Multi
ON TableName (Column1, Column2);

-- Drop an index
DROP INDEX IX_TableName_ColumnName ON TableName;`,
    parts: [
      {
        code: 'CREATE INDEX',
        explanation: { en: 'Creates a new non-clustered index', ar: 'ينشئ فهرس non-clustered جديد' },
      },
      {
        code: 'IX_TableName_Column',
        explanation: { en: 'Index naming convention (IX prefix)', ar: 'اتفاقية تسمية الفهرس (بادئة IX)' },
      },
      {
        code: 'ON TableName (Column)',
        explanation: { en: 'Specifies table and column to index', ar: 'يحدد الجدول والعمود للفهرسة' },
      },
      {
        code: 'UNIQUE',
        explanation: { en: 'Ensures all indexed values are unique', ar: 'يضمن أن كل القيم المفهرسة فريدة' },
      },
    ],
  },

  examples: [
    {
      title: { en: 'Create a Simple Index', ar: 'إنشاء فهرس بسيط' },
      description: { en: 'Index on a frequently searched column', ar: 'فهرس على عمود يُبحث فيه كثيرًا' },
      code: `-- Index on LastName for faster searches
CREATE INDEX IX_Students_LastName
ON Students (LastName);

-- Now this query uses the index:
SELECT * FROM Students WHERE LastName = 'Khalaf';`,
    },
    {
      title: { en: 'Composite Index', ar: 'فهرس مركب' },
      description: { en: 'Index on multiple columns', ar: 'فهرس على عدة أعمدة' },
      code: `-- Index for searching by city AND grade
CREATE INDEX IX_Students_City_Grade
ON Students (City, Grade);

-- Helps queries like:
SELECT * FROM Students 
WHERE City = 'Cairo' AND Grade = 'A';`,
    },
    {
      title: { en: 'View Existing Indexes', ar: 'عرض الفهارس الموجودة' },
      description: { en: 'Check what indexes exist on a table', ar: 'تحقق من الفهارس الموجودة على جدول' },
      code: `-- See all indexes on a table
EXEC sp_helpindex 'Students';

-- More detailed view
SELECT * FROM sys.indexes
WHERE object_id = OBJECT_ID('Students');`,
    },
  ],

  commonMistakes: [
    {
      mistake: { en: 'Creating too many indexes', ar: 'إنشاء فهارس كثيرة جدًا' },
      wrong: `-- Index on EVERY column
CREATE INDEX IX_Col1 ON Table1 (Col1);
CREATE INDEX IX_Col2 ON Table1 (Col2);
CREATE INDEX IX_Col3 ON Table1 (Col3);
-- ... 50 more indexes`,
      correct: `-- Index only on frequently queried columns
CREATE INDEX IX_Table1_SearchColumns
ON Table1 (Col1, Col2);  -- Used in WHERE often`,
      explanation: {
        en: 'Each index slows down INSERT/UPDATE/DELETE. Only index columns you actually search by.',
        ar: 'كل فهرس يبطئ INSERT/UPDATE/DELETE. فهرس فقط الأعمدة التي تبحث بها فعلًا.',
      },
    },
  ],

  tips: {
    en: [
      '🔑 PRIMARY KEY automatically creates a clustered index',
      '📊 Use IX_ prefix for index naming',
      '⚡ Index columns used in WHERE, JOIN, ORDER BY',
      '❌ Don\'t over-index — each index slows writes',
      '🔍 Check execution plans to see if indexes are used',
    ],
    ar: [
      '🔑 PRIMARY KEY ينشئ تلقائيًا فهرس clustered',
      '📊 استخدم بادئة IX_ لتسمية الفهارس',
      '⚡ فهرس الأعمدة المستخدمة في WHERE، JOIN، ORDER BY',
      '❌ لا تفرط في الفهرسة — كل فهرس يبطئ الكتابة',
      '🔍 تحقق من خطط التنفيذ لترى إذا كانت الفهارس تُستخدم',
    ],
  },

  practice: [
    {
      id: 'idx-p1',
      difficulty: 'easy',
      question: { en: 'Create an index called IX_Students_Email on the Email column', ar: 'أنشئ فهرس اسمه IX_Students_Email على عمود Email' },
      hint: { en: 'Use CREATE INDEX ... ON Students (Email)', ar: 'استخدم CREATE INDEX ... ON Students (Email)' },
      starterCode: '-- Create index on Email\n',
      solution: 'CREATE INDEX IX_Students_Email ON Students (Email);',
      expectedKeywords: ['CREATE', 'INDEX', 'IX_Students_Email', 'ON', 'Students', 'Email'],
    },
  ],

  quiz: [
    {
      id: 'idx-q1',
      question: { en: 'How many clustered indexes can a table have?', ar: 'كم فهرس clustered يمكن أن يكون للجدول؟' },
      options: { en: ['0', '1', 'Unlimited', '999'], ar: ['0', '1', 'غير محدود', '999'] },
      correctIndex: 1,
      explanation: { en: 'A table can have only ONE clustered index because it determines the physical order of data.', ar: 'الجدول يمكن أن يكون له فهرس clustered واحد فقط لأنه يحدد الترتيب الفعلي للبيانات.' },
    },
  ],

  summary: {
    en: [
      '🚀 **Indexes** make queries much faster',
      '🔑 **Clustered** sorts actual data — ONE per table',
      '📋 **Non-Clustered** is a separate lookup — multiple allowed',
      '✅ Index columns in WHERE, JOIN, ORDER BY',
      '❌ Don\'t over-index — slows down writes',
      '📊 Use **INCLUDE** for covering indexes',
    ],
    ar: [
      '🚀 **الفهارس** تجعل الاستعلامات أسرع بكثير',
      '🔑 **Clustered** يرتب البيانات الفعلية — واحد لكل جدول',
      '📋 **Non-Clustered** هو بحث منفصل — متعدد مسموح',
      '✅ فهرس الأعمدة في WHERE، JOIN، ORDER BY',
      '❌ لا تفرط في الفهرسة — يبطئ الكتابة',
      '📊 استخدم **INCLUDE** للفهارس التغطية',
    ],
  },

  interviewQuestions: [
    {
      question: { en: 'What is the difference between Clustered and Non-Clustered Index?', ar: 'ما الفرق بين فهرس Clustered و Non-Clustered؟' },
      answer: {
        en: 'A Clustered Index sorts and stores the actual table data physically — only ONE per table (like a phone book sorted by name). A Non-Clustered Index is a separate structure with pointers to the data — multiple per table (like an index card system). Clustered is faster for range queries, Non-Clustered for single value lookups.',
        ar: 'فهرس Clustered يرتب ويخزن بيانات الجدول الفعلية فيزيائيًا — واحد فقط لكل جدول (مثل دليل هاتف مرتب حسب الاسم). فهرس Non-Clustered هو هيكل منفصل مع مؤشرات للبيانات — متعدد لكل جدول (مثل نظام بطاقات الفهرس). Clustered أسرع لاستعلامات النطاق، Non-Clustered للبحث عن قيمة واحدة.',
      },
    },
  ],
};
