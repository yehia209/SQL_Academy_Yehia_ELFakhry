/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Database Design track (continued)
 * Unit 6: constraints in the E/R model (course book ch2 §2.4–§2.6)
 * Unit 7: the relational model and design (course book ch3)
 * Unit 8: relational algebra (course book ch4)
 * Checked against Elmasri & Navathe 6e ch3 (ER) and ch4 (relational constraints).
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { LevelGroup } from './enhancedLessons';
import type { TableData } from '../sqllabs/challenges';

// Figure 3.1 of the course book: the college database after the E/R design was
// translated into tables. Only a few rows of each are kept for the exercises.
const studentsRel: TableData = {
  name: 'STUDENTS',
  columns: ['stno', 'name', 'addr', 'city', 'state', 'zip'],
  rows: [
    ['1011', 'Edwards P. David', '10 Red Rd.', 'Newton', 'MA', '02159'],
    ['2415', 'Grogan A. Mary', '8 Walnut St.', 'Malden', 'MA', '02148'],
    ['2661', 'Mixon Leatha', '12 Pine St.', 'Boston', 'MA', '02146'],
    ['2890', 'McLane Sandy', '5 Oak Rd.', 'Cambridge', 'MA', '02122'],
    ['3442', 'Novak Roland', '3 Elm St.', 'Nashua', 'NH', '03060'],
  ],
};

const gradesRel: TableData = {
  name: 'GRADES',
  columns: ['stno', 'empno', 'cno', 'sem', 'year', 'grade'],
  rows: [
    ['1011', '019', 'cs110', 'Fall', '2001', 40],
    ['2415', '019', 'cs110', 'Fall', '2001', 80],
    ['2661', '019', 'cs110', 'Fall', '2001', 95],
    ['2890', '019', 'cs110', 'Fall', '2001', 100],
    ['3442', '019', 'cs110', 'Spring', '2002', 75],
  ],
};

const advisingRel: TableData = {
  name: 'ADVISING',
  columns: ['stno', 'empno'],
  rows: [
    ['1011', '019'],
    ['2415', '019'],
    ['2661', '020'],
    ['2890', '020'],
    ['3442', '021'],
  ],
};

export const dbDesignLevels2: LevelGroup[] = [
  // ══════════════════════════════════════════════════════════════
  {
    level: 'er-constraints',
    title: { en: 'Unit 6 — Constraints and Abstraction in the E/R Model', ar: 'الوحدة 6 — القيود والتجريد في نموذج الكيان والعلاقة' },
    description: {
      en: 'How many relationships an entity may take part in, what a weak entity is, and how is-a captures subsets.',
      ar: 'كم علاقة يمكن أن يشارك فيها الكيان، وما الكيان الضعيف، وكيف يعبّر is-a عن المجموعات الجزئية.',
    },
    icon: 'filter',
    color: 'from-violet-500 to-indigo-600',
    lessons: [
      {
        id: 'dbd-er-participation',
        sourceSlides: 'Course book ch2 §2.4 (Definitions, Example 2.4.1–2.4.4, Figures 2.7–2.9)',
        icon: 'filter',
        duration: '11 min',
        xp: 55,
        level: 'intermediate',
        title: { en: 'Participation Constraints and Cardinality', ar: 'قيود المشاركة ونسب التعدد' },
        description: {
          en: 'The (E, u, v, R) notation, the u:v label on an edge, and how it defines one-to-one, one-to-many and many-to-many.',
          ar: 'صيغة (E, u, v, R)، والعلامة u:v على الضلع، وكيف تحدد واحد-لواحد وواحد-لمتعدد ومتعدد-لمتعدد.',
        },
        introduction: {
          en: 'The E/R model lets you constrain how many relationships an entity may take part in. The course writes the constraint as a triple inside the relationship: the database satisfies the participation constraint (Ej, u, v, R) if every entity of Ej takes part in at least u and at most v relationships of R.',
          ar: 'نموذج E/R يسمح بتقييد عدد العلاقات التي يشارك فيها الكيان. المادة تكتب القيد داخل العلاقة: قاعدة البيانات تحقق قيد المشاركة (Ej, u, v, R) إذا شارك كل كيان في Ej في u علاقة على الأقل و v على الأكثر من العلاقة R.',
        },
        whyWeNeed: {
          en: 'The college requires every student to complete at least one course and no more than 45, so the book writes (STUDENTS, 1, 45, GRADES). If every student must have an advisor and an instructor may not advise more than seven students, the constraints are (STUDENTS, 1, 1, ADVISING) and (INSTRUCTORS, 0, 7, ADVISING).',
          ar: 'الكلية تشترط أن يكمل كل طالب مقررًا واحدًا على الأقل و45 على الأكثر، فيكتب الكتاب (STUDENTS, 1, 45, GRADES). وإذا وجب لكل طالب مرشد ولا يجوز للمدرّس إرشاد أكثر من سبعة طلاب، فالقيدان هما (STUDENTS, 1, 1, ADVISING) و (INSTRUCTORS, 0, 7, ADVISING).',
        },
        realWorldAnalogy: {
          en: 'The town library allows a reader at most 20 books on loan and a book to be on loan to at most one patron: (PATRONS, 0, 20, LOANS) and (BOOKS, 0, 1, LOANS). The second constraint is what makes LOANS a one-to-many set of relationships.',
          ar: 'مكتبة البلدة تسمح للمستعير بعشرين كتابًا كحد أقصى، وللكتاب أن يكون مع مستعير واحد فقط: (PATRONS, 0, 20, LOANS) و (BOOKS, 0, 1, LOANS). القيد الثاني هو ما يجعل LOANS علاقة واحد-لمتعدد.',
        },
        concept: {
          en: 'The constraint is drawn as u:v on the edge joining the entity set to the relationship. When there is no upper limit the book writes u:+. For binary relationships R between U and V the four cases are read straight off the bounds: one-to-one when p = 0, q = 1 and m = 0, n = 1; one-to-many when p = 0, q > 1 and m = 0, n = 1; many-to-one when p = 0, q = 1 and m = 0, n > 1; many-to-many when p = 0, q > 1 and m = 0, n > 1. A recursive relationship connects an entity set to itself, as PREREQ does for courses.',
          ar: 'القيد يُرسم على هيئة u:v على الضلع الواصل بين مجموعة الكيانات والعلاقة. وعندما لا يوجد حد أعلى يكتب الكتاب u:+. وللعلاقات الثنائية R بين U و V تُقرأ الحالات الأربع من الحدود مباشرة: واحد-لواحد عند p = 0, q = 1 و m = 0, n = 1؛ وواحد-لمتعدد عند p = 0, q > 1 و m = 0, n = 1؛ ومتعدد-لواحد عند p = 0, q = 1 و m = 0, n > 1؛ ومتعدد-لمتعدد عند p = 0, q > 1 و m = 0, n > 1. والعلاقة التكرارية تربط مجموعة كيانات بنفسها، كما تفعل PREREQ مع المقررات.',
        },
        syntax: {
          template: '(E, u, v, R)  —  every entity of E takes part in at least u and at most v relationships of R',
          parts: [
            { code: 'u', explanation: { en: 'Lower bound: the minimum number of relationships.', ar: 'الحد الأدنى لعدد العلاقات.' } },
            { code: 'v', explanation: { en: 'Upper bound; write + when there is no limit.', ar: 'الحد الأعلى؛ يُكتب + عند عدم وجود حد.' } },
            { code: 'u:v', explanation: { en: 'The same constraint drawn on the edge of the diagram.', ar: 'القيد نفسه مرسومًا على ضلع الرسم.' } },
          ],
        },
        examples: [
          {
            title: { en: 'Reading the college diagram', ar: 'قراءة رسم الكلية' },
            description: {
              en: 'Figure 2.7 of the book labels the three edges of GRADES and ADVISING with exactly these ratios.',
              ar: 'الشكل 2.7 من الكتاب يكتب على أضلاع GRADES و ADVISING هذه النسب نفسها.',
            },
            code: `STUDENTS    --graded 1:45-->  GRADES
INSTRUCTORS --grader 0:+ -->  GRADES
STUDENTS    --advisee 1:1-->  ADVISING
INSTRUCTORS --advisor 0:7-->  ADVISING`,
          },
          {
            title: { en: 'Why the ratio decides the table shape later', ar: 'لماذا تحدد النسبة شكل الجدول لاحقًا' },
            description: {
              en: 'A one-to-many relationship can be folded into the many side as a foreign key; a many-to-many relationship needs its own table. The book translates both, but the constraint is what tells you which case you are in.',
              ar: 'العلاقة واحد-لمتعدد يمكن دمجها في الجانب المتعدد كمفتاح أجنبي، أما متعدد-لمتعدد فتحتاج جدولًا خاصًا بها. الكتاب يترجم الحالتين، لكن القيد هو ما يخبرك بأي حالة أنت.',
            },
            code: `ADVISING is 1:1 here, so a column advisor_empno could live in STUDENTS;
GRADES is many-to-many-to-many, so it must become its own table.`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Confusing the ratio with the number of rows.', ar: 'الخلط بين النسبة وعدد الصفوف.' },
            wrong: '1:45 means the table has 45 rows',
            correct: '1:45 means each student takes part in between 1 and 45 GRADES relationships',
            explanation: {
              en: 'The constraint bounds relationships per entity, not the size of any table.',
              ar: 'القيد يحد عدد العلاقات لكل كيان، وليس حجم أي جدول.',
            },
          },
          {
            mistake: { en: 'Writing a lower bound of 0 for a mandatory side.', ar: 'كتابة حد أدنى 0 لجانب إلزامي.' },
            wrong: '(STUDENTS, 0, 1, ADVISING) when every student must have an advisor',
            correct: '(STUDENTS, 1, 1, ADVISING)',
            explanation: {
              en: 'A lower bound of 0 means participation is optional; the book uses 1 to force every student to have an advisor.',
              ar: 'الحد الأدنى 0 يعني أن المشاركة اختيارية؛ والكتاب يستخدم 1 ليفرض مرشدًا لكل طالب.',
            },
          },
        ],
        tips: {
          en: [
            'Read u as "must take part at least" and v as "may take part at most".',
            'A 0 lower bound is optional participation; 1 or more is total participation.',
            'The ratio on the "one" side is what lets you replace a relationship table with a foreign key.',
          ],
          ar: [
            'اقرأ u كـ «يجب أن يشارك على الأقل» و v كـ «يجوز أن يشارك على الأكثر».',
            'الحد الأدنى 0 يعني مشاركة اختيارية، و1 أو أكثر يعني مشاركة كلية.',
            'النسبة على جانب «واحد» هي ما يسمح باستبدال جدول العلاقة بمفتاح أجنبي.',
          ],
        },
        practice: [],
        quiz: [
          {
            id: 'q1',
            question: { en: 'Which constraint makes ADVISING a one-to-one relationship in the college?', ar: 'أي قيد يجعل ADVISING علاقة واحد-لواحد في الكلية؟' },
            options: {
              en: ['(STUDENTS, 1, 45, GRADES)', '(STUDENTS, 1, 1, ADVISING) and (INSTRUCTORS, 0, 7, ADVISING)', '(PATRONS, 0, 20, LOANS)', '(BOOKS, 0, 1, LOANS)'],
              ar: ['(STUDENTS, 1, 45, GRADES)', '(STUDENTS, 1, 1, ADVISING) و (INSTRUCTORS, 0, 7, ADVISING)', '(PATRONS, 0, 20, LOANS)', '(BOOKS, 0, 1, LOANS)'],
            },
            correctIndex: 1,
            explanation: {
              en: 'Each student has exactly one advisor and each instructor advises at most seven, which is the book\'s own one-to-one example for the student side.',
              ar: 'لكل طالب مرشد واحد بالضبط ولكل مدرّس سبعة طلاب كحد أقصى، وهذا مثال الكتاب نفسه على جانب الطالب.',
            },
          },
          {
            id: 'q2',
            question: { en: 'What does the label 0:+ mean on an edge?', ar: 'ماذا تعني العلامة 0:+ على ضلع؟' },
            options: {
              en: ['No participation allowed', 'Optional participation with no upper limit', 'Exactly one relationship', 'At most one relationship'],
              ar: ['لا يُسمح بالمشاركة', 'مشاركة اختيارية بلا حد أعلى', 'علاقة واحدة بالضبط', 'علاقة واحدة كحد أقصى'],
            },
            correctIndex: 1,
            explanation: {
              en: 'The book writes u:+ when there is no upper limit, so 0:+ means optional and unlimited.',
              ar: 'الكتاب يكتب u:+ عند عدم وجود حد أعلى، فـ 0:+ تعني اختيارية وبلا حد.',
            },
          },
        ],
        summary: {
          en: [
            '(E, u, v, R) bounds the number of relationships each entity of E may take part in.',
            'The same bound is drawn as u:v on the edge, and + means no upper limit.',
            'The four cardinality names are read off the bounds for binary relationships.',
            'Recursive relationships join an entity set to itself, like PREREQ.',
          ],
          ar: [
            '(E, u, v, R) يحد عدد العلاقات التي يشارك فيها كل كيان في E.',
            'القيد نفسه يُرسم u:v على الضلع، و + تعني بلا حد أعلى.',
            'أسماء التعدد الأربعة تُقرأ من الحدود في العلاقات الثنائية.',
            'العلاقة التكرارية تربط مجموعة كيانات بنفسها، مثل PREREQ.',
          ],
        },
        interviewQuestions: [
          {
            question: { en: 'Why does the course prefer (E, u, v, R) over the words one-to-many?', ar: 'لماذا تفضّل المادة (E, u, v, R) على عبارة واحد-لمتعدد؟' },
            answer: {
              en: 'Because the wording only applies to binary relationships, while the constraint form works for any relationship set and states both bounds exactly.',
              ar: 'لأن الصياغة اللفظية تنطبق على العلاقات الثنائية فقط، أما صيغة القيد فتعمل مع أي مجموعة علاقات وتحدد الحدين بدقة.',
            },
          },
        ],
      },

      {
        id: 'dbd-er-weak-isa',
        sourceSlides: 'Course book ch2 §2.5–§2.6 (Definitions 2.5.1, 2.6.3, Examples 2.5.2, 2.6.1–2.6.4, Figures 2.10–2.14)',
        icon: 'layers',
        duration: '12 min',
        xp: 60,
        level: 'intermediate',
        title: { en: 'Weak Entities and is-a Relationships', ar: 'الكيانات الضعيفة وعلاقات is-a' },
        description: {
          en: 'Entity sets that cannot exist on their own, and how subsets are modelled with inheritance.',
          ar: 'مجموعات الكيانات التي لا تقوم بنفسها، وكيف تُنمذج المجموعات الجزئية بالوراثة.',
        },
        introduction: {
          en: 'A set of entities E is weak when it has no key of its own and every entity in it must take part in at least one relationship with an owner entity — the book\'s two conditions: E has no key, and (E, 1, k, R) holds for some k ≥ 1.',
          ar: 'مجموعة الكيانات E ضعيفة عندما لا تملك مفتاحًا خاصًا بها ويجب أن يشارك كل كيان فيها في علاقة واحدة على الأقل مع كيان مالك — شرطا الكتاب: E بلا مفتاح، و (E, 1, k, R) محقق لبعض k ≥ 1.',
        },
        whyWeNeed: {
          en: 'The book adds student loans: a student may have up to ten loans, and a loan only exists because a student exists. Two students can both hold the "CALS" loan of 1993 for $1000, so the attributes source, amount and year cannot tell the two loans apart — LOANS has no key and is drawn as a dashed box.',
          ar: 'الكتاب يضيف قروض الطلاب: للطالب حتى عشرة قروض، والقرض لا يوجد إلا بوجود الطالب. وطالبان قد يحملان قرض CALS لعام 1993 بقيمة 1000 دولار، فلا تستطيع الأعمدة source و amount و year التمييز بين القرضين — إذن LOANS بلا مفتاح وتُرسم كمستطيل متقطع.',
        },
        realWorldAnalogy: {
          en: 'Employment history works the same way: an EMPHIST record belongs to an employee through BELONGS_TO and disappears when the employee does.',
          ar: 'سجل التاريخ الوظيفي يعمل بالطريقة نفسها: سجل EMPHIST ينتمي لموظف عبر BELONGS_TO ويختفي باختفاء الموظف.',
        },
        concept: {
          en: 'The is-a relation expresses set inclusion: S is-a T when every entity of S is also an entity of T. It is drawn as an arrow marked is-a, and because S ⊆ T, the attributes of T are inherited by S (descending inheritance). UNDERGRADUATES and GRADUATES are is-a STUDENTS, each adding its own attribute (sat and gre); TAs are is-a both STUDENTS and INSTRUCTORS, which is multiple inheritance and requires the shared attributes to have the same domain. The relation is transitive, and no set is is-a itself. It is built in two directions: specialization takes a subset of an existing set (is-a(sp)), generalization merges sets into one whose attributes are the ones they had in common.',
          ar: 'علاقة is-a تعبّر عن الاحتواء: S is-a T عندما يكون كل كيان في S كيانًا في T. تُرسم كسهم مكتوب عليه is-a، ولأن S ⊆ T فإن أعمدة T تُورَّث إلى S (الوراثة النازلة). UNDERGRADUATES و GRADUATES هما is-a STUDENTS ولكل منهما عمود خاص (sat و gre)؛ و TAs is-a لكل من STUDENTS و INSTRUCTORS وهذا وراثة متعددة تشترط أن تكون الأعمدة المشتركة بنفس النطاق. العلاقة متعدية، ولا تكون مجموعة is-a لنفسها. وتُبنى في اتجاهين: التخصيص يأخذ مجموعة جزئية من مجموعة قائمة (is-a(sp))، والتعميم يدمج مجموعات في واحدة بأعمدة مشتركة.',
        },
        syntax: {
          template: 'S is-a T          (drawn as an arrow from S up to T)      is-a(sp)  = produced by specialization',
          parts: [
            { code: 'weak entity', explanation: { en: 'No key of its own + total participation in a relationship with its owner.', ar: 'بلا مفتاح خاص + مشاركة كلية في علاقة مع المالك.' } },
            { code: 'dashed box', explanation: { en: 'How the diagram marks a set of weak entities.', ar: 'كيف يميّز الرسم مجموعة الكيانات الضعيفة.' } },
            { code: 'is-a', explanation: { en: 'Set inclusion with descending inheritance of attributes.', ar: 'احتواؤه مع وراثة نازلة للأعمدة.' } },
          ],
        },
        examples: [
          {
            title: { en: 'Weak entities are translated with their owner', ar: 'الكيانات الضعيفة تُترجم مع مالكها' },
            description: {
              en: 'The book translates the weak set LOANS and its dependency relationship into one table whose key includes the owner\'s key stno.',
              ar: 'الكتاب يترجم مجموعة LOANS الضعيفة وعلاقة التبعية إلى جدول واحد يشمل مفتاحه مفتاح المالك stno.',
            },
            code: `LOANS(stno, source, amount, year)   -- stno comes from STUDENTS`,
          },
          {
            title: { en: 'Specialization and generalization', ar: 'التخصيص والتعميم' },
            description: {
              en: 'Foreign students are a specialization of students; TAs are a specialization of both students and instructors, and therefore inherit from both.',
              ar: 'الطلاب الوافدون تخصيص لمجموعة الطلاب؛ و TAs تخصيص لكل من الطلاب والمدرّسين، فيرث من الاثنين.',
            },
            code: `FOREIGN STUDENTS is-a STUDENTS
TAs is-a STUDENTS   and   TAs is-a INSTRUCTORS`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Giving a weak entity its own artificial key to "fix" it.', ar: 'منح الكيان الضعيف مفتاحًا مصطنعًا «لإصلاحه».' },
            wrong: 'LOANS(loan_id, source, amount, year)',
            correct: 'LOANS(stno, source, amount, year) with (LOANS, 1, 10, BORROW)',
            explanation: {
              en: 'The book allows adding an identifier, but then the set is no longer weak — it has become a regular entity set with a new attribute. Say which of the two you mean.',
              ar: 'الكتاب يسمح بإضافة معرّف، لكن المجموعة عندها لم تعد ضعيفة — أصبحت مجموعة كيانات عادية بعمود جديد. قل أي الحالتين تقصد.',
            },
          },
          {
            mistake: { en: 'Treating is-a as a relationship set like the others.', ar: 'التعامل مع is-a كمجموعة علاقات عادية.' },
            wrong: 'S is-a T is translated into a table like ADVISING',
            correct: 'S is-a T means S ⊆ T, so S inherits the attributes of T',
            explanation: {
              en: 'The book replaces the diamond with an arrow precisely because is-a is set inclusion, not an interaction between two independent sets.',
              ar: 'الكتاب يستبدل المعيّن بسهم تحديدًا لأن is-a احتواء وليست تفاعلًا بين مجموعتين مستقلتين.',
            },
          },
        ],
        tips: {
          en: [
            'Test for weakness by asking whether the set has a key of its own; if not, it needs an owner.',
            'Multiple inheritance needs the shared attributes to share a domain.',
            'Specialization goes down (subset), generalization goes up (common attributes).',
          ],
          ar: [
            'اختبر الضعف بسؤال: هل للمجموعة مفتاح خاص؟ إن لا، فهي تحتاج مالكًا.',
            'الوراثة المتعددة تشترط أن تكون الأعمدة المشتركة بنفس النطاق.',
            'التخصيص نازل (مجموعة جزئية) والتعميم صاعد (أعمدة مشتركة).',
          ],
        },
        practice: [],
        quiz: [
          {
            id: 'q1',
            question: { en: 'Which two conditions define a set of weak entities in the book?', ar: 'أي شرطين يعرّفان مجموعة الكيانات الضعيفة في الكتاب؟' },
            options: {
              en: ['It has a key and no relationships', 'It has no key and every entity participates in at least one relationship with an owner', 'It has two keys and one relationship', 'It is drawn as a rectangle'],
              ar: ['لها مفتاح وبلا علاقات', 'بلا مفتاح وكل كيان يشارك في علاقة واحدة على الأقل مع مالك', 'لها مفتاحان وعلاقة واحدة', 'تُرسم كمستطيل'],
            },
            correctIndex: 1,
            explanation: {
              en: 'Definition 2.5.1: no key of its own, plus (E, 1, k, R) for some k ≥ 1.',
              ar: 'التعريف 2.5.1: لا مفتاح خاص بها، مع تحقق (E, 1, k, R) لبعض k ≥ 1.',
            },
          },
          {
            id: 'q2',
            question: { en: 'TAs inherit attributes from both STUDENTS and INSTRUCTORS. What is this called, and what does it require?', ar: 'TAs ترث من STUDENTS و INSTRUCTORS. ماذا يُسمى هذا وماذا يشترط؟' },
            options: {
              en: ['Multiple inheritance; shared attributes must have the same domain', 'Specialization; the sets must be disjoint', 'Generalization; no attributes allowed', 'Recursion; one set only'],
              ar: ['وراثة متعددة؛ ويشترط أن تكون الأعمدة المشتركة بنفس النطاق', 'تخصيص؛ ويشترط أن تكون المجموعات منفصلة', 'تعميم؛ ولا يسمح بأعمدة', 'تكرار؛ ومجموعة واحدة فقط'],
            },
            correctIndex: 0,
            explanation: {
              en: 'Example 2.6.2 names it multiple inheritance, and the book requires Dom(U.A) = Dom(V.A) for the shared attribute.',
              ar: 'المثال 2.6.2 يسميه وراثة متعددة، ويشترط الكتاب Dom(U.A) = Dom(V.A) للعمود المشترك.',
            },
          },
        ],
        summary: {
          en: [
            'A weak entity set has no key of its own and depends on an owner through total participation.',
            'is-a means set inclusion, with descending inheritance of attributes.',
            'Multiple inheritance needs matching domains for the shared attributes.',
            'Specialization takes a subset; generalization merges sets by their common attributes.',
          ],
          ar: [
            'مجموعة الكيانات الضعيفة بلا مفتاح وتعتمد على مالك عبر مشاركة كلية.',
            'is-a تعني الاحتواء مع وراثة نازلة للأعمدة.',
            'الوراثة المتعددة تحتاج تطابق النطاقات للأعمدة المشتركة.',
            'التخصيص يأخذ مجموعة جزئية، والتعميم يدمج المجموعات بأعمدة مشتركة.',
          ],
        },
        interviewQuestions: [
          {
            question: { en: 'When would you add a surrogate key instead of modelling a weak entity?', ar: 'متى تضيف مفتاحًا مصطنعًا بدل نمذجة كيان ضعيف؟' },
            answer: {
              en: 'When the entity has to be referenced independently of its owner — for example if a loan must be quoted on its own. The book notes that adding the identifier changes the design: the set is no longer weak, it has gained a new attribute.',
              ar: 'عندما يحتاج الكيان لأن يُشار إليه مستقلًا عن مالكه — مثلًا لو وجب ذكر القرض منفردًا. الكتاب ينبّه أن إضافة المعرّف تغيّر التصميم: لم تعد المجموعة ضعيفة بل اكتسبت عمودًا جديدًا.',
            },
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  {
    level: 'relational-design',
    title: { en: 'Unit 7 — The Relational Model and Design', ar: 'الوحدة 7 — النموذج العلاقي والتصميم' },
    description: {
      en: 'From the E/R diagram to real tables: keys, translation rules, integrity rules and metadata.',
      ar: 'من رسم E/R إلى جداول حقيقية: المفاتيح وقواعد الترجمة وقواعد التكامل والبيانات الوصفية.',
    },
    icon: 'table',
    color: 'from-cyan-500 to-sky-600',
    lessons: [
      {
        id: 'dbd-rel-tables-keys',
        sourceSlides: 'Course book ch3 §3.1–§3.2 (Definition 3.3.1, Example 3.2.11) — Elmasri 6e ch4',
        icon: 'table',
        duration: '11 min',
        xp: 55,
        level: 'beginner',
        title: { en: 'Tables, Headings and Keys', ar: 'الجداول والعناوين والمفاتيح' },
        description: {
          en: 'What the relational model is made of, how a table is described, and how keys are redefined for tables.',
          ar: 'مم يتكون النموذج العلاقي، وكيف يوصف الجدول، وكيف تُعاد صياغة المفاتيح للجداول.',
        },
        introduction: {
          en: 'The book defines the relational model as three things together: a class of data structures called tables, a collection of methods for building new tables from existing ones (relational algebra operations), and a collection of constraints imposed on the data.',
          ar: 'الكتاب يعرّف النموذج العلاقي بثلاثة أمور معًا: صنف من البنى البيانية يُسمى الجداول، ومجموعة طرق لبناء جداول جديدة من القائمة (عمليات الجبر العلاقي)، ومجموعة قيود تُفرض على البيانات.',
        },
        whyWeNeed: {
          en: 'In the E/R model there were two kinds of constituent, entity sets and relationship sets. In the relational model there is only one — the table — and it has to represent both, so the definitions of key, constraint and design all have to be restated in terms of tables.',
          ar: 'في نموذج E/R كان هناك نوعان من المكونات: مجموعات الكيانات ومجموعات العلاقات. وفي النموذج العلاقي يوجد نوع واحد — الجدول — وعليه تمثيل الاثنين، لذلك تُعاد صياغة تعريف المفتاح والقيود والتصميم بمصطلحات الجداول.',
        },
        realWorldAnalogy: {
          en: 'The book\'s SCHEDULE table has the heading dow, cno, roomno, time and holds tuples such as (\'Mon\', \'cs110\', 84, \'5:00 p.m.\').',
          ar: 'جدول SCHEDULE في الكتاب عنوانه dow و cno و roomno و time، ويحوي صفوفًا مثل (\'Mon\', \'cs110\', 84, \'5:00 p.m.\').',
        },
        concept: {
          en: 'A table has a heading (its set of attributes, each with a domain) and a body (its tuples). Definition 3.3.1 restates a key for a table: K ⊆ H is a key when no two tuples agree on all of K, and no proper subset of K has that property. Projecting a tuple on a set of attributes L gives t[L]; projecting a whole table gives T[L], and because the model is set-based the result contains each row once even if the projection creates duplicates.',
          ar: 'الجدول له عنوان (مجموعة أعمدته ولكل عمود نطاق) وجسم (صفوفه). والتعريف 3.3.1 يعيد صياغة المفتاح للجدول: K ⊆ H مفتاح إذا لم يتفق صفان في كل أعمدة K، ولا توجد مجموعة جزئية أصغر من K بهذه الخاصية. إسقاط الصف على مجموعة أعمدة L يعطي t[L]، وإسقاط الجدول كله يعطي T[L]، ولأن النموذج قائم على المجموعات فإن النتيجة تحتوي كل صف مرة واحدة حتى لو أنتج الإسقاط تكرارًا.',
        },
        syntax: {
          template: 'T[L]      projection of table T on the attributes L',
          parts: [
            { code: 'heading', explanation: { en: 'The set of attributes of the table, each with a domain.', ar: 'مجموعة أعمدة الجدول ولكل منها نطاق.' } },
            { code: 'tuple', explanation: { en: 'One row: a value for every attribute of the heading.', ar: 'صف واحد: قيمة لكل عمود في العنوان.' } },
            { code: 'T[L]', explanation: { en: 'The table built from the tuples t[L] for every tuple t of T.', ar: 'الجدول المبني من الصفوف t[L] لكل صف t في T.' } },
          ],
        },
        examples: [
          {
            title: { en: 'A projection in the book\'s notation', ar: 'إسقاط بصيغة الكتاب' },
            description: {
              en: 'SCHEDULE[dow cno] keeps only those two attributes; projecting on dow alone collapses the repeated days into one row each.',
              ar: 'SCHEDULE[dow cno] يحتفظ بالعمودين فقط؛ والإسقاط على dow وحده يدمج الأيام المتكررة في صف واحد لكل يوم.',
            },
            code: `SCHEDULE[dow cno]      -- two attributes
SCHEDULE[dow]          -- one row per distinct day
SELECT DISTINCT dow FROM schedule;   -- the SQL equivalent`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Expecting a projection to keep duplicates.', ar: 'توقع أن يحتفظ الإسقاط بالتكرار.' },
            wrong: 'SCHEDULE[dow] returns one row per class',
            correct: 'SCHEDULE[dow] returns one row per distinct day',
            explanation: {
              en: 'The relational model is set-based, so identical tuples collapse. In SQL you have to ask for it with DISTINCT.',
              ar: 'النموذج العلاقي قائم على المجموعات فتندمج الصفوف المتطابقة. وفي SQL يجب طلب ذلك بـ DISTINCT.',
            },
          },
        ],
        tips: {
          en: ['Say heading when you mean the columns and tuple when you mean the row; the book is precise about it.'],
          ar: ['قل «عنوان» عندما تعني الأعمدة و«صف» عندما تعني السجل؛ الكتاب دقيق في ذلك.'],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'easy',
            question: {
              en: 'Write the SQL for the projection STUDENTS[city]: one row per distinct city.',
              ar: 'اكتب SQL لإسقاط STUDENTS[city]: صف واحد لكل مدينة مختلفة.',
            },
            hint: { en: 'SELECT DISTINCT over one column.', ar: 'SELECT DISTINCT على عمود واحد.' },
            starterCode: 'SELECT DISTINCT city FROM STUDENTS;',
            solution: 'SELECT DISTINCT city FROM STUDENTS;',
            expectedKeywords: ['DISTINCT'],
            tables: [studentsRel],
            expectedResult: { name: 'result', columns: ['city'], rows: [['Boston'], ['Cambridge'], ['Malden'], ['Nashua'], ['Newton']] },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'The relational model is made of which three things?', ar: 'مم يتكون النموذج العلاقي؟' },
            options: {
              en: ['Tables, relational algebra operations, and constraints', 'Tables, indexes and views', 'Entities, relationships and attributes', 'Keys, nulls and domains'],
              ar: ['الجداول وعمليات الجبر العلاقي والقيود', 'الجداول والفهارس والعروض', 'الكيانات والعلاقات والأعمدة', 'المفاتيح والقيم الفارغة والنطاقات'],
            },
            correctIndex: 0,
            explanation: {
              en: 'The book\'s §3.1 lists exactly these three.',
              ar: 'الفقرة 3.1 من الكتاب تذكر هذه الثلاثة بالضبط.',
            },
          },
        ],
        summary: {
          en: [
            'The relational model = tables + relational algebra + constraints.',
            'A table is a heading plus a body of tuples; every attribute has a domain.',
            'A key for a table is unique and minimal, exactly as in the E/R model.',
            'Projection T[L] keeps the chosen attributes and collapses duplicates.',
          ],
          ar: [
            'النموذج العلاقي = جداول + جبر علاقي + قيود.',
            'الجدول عنوان وجسم من الصفوف، ولكل عمود نطاق.',
            'مفتاح الجدول فريد وأصغر ما يمكن، كما في نموذج E/R.',
            'الإسقاط T[L] يحتفظ بالأعمدة المختارة ويدمج التكرار.',
          ],
        },
        interviewQuestions: [],
      },

      {
        id: 'dbd-rel-er-to-tables',
        sourceSlides: 'Course book ch3 §3.3 (Examples 3.3.2–3.3.4, Figure 3.1)',
        icon: 'layers',
        duration: '13 min',
        xp: 65,
        level: 'intermediate',
        title: { en: 'From an E/R Design to Tables', ar: 'من تصميم E/R إلى الجداول' },
        description: {
          en: 'The book\'s translation rules for entity sets, relationship sets and weak entities.',
          ar: 'قواعد الكتاب في ترجمة مجموعات الكيانات ومجموعات العلاقات والكيانات الضعيفة.',
        },
        introduction: {
          en: 'An E/R design translates into the relational model directly. An entity set E with attributes A1…An becomes a table named E with exactly that heading, and each entity becomes the tuple of its attribute values.',
          ar: 'تصميم E/R يُترجم إلى النموذج العلاقي مباشرة. مجموعة الكيانات E بأعمدتها A1…An تصبح جدولًا باسم E وبنفس العنوان، وكل كيان يصبح صفًا بقيم أعمدته.',
        },
        whyWeNeed: {
          en: 'Relationship sets need a rule of their own: the translated table R contains the primary keys of every participating entity set plus the attributes of the relationship itself.',
          ar: 'مجموعات العلاقات تحتاج قاعدة خاصة: الجدول الناتج R يحتوي المفاتيح الأساسية لكل مجموعة كيانات مشاركة بالإضافة إلى أعمدة العلاقة نفسها.',
        },
        realWorldAnalogy: {
          en: 'A GRADES relationship between student 1011, instructor 019 and course cs110 with sem = Fall, year = 2001 and grade = 40 becomes the tuple (1011, 019, cs110, Fall, 2001, 40).',
          ar: 'علاقة GRADES بين الطالب 1011 والمدرّس 019 والمقرر cs110 مع sem = Fall و year = 2001 و grade = 40 تصبح الصف (1011, 019, cs110, Fall, 2001, 40).',
        },
        concept: {
          en: 'For a relationship set R between E1…En with primary keys K1…Kn and own attributes B1…Bk, the translated table has heading K1…Kn B1…Bk and one tuple per relationship built from the key values of the participants and the values of B. A weak entity set E and its dependency relationship are translated together into a single table whose attributes are the attributes of E plus the primary key K of the owner; the book\'s LOANS table keeps stno from STUDENTS.',
          ar: 'لمجموعة العلاقات R بين E1…En بمفاتيح أساسية K1…Kn وأعمدة خاصة B1…Bk، الجدول الناتج عنوانه K1…Kn B1…Bk وصف واحد لكل علاقة يُبنى من قيم مفاتيح المشاركين وقيم B. أما مجموعة الكيانات الضعيفة E وعلاقة التبعية فتُترجمان معًا إلى جدول واحد أعمدته أعمدة E مع المفتاح الأساسي K للمالك؛ وجدول LOANS في الكتاب يحتفظ بـ stno من STUDENTS.',
        },
        syntax: {
          template: 'E(A1…An) → table E(A1…An)      R(E1…En, B1…Bk) → table R(K1…Kn, B1…Bk)',
          parts: [
            { code: 'entity set', explanation: { en: 'One table, same attributes.', ar: 'جدول واحد بنفس الأعمدة.' } },
            { code: 'relationship set', explanation: { en: 'One table: participants\' keys + its own attributes.', ar: 'جدول واحد: مفاتيح المشاركين + أعمدته الخاصة.' } },
            { code: 'weak set', explanation: { en: 'One table together with its owner: its attributes + the owner\'s key.', ar: 'جدول واحد مع مالكه: أعمدته + مفتاح المالك.' } },
          ],
        },
        examples: [
          {
            title: { en: 'The college design as tables', ar: 'تصميم الكلية كجداول' },
            description: {
              en: 'Figure 3.1 of the book is the result of applying these rules to the E/R diagram of Figure 2.5.',
              ar: 'الشكل 3.1 من الكتاب هو نتيجة تطبيق هذه القواعد على رسم E/R في الشكل 2.5.',
            },
            code: `STUDENTS(stno, name, addr, city, state, zip)
COURSES(cno, cname, cr, cap)
INSTRUCTORS(empno, name, rank, roomno, telno)
GRADES(stno, empno, cno, sem, year, grade)
ADVISING(stno, empno)`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Forgetting the relationship\'s own attributes in the translated table.', ar: 'إغفال أعمدة العلاقة الخاصة في الجدول الناتج.' },
            wrong: 'GRADES(stno, empno, cno)',
            correct: 'GRADES(stno, empno, cno, sem, year, grade)',
            explanation: {
              en: 'The translation includes B1…Bk, the attributes that belong to the relationship itself.',
              ar: 'الترجمة تشمل B1…Bk، وهي الأعمدة التي تنتمي للعلاقة نفسها.',
            },
          },
        ],
        tips: {
          en: ['Translate entity sets first, then relationships — the relationship tables refer to the entity keys by name.'],
          ar: ['ترجم مجموعات الكيانات أولًا ثم العلاقات — فجداول العلاقات تشير إلى مفاتيح الكيانات بالاسم.'],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'medium',
            question: {
              en: 'The translated ADVISING table is shown above. Count how many students each advisor has.',
              ar: 'جدول ADVISING المترجم معروض أعلاه. احسب عدد الطلاب لكل مرشد.',
            },
            hint: { en: 'GROUP BY the advisor key.', ar: 'GROUP BY على مفتاح المرشد.' },
            starterCode: 'SELECT empno, COUNT(*) FROM ADVISING GROUP BY empno;',
            solution: 'SELECT empno, COUNT(*) FROM ADVISING GROUP BY empno;',
            expectedKeywords: ['GROUP BY', 'COUNT'],
            tables: [advisingRel],
            expectedResult: { name: 'result', columns: ['empno', 'COUNT(*)'], rows: [['019', 2], ['020', 2], ['021', 1]] },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'What does the table for a relationship set contain?', ar: 'ماذا يحتوي جدول مجموعة العلاقات؟' },
            options: {
              en: ['Only the relationship\'s own attributes', 'The primary keys of the participating entity sets plus the relationship\'s own attributes', 'A copy of every participating table', 'Only the key of the first entity set'],
              ar: ['أعمدة العلاقة الخاصة فقط', 'المفاتيح الأساسية لمجموعات الكيانات المشاركة مع أعمدة العلاقة الخاصة', 'نسخة من كل جدول مشارك', 'مفتاح أول مجموعة كيانات فقط'],
            },
            correctIndex: 1,
            explanation: {
              en: 'The book builds the tuple from the participants\' primary key values and the values of the relationship\'s attributes.',
              ar: 'الكتاب يبني الصف من قيم مفاتيح المشاركين وقيم أعمدة العلاقة.',
            },
          },
        ],
        summary: {
          en: [
            'Entity set → table with the same attributes.',
            'Relationship set → table of participants\' keys plus its own attributes.',
            'Weak entity + dependency → one table with the owner\'s key.',
          ],
          ar: [
            'مجموعة الكيانات ← جدول بنفس الأعمدة.',
            'مجموعة العلاقات ← جدول بمفاتيح المشاركين وأعمدتها الخاصة.',
            'الكيان الضعيف + التبعية ← جدول واحد بمفتاح المالك.',
          ],
        },
        interviewQuestions: [],
      },

      {
        id: 'dbd-rel-integrity',
        sourceSlides: 'Course book ch3 §3.4 (Definition 3.4.2, Referential Integrity Rule, Examples 3.4.1–3.4.3)',
        icon: 'lock',
        duration: '12 min',
        xp: 60,
        level: 'intermediate',
        title: { en: 'Entity and Referential Integrity', ar: 'تكامل الكيان والتكامل المرجعي' },
        description: {
          en: 'Null values, the entity integrity rule, foreign keys and the referential integrity rule.',
          ar: 'القيم الفارغة وقاعدة تكامل الكيان والمفاتيح الأجنبية وقاعدة التكامل المرجعي.',
        },
        introduction: {
          en: 'At the start of a semester no grade exists yet, so the grade component of a GRADES tuple has to hold a special value meaning "not determined yet". The book calls it a null value and writes it null.',
          ar: 'في بداية الفصل لا توجد درجة بعد، فيجب أن يحمل عمود grade في صف GRADES قيمة خاصة تعني «لم تُحدد بعد». يسميها الكتاب القيمة الفارغة ويكتبها null.',
        },
        whyWeNeed: {
          en: 'A null may mean three different things — not defined yet, inapplicable to this tuple, or unknown — and it is not always possible to tell which. That ambiguity is why the rules about where nulls may appear are strict.',
          ar: 'القيمة الفارغة قد تعني ثلاثة أشياء مختلفة — لم تُعرف بعد، أو لا تنطبق على هذا الصف، أو مجهولة — وليس دائمًا يمكن تمييز أيها المقصود. هذا الالتباس هو سبب صرامة القواعد التي تحدد أين يجوز ظهورها.',
        },
        realWorldAnalogy: {
          en: 'If the STUDENTS table gains SAT and GRE attributes, every undergraduate has a null GRE and every graduate has a null SAT.',
          ar: 'إذا أُضيف للجدول STUDENTS العمودان SAT و GRE، فكل طالب بكالوريوس له GRE فارغ وكل طالب دراسات له SAT فارغ.',
        },
        concept: {
          en: 'Entity integrity rule: null values cannot appear in any attribute of the primary key, because the key identifies the tuple and may be used to place it physically. Definition 3.4.2: an S-foreign key for table T is a set of attributes of T that is the primary key of another table S. Referential integrity rule: for every tuple of T either all components of that foreign key are null, or there is a tuple in S with the same values. If the foreign key is part of T\'s own primary key, nulls are not permitted at all.',
          ar: 'قاعدة تكامل الكيان: لا يجوز ظهور قيم فارغة في أي عمود من المفتاح الأساسي، لأن المفتاح يعرّف الصف وقد يُستخدم لتحديد موقعه. والتعريف 3.4.2: المفتاح الأجنبي S في الجدول T هو مجموعة أعمدة في T تكون المفتاح الأساسي لجدول آخر S. وقاعدة التكامل المرجعي: لكل صف في T إما أن تكون كل مكونات هذا المفتاح الأجنبي فارغة، أو يوجد صف في S بنفس القيم. وإذا كان المفتاح الأجنبي جزءًا من المفتاح الأساسي لـ T فلا يُسمح بالقيم الفارغة إطلاقًا.',
        },
        syntax: {
          template: 'entity integrity: no null in any attribute of the primary key\nreferential integrity: t[L] is null everywhere OR ∃ s ∈ S with t[L] = s[L]',
          parts: [
            { code: 'S-foreign key', explanation: { en: 'Attributes of T that form the primary key of another table S.', ar: 'أعمدة في T تشكل المفتاح الأساسي لجدول آخر S.' } },
            { code: 'entity integrity', explanation: { en: 'The primary key is never null.', ar: 'المفتاح الأساسي لا يكون فارغًا أبدًا.' } },
            { code: 'referential integrity', explanation: { en: 'Every non-null reference points at a row that exists.', ar: 'كل إشارة غير فارغة تشير إلى صف موجود.' } },
          ],
        },
        examples: [
          {
            title: { en: 'Why GRADES cannot hold a null stno', ar: 'لماذا لا يجوز أن يكون stno فارغًا في GRADES' },
            description: {
              en: 'stno is part of the primary key of GRADES, so both the entity integrity rule and the referential integrity rule forbid a null there.',
              ar: 'stno جزء من المفتاح الأساسي لـ GRADES، فقاعدتا تكامل الكيان والتكامل المرجعي تمنعان القيمة الفارغة هناك.',
            },
            code: `GRADES(stno, empno, cno, sem, year, grade)  -- stno, empno, cno, sem, year are key attributes
INSERT with stno = null   -- rejected by entity integrity`,
          },
          {
            title: { en: 'The roomno example', ar: 'مثال roomno' },
            description: {
              en: 'If roomno is a foreign key into ROOMS, an instructor either has no office (null) or an office that exists in ROOMS — never an office number that appears nowhere.',
              ar: 'إذا كان roomno مفتاحًا أجنبيًا إلى ROOMS، فالمدرّس إما بلا مكتب (فارغ) أو له مكتب موجود في ROOMS — ولا يجوز رقم مكتب غير موجود.',
            },
            code: `SELECT * FROM INSTRUCTORS i
WHERE i.roomno IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM ROOMS r WHERE r.roomno = i.roomno);  -- must return 0 rows`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Allowing a null in a key column because "the value is unknown".', ar: 'السماح بقيمة فارغة في عمود مفتاح بحجة «القيمة مجهولة».' },
            wrong: 'grade = null is fine, so stno = null is fine too',
            correct: 'grade may be null; stno may not, because it is part of the primary key',
            explanation: {
              en: 'The entity integrity rule is about the key attributes only, not about every attribute.',
              ar: 'قاعدة تكامل الكيان تخص أعمدة المفتاح فقط، وليس كل الأعمدة.',
            },
          },
        ],
        tips: {
          en: [
            'Ask of every foreign key: may it be null? If it is part of the primary key, no.',
            'A null has three possible meanings, so the schema should make clear which one applies.',
          ],
          ar: [
            'اسأل عن كل مفتاح أجنبي: هل يجوز أن يكون فارغًا؟ إن كان جزءًا من المفتاح الأساسي فلا.',
            'للقيمة الفارغة ثلاثة معانٍ محتملة، فيجب أن يوضح المخطط أيها المقصود.',
          ],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'medium',
            question: {
              en: 'Find students whose grade is not recorded yet (grade is null) in the translated GRADES table.',
              ar: 'اعثر على الطلاب الذين لم تُسجل درجتهم بعد (grade فارغ) في جدول GRADES المترجم.',
            },
            hint: { en: 'IS NULL, not = NULL.', ar: 'استخدم IS NULL وليس = NULL.' },
            starterCode: 'SELECT stno FROM GRADES WHERE grade IS NULL;',
            solution: 'SELECT stno FROM GRADES WHERE grade IS NULL;',
            expectedKeywords: ['IS NULL'],
            tables: [gradesRel],
            expectedResult: { name: 'result', columns: ['stno'], rows: [] },
            orderMatters: false,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'Which rule forbids a null in the primary key?', ar: 'أي قاعدة تمنع القيمة الفارغة في المفتاح الأساسي؟' },
            options: {
              en: ['Referential integrity', 'Entity integrity', 'Domain integrity', 'Normalization'],
              ar: ['التكامل المرجعي', 'تكامل الكيان', 'تكامل النطاق', 'التطبيع'],
            },
            correctIndex: 1,
            explanation: {
              en: 'The book names this requirement the entity integrity rule.',
              ar: 'الكتاب يسمي هذا الشرط قاعدة تكامل الكيان.',
            },
          },
        ],
        summary: {
          en: [
            'A null can mean "not defined yet", "inapplicable" or "unknown".',
            'Entity integrity: no nulls in the primary key.',
            'Referential integrity: a non-null foreign key must match an existing row.',
            'A foreign key inside the primary key can never be null.',
          ],
          ar: [
            'القيمة الفارغة قد تعني «لم تُعرف بعد» أو «لا تنطبق» أو «مجهولة».',
            'تكامل الكيان: لا قيم فارغة في المفتاح الأساسي.',
            'التكامل المرجعي: المفتاح الأجنبي غير الفارغ يجب أن يطابق صفًا موجودًا.',
            'المفتاح الأجنبي الداخل في المفتاح الأساسي لا يكون فارغًا أبدًا.',
          ],
        },
        interviewQuestions: [],
      },

      {
        id: 'dbd-rel-metadata',
        sourceSlides: 'Course book ch3 §3.5 (SYSCATALOG example)',
        icon: 'database',
        duration: '9 min',
        xp: 45,
        level: 'intermediate',
        title: { en: 'Metadata and the Catalog', ar: 'البيانات الوصفية والكتالوج' },
        description: {
          en: 'The tables that describe the database itself, and why the owner of a table matters.',
          ar: 'الجداول التي تصف قاعدة البيانات نفسها، ولماذا يهم مالك الجدول.',
        },
        introduction: {
          en: 'Metadata is data that describes other data. In the relational model it is the data that describes the tables and their attributes, and the model lets a database contain tables that describe the database itself.',
          ar: 'البيانات الوصفية هي بيانات تصف بيانات أخرى. في النموذج العلاقي هي البيانات التي تصف الجداول وأعمدتها، والنموذج يسمح لقاعدة البيانات بأن تحتوي جداول تصف قاعدة البيانات نفسها.',
        },
        whyWeNeed: {
          en: 'Those tables are the catalog tables, and together they form the data catalog or data dictionary. A DBMS reads them to know what tables exist, who owns them and how they are laid out.',
          ar: 'هذه الجداول هي جداول الكتالوج، ومجتمعةً تشكل كتالوج البيانات أو قاموس البيانات. ونظام إدارة قواعد البيانات يقرؤها ليعرف الجداول الموجودة ومن يملكها وكيف رُتبت.',
        },
        realWorldAnalogy: {
          en: 'The book shows a catalog table SYSCATALOG that lists each table with its owner; the owner matters in multi-user systems where users have limited access to tables they do not own.',
          ar: 'الكتاب يعرض جدول كتالوج SYSCATALOG يسرد كل جدول ومالكه؛ والمالك يهم في الأنظمة متعددة المستخدمين حيث تكون صلاحيات المستخدم محدودة على الجداول التي لا يملكها.',
        },
        concept: {
          en: 'Catalog tables are ordinary tables in the same database, so they can be queried with the same operations. The book\'s SYSCATALOG lists the owner and the heading of each table — for the college database every table is owned by dsim except the catalog itself, which is owned by sys.',
          ar: 'جداول الكتالوج جداول عادية في القاعدة نفسها، فيمكن الاستعلام عنها بنفس العمليات. و SYSCATALOG في الكتاب يسرد مالك كل جدول وعنوانه — وفي قاعدة الكلية كل الجداول ملك dsim ما عدا الكتالوج نفسه فمالكه sys.',
        },
        syntax: {
          template: 'SELECT * FROM SYSCATALOG;   -- the catalog is a table like any other',
          parts: [
            { code: 'catalog tables', explanation: { en: 'Tables that describe the other tables.', ar: 'جداول تصف بقية الجداول.' } },
            { code: 'owner', explanation: { en: 'Who the table belongs to; used for access control.', ar: 'من يملك الجدول؛ يُستخدم لضبط الصلاحيات.' } },
          ],
        },
        examples: [
          {
            title: { en: 'A catalog row per table', ar: 'صف كتالوج لكل جدول' },
            description: {
              en: 'The catalog records the owner and the heading of every table, which is exactly what the DBMS needs to parse a query.',
              ar: 'الكتالوج يسجل مالك كل جدول وعنوانه، وهو ما يحتاجه النظام لتحليل أي استعلام.',
            },
            code: `owner   tname        heading
dsim    STUDENTS     stno name addr city state zip
dsim    GRADES       stno empno cno sem year grade
sys     SYSCATALOG   owner tname heading`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Thinking metadata is documentation outside the database.', ar: 'الاعتقاد أن البيانات الوصفية توثيق خارج قاعدة البيانات.' },
            wrong: 'The catalog is a PDF of the schema',
            correct: 'The catalog is a set of tables inside the database',
            explanation: {
              en: 'The book describes catalog tables as part of the database, queryable like any other table.',
              ar: 'الكتاب يصف جداول الكتالوج كجزء من قاعدة البيانات، ويمكن الاستعلام عنها كأي جدول.',
            },
          },
        ],
        tips: {
          en: ['Every DBMS exposes its catalog under its own name — the idea is the same everywhere.'],
          ar: ['كل نظام يعرض كتالوجه باسمه الخاص — والفكرة واحدة في كل الأنظمة.'],
        },
        practice: [],
        quiz: [
          {
            id: 'q1',
            question: { en: 'What is the data dictionary?', ar: 'ما هو قاموس البيانات؟' },
            options: {
              en: ['A list of users and passwords', 'The catalog tables that describe the database itself', 'A backup file', 'A view of the STUDENTS table'],
              ar: ['قائمة المستخدمين وكلمات المرور', 'جداول الكتالوج التي تصف قاعدة البيانات نفسها', 'ملف نسخة احتياطية', 'عرض على جدول STUDENTS'],
            },
            correctIndex: 1,
            explanation: {
              en: 'The book: the catalog tables constitute the data catalog, also called the data dictionary.',
              ar: 'الكتاب: جداول الكتالوج تشكل كتالوج البيانات، ويُسمى أيضًا قاموس البيانات.',
            },
          },
        ],
        summary: {
          en: [
            'Metadata describes the tables and their attributes.',
            'Catalog tables are real tables inside the database.',
            'The owner of a table is recorded because access control depends on it.',
          ],
          ar: [
            'البيانات الوصفية تصف الجداول وأعمدتها.',
            'جداول الكتالوج جداول حقيقية داخل قاعدة البيانات.',
            'مالك الجدول يُسجل لأن ضبط الصلاحيات يعتمد عليه.',
          ],
        },
        interviewQuestions: [],
      },
    ],
  },
];

export const totalDbDesign2Lessons = dbDesignLevels2.reduce((n, l) => n + l.lessons.length, 0);
