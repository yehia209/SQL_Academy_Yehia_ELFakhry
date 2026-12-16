/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Database Design track (Unit 8)
 * Relational algebra, in the notation of the course book
 * (ch4 "Data Retrieval in the Relational Model").
 * Checked against Elmasri & Navathe 6e ch4 for the relational model itself.
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { LevelGroup } from './enhancedLessons';
import type { TableData } from '../sqllabs/challenges';


const gradesRel2: TableData = {
  name: 'GRADES',
  columns: ['stno', 'cno', 'sem', 'year', 'grade'],
  rows: [
    ['1011', 'cs110', 'Fall', '2001', 40],
    ['2415', 'cs110', 'Fall', '2001', 80],
    ['2661', 'cs110', 'Fall', '2001', 95],
    ['2890', 'cs240', 'Spring', '2002', 100],
    ['3442', 'cs240', 'Spring', '2002', 75],
    ['1011', 'cs210', 'Fall', '2002', 60],
  ],
};

const studentsRel2: TableData = {
  name: 'STUDENTS',
  columns: ['stno', 'name', 'city'],
  rows: [
    ['1011', 'Edwards P. David', 'Newton'],
    ['2415', 'Grogan A. Mary', 'Malden'],
    ['2661', 'Mixon Leatha', 'Boston'],
    ['2890', 'McLane Sandy', 'Cambridge'],
    ['3442', 'Novak Roland', 'Nashua'],
  ],
};

export const dbDesignLevels3: LevelGroup[] = [
  {
    level: 'relational-algebra',
    title: { en: 'Unit 8 — Relational Algebra', ar: 'الوحدة 8 — الجبر العلاقي' },
    description: {
      en: 'The operations the book uses to build new tables from old ones, and their SQL equivalents.',
      ar: 'العمليات التي يستخدمها الكتاب لبناء جداول جديدة من القائمة، ومقابلها في SQL.',
    },
    icon: 'code',
    color: 'from-emerald-500 to-teal-600',
    lessons: [
      {
        id: 'dbd-ra-sets',
        sourceSlides: 'Course book ch4 §4.1–§4.1.2 (Definitions 4.1.1, 4.1.3, 4.1.5, Example 4.1.4)',
        icon: 'layers',
        duration: '11 min',
        xp: 55,
        level: 'intermediate',
        title: { en: 'Relational Algebra and the Set Operations', ar: 'الجبر العلاقي وعمليات المجموعات' },
        description: {
          en: 'Renaming, compatibility, and union, intersection and difference in the book\'s notation.',
          ar: 'إعادة التسمية والتوافق والاتحاد والتقاطع والفرق بصيغة الكتاب.',
        },
        introduction: {
          en: 'Relational algebra is the collection of methods for building new tables from existing ones. The book stresses why it matters: because the answer to a query is again a table, any system that claims to be relational must provide at least the power of these operations.',
          ar: 'الجبر العلاقي هو مجموعة الطرق لبناء جداول جديدة من جداول قائمة. ويؤكد الكتاب سبب أهميته: لأن جواب أي استعلام جدول أيضًا، فأي نظام يدّعي أنه علاقي يجب أن يوفر على الأقل قوة هذه العمليات.',
        },
        whyWeNeed: {
          en: 'A table is a set of tuples, so the set operations apply — but only between tables that are compatible: the book defines two tables as compatible when they have the same headings.',
          ar: 'الجدول مجموعة صفوف، لذا تنطبق عمليات المجموعات — لكن فقط بين جداول متوافقة: يعرّف الكتاب الجدولين بأنهما متوافقان عندما يكون لهما نفس العنوان.',
        },
        realWorldAnalogy: {
          en: 'STUDENTS and INSTRUCTORS are incompatible in the book: their headings are stno name addr city state zip and empno name rank roomno telno, so you cannot union them until you rename and project them onto matching headings.',
          ar: 'STUDENTS و INSTRUCTORS غير متوافقين في الكتاب: عنواناهما stno name addr city state zip و empno name rank roomno telno، فلا يمكن اتحادهما قبل إعادة التسمية والإسقاط إلى عنوانين متطابقين.',
        },
        concept: {
          en: 'Renaming (Definition 4.1.1) produces a table with a new name and possibly new attribute names of the same domains and identical content; when the attribute names are unchanged the copy is an alias. Union, intersection and difference are defined only on compatible tables: R ∪ S, R ∩ S, R − S. The book shows them with Venn diagrams and notes that R − S and S − R are different tables.',
          ar: 'إعادة التسمية (التعريف 4.1.1) تنتج جدولًا باسم جديد وربما أسماء أعمدة جديدة بنفس النطاقات ونفس المحتوى؛ وإذا لم تتغير الأسماء فالنسخة تُسمى alias. والاتحاد والتقاطع والفرق تُعرّف فقط على الجداول المتوافقة: R ∪ S و R ∩ S و R − S. ويعرضها الكتاب بمخططات فِن، وينبّه أن R − S و S − R جدولان مختلفان.',
        },
        syntax: {
          template: 'T′(B1…Bn) := T(A1…An)      R ∪ S      R ∩ S      R − S',
          parts: [
            { code: 'T′ := T', explanation: { en: 'Renaming: same content, new name; alias when the attributes keep their names.', ar: 'إعادة التسمية: نفس المحتوى باسم جديد؛ وalias إذا بقيت أسماء الأعمدة.' } },
            { code: 'R ∪ S', explanation: { en: 'Tuples in R or in S; needs compatible headings.', ar: 'الصفوف في R أو في S؛ ويشترط توافق العنوانين.' } },
            { code: 'R − S', explanation: { en: 'Tuples in R that are not in S. Order matters: S − R is a different table.', ar: 'صفوف R غير الموجودة في S. والترتيب مهم: S − R جدول مختلف.' } },
          ],
        },
        examples: [
          {
            title: { en: 'Union of two compatible tables in SQL', ar: 'اتحاد جدولين متوافقين في SQL' },
            description: {
              en: 'SQL keeps the book\'s requirement: the two SELECTs must return the same number and type of columns, which is compatibility in practice.',
              ar: 'SQL يحتفظ بشرط الكتاب: يجب أن يعيد الاستعلامان نفس عدد الأعمدة وأنواعها، وهذا هو التوافق عمليًا.',
            },
            code: `SELECT stno, name FROM STUDENTS
UNION
SELECT stno, name FROM STUDENTS WHERE city = 'Boston';`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Unioning tables with different headings.', ar: 'اتحاد جدولين بعنوانين مختلفين.' },
            wrong: 'STUDENTS ∪ INSTRUCTORS',
            correct: 'Project both onto the same heading first, then union',
            explanation: {
              en: 'Definition 4.1.3 requires the same headings; the book uses STUDENTS vs INSTRUCTORS as its counter-example.',
              ar: 'التعريف 4.1.3 يشترط نفس العنوانين؛ ويستخدم الكتاب STUDENTS و INSTRUCTORS كمثال مضاد.',
            },
          },
        ],
        tips: {
          en: ['Check compatibility before every set operation: same headings, same domains.'],
          ar: ['تحقق من التوافق قبل كل عملية مجموعات: نفس العنوان ونفس النطاقات.'],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'medium',
            question: {
              en: 'Selection and union combined: return the students who live in Boston or in Nashua, one row per student.',
              ar: 'اختيار واتحاد معًا: أرجع الطلاب الذين يسكنون Boston أو Nashua، صفًا لكل طالب.',
            },
            hint: { en: 'Two SELECTs with OR, or UNION of two selections.', ar: 'استعلامان بـ OR أو UNION بين اختيارين.' },
            starterCode: "SELECT stno, name FROM STUDENTS WHERE city = 'Boston' OR city = 'Nashua';",
            solution: "SELECT stno, name FROM STUDENTS WHERE city = 'Boston' OR city = 'Nashua';",
            expectedKeywords: ['WHERE'],
            tables: [studentsRel2],
            expectedResult: { name: 'result', columns: ['stno', 'name'], rows: [['2661', 'Mixon Leatha'], ['3442', 'Novak Roland']] },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'When are two tables compatible in the book\'s sense?', ar: 'متى يكون الجدولان متوافقين بمفهوم الكتاب؟' },
            options: {
              en: ['When they have the same number of rows', 'When they have the same headings', 'When they share a primary key', 'When they belong to the same owner'],
              ar: ['عندما يكون لهما نفس عدد الصفوف', 'عندما يكون لهما نفس العنوان', 'عندما يشتركان في مفتاح أساسي', 'عندما يكون لهما نفس المالك'],
            },
            correctIndex: 1,
            explanation: { en: 'Definition 4.1.3 defines compatibility as identical headings.', ar: 'التعريف 4.1.3 يعرّف التوافق بتطابق العنوانين.' },
          },
        ],
        summary: {
          en: [
            'Relational algebra is the minimum retrieval power a relational system must have.',
            'Renaming creates a copy with a new name; an alias when attributes keep their names.',
            'Union, intersection and difference need compatible tables.',
            'R − S and S − R are different results.',
          ],
          ar: [
            'الجبر العلاقي هو الحد الأدنى من قدرة الاسترجاع التي يجب أن يوفرها أي نظام علاقي.',
            'إعادة التسمية تنشئ نسخة باسم جديد، وalias إذا بقيت أسماء الأعمدة.',
            'الاتحاد والتقاطع والفرق تحتاج جداول متوافقة.',
            'R − S و S − R نتيجتان مختلفتان.',
          ],
        },
        interviewQuestions: [],
      },

      {
        id: 'dbd-ra-select-project',
        sourceSlides: 'Course book ch4 §4.1.3–§4.1.4 (Definitions 4.1.7, 4.1.9–4.1.13) and §3.2.1 (projection)',
        icon: 'filter',
        duration: '12 min',
        xp: 60,
        level: 'intermediate',
        title: { en: 'Selection and Projection', ar: 'الاختيار والإسقاط' },
        description: {
          en: 'Horizontal slices with (T where C) and vertical slices with T[L], and the product that combines them.',
          ar: 'الشرائح الأفقية بـ (T where C) والرأسية بـ T[L]، والضرب الذي يجمعهما.',
        },
        introduction: {
          en: 'Selection takes tuples that satisfy a condition; the book writes it (T where C) and says it extracts a horizontal slice of the table. Projection keeps chosen attributes and extracts a vertical slice.',
          ar: 'الاختيار يأخذ الصفوف التي تحقق شرطًا؛ ويكتبه الكتاب (T where C) ويقول إنه يستخرج شريحة أفقية من الجدول. والإسقاط يحتفظ بأعمدة مختارة ويستخرج شريحة رأسية.',
        },
        whyWeNeed: {
          en: 'The honor-roll example needs both: first select the GRADES tuples with grade above 90, then join with STUDENTS to get names, because GRADES only stores student numbers.',
          ar: 'مثال لوحة الشرف يحتاج الاثنين: أولًا اختيار صفوف GRADES التي درجتها أعلى من 90، ثم الوصل مع STUDENTS للحصول على الأسماء، لأن GRADES تخزن أرقام الطلاب فقط.',
        },
        realWorldAnalogy: {
          en: 'An atomic condition compares an attribute with a value, or with another attribute, using the operators the book adds to its alphabet; conditions combine recursively with and, or and not.',
          ar: 'الشرط الذري يقارن عمودًا بقيمة أو بعمود آخر باستخدام المعاملات التي يضيفها الكتاب إلى أبجديته؛ وتُركّب الشروط تعريفيًا بـ and و or و not.',
        },
        concept: {
          en: 'Definition 4.1.13: the C-selection of T, written (T where C), has the same heading as T and contains exactly the tuples that satisfy C. Definition 4.1.7: the product of two tables combines every tuple of one with every tuple of the other. Selection filters rows, projection removes columns, and the two together are what a WHERE clause with a column list does in SQL.',
          ar: 'التعريف 4.1.13: اختيار C من T، ويكتب (T where C)، له نفس عنوان T ويحتوي فقط الصفوف التي تحقق C. والتعريف 4.1.7: ضرب جدولين يجمع كل صف من الأول مع كل صف من الثاني. فالاختيار يرشّح الصفوف والإسقاط يحذف الأعمدة، ومعهما يفعل شرط WHERE مع قائمة أعمدة في SQL الشيء نفسه.',
        },
        syntax: {
          template: '(T where C)          — selection      T[L]   — projection      T × S   — product',
          parts: [
            { code: 'C', explanation: { en: 'A condition built from atomic comparisons.', ar: 'شرط مبني من مقارنات ذرية.' } },
            { code: '(T where C)', explanation: { en: 'Same heading as T, only the tuples that satisfy C.', ar: 'نفس عنوان T، والصفوف التي تحقق C فقط.' } },
            { code: 'T[L]', explanation: { en: 'Only the attributes L, duplicates collapsed.', ar: 'الأعمدة L فقط، مع دمج التكرار.' } },
          ],
        },
        examples: [
          {
            title: { en: 'The book\'s selection, then its SQL', ar: 'اختيار الكتاب ثم مقابله في SQL' },
            description: {
              en: 'The honor-roll selection keeps the GRADES tuples above the threshold; the SQL equivalent is the same condition in a WHERE clause.',
              ar: 'اختيار لوحة الشرف يحتفظ بصفوف GRADES فوق الحد؛ ومقابله في SQL هو الشرط نفسه في WHERE.',
            },
            code: `(GRADES where grade > 90)

SELECT * FROM GRADES WHERE grade > 90;`,
          },
          {
            title: { en: 'Projection after selection', ar: 'الإسقاط بعد الاختيار' },
            description: {
              en: 'The book chains the operations: first the selection produces an intermediate table, then the projection keeps the columns you want.',
              ar: 'الكتاب يربط العمليات: الاختيار ينتج جدولًا وسيطًا، ثم الإسقاط يحتفظ بالأعمدة المطلوبة.',
            },
            code: `((GRADES where grade > 90))[stno]

SELECT DISTINCT stno FROM GRADES WHERE grade > 90;`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Using selection where projection is meant.', ar: 'استخدام الاختيار مكان الإسقاط.' },
            wrong: '(GRADES where stno) to keep only the stno column',
            correct: 'GRADES[stno]',
            explanation: {
              en: 'Selection chooses rows by a condition; projection chooses columns.',
              ar: 'الاختيار يختار الصفوف بشرط، والإسقاط يختار الأعمدة.',
            },
          },
        ],
        tips: {
          en: ['Horizontal slice = selection = WHERE. Vertical slice = projection = the column list after SELECT.'],
          ar: ['الشريحة الأفقية = اختيار = WHERE. والشريحة الرأسية = إسقاط = قائمة الأعمدة بعد SELECT.'],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'easy',
            question: {
              en: 'Write the honor-roll selection in SQL: the GRADES rows with a grade above 90.',
              ar: 'اكتب اختيار لوحة الشرف في SQL: صفوف GRADES التي درجتها أعلى من 90.',
            },
            hint: { en: 'A single WHERE condition.', ar: 'شرط WHERE واحد.' },
            starterCode: 'SELECT * FROM GRADES WHERE grade > 90;',
            solution: 'SELECT * FROM GRADES WHERE grade > 90;',
            expectedKeywords: ['WHERE'],
            tables: [gradesRel2],
            expectedResult: { name: 'result', columns: ['stno', 'cno', 'sem', 'year', 'grade'], rows: [['2661', 'cs110', 'Fall', '2001', 95], ['2890', 'cs240', 'Spring', '2002', 100]] },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'Which operation extracts a vertical slice of a table?', ar: 'أي عملية تستخرج شريحة رأسية من الجدول؟' },
            options: {
              en: ['Selection', 'Projection', 'Product', 'Union'],
              ar: ['الاختيار', 'الإسقاط', 'الضرب', 'الاتحاد'],
            },
            correctIndex: 1,
            explanation: { en: 'The book: selection extracts horizontal slices, projection vertical ones.', ar: 'الكتاب: الاختيار يستخرج شرائح أفقية والإسقاط شرائح رأسية.' },
          },
        ],
        summary: {
          en: [
            '(T where C) keeps the rows that satisfy C.',
            'T[L] keeps the attributes L and collapses duplicates.',
            'T × S pairs every tuple of T with every tuple of S.',
            'WHERE is selection, the column list is projection.',
          ],
          ar: [
            '(T where C) يحتفظ بالصفوف التي تحقق C.',
            'T[L] يحتفظ بالأعمدة L ويدمج التكرار.',
            'T × S يقرن كل صف في T بكل صف في S.',
            'WHERE هو الاختيار، وقائمة الأعمدة هي الإسقاط.',
          ],
        },
        interviewQuestions: [],
      },

      {
        id: 'dbd-ra-join',
        sourceSlides: 'Course book ch4 §4.1.5–§4.1.6 (Definitions 4.1.19, 4.1.21, Examples 4.1.20)',
        icon: 'code',
        duration: '12 min',
        xp: 60,
        level: 'advanced',
        title: { en: 'The Join Operation', ar: 'عملية الوصل' },
        description: {
          en: 'Joinable tuples, the natural join on the common attributes, and why joins are how a query crosses tables.',
          ar: 'الصفوف القابلة للوصل، والوصل الطبيعي على الأعمدة المشتركة، ولماذا الوصل هو وسيلة الاستعلام عبر الجداول.',
        },
        introduction: {
          en: 'The join operation answers queries that combine data living in several tables. The book first defines when two tuples are joinable, then builds the join of the two tables from those tuples.',
          ar: 'عملية الوصل تجيب عن استعلامات تجمع بيانات في عدة جداول. يعرّف الكتاب أولًا متى يكون الصفان قابلين للوصل، ثم يبني وصل الجدولين من هذه الصفوف.',
        },
        whyWeNeed: {
          en: 'The honor roll needs names, and GRADES holds only stno. Without a join you would have to look every number up by hand.',
          ar: 'لوحة الشرف تحتاج الأسماء، و GRADES تحوي stno فقط. بدون وصل ستضطر للبحث عن كل رقم يدويًا.',
        },
        realWorldAnalogy: {
          en: 'Two tuples are joinable when they agree on every attribute the two tables have in common; their join is the tuple that combines their attributes.',
          ar: 'الصفان قابلان للوصل عندما يتفقان في كل عمود مشترك بين الجدولين؛ ووصلهما هو الصف الذي يجمع أعمدتهما.',
        },
        concept: {
          en: 'Definition 4.1.19 defines joinable tuples and their join; Definition 4.1.21 defines the join of two tables as the table of all joins of joinable tuples. Because the common attributes appear once in the result, the natural join is the operation behind SQL\'s JOIN ... ON, and the product T × S is what a join degenerates to when nothing is common.',
          ar: 'التعريف 4.1.19 يعرّف الصفوف القابلة للوصل ووصلها؛ والتعريف 4.1.21 يعرّف وصل الجدولين كجدول كل أوصال الصفوف القابلة للوصل. ولأن الأعمدة المشتركة تظهر مرة واحدة في النتيجة، فالوصل الطبيعي هو العملية وراء JOIN ... ON في SQL، والضرب T × S هو ما يصير إليه الوصل عند عدم وجود أعمدة مشتركة.',
        },
        syntax: {
          template: 'T1 ⋈ T2   — join on the common attributes      T1 × T2   — product (nothing in common)',
          parts: [
            { code: 'joinable', explanation: { en: 'The two tuples agree on every common attribute.', ar: 'الصفان يتفقان في كل عمود مشترك.' } },
            { code: 'join of tables', explanation: { en: 'All joins of joinable tuples, common attributes kept once.', ar: 'كل أوصال الصفوف القابلة للوصل، والأعمدة المشتركة مرة واحدة.' } },
            { code: 'SQL', explanation: { en: 'JOIN ... ON states the common attribute; USING(col) states it by name.', ar: 'JOIN ... ON يحدد العمود المشترك، و USING(col) يذكره بالاسم.' } },
          ],
        },
        examples: [
          {
            title: { en: 'Honor roll: selection, then join', ar: 'لوحة الشرف: اختيار ثم وصل' },
            description: {
              en: 'The book builds the honor roll by selecting the high grades and joining the result with STUDENTS on stno.',
              ar: 'الكتاب يبني لوحة الشرف باختيار الدرجات العالية ثم وصل النتيجة مع STUDENTS على stno.',
            },
            code: `((GRADES where grade > 90) ⋈ STUDENTS)[name, cno, grade]

SELECT s.name, g.cno, g.grade
FROM GRADES g JOIN STUDENTS s ON s.stno = g.stno
WHERE g.grade > 90;`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Joining on a column that is not the same attribute.', ar: 'الوصل على عمود لا يمثل نفس العمود.' },
            wrong: 'JOIN STUDENTS s ON s.name = g.stno',
            correct: 'JOIN STUDENTS s ON s.stno = g.stno',
            explanation: {
              en: 'A join needs matching attributes; joining name to stno compares values from different domains.',
              ar: 'الوصل يحتاج أعمدة متقابلة؛ ووصل الاسم برقم الطالب يقارن قيمًا من نطاقين مختلفين.',
            },
          },
          {
            mistake: { en: 'Forgetting that a join without a condition is a product.', ar: 'نسيان أن الوصل بلا شرط هو ضرب.' },
            wrong: 'FROM GRADES, STUDENTS  -- pairs every grade with every student',
            correct: 'FROM GRADES g JOIN STUDENTS s ON s.stno = g.stno',
            explanation: {
              en: 'The book defines the product separately; a missing join condition gives you the product, not the join.',
              ar: 'الكتاب يعرّف الضرب منفصلًا؛ وغياب شرط الوصل يعطيك الضرب لا الوصل.',
            },
          },
        ],
        tips: {
          en: [
            'Name the common attribute in the ON clause and check both sides share its domain.',
            'Join before you project: you need the key column to join, even if you drop it afterwards.',
          ],
          ar: [
            'اذكر العمود المشترك في ON وتأكد أن الجانبين بنفس النطاق.',
            'اوصل قبل الإسقاط: تحتاج عمود المفتاح للوصل حتى لو حذفته بعد ذلك.',
          ],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'hard',
            question: {
              en: 'The honor roll: names of students whose grade is above 90, with the course number and the grade.',
              ar: 'لوحة الشرف: أسماء الطلاب الذين درجتهم أعلى من 90 مع رقم المقرر والدرجة.',
            },
            hint: { en: 'Join GRADES to STUDENTS on stno, then filter.', ar: 'اوصل GRADES بـ STUDENTS على stno ثم رشّح.' },
            starterCode: "SELECT s.name, g.cno, g.grade FROM GRADES g JOIN STUDENTS s ON s.stno = g.stno WHERE g.grade > 90;",
            solution: "SELECT s.name, g.cno, g.grade FROM GRADES g JOIN STUDENTS s ON s.stno = g.stno WHERE g.grade > 90;",
            expectedKeywords: ['JOIN', 'WHERE'],
            tables: [gradesRel2, studentsRel2],
            expectedResult: { name: 'result', columns: ['name', 'cno', 'grade'], rows: [['Mixon Leatha', 'cs110', 95], ['McLane Sandy', 'cs240', 100]] },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'When are two tuples joinable in the book\'s definition?', ar: 'متى يكون الصفان قابلين للوصل بتعريف الكتاب؟' },
            options: {
              en: ['When they have the same number of attributes', 'When they agree on every attribute the two tables have in common', 'When they share a primary key', 'When one of them is null'],
              ar: ['عندما يكون لهما نفس عدد الأعمدة', 'عندما يتفقان في كل عمود مشترك بين الجدولين', 'عندما يشتركان في مفتاح أساسي', 'عندما يكون أحدهما فارغًا'],
            },
            correctIndex: 1,
            explanation: { en: 'Definition 4.1.19 requires agreement on the common attributes.', ar: 'التعريف 4.1.19 يشترط الاتفاق في الأعمدة المشتركة.' },
          },
        ],
        summary: {
          en: [
            'Joinable tuples agree on every common attribute.',
            'The join of two tables is the table of all joins of joinable tuples.',
            'Common attributes appear once in the result.',
            'A join without a condition degenerates to the product.',
          ],
          ar: [
            'الصفوف القابلة للوصل تتفق في كل عمود مشترك.',
            'وصل الجدولين جدول كل أوصال الصفوف القابلة للوصل.',
            'الأعمدة المشتركة تظهر مرة واحدة في النتيجة.',
            'الوصل بلا شرط يصير ضربًا.',
          ],
        },
        interviewQuestions: [],
      },
    ],
  },
];

export const totalDbDesign3Lessons = dbDesignLevels3.reduce((n, l) => n + l.lessons.length, 0);
