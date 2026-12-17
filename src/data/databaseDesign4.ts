/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Database track (Units 9 and 10)
 * Unit 9  Normalization   — Elmasri & Navathe ch14
 * Unit 10 Transactions    — Elmasri & Navathe ch20
 * Sources are the publisher's chapter slide sets (© 2016 Ramez Elmasri and Shamkant B. Navathe).
 * Nothing in these lessons goes past what those chapters state.
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { LevelGroup } from './enhancedLessons';
import type { TableData } from '../sqllabs/challenges';

const empDept: TableData = {
  name: 'EMP_DEPT',
  columns: ['ssn', 'ename', 'dnumber', 'dname', 'dmgrssn'],
  rows: [
    ['123456789', 'Smith', 5, 'Research', '333445555'],
    ['333445555', 'Wong', 5, 'Research', '333445555'],
    ['999887777', 'Zelaya', 4, 'Administration', '987654321'],
    ['987654321', 'Wallace', 4, 'Administration', '987654321'],
  ],
};

const empProj: TableData = {
  name: 'EMP_PROJ',
  columns: ['ssn', 'pnumber', 'hours', 'ename', 'pname', 'plocation'],
  rows: [
    ['123456789', 1, 32.5, 'Smith', 'ProductX', 'Bellaire'],
    ['123456789', 2, 7.5, 'Smith', 'ProductY', 'Sugarland'],
    ['453453453', 1, 20, 'English', 'ProductX', 'Bellaire'],
    ['333445555', 3, 10, 'Wong', 'ProductZ', 'Houston'],
  ],
};

const accounts: TableData = {
  name: 'ACCOUNTS',
  columns: ['accno', 'owner', 'balance'],
  rows: [
    [1, 'Smith', 1000],
    [2, 'Wong', 500],
  ],
};

export const dbDesignLevels4: LevelGroup[] = [
  {
    level: 'normalization',
    title: { en: 'Unit 9 — Normalization', ar: 'الوحدة 9 — التطبيع' },
    description: {
      en: 'Functional dependencies, the four normal forms, and why a badly designed table costs you data.',
      ar: 'الاعتماديات الوظيفية وصور التطبيع الأربع، ولماذا الجدول السيئ التصميم يضيّع البيانات.',
    },
    icon: 'layers',
    color: 'from-amber-500 to-orange-600',
    lessons: [
      {
        id: 'dbd-norm-fd',
        sourceSlides: 'Elmasri & Navathe 7e ch14 — §14.2.1 definition of functional dependency; §14.3.3 keys and prime attributes',
        icon: 'layers',
        duration: '12 min',
        xp: 60,
        level: 'intermediate',
        title: { en: 'Functional Dependencies and Keys', ar: 'الاعتماديات الوظيفية والمفاتيح' },
        description: {
          en: 'The one relation the whole chapter is built on: X determines Y. Plus the key vocabulary every normal form is defined with.',
          ar: 'العلاقة الواحدة التي بُني عليها الفصل كله: X يحدد Y. ومعها مصطلحات المفاتيح التي تُعرَّف بها كل صور التطبيع.',
        },
        introduction: {
          en: 'A functional dependency X → Y holds on a relation when, for any two tuples, if they agree on X they must agree on Y: the slides write it as "if t1[X] = t2[X] then t1[Y] = t2[Y]". X is the left side and Y the right side.',
          ar: 'الاعتمادية الوظيفية X → Y تتحقق في جدول إذا كان أي صفين متفقين في X لا بد أن يتفقا في Y: تكتبها السلايدات «إذا كان t1[X] = t2[X] فإن t1[Y] = t2[Y]». وX هي الطرف الأيسر وY الطرف الأيمن.',
        },
        whyWeNeed: {
          en: 'Without this notation there is no way to say what "redundant" means, and every normal form in the chapter is defined with it. The chapter starts from a real cost: a badly designed relation suffers insertion, deletion and update anomalies, and its second guideline says to design a schema that does not suffer from them.',
          ar: 'بدون هذا الترميز لا توجد طريقة لقول ما معنى «تكرار»، وكل صور التطبيع في الفصل تُعرَّف به. ويبدأ الفصل من تكلفة حقيقية: الجدول السيئ التصميم يعاني شذوذ الإدخال والحذف والتعديل، وقاعدته الثانية أن نصمم مخططًا لا يعاني منها.',
        },
        realWorldAnalogy: {
          en: 'In the chapter\'s EMP_DEPT, ssn → ename and ssn → dnumber, while dnumber → dname and dnumber → dmgrssn. Because a whole department shares one dnumber, its name and manager SSN are repeated in every employee row of that department.',
          ar: 'في جدول EMP_DEPT من الفصل: ssn → ename و ssn → dnumber، بينما dnumber → dname و dnumber → dmgrssn. ولأن القسم كله يشترك في dnumber واحد، يتكرر اسمه ورقم مديره في كل صف موظف داخل القسم.',
        },
        concept: {
          en: 'A dependency is trivial when the right side is part of the left side. Keys are defined from the same idea: a superkey is a set of attributes whose values are unique across tuples; a key is a superkey you cannot shrink, because removing any attribute stops it being a superkey; when there is more than one key each is a candidate key, one of them is chosen as the primary key and the rest are secondary keys. A prime attribute belongs to some candidate key; every other attribute is nonprime. Those two words are what 2NF, 3NF and BCNF are written with.',
          ar: 'الاعتمادية بديهية (trivial) عندما يكون الطرف الأيمن جزءًا من الأيسر. والمفاتيح تُعرَّف من الفكرة نفسها: المفتاح الفائق (superkey) مجموعة أعمدة قيمها فريدة في كل الصفوف؛ والمفتاح (key) مفتاح فائق لا يمكن تصغيره، لأن حذف أي عمود يفقده صفته؛ وإذا وُجد أكثر من مفتاح فكل واحد مفتاح مرشح (candidate key)، ويُختار أحدها مفتاحًا أساسيًا والباقي مفاتيح ثانوية. والعمود الأساسي (prime) ينتمي إلى مفتاح مرشح، وما عدا ذلك غير أساسي (nonprime). وهاتان الكلمتان هما ما تُكتب به 2NF و3NF وBCNF.',
        },
        syntax: {
          template: 'X → Y        superkey ⊇ key ⊇ candidate key        prime / nonprime attribute',
          parts: [
            { code: 'X → Y', explanation: { en: 'Agreement on X forces agreement on Y. It is a rule about the schema, not about the rows you happen to have today.', ar: 'الاتفاق في X يفرض الاتفاق في Y. وهي قاعدة على المخطط لا على الصفوف الموجودة اليوم.' } },
            { code: 'superkey → key', explanation: { en: 'Every key is a superkey; a key is a superkey with no attribute you can drop.', ar: 'كل مفتاح مفتاح فائق؛ والمفتاح مفتاح فائق لا يمكن حذف عمود منه.' } },
            { code: 'prime', explanation: { en: 'Member of some candidate key. Nonprime means member of none.', ar: 'عضو في مفتاح مرشح ما. وغير الأساسي لا ينتمي لأي منها.' } },
          ],
        },
        examples: [
          {
            title: { en: 'Reading the dependencies off EMP_DEPT', ar: 'قراءة الاعتماديات من EMP_DEPT' },
            description: {
              en: 'Two employees in Research share dnumber 5, so dname and dmgrssn are stored twice. That is the redundancy the next two lessons remove.',
              ar: 'موظفان في Research يشتركان في dnumber = 5، فيُخزَّن dname و dmgrssn مرتين. وهذا هو التكرار الذي تزيله الدرسان التاليان.',
            },
            code: `SELECT ssn, ename, dnumber, dname, dmgrssn
FROM   EMP_DEPT
ORDER  BY dnumber, ssn;`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Treating a dependency you happen to see in the current rows as a rule of the schema.', ar: 'اعتبار اعتمادية ظهرت في الصفوف الحالية قاعدةً للمخطط.' },
            wrong: 'The rows happen to agree, so X → Y',
            correct: 'X → Y only if every legal state of the schema must agree',
            explanation: {
              en: 'A functional dependency constrains all possible states of the relation, which is why the slides define it over "any two tuples t1 and t2 in any legal relation state r".',
              ar: 'الاعتمادية الوظيفية تقيّد كل حالات العلاقة الممكنة، ولهذا تعرّفها السلايدات على «أي صفين t1 و t2 في أي حالة قانونية r».',
            },
          },
        ],
        tips: {
          en: [
            'Ask which attributes are prime before you classify any normal form: the definitions switch on that word.',
            'A key you cannot shrink is a key; a key plus any extra column is only a superkey.',
          ],
          ar: [
            'اسأل أي الأعمدة أساسية قبل أن تصنّف أي صورة تطبيع: التعريفات تدور على هذه الكلمة.',
            'المفتاح الذي لا يمكن تصغيره مفتاح؛ وإضافة أي عمود إليه تجعله مفتاحًا فائقًا فقط.',
          ],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'easy',
            question: {
              en: 'Show the redundancy dnumber → dname creates: return each department number once with its name, ordered by department number.',
              ar: 'أظهر التكرار الذي تسببه dnumber → dname: أرجع رقم كل قسم مرة واحدة مع اسمه، مرتبًا برقم القسم.',
            },
            hint: { en: 'One row per department means DISTINCT, not one row per employee.', ar: 'صف واحد لكل قسم يعني DISTINCT لا صفًا لكل موظف.' },
            starterCode: 'SELECT DISTINCT dnumber, dname\nFROM   EMP_DEPT\nORDER  BY dnumber;',
            solution: 'SELECT DISTINCT dnumber, dname FROM EMP_DEPT ORDER BY dnumber;',
            expectedKeywords: ['DISTINCT'],
            tables: [empDept],
            expectedResult: {
              name: 'result',
              columns: ['dnumber', 'dname'],
              rows: [
                [4, 'Administration'],
                [5, 'Research'],
              ],
            },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'What exactly does X → Y mean?', ar: 'ما معنى X → Y بالضبط؟' },
            options: {
              en: [
                'Any two tuples that agree on X must also agree on Y',
                'Y is a key of the relation',
                'Every row has a different value of X',
                'X and Y must be single attributes',
              ],
              ar: [
                'أي صفين يتفقان في X لا بد أن يتفقا في Y',
                'Y مفتاح في الجدول',
                'كل صف له قيمة مختلفة في X',
                'يجب أن يكون X وY عمودين مفردين',
              ],
            },
            correctIndex: 0,
            explanation: {
              en: 'The slides state it as: if t1[X] = t2[X] then t1[Y] = t2[Y]. Nothing is said about X being unique, and X and Y can be sets of attributes.',
              ar: 'تذكرها السلايدات: إذا كان t1[X] = t2[X] فإن t1[Y] = t2[Y]. ولا شيء عن كون X فريدًا، ويمكن أن يكون X وY مجموعتين من الأعمدة.',
            },
          },
          {
            id: 'q2',
            question: { en: 'A set of attributes whose values are unique across all tuples is called what?', ar: 'ماذا نسمي مجموعة أعمدة قيمها فريدة في كل الصفوف؟' },
            options: {
              en: ['A superkey', 'A foreign key', 'A prime attribute', 'A domain'],
              ar: ['مفتاح فائق', 'مفتاح خارجي', 'عمود أساسي', 'نطاق'],
            },
            correctIndex: 0,
            explanation: {
              en: 'That is the definition of a superkey; it becomes a key only when no attribute can be removed from it.',
              ar: 'هذا تعريف المفتاح الفائق، ويصبح مفتاحًا فقط عندما لا يمكن حذف أي عمود منه.',
            },
          },
        ],
        summary: {
          en: [
            'X → Y holds when agreement on X forces agreement on Y, in every legal state.',
            'Superkey: unique values. Key: a superkey with nothing removable.',
            'Candidate keys are the minimal keys; one becomes primary, the rest secondary.',
            'Prime attributes belong to some candidate key; the rest are nonprime.',
          ],
          ar: [
            'X → Y تتحقق عندما يفرض الاتفاق في X الاتفاق في Y، في كل حالة قانونية.',
            'المفتاح الفائق: قيم فريدة. والمفتاح: مفتاح فائق لا يمكن حذف شيء منه.',
            'المفاتيح المرشحة هي المفاتيح الصغرى؛ أحدها يصبح أساسيًا والباقي ثانويًا.',
            'الأعمدة الأساسية تنتمي إلى مفتاح مرشح، وما عداها غير أساسي.',
          ],
        },
        interviewQuestions: [],
      },

      {
        id: 'dbd-norm-1nf-2nf',
        sourceSlides: 'Elmasri & Navathe 7e ch14 — §14.3.4 first normal form; §14.3.5 second normal form',
        icon: 'table',
        duration: '13 min',
        xp: 65,
        level: 'intermediate',
        title: { en: '1NF and 2NF: Atomic Values and the Whole Key', ar: 'الصورة الأولى والثانية: القيم الذرّية والمفتاح كله' },
        description: {
          en: 'No repeating groups, then no attribute that depends on only part of a composite key.',
          ar: 'لا مجموعات متكررة، ثم لا عمود يعتمد على جزء من مفتاح مركّب فقط.',
        },
        introduction: {
          en: 'First normal form forbids composite attributes, multivalued attributes and nested relations: every value in a tuple must be atomic. The slides call this part of the definition of a relation, which is why most relational systems only accept relations that are in 1NF.',
          ar: 'الصورة الأولى تمنع الأعمدة المركّبة والأعمدة متعددة القيم والعلاقات المتداخلة: كل قيمة في الصف يجب أن تكون ذرّية. وتعتبرها السلايدات جزءًا من تعريف العلاقة نفسها، ولهذا تقبل معظم الأنظمة العلاقية العلاقات التي في الصورة الأولى فقط.',
        },
        whyWeNeed: {
          en: 'A repeating group cannot be queried, joined or constrained: you cannot ask "which projects does this employee work on" of a column that holds a list. And once values are atomic, the second question appears: does every attribute depend on the whole key, or only on part of it?',
          ar: 'المجموعة المتكررة لا يمكن الاستعلام عنها ولا وصلها ولا تقييدها: لا تستطيع أن تسأل «في أي مشاريع يعمل هذا الموظف» عن عمود يحمل قائمة. وبعد أن تصبح القيم ذرّية يظهر السؤال الثاني: هل كل عمود يعتمد على المفتاح كله أم على جزء منه فقط؟',
        },
        realWorldAnalogy: {
          en: 'EMP_PROJ after normalization to 1NF has one row per employee-project pair: key (ssn, pnumber) with hours, plus ename which depends on ssn alone and pname, plocation which depend on pnumber alone. The key is composite, and three of its attributes do not need the whole key.',
          ar: 'جدول EMP_PROJ بعد التطبيع إلى الصورة الأولى صف واحد لكل زوج (موظف، مشروع): المفتاح (ssn, pnumber) ومعه hours، ثم ename الذي يعتمد على ssn وحده و pname و plocation اللذان يعتمدان على pnumber وحده. المفتاح مركّب، وثلاثة أعمدة لا تحتاج المفتاح كله.',
        },
        concept: {
          en: 'The second normal form is defined with a partial dependency: an attribute depends on part of a composite key instead of the whole key. The slides give the informal ladder that makes this memorable: in 1NF all attributes depend on the key, in 2NF all attributes depend on the whole key, in 3NF all attributes depend on nothing but the key. The fix is decomposition: split the relation so that each non-key attribute stays with the part of the key it actually needs, and keep a copy of that key part in the main table.',
          ar: 'الصورة الثانية تُعرَّف بالاعتمادية الجزئية: عمود يعتمد على جزء من مفتاح مركّب بدل المفتاح كله. وتعطي السلايدات السلم غير الرسمي الذي يسهل تذكّره: في الصورة الأولى كل الأعمدة تعتمد على المفتاح، وفي الثانية كل الأعمدة تعتمد على المفتاح كله، وفي الثالثة لا تعتمد إلا على المفتاح. والحل هو التفكيك: نقسم الجدول بحيث يبقى كل عمود غير مفتاح مع الجزء الذي يحتاجه فعلًا، ونحتفظ بنسخة من ذلك الجزء في الجدول الأساسي.',
        },
        syntax: {
          template: '1NF: atomic values only      2NF: no partial dependency on a composite key',
          parts: [
            { code: 'atomic', explanation: { en: 'No lists, no nested tables, no composite attributes inside one column.', ar: 'لا قوائم ولا جداول متداخلة ولا أعمدة مركّبة داخل عمود واحد.' } },
            { code: 'partial', explanation: { en: 'A nonprime attribute that needs only part of a composite key. That is the 2NF violation.', ar: 'عمود غير أساسي يحتاج جزءًا من مفتاح مركّب فقط. وهذا هو خرق الصورة الثانية.' } },
            { code: 'decompose', explanation: { en: 'Move each partial dependency into its own relation keyed by the part it depends on.', ar: 'انقل كل اعتمادية جزئية إلى علاقة خاصة مفتاحها الجزء الذي تعتمد عليه.' } },
          ],
        },
        examples: [
          {
            title: { en: 'One row per employee-project pair', ar: 'صف واحد لكل زوج موظف ومشروع' },
            description: {
              en: 'The 1NF table is correct and still redundant: Smith\'s name is stored twice and ProductX\'s location twice. Decomposing removes the repetition without losing a fact.',
              ar: 'جدول الصورة الأولى صحيح ومع ذلك مكرر: اسم Smith مخزّن مرتين وموقع ProductX مرتين. والتفكيك يزيل التكرار دون فقد أي معلومة.',
            },
            code: `SELECT pname, COUNT(*) AS rows_count
FROM   EMP_PROJ
GROUP  BY pname
ORDER  BY pname;`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Storing several values in one column to "avoid extra tables".', ar: 'تخزين عدة قيم في عمود واحد «لتجنب جداول إضافية».' },
            wrong: 'projects = "ProductX, ProductY"',
            correct: 'One row per (ssn, pnumber)',
            explanation: {
              en: 'A multivalued attribute is exactly what 1NF disallows, and it makes every query on that value a string operation instead of a join.',
              ar: 'العمود متعدد القيم هو بالضبط ما تمنعه الصورة الأولى، ويحوّل كل استعلام على تلك القيمة إلى عملية نصية بدل وصل.',
            },
          },
        ],
        tips: {
          en: [
            'If the key is a single column, there is nothing to be partial about: 2NF is automatically satisfied.',
            'After decomposition, the original relation can be rebuilt by joining on the key parts you kept.',
          ],
          ar: [
            'إذا كان المفتاح عمودًا واحدًا فلا وجود لاعتمادية جزئية: الصورة الثانية متحققة تلقائيًا.',
            'بعد التفكيك يمكن إعادة بناء الجدول الأصلي بالوصل على أجزاء المفتاح التي احتفظت بها.',
          ],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'medium',
            question: {
              en: 'Prove the partial dependency pnumber → pname: return each project name with the number of rows that mention it, ordered by project name.',
              ar: 'أثبت الاعتمادية الجزئية pnumber → pname: أرجع اسم كل مشروع مع عدد الصفوف التي تذكره، مرتبًا باسم المشروع.',
            },
            hint: { en: 'Group by the attribute the dependency points at, not by the whole key.', ar: 'جمّع على العمود الذي تشير إليه الاعتمادية، لا على المفتاح كله.' },
            starterCode: 'SELECT pname, COUNT(*) AS rows_count\nFROM   EMP_PROJ\nGROUP  BY pname\nORDER  BY pname;',
            solution: 'SELECT pname, COUNT(*) AS rows_count FROM EMP_PROJ GROUP BY pname ORDER BY pname;',
            expectedKeywords: ['GROUP BY', 'COUNT'],
            tables: [empProj],
            expectedResult: {
              name: 'result',
              columns: ['pname', 'rows_count'],
              rows: [
                ['ProductX', 2],
                ['ProductY', 1],
                ['ProductZ', 1],
              ],
            },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'Which attribute violates 2NF in EMP_PROJ with key (ssn, pnumber)?', ar: 'أي عمود يخرق الصورة الثانية في EMP_PROJ الذي مفتاحه (ssn, pnumber)؟' },
            options: {
              en: ['hours', 'ename', 'ssn', 'pnumber'],
              ar: ['hours', 'ename', 'ssn', 'pnumber'],
            },
            correctIndex: 1,
            explanation: {
              en: 'ename depends on ssn alone, which is part of the key. hours needs both parts, so it is fine.',
              ar: 'ename يعتمد على ssn وحده وهو جزء من المفتاح. أما hours فيحتاج الجزأين، فهو سليم.',
            },
          },
          {
            id: 'q2',
            question: { en: 'What does 1NF forbid?', ar: 'ما الذي تمنعه الصورة الأولى؟' },
            options: {
              en: ['Composite, multivalued and nested attributes', 'Foreign keys', 'Tables with more than one key', 'NULL values'],
              ar: ['الأعمدة المركّبة ومتعددة القيم والمتداخلة', 'المفاتيح الخارجية', 'الجداول التي لها أكثر من مفتاح', 'قيم NULL'],
            },
            correctIndex: 0,
            explanation: {
              en: 'The slides list exactly those three: composite attributes, multivalued attributes, nested relations.',
              ar: 'تسرد السلايدات هذه الثلاثة بالضبط: الأعمدة المركّبة، ومتعددة القيم، والعلاقات المتداخلة.',
            },
          },
        ],
        summary: {
          en: [
            '1NF: every value atomic, no repeating groups or nested relations.',
            '2NF: no nonprime attribute depends on only part of a composite key.',
            'The informal ladder: 1NF the key, 2NF the whole key, 3NF nothing but the key.',
            'Decomposition removes the repetition; joining the key parts rebuilds the original.',
          ],
          ar: [
            'الصورة الأولى: كل قيمة ذرّية، بلا مجموعات متكررة أو علاقات متداخلة.',
            'الصورة الثانية: لا عمود غير أساسي يعتمد على جزء من مفتاح مركّب فقط.',
            'السلم غير الرسمي: الأولى المفتاح، الثانية المفتاح كله، الثالثة لا شيء غير المفتاح.',
            'التفكيك يزيل التكرار؛ والوصل على أجزاء المفتاح يعيد بناء الأصل.',
          ],
        },
        interviewQuestions: [],
      },

      {
        id: 'dbd-norm-3nf-bcnf',
        sourceSlides: 'Elmasri & Navathe 7e ch14 — §14.3.6 third normal form; §14.5 Boyce-Codd normal form',
        icon: 'star',
        duration: '13 min',
        xp: 70,
        level: 'advanced',
        title: { en: '3NF and BCNF: Nothing But the Key', ar: 'الصورة الثالثة وBCNF: لا شيء غير المفتاح' },
        description: {
          en: 'Transitive dependencies, the exception that surprises everyone, and the normal form that is stricter than 3NF.',
          ar: 'الاعتماديات المتعدية، والاستثناء الذي يفاجئ الجميع، وصورة التطبيع الأشد من الثالثة.',
        },
        introduction: {
          en: 'A transitive dependency is a dependency X → Z you can derive from two others, X → Y and Y → Z. A relation is in third normal form when it is in 2NF and no nonprime attribute is transitively dependent on the primary key.',
          ar: 'الاعتمادية المتعدية هي اعتمادية X → Z يمكن استنتاجها من اثنتين: X → Y و Y → Z. والعلاقة في الصورة الثالثة إذا كانت في الثانية ولا يوجد عمود غير أساسي يعتمد اعتمادًا متعديًا على المفتاح الأساسي.',
        },
        whyWeNeed: {
          en: 'The chapter\'s example is SSN → DMGRSSN, which holds only because SSN → DNUMBER and DNUMBER → DMGRSSN. Storing the manager SSN next to every employee means one change of manager has to be written to many rows, and a missed row leaves two different answers in the same table.',
          ar: 'مثال الفصل هو SSN → DMGRSSN، وهي تتحقق فقط لأن SSN → DNUMBER و DNUMBER → DMGRSSN. وتخزين رقم المدير بجوار كل موظف يعني أن تغيير المدير يجب كتابته في صفوف كثيرة، وأي صف يُنسى يترك إجابتين مختلفتين في الجدول نفسه.',
        },
        realWorldAnalogy: {
          en: 'SSN → ENAME is not transitive, because there is no set of attributes X with SSN → X and X → ENAME. SSN → DMGRSSN is, because dnumber sits in the middle.',
          ar: 'SSN → ENAME ليست متعدية، لأنه لا توجد مجموعة أعمدة X بحيث SSN → X و X → ENAME. أما SSN → DMGRSSN فمتعدية لأن dnumber تقع في المنتصف.',
        },
        concept: {
          en: 'The chapter adds a note that decides most exam questions: in X → Y and Y → Z with X as the primary key, it is a problem only if Y is not a candidate key. When Y is a candidate key the transitive dependency is harmless, and the slides illustrate it with EMP (SSN, Emp#, Salary) where SSN → Emp# → Salary and Emp# is itself a candidate key. Boyce-Codd normal form removes that leniency: a relation is in BCNF when, for every dependency X → A that holds, X is a superkey. Each normal form is strictly stronger than the one before: every BCNF relation is in 3NF, every 3NF relation is in 2NF, every 2NF relation is in 1NF, and there exist relations that are in 3NF but not in BCNF.',
          ar: 'ويضيف الفصل ملاحظة تحسم معظم أسئلة الامتحان: في X → Y و Y → Z والمفتاح الأساسي هو X، تكون المشكلة فقط إذا لم يكن Y مفتاحًا مرشحًا. وإذا كان Y مفتاحًا مرشحًا فالاعتمادية المتعدية غير ضارة، وتوضحها السلايدات بـ EMP (SSN, Emp#, Salary) حيث SSN → Emp# → Salary و Emp# نفسها مفتاح مرشح. أما BCNF فتلغي هذا التساهل: العلاقة في BCNF إذا كان كل اعتمادية X → A تحقق فيها تجعل X مفتاحًا فائقًا. وكل صورة أقوى تمامًا من سابقتها: كل علاقة في BCNF هي في الثالثة، وكل الثالثة في الثانية، وكل الثانية في الأولى، وتوجد علاقات في الثالثة وليست في BCNF.',
        },
        syntax: {
          template: 'X → Y, Y → Z  ⇒  X → Z (transitive)       BCNF: every X → A has X as a superkey',
          parts: [
            { code: 'transitive', explanation: { en: 'Two dependencies chained through a middle attribute. A 3NF violation only when the middle is not a candidate key.', ar: 'اعتماديتان متسلسلتان عبر عمود أوسط. وتخرق الثالثة فقط إذا لم يكن الأوسط مفتاحًا مرشحًا.' } },
            { code: 'BCNF', explanation: { en: 'Stricter than 3NF: the left side of every dependency must be a superkey, with no exception.', ar: 'أشد من الثالثة: الطرف الأيسر لكل اعتمادية يجب أن يكون مفتاحًا فائقًا، بلا استثناء.' } },
          ],
        },
        examples: [
          {
            title: { en: 'The repetition the transitive dependency creates', ar: 'التكرار الذي تسببه الاعتمادية المتعدية' },
            description: {
              en: 'Two employees per department means the manager SSN is written twice. Split it into EMP(ssn, ename, dnumber) and DEPT(dnumber, dname, dmgrssn) and a manager change touches one row.',
              ar: 'موظفان في كل قسم يعني أن رقم المدير مكتوب مرتين. اقسمه إلى EMP(ssn, ename, dnumber) و DEPT(dnumber, dname, dmgrssn) فيصبح تغيير المدير في صف واحد.',
            },
            code: `SELECT dnumber, dmgrssn, COUNT(*) AS employees
FROM   EMP_DEPT
GROUP  BY dnumber, dmgrssn
ORDER  BY dnumber;`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Calling every chain of dependencies a 3NF violation.', ar: 'وصف كل سلسلة اعتماديات بأنها خرق للصورة الثالثة.' },
            wrong: 'SSN → Emp# → Salary violates 3NF',
            correct: 'Harmless, because Emp# is a candidate key',
            explanation: {
              en: 'The slides state the exception explicitly: when the middle attribute is a candidate key there is no problem. BCNF, not 3NF, is the form that rejects it.',
              ar: 'تذكر السلايدات الاستثناء صراحة: إذا كان العمود الأوسط مفتاحًا مرشحًا فلا مشكلة. والصورة التي ترفض ذلك هي BCNF لا الثالثة.',
            },
          },
        ],
        tips: {
          en: [
            'Test 3NF with the middle attribute: is it a candidate key? If yes, stop worrying.',
            'BCNF is the safe target when the schema has overlapping candidate keys.',
          ],
          ar: [
            'اختبر الثالثة بالعمود الأوسط: هل هو مفتاح مرشح؟ إن كان كذلك فلا قلق.',
            'BCNF هي الهدف الآمن عندما يكون للمخطط مفاتيح مرشحة متداخلة.',
          ],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'medium',
            question: {
              en: 'Show the transitive dependency ssn → dnumber → dmgrssn: return each department number with its manager SSN and the number of employees in it, ordered by department number.',
              ar: 'أظهر الاعتمادية المتعدية ssn → dnumber → dmgrssn: أرجع رقم كل قسم مع رقم مديره وعدد موظفيه، مرتبًا برقم القسم.',
            },
            hint: { en: 'Group by the department and its manager together, then count rows.', ar: 'جمّع على القسم ومديره معًا ثم عدّ الصفوف.' },
            starterCode: 'SELECT dnumber, dmgrssn, COUNT(*) AS employees\nFROM   EMP_DEPT\nGROUP  BY dnumber, dmgrssn\nORDER  BY dnumber;',
            solution: 'SELECT dnumber, dmgrssn, COUNT(*) AS employees FROM EMP_DEPT GROUP BY dnumber, dmgrssn ORDER BY dnumber;',
            expectedKeywords: ['GROUP BY'],
            tables: [empDept],
            expectedResult: {
              name: 'result',
              columns: ['dnumber', 'dmgrssn', 'employees'],
              rows: [
                [4, '987654321', 2],
                [5, '333445555', 2],
              ],
            },
            orderMatters: true,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'A relation is in BCNF when…', ar: 'العلاقة تكون في BCNF عندما…' },
            options: {
              en: [
                'for every dependency X → A that holds, X is a superkey',
                'it has no composite key',
                'every attribute is prime',
                'it has no foreign keys',
              ],
              ar: [
                'يكون X مفتاحًا فائقًا لكل اعتمادية X → A تحقق فيها',
                'لا يكون لها مفتاح مركّب',
                'يكون كل عمود أساسيًا',
                'لا يكون فيها مفاتيح خارجية',
              ],
            },
            correctIndex: 0,
            explanation: {
              en: 'That is the chapter\'s definition of BCNF, word for word.',
              ar: 'هذا تعريف الفصل لـ BCNF حرفيًا.',
            },
          },
          {
            id: 'q2',
            question: { en: 'Which statement about the normal forms is true?', ar: 'أي عبارة عن صور التطبيع صحيحة؟' },
            options: {
              en: [
                'Every BCNF relation is in 3NF, but not every 3NF relation is in BCNF',
                'Every 3NF relation is in BCNF',
                'BCNF and 3NF are the same thing',
                '2NF is stricter than 3NF',
              ],
              ar: [
                'كل علاقة في BCNF هي في الثالثة، وليس كل علاقة في الثالثة في BCNF',
                'كل علاقة في الثالثة هي في BCNF',
                'BCNF والثالثة شيء واحد',
                'الثانية أشد من الثالثة',
              ],
            },
            correctIndex: 0,
            explanation: {
              en: 'The slides say each form is strictly stronger than the previous one, and that relations in 3NF but not BCNF exist.',
              ar: 'تقول السلايدات إن كل صورة أقوى تمامًا من سابقتها، وإن هناك علاقات في الثالثة وليست في BCNF.',
            },
          },
        ],
        summary: {
          en: [
            'Transitive dependency: X → Y and Y → Z give X → Z.',
            '3NF: in 2NF, with no nonprime attribute transitively dependent on the key.',
            'The exception: harmless when the middle attribute is a candidate key.',
            'BCNF: every left side is a superkey. BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF.',
          ],
          ar: [
            'الاعتمادية المتعدية: X → Y و Y → Z تعطيان X → Z.',
            'الثالثة: في الثانية، ولا عمود غير أساسي يعتمد اعتمادًا متعديًا على المفتاح.',
            'الاستثناء: غير ضارة إذا كان العمود الأوسط مفتاحًا مرشحًا.',
            'BCNF: كل طرف أيسر مفتاح فائق. وBCNF ⊂ الثالثة ⊂ الثانية ⊂ الأولى.',
          ],
        },
        interviewQuestions: [],
      },
    ],
  },

  {
    level: 'transactions',
    title: { en: 'Unit 10 — Transactions', ar: 'الوحدة 10 — المعاملات' },
    description: {
      en: 'What a transaction is, the states it moves through, and the four properties the database promises you.',
      ar: 'ما هي المعاملة، والحالات التي تمر بها، والخصائص الأربع التي تضمنها قاعدة البيانات.',
    },
    icon: 'refresh',
    color: 'from-sky-500 to-indigo-600',
    lessons: [
      {
        id: 'dbd-tx-concept',
        sourceSlides: 'Elmasri & Navathe 7e ch20 — transaction states, the commit point, and the ACID properties',
        icon: 'refresh',
        duration: '12 min',
        xp: 60,
        level: 'intermediate',
        title: { en: 'Transactions, States and ACID', ar: 'المعاملات وحالاتها وخصائص ACID' },
        description: {
          en: 'One unit of work: where it starts, where it commits, and what the database guarantees either way.',
          ar: 'وحدة عمل واحدة: من أين تبدأ، وأين تُثبَّت، وماذا تضمن قاعدة البيانات في الحالتين.',
        },
        introduction: {
          en: 'A transaction is a sequence of operations that forms one logical unit of work. The chapter separates the statements that begin and end it, and treats COMMIT and ROLLBACK (abort) as the two ways out: one makes the work permanent, the other undoes it.',
          ar: 'المعاملة سلسلة من العمليات تشكّل وحدة عمل منطقية واحدة. ويفصل الفصل بين الجمل التي تبدأها وتنهيها، ويعتبر COMMIT و ROLLBACK (أو abort) المخرجين: أحدهما يجعل العمل دائمًا والآخر يلغيه.',
        },
        whyWeNeed: {
          en: 'Without a unit of work there is no way to say "either both accounts change or neither does". The chapter\'s state diagram exists because a transaction can fail in the middle, and the database has to know which operations are safe to keep.',
          ar: 'بدون وحدة عمل لا توجد طريقة لقول «إما أن يتغير الحسابان أو لا يتغير أي منهما». ومخطط الحالات في الفصل موجود لأن المعاملة قد تفشل في منتصفها، ولابد أن تعرف قاعدة البيانات أي العمليات يجوز الاحتفاظ بها.',
        },
        realWorldAnalogy: {
          en: 'A transfer of 200 from account 1 to account 2 is two updates. Between them the total is wrong, so the pair must be treated as one object: commit both, or roll both back.',
          ar: 'تحويل 200 من الحساب 1 إلى الحساب 2 هو تعديلان. وبينهما يكون الإجمالي خاطئًا، فيجب معاملة الاثنين كشيء واحد: إما تثبيت الاثنين أو التراجع عن الاثنين.',
        },
        concept: {
          en: 'A transaction moves through states: active while it executes, then partially committed once its last statement has run, then committed after its commit record reaches the log and the transaction passes its commit point; a failure before that point sends it to the failed state and then to abort, where the changes are rolled back. The ACID properties name the guarantees: atomicity (all or nothing), consistency (a transaction takes the database from one consistent state to another), isolation (concurrent transactions do not see each other\'s partial work) and durability (committed work survives a failure).',
          ar: 'تمر المعاملة بحالات: نشطة أثناء تنفيذها، ثم مثبَّتة جزئيًا بعد آخر جملة فيها، ثم مثبَّتة بعد أن يصل سجل التثبيت إلى السجل (log) وتتجاوز نقطة التثبيت؛ وأي فشل قبل تلك النقطة ينقلها إلى حالة الفشل ثم الإلغاء حيث تُلغى تغييراتها. وتسمّي خصائص ACID الضمانات: الذرّية (الكل أو لا شيء)، والاتساق (تنقل المعاملة قاعدة البيانات من حالة متسقة إلى أخرى)، والعزل (المعاملات المتزامنة لا ترى عمل بعضها الجزئي)، والدوام (العمل المثبَّت يبقى بعد الفشل).',
        },
        syntax: {
          template: 'BEGIN  …  COMMIT | ROLLBACK        states: active → partially committed → committed | failed → aborted',
          parts: [
            { code: 'COMMIT', explanation: { en: 'Writes the commit record and makes the work permanent once the commit point is passed.', ar: 'يكتب سجل التثبيت ويجعل العمل دائمًا بعد تجاوز نقطة التثبيت.' } },
            { code: 'ROLLBACK', explanation: { en: 'Aborts the transaction and undoes its changes.', ar: 'يلغي المعاملة ويلغي تغييراتها.' } },
            { code: 'commit point', explanation: { en: 'The moment the commit record reaches the log; before it, the transaction can still be rolled back.', ar: 'لحظة وصول سجل التثبيت إلى السجل؛ وقبلها يمكن إلغاء المعاملة.' } },
          ],
        },
        examples: [
          {
            title: { en: 'The invariant a transfer must keep', ar: 'الثابت الذي يجب أن يحافظ عليه التحويل' },
            description: {
              en: 'This total is the number a correct transfer cannot change: it must be the same before and after, whatever happens in between.',
              ar: 'هذا الإجمالي هو الرقم الذي لا يمكن لتحويل صحيح تغييره: يجب أن يبقى نفسه قبل وبعد، أيًا كان ما يحدث في المنتصف.',
            },
            code: `SELECT SUM(balance) AS total FROM ACCOUNTS;`,
          },
        ],
        commonMistakes: [
          {
            mistake: { en: 'Treating a set of statements as a transaction because they are in one script.', ar: 'اعتبار مجموعة جمل معاملةً لأنها في ملف واحد.' },
            wrong: 'Two separate statements that happen to run next to each other',
            correct: 'An explicit transaction with one commit or rollback at the end',
            explanation: {
              en: 'Atomicity is a property of the transaction boundary, and the boundary is what BEGIN and COMMIT or ROLLBACK define.',
              ar: 'الذرّية خاصية لحدود المعاملة، والحدود هي ما تحددها BEGIN و COMMIT أو ROLLBACK.',
            },
          },
        ],
        tips: {
          en: [
            'Name the property each failure breaks: a half-applied transfer breaks atomicity, a read of uncommitted data breaks isolation.',
            'Durability is a promise about the log, not about the moment you see the row in a query.',
          ],
          ar: [
            'سمِّ الخاصية التي يخرقها كل فشل: تحويل نصف مطبق يخرق الذرّية، وقراءة بيانات غير مثبَّتة تخرق العزل.',
            'الدوام وعد عن السجل (log)، لا عن اللحظة التي ترى فيها الصف في استعلام.',
          ],
        },
        practice: [
          {
            id: 'p1',
            difficulty: 'easy',
            question: {
              en: 'Return the total balance across all accounts: the number a correct transfer must leave unchanged.',
              ar: 'أرجع إجمالي الأرصدة في كل الحسابات: الرقم الذي يجب أن يبقى كما هو بعد أي تحويل صحيح.',
            },
            hint: { en: 'One aggregate over the whole table, no grouping.', ar: 'دالة تجميع واحدة على الجدول كله، بلا تجميع.' },
            starterCode: 'SELECT SUM(balance) AS total FROM ACCOUNTS;',
            solution: 'SELECT SUM(balance) AS total FROM ACCOUNTS;',
            expectedKeywords: ['SUM'],
            tables: [accounts],
            expectedResult: {
              name: 'result',
              columns: ['total'],
              rows: [[1500]],
            },
            orderMatters: false,
          },
        ],
        quiz: [
          {
            id: 'q1',
            question: { en: 'Which property guarantees that a failed transaction leaves no partial changes?', ar: 'أي خاصية تضمن ألا تترك المعاملة الفاشلة تغييرات جزئية؟' },
            options: {
              en: ['Atomicity', 'Durability', 'Isolation', 'Consistency'],
              ar: ['الذرّية', 'الدوام', 'العزل', 'الاتساق'],
            },
            correctIndex: 0,
            explanation: {
              en: 'Atomicity is the all-or-nothing rule: either every operation of the transaction takes effect or none does.',
              ar: 'الذرّية هي قاعدة الكل أو لا شيء: إما أن تُنفَّذ كل عمليات المعاملة أو لا شيء منها.',
            },
          },
          {
            id: 'q2',
            question: { en: 'What happens at the commit point?', ar: 'ماذا يحدث عند نقطة التثبيت؟' },
            options: {
              en: [
                'The commit record has reached the log and the transaction is committed',
                'The first statement of the transaction runs',
                'The transaction enters the active state',
                'The changes are rolled back',
              ],
              ar: [
                'يصل سجل التثبيت إلى السجل وتصبح المعاملة مثبَّتة',
                'تُنفَّذ أول جملة في المعاملة',
                'تدخل المعاملة الحالة النشطة',
                'تُلغى التغييرات',
              ],
            },
            correctIndex: 0,
            explanation: {
              en: 'The chapter ties the commit point to the commit record reaching the log; after it the transaction cannot be rolled back.',
              ar: 'يربط الفصل نقطة التثبيت بوصول سجل التثبيت إلى السجل؛ وبعدها لا يمكن إلغاء المعاملة.',
            },
          },
        ],
        summary: {
          en: [
            'A transaction is one logical unit of work, ended by COMMIT or ROLLBACK.',
            'States: active, partially committed, committed; or failed then aborted.',
            'ACID: atomicity, consistency, isolation, durability.',
            'The commit point is when the commit record reaches the log.',
          ],
          ar: [
            'المعاملة وحدة عمل منطقية واحدة تنتهي بـ COMMIT أو ROLLBACK.',
            'الحالات: نشطة، مثبَّتة جزئيًا، مثبَّتة؛ أو فاشلة ثم ملغاة.',
            'ACID: الذرّية والاتساق والعزل والدوام.',
            'نقطة التثبيت هي لحظة وصول سجل التثبيت إلى السجل.',
          ],
        },
        interviewQuestions: [],
      },
    ],
  },
];

export const totalDbDesign4Lessons = dbDesignLevels4.reduce((n, l) => n + l.lessons.length, 0);
