/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Database Design track
 * Entity–Relationship model, relational design and relational algebra.
 *
 * Source of every lesson: the Database course material —
 * "Database Concepts — Collected by Dr/ Hagar Mohamed Reda",
 * chapters 2 (The Entity–Relationship Model), 3 (The Relational Model) and
 * 4 (Data Retrieval in the Relational Model), checked against
 * Elmasri & Navathe, Fundamentals of Database Systems 6e, chapters 3 and 4.
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { LevelGroup } from './enhancedLessons';
import type { TableData } from '../sqllabs/challenges';

// The college database used as the running example in the course book,
// with the attributes and domains printed in the book's Figure 2.3.
const studentsTable: TableData = {
  name: 'students',
  columns: ['stno', 'name', 'addr', 'city', 'state', 'zip'],
  rows: [
    ['1011', 'Edwards P. David', '10 Red Rd.', 'Newton', 'MA', '02129'],
    ['6568', 'Helen Rivers', '4 Elm St.', 'Boston', 'MA', '02115'],
    ['4140', 'Helen Rivers', '22 Oak Ave.', 'Cambridge', 'MA', '02139'],
  ],
};

export const dbDesignLevels: LevelGroup[] = [
  {
    level: 'er-model',
    title: { en: 'Unit 5 — The Entity–Relationship Model', ar: 'الوحدة 5 — نموذج الكيان والعلاقة' },
    description: {
      en: 'Designing the database before writing any SQL: entities, relationships, attributes, keys and constraints.',
      ar: 'تصميم قاعدة البيانات قبل كتابة أي SQL: الكيانات والعلاقات والأعمدة والمفاتيح والقيود.',
    },
    icon: 'layers',
    color: 'from-violet-500 to-purple-600',
    lessons: [
      // ─────────────────────────────────────────────────────────────
      {
        id: 'dbd-er-entities-relationships',
        sourceSlides: 'Course book ch2 §2.1–§2.2 (Figures 2.1, 2.2, 2.3, 2.5) — Elmasri 6e ch3',
        icon: 'layers',
        duration: '12 min',
        xp: 55,
        level: 'beginner',
        title: {
          en: 'Entities, Relationships and Attributes',
          ar: 'الكيانات والعلاقات والأعمدة',
        },
        description: {
          en: 'The three notions the E/R model is built from, and how the college database is drawn with them.',
          ar: 'المفاهيم الثلاثة التي بُني عليها نموذج الكيان والعلاقة، وكيف تُرسم قاعدة بيانات الكلية بها.',
        },
        introduction: {
          en: 'The entity–relationship model was developed by P. P. Chen and is the tool the course uses to design a database before any table exists. It rests on three notions: entities are objects that need to be represented in the database, relationships reflect interactions between entities, and attributes are properties of entities and of relationships.',
          ar: 'نموذج الكيان والعلاقة طوّره P. P. Chen، وهو الأداة التي تستخدمها المادة لتصميم قاعدة البيانات قبل وجود أي جدول. يقوم على ثلاثة مفاهيم: الكيانات هي الأشياء التي نحتاج تمثيلها في قاعدة البيانات، والعلاقات تعبّر عن التفاعل بين الكيانات، والأعمدة هي خصائص الكيانات والعلاقات.',
        },
        whyWeNeed: {
          en: 'The course designs the whole college database this way: STUDENTS, INSTRUCTORS and COURSES as entity sets, and ADVISING and GRADES as relationship sets. A single student is one entity; the grade a student got in a course is one relationship between that student, that course and that instructor.',
          ar: 'المادة تصمّم قاعدة بيانات الكلية كلها بهذه الطريقة: STUDENTS و INSTRUCTORS و COURSES كمجموعات كيانات، و ADVISING و GRADES كمجموعات علاقات. الطالب الواحد كيان واحد، ودرجة الطالب في مقرر هي علاقة واحدة بين هذا الطالب وهذا المقرر وهذا المدرّس.',
        },
        realWorldAnalogy: {
          en: 'The E/R diagram of the college database is drawn as a graph: rectangles are sets of entities, diamonds are sets of relationships, and every edge joins a relationship set to an entity set. The book stresses that this graph must be connected — an E/R design that splits into two graphs is really two databases, and connectivity is how the model expresses the integrated character of the data.',
          ar: 'رسم E/R لقاعدة بيانات الكلية يُرسم كجراف: المستطيلات مجموعات كيانات، والمعيّنات مجموعات علاقات، وكل ضلع يصل مجموعة علاقات بمجموعة كيانات. الكتاب يؤكد أن هذا الجراف يجب أن يكون متصلًا — التصميم الذي ينقسم إلى جرافين هو في الحقيقة قاعدتا بيانات، والاتصال هو تعبير النموذج عن الطابع المتكامل للبيانات.',
        },
        concept: {
          en: 'An n-ary relationship involves n entities from n pairwise distinct entity sets. The attributes of a relationship set are the keys of the entities it relates plus any attributes of its own: GRADES carries stno, cno and empno from the three entity sets, and its own sem, year and grade. ADVISING carries only stno and empno. Roles label the edges — advisee, advisor, graded, grader, subject — and say in which capacity each entity takes part. Attribute domains hold atomic values only, written CHAR(k), SMALLINT or INTEGER, and the DBMS checks every assignment against the domain.',
          ar: 'العلاقة من الرتبة n تضم n كيانًا من n مجموعة كيانات مختلفة. أعمدة مجموعة العلاقات هي مفاتيح الكيانات التي تربطها بالإضافة إلى أعمدة خاصة بها: GRADES تحمل stno و cno و empno من المجموعات الثلاث، وأيضًا sem و year و grade الخاصة بها. أما ADVISING فتحمل stno و empno فقط. الأدوار تُكتب على الأضلاع — advisee و advisor و graded و grader و subject — وتحدد صفة مشاركة كل كيان. نطاقات الأعمدة تحتوي قيمًا ذرّية فقط، تُكتب CHAR(k) أو SMALLINT أو INTEGER، ونظام إدارة قواعد البيانات يتحقق من كل إسناد بالنسبة للنطاق.',
        },
        syntax: {
          template: 'RECTANGLE = entity set   ◇ = relationship set   edge label = role   attributes listed beside the shape',
          parts: [
            {
              code: 'rectangle',
              explanation: { en: 'A set of entities, for example STUDENTS.', ar: 'مجموعة كيانات، مثل STUDENTS.' },
            },
            {
              code: 'diamond',
              explanation: { en: 'A set of relationships, for example GRADES.', ar: 'مجموعة علاقات، مثل GRADES.' },
            },
            {
              code: 'edge label',
              explanation: { en: 'The role the entity plays in that relationship: advisee, advisor, graded, grader, subject.', ar: 'الدور الذي يلعبه الكيان في العلاقة: advisee و advisor و graded و grader و subject.' },
            },
            {
              code: 'attributes',
              explanation: { en: 'Listed beside the rectangle or the diamond, with their domains.', ar: 'تُكتب بجانب المستطيل أو المعيّن مع نطاقاتها.' },
            },
          ],
        },
        examples: [
          {
            title: { en: 'Roles in the college E/R diagram', ar: 'الأدوار في رسم E/R للكلية' },
            description: {
              en: 'The book labels each edge with the capacity in which the entity participates: in GRADES a student is graded, an instructor is the grader, and a course is the subject.',
              ar: 'الكتاب يكتب على كل ضلع صفة مشاركة الكيان: في GRADES الطالب graded والمدرّس grader والمقرر subject.',
            },
            code: `ADVISING : advisee (STUDENTS), advisor (INSTRUCTORS)
GRADES   : graded (STUDENTS), grader (INSTRUCTORS), subject (COURSES)`,
          },
          {
            title: { en: 'Attribute domains from the book', ar: 'نطاقات الأعمدة من الكتاب' },
            description: {
              en: 'Domains are sets of atomic values. The book defines Dom(name) as all strings of length at most 35 — CHAR(35) — because listing every possible name is impossible for a real database.',
              ar: 'النطاقات مجموعات من القيم الذرّية. الكتاب يعرّف Dom(name) كمجموعة كل السلاسل بطول 35 حرفًا كحد أقصى — CHAR(35) — لأن حصر كل الأسماء الممكنة مستحيل في قاعدة بيانات حقيقية.',
            },
            code: `stno   CHAR(10)    college-assigned student ID number
name   CHAR(35)    full name
addr   CHAR(35)    street address
city   CHAR(20)    home city
state  CHAR(2)     home state
zip    CHAR(10)    home zip
cr     SMALLINT    number of credits
cap    INTEGER     maximum number of students`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Believing a relationship cannot have attributes of its own.', ar: 'الاعتقاد أن العلاقة لا يمكن أن يكون لها أعمدة خاصة.' },
            wrong: 'GRADES only points at STUDENTS, COURSES and INSTRUCTORS',
            correct: 'GRADES also carries sem, year and grade',
            explanation: {
              en: 'The book adds sem, year and grade to GRADES because a grade is a property of the relationship, not of the student or the course alone.',
              ar: 'الكتاب يضيف sem و year و grade إلى GRADES لأن الدرجة خاصية للعلاقة نفسها، لا للطالب أو المقرر وحده.',
            },
          },
          {
            mistake: { en: 'Treating an attribute domain as "any value".', ar: 'التعامل مع نطاق العمود كأنه «أي قيمة».' },
            wrong: 'name has no domain',
            correct: 'Dom(name) = CHAR(35)',
            explanation: {
              en: 'The model assumes atomic values and a defined domain, and the DBMS checks each assignment against it.',
              ar: 'النموذج يفترض قيمًا ذرّية ونطاقًا محددًا، ونظام إدارة قواعد البيانات يتحقق من كل إسناد بالنسبة له.',
            },
          },
        ],
        tips: {
          en: [
            'Draw the graph first, then check it is connected: a split graph means two databases.',
            'Write the role on every edge; without it a recursive relationship is ambiguous.',
            'Attributes belong to the relationship when they describe the interaction, as grade describes the student–course–instructor link.',
          ],
          ar: [
            'ارسم الجراف أولًا ثم تأكد أنه متصل: الجراف المنقسم معناه قاعدتا بيانات.',
            'اكتب الدور على كل ضلع؛ من دونه تصبح العلاقة التكرارية غامضة.',
            'العمود ينتمي للعلاقة عندما يصف التفاعل نفسه، كما تصف الدرجة الرابط بين الطالب والمقرر والمدرّس.',
          ],
        },
        practice: [],
        quiz: [
          {
            id: 'q1',
            question: { en: 'In the college E/R diagram, what is GRADES?', ar: 'في رسم E/R للكلية، ما هي GRADES؟' },
            options: {
              en: ['A set of entities', 'A set of relationships', 'An attribute domain', 'A key'],
              ar: ['مجموعة كيانات', 'مجموعة علاقات', 'نطاق عمود', 'مفتاح'],
            },
            correctIndex: 1,
            explanation: {
              en: 'GRADES is drawn as a diamond: a set of relationships between STUDENTS, COURSES and INSTRUCTORS.',
              ar: 'GRADES تُرسم كمعيّن: مجموعة علاقات بين STUDENTS و COURSES و INSTRUCTORS.',
            },
          },
          {
            id: 'q2',
            question: { en: 'Which attributes does ADVISING carry in the book?', ar: 'أي أعمدة تحملها ADVISING في الكتاب؟' },
            options: {
              en: ['stno, empno, sem, year, grade', 'stno and empno only', 'Only empno', 'cno and cap'],
              ar: ['stno و empno و sem و year و grade', 'stno و empno فقط', 'empno فقط', 'cno و cap'],
            },
            correctIndex: 1,
            explanation: {
              en: 'ADVISING has no attributes of its own, so it carries only the keys of the two entity sets it relates.',
              ar: 'ADVISING ليس لها أعمدة خاصة، فتحمل فقط مفاتيح مجموعتي الكيانات التي تربطهما.',
            },
          },
          {
            id: 'q3',
            question: { en: 'Why must the E/R graph be connected?', ar: 'لماذا يجب أن يكون جراف E/R متصلًا؟' },
            options: {
              en: ['So the diagram fits on one page', 'Because a disconnected design represents more than one database', 'Because SQL requires it', 'Because keys must be unique'],
              ar: ['ليظهر الرسم في صفحة واحدة', 'لأن التصميم غير المتصل يمثل أكثر من قاعدة بيانات', 'لأن SQL يشترط ذلك', 'لأن المفاتيح يجب أن تكون فريدة'],
            },
            correctIndex: 1,
            explanation: {
              en: 'The book states that a disconnected E/R graph means we are dealing with more than one database, which breaks the integrated character of the data.',
              ar: 'الكتاب يقول إن جراف E/R غير المتصل معناه أننا نتعامل مع أكثر من قاعدة بيانات، وهذا يخالف الطابع المتكامل للبيانات.',
            },
          },
        ],
        summary: {
          en: [
            'Entity sets are rectangles, relationship sets are diamonds, and every edge joins a relationship to an entity set.',
            'Roles label the edges and say in which capacity an entity participates.',
            'A relationship set can carry its own attributes: GRADES has sem, year and grade.',
            'Attribute domains hold atomic values, written CHAR(k), SMALLINT or INTEGER.',
          ],
          ar: [
            'مجموعات الكيانات مستطيلات، ومجموعات العلاقات معيّنات، وكل ضلع يصل علاقة بمجموعة كيانات.',
            'الأدوار تُكتب على الأضلاع وتحدد صفة مشاركة الكيان.',
            'مجموعة العلاقات يمكن أن تحمل أعمدة خاصة بها: GRADES فيها sem و year و grade.',
            'نطاقات الأعمدة تحتوي قيمًا ذرّية تُكتب CHAR(k) أو SMALLINT أو INTEGER.',
          ],
        },
        interviewQuestions: [
          {
            question: {
              en: 'Why is the distinction between an entity and a relationship called "intentionally vague" in the E/R model?',
              ar: 'لماذا يوصف الفرق بين الكيان والعلاقة بأنه «غامض بشكل مقصود» في نموذج E/R؟',
            },
            answer: {
              en: 'Because it is a design decision: GRADES is modelled as a relationship between three entity sets, but it could equally be modelled as an entity set linked to those three by its own relationships. The model lets the designer choose which reading matches the semantics.',
              ar: 'لأنه قرار تصميم: GRADES تُنمذج كعلاقة بين ثلاث مجموعات كيانات، ويمكن بنفس القدر نمذجتها كمجموعة كيانات مرتبطة بهذه الثلاث بعلاقات خاصة بها. النموذج يترك للمصمم اختيار القراءة التي تطابق المعنى.',
            },
          },
        ],
      },

      // ─────────────────────────────────────────────────────────────
      {
        id: 'dbd-er-keys',
        sourceSlides: 'Course book ch2 §2.3 (Definitions 2.3.1, 2.3.4, 2.3.6, Examples 2.3.2–2.3.7)',
        icon: 'keyboard',
        duration: '12 min',
        xp: 60,
        level: 'intermediate',
        title: {
          en: 'Keys: Uniqueness and Minimality',
          ar: 'المفاتيح: التفرد والحد الأدنى',
        },
        description: {
          en: 'What makes a set of attributes a key, how keys work for relationship sets, and what a foreign key is.',
          ar: 'ما الذي يجعل مجموعة أعمدة مفتاحًا، وكيف تعمل المفاتيح في مجموعات العلاقات، وما هو المفتاح الأجنبي.',
        },
        introduction: {
          en: 'To talk about a specific student you must be able to identify him. The book uses a student\'s name as the first example and then breaks it: if two students are both called Helen Rivers, the name no longer identifies anyone, so the college assigns a unique stno when the student first enrols.',
          ar: 'لكي تتحدث عن طالب بعينه يجب أن تستطيع تحديده. الكتاب يبدأ بالاسم ثم يهدم الفكرة: إذا كان هناك طالبان اسمهما Helen Rivers فلن يحدد الاسم أحدًا، لذلك تمنح الكلية رقمًا فريدًا stno عند أول تسجيل.',
        },
        whyWeNeed: {
          en: 'A key is what makes a row reachable. Without one, two identical-looking entities cannot be told apart — and the book shows the consequence in the next section: an entity set with no key at all is a weak entity set.',
          ar: 'المفتاح هو ما يجعل الصف قابلًا للوصول. من دونه لا يمكن التمييز بين كيانين متشابهين — والكتاب يعرض النتيجة في القسم التالي: مجموعة كيانات بلا مفتاح هي مجموعة كيانات ضعيفة.',
        },
        realWorldAnalogy: {
          en: 'In the town library of the book, invno is a key for BOOKS; if the library never buys more than one copy of a title, then isbn is another key, and so is the combination author–title–publ–year.',
          ar: 'في مكتبة البلدة في الكتاب، invno مفتاح لـ BOOKS؛ وإذا لم تشترِ المكتبة أكثر من نسخة من العنوان نفسه فإن isbn مفتاح آخر، وكذلك مجموعة author–title–publ–year.',
        },
        concept: {
          en: 'A key of an entity set E is a non-empty subset L of its attributes with two properties: unique identification (if two entities agree on every attribute of L they are the same entity) and minimality (no proper non-empty subset of L has that property). One key is chosen as the primary key and the rest are alternate keys. For a relationship set the definition is parallel, and its key is built from the keys of the participating entities plus any attributes of its own — the primary key of LOANS is name–telno–date_of_birth–invno–date. A foreign key of a relationship set is a set of attributes that is a primary key of one of the entity sets it relates.',
          ar: 'مفتاح مجموعة الكيانات E هو مجموعة جزئية غير خالية L من أعمدة E بشرطين: التفرد (إذا اتفق كيانان في كل أعمدة L فهما الكيان نفسه) والحد الأدنى (لا توجد مجموعة جزئية أصغر غير خالية لها هذه الخاصية). يُختار مفتاح واحد كمفتاح أساسي والبقية مفاتيح بديلة. تعريف مفتاح مجموعة العلاقات موازٍ، ويتكوّن من مفاتيح الكيانات المشاركة بالإضافة إلى أعمدة خاصة بها — المفتاح الأساسي لـ LOANS هو name–telno–date_of_birth–invno–date. والمفتاح الأجنبي لمجموعة علاقات هو مجموعة أعمدة تكون مفتاحًا أساسيًا لإحدى مجموعات الكيانات التي تربطها.',
        },
        syntax: {
          template: 'key L ⊆ Attr(E):  (1) A(e) = A(e′) for all A in L  ⇒  e = e′    (2) no proper non-empty subset of L satisfies (1)',
          parts: [
            {
              code: '(1) uniqueness',
              explanation: { en: 'Agreement on every attribute of L identifies exactly one entity.', ar: 'الاتفاق في كل أعمدة L يحدد كيانًا واحدًا فقط.' },
            },
            {
              code: '(2) minimality',
              explanation: { en: 'Dropping any attribute from L destroys uniqueness.', ar: 'حذف أي عمود من L يهدم التفرد.' },
            },
            {
              code: 'foreign key',
              explanation: { en: 'A primary key of a participating entity set, used inside the relationship set.', ar: 'مفتاح أساسي لمجموعة كيانات مشاركة، يُستخدم داخل مجموعة العلاقات.' },
            },
          ],
        },
        examples: [
          {
            title: { en: 'Why the name alone is not a key', ar: 'لماذا الاسم وحده ليس مفتاحًا' },
            description: {
              en: 'The book\'s own counter-example: two students share the name Helen Rivers, so name fails the uniqueness test and the college falls back on stno.',
              ar: 'مثال الكتاب المضاد: طالبتان تحملان الاسم Helen Rivers، فيفشل name في اختبار التفرد وتستخدم الكلية stno.',
            },
            code: `SELECT COUNT(*) FROM students WHERE name = 'Helen Rivers';  -- 2 rows: name is not a key`,
          },
          {
            title: { en: 'The key of a relationship set', ar: 'مفتاح مجموعة العلاقات' },
            description: {
              en: 'With name–telno–date_of_birth as the primary key of PATRONS and invno as the primary key of BOOKS, the book derives the primary key of LOANS; the date attribute is needed because one patron may borrow the same book more than once.',
              ar: 'باعتبار name–telno–date_of_birth مفتاحًا أساسيًا لـ PATRONS و invno مفتاحًا أساسيًا لـ BOOKS، يشتق الكتاب المفتاح الأساسي لـ LOANS؛ ويُحتاج عمود date لأن المستعير قد يستعير الكتاب نفسه أكثر من مرة.',
            },
            code: `PRIMARY KEY (LOANS) = name, telno, date_of_birth, invno, date`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Calling any uniquely-identifying set a key.', ar: 'اعتبار أي مجموعة تحدد الصفوف مفتاحًا.' },
            wrong: 'stno + name is a key because it is unique',
            correct: 'stno alone is the key; adding name breaks minimality',
            explanation: {
              en: 'A superkey is unique but not minimal. The book requires both properties, so extra attributes disqualify the set.',
              ar: 'المفتاح الفائق فريد لكنه ليس أصغر ما يمكن. الكتاب يشترط الشرطين، فالأعمدة الزائدة تُخرج المجموعة من تعريف المفتاح.',
            },
          },
          {
            mistake: { en: 'Assuming the primary key is an objective fact.', ar: 'افتراض أن المفتاح الأساسي حقيقة موضوعية.' },
            wrong: 'The database decides the primary key',
            correct: 'Choosing among the available keys is a design decision',
            explanation: {
              en: 'The book calls key selection a semantic statement about the role attributes play in the real world, made by the designer.',
              ar: 'الكتاب يصف اختيار المفتاح بأنه حكم دلالي عن دور الأعمدة في الواقع، يتخذه المصمم.',
            },
          },
        ],
        tips: {
          en: [
            'Test minimality by dropping one attribute at a time: if uniqueness survives, the attribute does not belong in the key.',
            'A relationship set\'s key starts with the keys of the entities it relates, then adds whatever it needs to tell two relationships apart.',
            'Several keys can exist; only one is primary, and the others become alternate keys.',
          ],
          ar: [
            'اختبر الحد الأدنى بحذف عمود واحد في كل مرة: إذا بقي التفرد فالعمود ليس من المفتاح.',
            'مفتاح مجموعة العلاقات يبدأ بمفاتيح الكيانات التي تربطها ثم يضيف ما يلزم للتمييز بين علاقتين.',
            'يمكن وجود عدة مفاتيح؛ واحد فقط أساسي والبقية بديلة.',
          ],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'easy',
            question: {
              en: 'Run it: how many students in this table share the name Helen Rivers? The result shows why name cannot be the key.',
              ar: 'شغّلها: كم طالبًا في هذا الجدول يحمل اسم Helen Rivers؟ النتيجة تُظهر لماذا لا يصلح name كمفتاح.',
            },
            hint: { en: 'COUNT(*) with a WHERE on the name column.', ar: 'COUNT(*) مع WHERE على عمود الاسم.' },
            starterCode: "SELECT COUNT(*) FROM students WHERE name = 'Helen Rivers';",
            solution: "SELECT COUNT(*) FROM students WHERE name = 'Helen Rivers';",
            expectedKeywords: ['COUNT', 'WHERE'],
            tables: [studentsTable],
            expectedResult: { name: 'result', columns: ['COUNT(*)'], rows: [[2]] },
            orderMatters: false,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'Which pair of properties defines a key in the book?', ar: 'أي زوج من الخصائص يعرّف المفتاح في الكتاب؟' },
            options: {
              en: ['Uniqueness and minimality', 'Uniqueness and ordering', 'Minimality and data type', 'Atomicity and minimality'],
              ar: ['التفرد والحد الأدنى', 'التفرد والترتيب', 'الحد الأدنى ونوع البيانات', 'الذرّية والحد الأدنى'],
            },
            correctIndex: 0,
            explanation: {
              en: 'Definition 2.3.1 states the unique identification property and the minimality property.',
              ar: 'التعريف 2.3.1 يذكر خاصية التفرد وخاصية الحد الأدنى.',
            },
          },
          {
            id: 'q2',
            question: { en: 'In LOANS, why is the attribute date part of the primary key?', ar: 'في LOANS، لماذا يُعد عمود date جزءًا من المفتاح الأساسي؟' },
            options: {
              en: ['Because dates are always keys', 'Because one patron may borrow the same book repeatedly', 'Because BOOKS has no key', 'Because PATRONS has two keys'],
              ar: ['لأن التواريخ دائمًا مفاتيح', 'لأن المستعير قد يستعير الكتاب نفسه أكثر من مرة', 'لأن BOOKS بلا مفتاح', 'لأن PATRONS لها مفتاحان'],
            },
            correctIndex: 1,
            explanation: {
              en: 'Without the date, repeated loans of the same book to the same patron would be indistinguishable.',
              ar: 'بدون التاريخ لا يمكن التمييز بين استعارات متكررة للكتاب نفسه لنفس المستعير.',
            },
          },
        ],
        summary: {
          en: [
            'A key is unique and minimal; extra attributes break minimality.',
            'The primary key is one chosen key; the others are alternate keys.',
            'A relationship set\'s key is built from the keys of the entities it relates plus its own attributes.',
            'A foreign key is a primary key of a participating entity set used inside the relationship set.',
          ],
          ar: [
            'المفتاح فريد وأصغر ما يمكن؛ الأعمدة الزائدة تهدم الحد الأدنى.',
            'المفتاح الأساسي واحد مُختار، والبقية مفاتيح بديلة.',
            'مفتاح مجموعة العلاقات يُبنى من مفاتيح الكيانات المشاركة وأعمدتها الخاصة.',
            'المفتاح الأجنبي مفتاح أساسي لمجموعة كيانات مشاركة يُستخدم داخل مجموعة العلاقات.',
          ],
        },
        interviewQuestions: [
          {
            question: {
              en: 'What is the difference between a superkey and a key?',
              ar: 'ما الفرق بين المفتاح الفائق والمفتاح؟',
            },
            answer: {
              en: 'A superkey only identifies rows uniquely; a key must also be minimal, so no attribute can be removed without losing uniqueness. In the book\'s terms, stno is a key for STUDENTS while stno–name is only a superkey.',
              ar: 'المفتاح الفائق يحدد الصفوف بشكل فريد فقط، أما المفتاح فيجب أن يكون أصغر ما يمكن، فلا يمكن حذف عمود دون فقدان التفرد. بمصطلحات الكتاب: stno مفتاح لـ STUDENTS بينما stno–name مجرد مفتاح فائق.',
            },
          },
        ],
      },
    ],
  },
];

export const totalDbDesignLessons = dbDesignLevels.reduce((n, l) => n + l.lessons.length, 0);
