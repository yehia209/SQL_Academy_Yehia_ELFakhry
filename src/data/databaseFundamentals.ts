/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Database Fundamentals track
 * Built from the Database course slides (Database System Concepts, chapters 1-4)
 * and the section sheets of the course. Every exercise runs on the in-browser
 * SQL engine; the expected result of each exercise was produced by running its
 * solution against the same sample relations shown in the slides.
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { LevelGroup } from './enhancedLessons';
import type { TableData } from '../sqllabs/challenges';

// Sample relations as printed in the slides
const instructor: TableData = {
  "name": "instructor",
  "columns": [
    "ID",
    "name",
    "dept_name",
    "salary"
  ],
  "rows": [
    [
      "10101",
      "Srinivasan",
      "Comp. Sci.",
      65000
    ],
    [
      "12121",
      "Wu",
      "Finance",
      90000
    ],
    [
      "15151",
      "Mozart",
      "Music",
      40000
    ],
    [
      "22222",
      "Einstein",
      "Physics",
      95000
    ],
    [
      "32343",
      "El Said",
      "History",
      60000
    ],
    [
      "33456",
      "Gold",
      "Physics",
      87000
    ],
    [
      "45565",
      "Katz",
      "Comp. Sci.",
      75000
    ],
    [
      "58583",
      "Califieri",
      "History",
      62000
    ],
    [
      "76543",
      "Singh",
      "Finance",
      80000
    ],
    [
      "76766",
      "Crick",
      "Biology",
      72000
    ],
    [
      "83821",
      "Brandt",
      "Comp. Sci.",
      92000
    ],
    [
      "98345",
      "Kim",
      "Elec. Eng.",
      80000
    ]
  ]
};

const student: TableData = {
  "name": "student",
  "columns": [
    "ID",
    "name",
    "dept_name",
    "tot_cred"
  ],
  "rows": [
    [
      "00128",
      "Zhang",
      "Comp. Sci.",
      102
    ],
    [
      "12345",
      "Shankar",
      "Comp. Sci.",
      32
    ],
    [
      "19991",
      "Brandt",
      "History",
      80
    ],
    [
      "23121",
      "Chavez",
      "Finance",
      110
    ],
    [
      "44553",
      "Peltier",
      "Physics",
      56
    ],
    [
      "45678",
      "Levy",
      "Physics",
      46
    ],
    [
      "54321",
      "Williams",
      "Comp. Sci.",
      54
    ],
    [
      "55739",
      "Sanchez",
      "Music",
      38
    ],
    [
      "70557",
      "Snow",
      "Physics",
      0
    ],
    [
      "76543",
      "Brown",
      "Comp. Sci.",
      58
    ],
    [
      "76653",
      "Aoi",
      "Elec. Eng.",
      60
    ],
    [
      "98765",
      "Bourikas",
      "Elec. Eng.",
      98
    ],
    [
      "98988",
      "Tanaka",
      "Biology",
      120
    ]
  ]
};

const takes: TableData = {
  "name": "takes",
  "columns": [
    "ID",
    "course_id",
    "sec_id",
    "semester",
    "year",
    "grade"
  ],
  "rows": [
    [
      "00128",
      "CS-101",
      "1",
      "Fall",
      2017,
      "A"
    ],
    [
      "00128",
      "CS-347",
      "1",
      "Fall",
      2017,
      "A-"
    ],
    [
      "12345",
      "CS-101",
      "1",
      "Fall",
      2017,
      "C"
    ],
    [
      "12345",
      "CS-190",
      "2",
      "Spring",
      2017,
      "A"
    ],
    [
      "12345",
      "CS-315",
      "1",
      "Spring",
      2018,
      "A"
    ],
    [
      "12345",
      "CS-347",
      "1",
      "Fall",
      2017,
      "A"
    ],
    [
      "19991",
      "HIS-351",
      "1",
      "Spring",
      2018,
      "B"
    ],
    [
      "23121",
      "FIN-201",
      "1",
      "Spring",
      2018,
      "C+"
    ],
    [
      "44553",
      "PHY-101",
      "1",
      "Fall",
      2017,
      "B-"
    ],
    [
      "45678",
      "CS-101",
      "1",
      "Fall",
      2017,
      "F"
    ],
    [
      "45678",
      "CS-101",
      "1",
      "Spring",
      2018,
      "B+"
    ],
    [
      "45678",
      "CS-319",
      "1",
      "Spring",
      2018,
      "B"
    ],
    [
      "54321",
      "CS-101",
      "1",
      "Fall",
      2017,
      "A-"
    ],
    [
      "54321",
      "CS-190",
      "2",
      "Spring",
      2017,
      "B+"
    ],
    [
      "55739",
      "MU-199",
      "1",
      "Spring",
      2018,
      "A-"
    ],
    [
      "76543",
      "CS-101",
      "1",
      "Fall",
      2017,
      "A"
    ],
    [
      "76543",
      "CS-319",
      "2",
      "Spring",
      2018,
      "A"
    ],
    [
      "76653",
      "EE-181",
      "1",
      "Spring",
      2017,
      "C"
    ],
    [
      "98765",
      "CS-101",
      "1",
      "Fall",
      2017,
      "C-"
    ],
    [
      "98765",
      "CS-315",
      "1",
      "Spring",
      2018,
      "B"
    ],
    [
      "98988",
      "BIO-101",
      "1",
      "Summer",
      2017,
      "A"
    ],
    [
      "98988",
      "BIO-301",
      "1",
      "Summer",
      2018,
      null
    ]
  ]
};

const course: TableData = {
  "name": "course",
  "columns": [
    "course_id",
    "title",
    "dept_name",
    "credits"
  ],
  "rows": [
    [
      "BIO-301",
      "Genetics",
      "Biology",
      4
    ],
    [
      "CS-190",
      "Game Design",
      "Comp. Sci.",
      4
    ],
    [
      "CS-315",
      "Robotics",
      "Comp. Sci.",
      3
    ]
  ]
};

const prereq: TableData = {
  "name": "prereq",
  "columns": [
    "course_id",
    "prereq_id"
  ],
  "rows": [
    [
      "BIO-301",
      "BIO-101"
    ],
    [
      "CS-190",
      "CS-101"
    ],
    [
      "CS-347",
      "CS-101"
    ]
  ]
};



export const dbFundamentalsLevels: LevelGroup[] = [
  {
    level: "foundations",
    title: { en: "Unit 1 — Foundations", ar: "الوحدة 1 — الأساسيات" },
    description: { en: "What a database system is, why it exists, and how data is viewed.", ar: "ما هو نظام قواعد البيانات، ولماذا وُجد، وكيف نرى البيانات." },
    icon: "📚",
    color: "from-sky-500 to-cyan-600",
    lessons: [
  {
    id: "db-what-is-database-system",
    icon: "🗄️",
    duration: "8 min",
    xp: 40,
    level: "beginner",
    title: { en: "What Is a Database System?", ar: "ما هو نظام قواعد البيانات؟" },
    description: { en: "Database systems, the data they hold, and the applications that use them.", ar: "أنظمة قواعد البيانات، والبيانات التي تحتفظ بها، والتطبيقات التي تستخدمها." },
    introduction: { en: "A database system contains information about a particular enterprise. It is a collection of interrelated data plus a set of programs to access that data, in an environment that is both convenient and efficient to use.", ar: "نظام قواعد البيانات يحتوي على معلومات عن مؤسسة معينة. هو مجموعة من البيانات المترابطة مع مجموعة من البرامج للوصول إلى هذه البيانات، في بيئة مريحة وفعّالة للاستخدام." },
    whyWeNeed: { en: "Database systems manage collections of data that are highly valuable, relatively large, and accessed by multiple users and applications at the same time. A modern database system is a complex software system whose task is to manage a large, complex collection of data.", ar: "أنظمة قواعد البيانات تدير مجموعات بيانات عالية القيمة، وكبيرة نسبيًا، ويصل إليها أكثر من مستخدم وتطبيق في نفس الوقت. النظام الحديث نظام برمجي معقد مهمته إدارة مجموعة كبيرة ومعقدة من البيانات." },
    realWorldAnalogy: { en: "The slides list where database systems are used: enterprise information (sales, accounting, human resources, manufacturing), banking and finance (accounts, loans, credit-card transactions), universities (registration, grades), airlines (reservations, schedules), telecommunication (calls, texts, monthly bills), and web-based services (online retailers, order tracking, recommendations).", ar: "السلايدات تذكر أين تُستخدم أنظمة قواعد البيانات: معلومات المؤسسات (المبيعات، المحاسبة، الموارد البشرية، التصنيع)، البنوك والتمويل (الحسابات، القروض، عمليات بطاقات الائتمان)، الجامعات (التسجيل، الدرجات)، شركات الطيران (الحجوزات، الجداول)، الاتصالات (المكالمات والرسائل والفواتير الشهرية)، وخدمات الويب (متاجر الإنترنت، تتبع الطلبات، التوصيات)." },
    concept: { en: "The course uses one running example: a university database with information about students, instructors and classes. Application programs on top of it add new students and instructors, register students for courses, generate class rosters, assign grades, compute grade point averages and generate transcripts.", ar: "المادة تستخدم مثالًا واحدًا متكررًا: قاعدة بيانات جامعة تحتوي معلومات عن الطلاب والمدرّسين والمقررات. وبرامج التطبيق فوقها تضيف طلابًا ومدرّسين جددًا، وتسجّل الطلاب في المقررات، وتُخرج كشوف الفصول، وترصد الدرجات، وتحسب المتوسط التراكمي وتُخرج السجلات الأكاديمية." },
    sourceSlides: "ch1.pptx — slides 3, 4, 5, 8",
    syntax: {
      template: "SELECT columns FROM relation;",
      parts: [
        { code: "SELECT", explanation: { en: "Lists the attributes you want in the result.", ar: "تحدد الأعمدة التي تريدها في النتيجة." } },
        { code: "FROM", explanation: { en: "Names the relation (table) the data comes from.", ar: "تحدد العلاقة (الجدول) الذي تأتي منه البيانات." } },
      ],
    },
    examples: [
      {
        title: { en: "The instructor relation", ar: "علاقة instructor" },
        description: { en: "The sample relation used through the whole chapter: four attributes and twelve tuples.", ar: "العلاقة النموذجية المستخدمة في الفصل كله: أربعة أعمدة واثنا عشر صفًا." },
        code: "SELECT * FROM instructor;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Thinking a database is just a file of rows.", ar: "اعتبار قاعدة البيانات مجرد ملف صفوف." },
        wrong: "A database = one big table",
        correct: "A database system = interrelated data + programs to access it",
        explanation: { en: "The slides define a database system as a collection of interrelated data together with a set of programs that access and modify it.", ar: "السلايدات تعرّف نظام قواعد البيانات كمجموعة بيانات مترابطة مع مجموعة برامج تصل إليها وتعدّلها." },
      },
    ],
    tips: { en: ["Every later chapter uses the university database, so learn these relations early."], ar: ["كل الفصول التالية تستخدم قاعدة بيانات الجامعة، فتعلّم هذه العلاقات من البداية."] },
    practice: [
      {
        id: "db1-p1",
        difficulty: "easy",
        question: { en: "Show every attribute and every tuple of the instructor relation.", ar: "اعرض كل الأعمدة وكل الصفوف من علاقة instructor." },
        hint: { en: "The asterisk in the select clause means all attributes.", ar: "النجمة في جملة select تعني كل الأعمدة." },
        starterCode: "-- all attributes, all tuples\n",
        solution: "SELECT * FROM instructor;",
        expectedKeywords: ["INSTRUCTOR"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["ID","name","dept_name","salary"],"rows":[["10101","Srinivasan","Comp. Sci.",65000],["12121","Wu","Finance",90000],["15151","Mozart","Music",40000],["22222","Einstein","Physics",95000],["32343","El Said","History",60000],["33456","Gold","Physics",87000],["45565","Katz","Comp. Sci.",75000],["58583","Califieri","History",62000],["76543","Singh","Finance",80000],["76766","Crick","Biology",72000],["83821","Brandt","Comp. Sci.",92000],["98345","Kim","Elec. Eng.",80000]]},
      },
    ],
    quiz: [
      {
        id: "db1-q1",
        question: { en: "Which of these is NOT listed in the slides as a database application?", ar: "أي مما يلي ليس مذكورًا في السلايدات كتطبيق لقواعد البيانات؟" },
        options: { en: ["Airline reservations","University registration","Credit-card transactions","Weather forecasting by hand"], ar: ["حجوزات الطيران","تسجيل الجامعة","عمليات بطاقات الائتمان","توقع الطقس يدويًا"] },
        correctIndex: 3,
        explanation: { en: "The slides list airlines, universities, banking and web services; manual weather forecasting is not among them.", ar: "السلايدات تذكر الطيران والجامعات والبنوك وخدمات الويب؛ توقع الطقس يدويًا ليس منها." },
      },
    ],
    summary: { en: ["A database system = interrelated data + programs to access it.","It manages valuable, large data shared by many users and applications."], ar: ["نظام قواعد البيانات = بيانات مترابطة + برامج للوصول إليها.","يدير بيانات قيّمة وكبيرة يشاركها مستخدمون وتطبيقات كثيرة."] },
    interviewQuestions: [
      {
        question: { en: "What makes a collection of data a database system?", ar: "ما الذي يجعل مجموعة البيانات نظام قواعد بيانات؟" },
        answer: { en: "It holds interrelated data about one enterprise and comes with programs that let users access and modify that data conveniently and efficiently.", ar: "تحتوي بيانات مترابطة عن مؤسسة واحدة، ومعها برامج تتيح للمستخدمين الوصول إليها وتعديلها بسهولة وكفاءة." },
      },
    ],
  },
  {
    id: "db-purpose-of-dbms",
    icon: "🧩",
    duration: "10 min",
    xp: 45,
    level: "beginner",
    title: { en: "Why Database Systems? The File-System Problems", ar: "لماذا أنظمة قواعد البيانات؟ مشاكل نظام الملفات" },
    description: { en: "The problems of building applications directly on file systems, and how database systems answer them.", ar: "مشاكل بناء التطبيقات مباشرة على نظام الملفات، وكيف تحلّها أنظمة قواعد البيانات." },
    introduction: { en: "In the early days, database applications were built directly on top of file systems. That approach leads to a set of well-known problems.", ar: "في البداية كانت تطبيقات قواعد البيانات تُبنى مباشرة فوق نظام الملفات، وهذا الأسلوب يؤدي إلى مجموعة مشاكل معروفة." },
    whyWeNeed: { en: "Data redundancy and inconsistency: the same data is stored in multiple file formats, so information is duplicated in different files. Difficulty in accessing data: a new program has to be written for each new task. Data isolation: data is scattered across multiple files and formats.", ar: "تكرار البيانات وعدم اتساقها: نفس البيانات تُخزَّن بصيغ ملفات متعددة فيتكرر المعلومات في ملفات مختلفة. صعوبة الوصول إلى البيانات: يجب كتابة برنامج جديد لكل مهمة جديدة. عزلة البيانات: البيانات موزعة على ملفات وصيغ متعددة." },
    realWorldAnalogy: { en: "Integrity problems: constraints such as account balance > 0 become buried in program code instead of being stated explicitly, so adding or changing a constraint is hard. Atomicity of updates: a failure can leave the database half-updated — a transfer of funds from one account to another should either complete or not happen at all.", ar: "مشاكل التكامل: قيود مثل أن يكون رصيد الحساب أكبر من صفر تُدفن في كود البرنامج بدلًا من التصريح بها، فيصعب إضافة قيد أو تغييره. ذرّية التحديثات: قد يترك الفشل قاعدة البيانات نصف محدَّثة — التحويل من حساب إلى آخر يجب أن يكتمل أو لا يحدث أبدًا." },
    concept: { en: "Concurrent access by multiple users is needed for performance, but uncontrolled concurrent access can lead to inconsistencies: two people reading a balance of 100 and each withdrawing 50 at the same time. Security problems: it is hard to give a user access to some data but not all of it. Database systems offer solutions to all of these problems.", ar: "الوصول المتزامن من عدة مستخدمين مطلوب للأداء، لكن الوصول المتزامن غير المنضبط قد يؤدي إلى عدم اتساق: شخصان يقرآن رصيدًا 100 وكلٌّ منهما يسحب 50 في نفس اللحظة. مشاكل الأمان: يصعب منح مستخدم حق الوصول لبعض البيانات دون بعضها الآخر. أنظمة قواعد البيانات تقدّم حلولًا لكل هذه المشاكل." },
    sourceSlides: "ch1.pptx — slides 6, 7",
    syntax: {
      template: "SELECT DISTINCT column FROM relation;",
      parts: [
        { code: "DISTINCT", explanation: { en: "Removes duplicate rows from the result — the direct answer to redundancy in the result.", ar: "تحذف الصفوف المكررة من النتيجة — وهي الإجابة المباشرة عن التكرار في النتيجة." } },
      ],
    },
    examples: [
      {
        title: { en: "Removing duplicates", ar: "حذف المكرر" },
        description: { en: "The department names in instructor repeat; DISTINCT returns each once.", ar: "أسماء الأقسام في instructor متكررة؛ DISTINCT يُرجع كل اسم مرة واحدة." },
        code: "SELECT DISTINCT dept_name FROM instructor;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Stating integrity rules only in application code.", ar: "كتابة قواعد التكامل في كود التطبيق فقط." },
        wrong: "-- rule lives only inside the program",
        correct: "PRIMARY KEY / FOREIGN KEY / CHECK in the schema",
        explanation: { en: "When a constraint is buried in program code it is hard to add new constraints or change existing ones.", ar: "عندما يُدفن القيد في كود البرنامج يصعب إضافة قيود جديدة أو تغيير القيود الموجودة." },
      },
    ],
    tips: { en: ["Each problem in these two slides is a question you can be asked: name the problem, then say what a DBMS does about it."], ar: ["كل مشكلة في هاتين السلايدتين قد تأتي كسؤال: اذكر المشكلة، ثم ما الذي يفعله نظام إدارة قواعد البيانات تجاهها."] },
    practice: [
      {
        id: "db2-p1",
        difficulty: "easy",
        question: { en: "The instructor relation repeats department names. Return each department name once.", ar: "علاقة instructor تكرر أسماء الأقسام. أرجع كل اسم قسم مرة واحدة." },
        hint: { en: "Use DISTINCT after SELECT.", ar: "استخدم DISTINCT بعد SELECT." },
        starterCode: "-- one row per department\n",
        solution: "SELECT DISTINCT dept_name FROM instructor;",
        expectedKeywords: ["DISTINCT","DEPT_NAME","INSTRUCTOR"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["dept_name"],"rows":[["Comp. Sci."],["Finance"],["Music"],["Physics"],["History"],["Biology"],["Elec. Eng."]]},
      },
    ],
    quiz: [
      {
        id: "db2-q1",
        question: { en: "Two users read a balance of 100 and each withdraws 50 at the same moment. Which problem is this?", ar: "مستخدمان يقرآن رصيدًا 100 وكل منهما يسحب 50 في نفس اللحظة. ما هذه المشكلة؟" },
        options: { en: ["Data isolation","Uncontrolled concurrent access","Physical data independence","Data dictionary"], ar: ["عزلة البيانات","وصول متزامن غير منضبط","استقلال البيانات الفيزيائي","قاموس البيانات"] },
        correctIndex: 1,
        explanation: { en: "The slides give exactly this example under concurrent access by multiple users.", ar: "السلايدات تذكر هذا المثال نفسه تحت الوصول المتزامن من عدة مستخدمين." },
      },
    ],
    summary: { en: ["File-system applications suffer redundancy, hard access, isolation, integrity, atomicity, concurrency and security problems.","A database system offers solutions to all of them."], ar: ["تطبيقات نظام الملفات تعاني التكرار وصعوبة الوصول والعزلة والتكامل والذرّية والتزامن والأمان.","ونظام قواعد البيانات يقدّم حلولًا لكل ذلك."] },
    interviewQuestions: [
      {
        question: { en: "Why is atomicity of updates important?", ar: "لماذا ذرّية التحديثات مهمة؟" },
        answer: { en: "A failure in the middle of a transfer could leave the database inconsistent with only part of the update applied; an atomic update either completes or does not happen at all.", ar: "الفشل في منتصف التحويل قد يترك قاعدة البيانات غير متسقة وقد طُبِّق جزء من التحديث فقط؛ التحديث الذرّي إما يكتمل أو لا يحدث أبدًا." },
      },
    ],
  },
  {
    id: "db-views-of-data",
    icon: "🔭",
    duration: "12 min",
    xp: 50,
    level: "beginner",
    title: { en: "View of Data: Models, Abstraction, Schemas", ar: "رؤية البيانات: النماذج والتجريد والمخططات" },
    description: { en: "Data models, the three levels of abstraction, and the difference between a schema and an instance.", ar: "نماذج البيانات، ومستويات التجريد الثلاثة، والفرق بين المخطط والنسخة." },
    introduction: { en: "A major purpose of a database system is to provide users with an abstract view of the data: it hides the complexity of the data structures through several levels of data abstraction.", ar: "من أهم أهداف نظام قواعد البيانات أن يمنح المستخدم رؤية مجردة للبيانات: يخفي تعقيد بنية البيانات عبر عدة مستويات من التجريد." },
    whyWeNeed: { en: "A data model is a collection of conceptual tools for describing data, data relationships, data semantics and consistency constraints. The relational model stores all data in tables; the entity-relationship model is used mainly for database design; object-based and semi-structured (XML) models also exist, and the older network and hierarchical models came before them.", ar: "نموذج البيانات مجموعة من الأدوات المفاهيمية لوصف البيانات وعلاقاتها ودلالاتها وقيود الاتساق. النموذج العلاقي يخزّن كل البيانات في جداول؛ ونموذج الكيانات والعلاقات يُستخدم أساسًا في تصميم قواعد البيانات؛ وتوجد أيضًا النماذج الكائنية وشبه المنظمة (XML)، وسبقها النموذجان الشبكي والهرمي." },
    realWorldAnalogy: { en: "Physical level: how a record (for example an instructor) is stored. Logical level: the data stored in the database and the relationships among the data, written as type instructor = record ID: string; name: string; dept_name: string; salary: integer; end;. View level: application programs hide details of data types, and views can also hide information such as an employee's salary for security.", ar: "المستوى الفيزيائي: كيف يُخزَّن السجل (مثل مدرّس). المستوى المنطقي: البيانات المخزنة في قاعدة البيانات والعلاقات بينها، ويُكتب هكذا: type instructor = record ID: string; name: string; dept_name: string; salary: integer; end;. مستوى العرض: برامج التطبيق تخفي تفاصيل أنواع البيانات، ويمكن للعروض أن تخفي معلومات مثل راتب الموظف لأغراض الأمان." },
    concept: { en: "Instances and schemas are like variables and types in programming. The logical schema is the overall logical structure of the database; the physical schema is the overall physical structure; the instance is the actual content at a particular point in time. Physical data independence is the ability to modify the physical schema without changing the logical schema.", ar: "النسخ والمخططات مثل المتغيرات والأنواع في البرمجة. المخطط المنطقي هو البنية المنطقية الكلية لقاعدة البيانات؛ والمخطط الفيزيائي هو البنية الفيزيائية الكلية؛ والنسخة هي المحتوى الفعلي في لحظة معينة. استقلال البيانات الفيزيائي هو القدرة على تعديل المخطط الفيزيائي دون تغيير المخطط المنطقي." },
    sourceSlides: "ch1.pptx — slides 9, 10, 11, 13, 15, 16",
    syntax: {
      template: "π A1, A2 (r)   ==   SELECT A1, A2 FROM r;",
      parts: [
        { code: "π", explanation: { en: "Projection: keep only the listed attributes. In SQL it is the select clause.", ar: "الإسقاط: الاحتفاظ بالأعمدة المذكورة فقط. وفي SQL هو جملة select." } },
        { code: "σ", explanation: { en: "Selection: keep only the tuples that satisfy a predicate. In SQL it is the where clause.", ar: "الانتقاء: الاحتفاظ بالصفوف التي تحقق شرطًا فقط. وفي SQL هو جملة where." } },
      ],
    },
    examples: [
      {
        title: { en: "Reading only part of a relation", ar: "قراءة جزء من العلاقة" },
        description: { en: "At the logical level the instructor relation has four attributes; an application may only need two of them.", ar: "على المستوى المنطقي علاقة instructor لها أربعة أعمدة؛ وقد يحتاج التطبيق إلى عمودين فقط." },
        code: "SELECT name, dept_name FROM instructor;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Confusing schema with instance.", ar: "الخلط بين المخطط والنسخة." },
        wrong: "schema = the rows currently stored",
        correct: "schema = structure, instance = the rows at a moment",
        explanation: { en: "The schema is the logical structure (instructor = ID, name, dept_name, salary); the instance is a snapshot of the data at a given instant.", ar: "المخطط هو البنية المنطقية (instructor = ID, name, dept_name, salary)؛ والنسخة لقطة من البيانات في لحظة معينة." },
      },
    ],
    tips: { en: ["Physical data independence is the reason you can move data to a new disk without rewriting queries."], ar: ["استقلال البيانات الفيزيائي هو السبب في إمكانية نقل البيانات إلى قرص جديد دون إعادة كتابة الاستعلامات."] },
    practice: [
      {
        id: "db3-p1",
        difficulty: "easy",
        question: { en: "At the view level an application needs only the instructor's name and department. Return those two attributes for all instructors.", ar: "على مستوى العرض يحتاج التطبيق إلى اسم المدرّس وقسمه فقط. أرجع هذين العمودين لكل المدرّسين." },
        hint: { en: "Name the two attributes after SELECT.", ar: "اكتب اسمي العمودين بعد SELECT." },
        starterCode: "-- two attributes only\n",
        solution: "SELECT name, dept_name FROM instructor;",
        expectedKeywords: ["NAME","DEPT_NAME","INSTRUCTOR"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name","dept_name"],"rows":[["Srinivasan","Comp. Sci."],["Wu","Finance"],["Mozart","Music"],["Einstein","Physics"],["El Said","History"],["Gold","Physics"],["Katz","Comp. Sci."],["Califieri","History"],["Singh","Finance"],["Crick","Biology"],["Brandt","Comp. Sci."],["Kim","Elec. Eng."]]},
      },
    ],
    quiz: [
      {
        id: "db3-q1",
        question: { en: "Which level describes how a record is physically stored?", ar: "أي مستوى يصف كيف يُخزَّن السجل فيزيائيًا؟" },
        options: { en: ["Physical level","Logical level","View level","Conceptual level"], ar: ["المستوى الفيزيائي","المستوى المنطقي","مستوى العرض","المستوى المفاهيمي"] },
        correctIndex: 0,
        explanation: { en: "The slides: the physical level describes how a record (e.g. instructor) is stored.", ar: "السلايدات: المستوى الفيزيائي يصف كيف يُخزَّن السجل (مثل المدرّس)." },
      },
    ],
    summary: { en: ["A data model describes data, relationships, semantics and constraints.","Three levels: physical, logical, view.","Schema = structure, instance = data at a moment."], ar: ["نموذج البيانات يصف البيانات والعلاقات والدلالات والقيود.","ثلاثة مستويات: الفيزيائي والمنطقي والعرض.","المخطط = البنية، والنسخة = البيانات في لحظة."] },
    interviewQuestions: [
      {
        question: { en: "What is physical data independence?", ar: "ما هو استقلال البيانات الفيزيائي؟" },
        answer: { en: "The ability to modify the physical schema without changing the logical schema, because applications depend on the logical schema.", ar: "القدرة على تعديل المخطط الفيزيائي دون تغيير المخطط المنطقي، لأن التطبيقات تعتمد على المخطط المنطقي." },
      },
    ],
  },
  {
    id: "db-languages-and-engine",
    icon: "⚙️",
    duration: "12 min",
    xp: 55,
    level: "beginner",
    title: { en: "Database Languages, the Engine, and Its Users", ar: "لغات قواعد البيانات والمحرّك والمستخدمون" },
    description: { en: "DDL and DML, why SQL is declarative, the storage manager and query processor, architectures, and the DBA.", ar: "DDL و DML، ولماذا SQL تصريحية، ومدير التخزين ومعالج الاستعلامات، والمعماريات، ومدير قاعدة البيانات." },
    introduction: { en: "The data-definition language (DDL) is the specification notation for defining the database schema. For example: create table instructor (ID char(5), name varchar(20), dept_name varchar(20), salary numeric(8,2)). The DDL compiler generates table templates stored in the data dictionary, which holds metadata: the schema, integrity constraints, and authorization information.", ar: "لغة تعريف البيانات (DDL) هي صيغة تعريف مخطط قاعدة البيانات. مثال: create table instructor (ID char(5), name varchar(20), dept_name varchar(20), salary numeric(8,2)). ومترجم DDL يولّد قوالب الجداول ويخزّنها في قاموس البيانات الذي يحتفظ بالبيانات الوصفية: المخطط وقيود التكامل ومعلومات التصريح." },
    whyWeNeed: { en: "The data-manipulation language (DML) is the language for accessing and updating data. A procedural DML requires the user to specify what data are needed and how to get them; a declarative DML only requires what data are needed. Declarative DMLs are easier to learn and use, and are also called non-procedural.", ar: "لغة معالجة البيانات (DML) هي لغة الوصول إلى البيانات وتحديثها. اللغة الإجرائية تطلب من المستخدم تحديد البيانات المطلوبة وكيفية الحصول عليها؛ والتصريحية تطلب فقط تحديد البيانات المطلوبة. التصريحية أسهل في التعلم والاستخدام وتُسمى أيضًا غير إجرائية." },
    realWorldAnalogy: { en: "SQL is nonprocedural: a query takes several tables as input and always returns a single table. To find all instructors in Comp. Sci.: select name from instructor where dept_name = 'Comp. Sci.'. SQL is not Turing-machine equivalent, so complex functions are written in a host language (C/C++, Java, Python) with embedded SQL, or through an interface such as ODBC/JDBC.", ar: "SQL غير إجرائية: الاستعلام يأخذ عدة جداول ويُرجع دائمًا جدولًا واحدًا. لإيجاد كل مدرّسي Comp. Sci.: select name from instructor where dept_name = 'Comp. Sci.'. وSQL ليست مكافئة لآلة تورينج، لذا تُكتب الوظائف المعقدة بلغة مضيفة (C/C++ أو Java أو Python) مع SQL مضمّنة، أو عبر واجهة مثل ODBC/JDBC." },
    concept: { en: "The functional components of a database system are the storage manager (authorization and integrity manager, transaction manager, file manager, buffer manager), the query processor (DDL interpreter, DML compiler with query optimization, query evaluation engine), and the transaction-management component, which keeps the database consistent despite failures and controls concurrency. Architectures: centralized, client-server, parallel (shared memory, shared disk, shared nothing) and distributed. Two-tier and three-tier applications partition the work between client, application server and database system. The DBA defines schemas, modifies storage structures, grants authorization and does routine maintenance such as backups and monitoring.", ar: "المكوّنات الوظيفية لنظام قواعد البيانات هي مدير التخزين (مدير التصريح والتكامل، ومدير المعاملات، ومدير الملفات، ومدير المخازن المؤقتة)، ومعالج الاستعلامات (مفسّر DDL، ومترجم DML مع تحسين الاستعلام، ومحرّك تنفيذ الاستعلامات)، ومكوّن إدارة المعاملات الذي يحافظ على اتساق قاعدة البيانات رغم الأعطال ويتحكم في التزامن. المعماريات: مركزية، وعميل/خادم، ومتوازية (ذاكرة مشتركة، قرص مشترك، لا شيء مشترك)، وموزعة. وتطبيقات الطبقتين والثلاث طبقات توزّع العمل بين العميل وخادم التطبيقات ونظام قواعد البيانات. ومدير قاعدة البيانات يعرّف المخططات ويعدّل بنى التخزين ويمنح التصريح ويقوم بالصيانة الدورية مثل النسخ الاحتياطي والمراقبة." },
    sourceSlides: "ch1.pptx — slides 17, 18, 19, 22, 23, 25, 27, 28, 30, 33",
    syntax: {
      template: "SELECT ID, name, salary/12 AS monthly_salary FROM instructor;",
      parts: [
        { code: "SELECT …", explanation: { en: "The query (DML) part: what the result table should contain.", ar: "جزء الاستعلام (DML): ما الذي يجب أن تحتويه نتيجة الجدول." } },
        { code: "salary/12", explanation: { en: "Arithmetic expressions may appear in the select clause, over constants or attributes.", ar: "يمكن أن تظهر تعبيرات حسابية في جملة select على الثوابت أو الأعمدة." } },
        { code: "AS monthly_salary", explanation: { en: "Renames the computed column in the result.", ar: "يعيد تسمية العمود المحسوب في النتيجة." } },
      ],
    },
    examples: [
      {
        title: { en: "A computed column", ar: "عمود محسوب" },
        description: { en: "The query returns the same relation as instructor except that salary is divided by 12, renamed with as.", ar: "الاستعلام يُرجع نفس علاقة instructor لكن الراتب مقسومًا على 12، مع إعادة تسميته بـ as." },
        code: "SELECT ID, name, salary/12 AS monthly_salary FROM instructor;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Expecting SQL to do input, output or network work.", ar: "توقع أن تقوم SQL بالإدخال أو الإخراج أو العمل الشبكي." },
        wrong: "SQL reads from the keyboard and prints reports",
        correct: "SQL queries tables; the host language does the rest",
        explanation: { en: "The slides: SQL does not support actions such as input from users, output to displays or communication over the network.", ar: "السلايدات: SQL لا تدعم أفعالًا مثل الإدخال من المستخدم أو الإخراج إلى الشاشة أو الاتصال عبر الشبكة." },
      },
    ],
    tips: { en: ["SQL names are case insensitive: Name, NAME and name are the same."], ar: ["أسماء SQL غير حساسة لحالة الأحرف: Name وNAME وname سواء."] },
    practice: [
      {
        id: "db4-p1",
        difficulty: "medium",
        question: { en: "Return each instructor's ID, name and monthly salary (salary divided by 12), naming the computed column monthly_salary.", ar: "أرجع لكل مدرّس الـID والاسم والراتب الشهري (الراتب مقسومًا على 12)، وسمِّ العمود المحسوب monthly_salary." },
        hint: { en: "Use salary/12 and the as clause.", ar: "استخدم salary/12 وجملة as." },
        starterCode: "-- monthly salary\n",
        solution: "SELECT ID, name, salary/12 AS monthly_salary FROM instructor;",
        expectedKeywords: ["NAME","SALARY","MONTHLY_SALARY","INSTRUCTOR"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["ID","name","monthly_salary"],"rows":[["10101","Srinivasan",5416],["12121","Wu",7500],["15151","Mozart",3333],["22222","Einstein",7916],["32343","El Said",5000],["33456","Gold",7250],["45565","Katz",6250],["58583","Califieri",5166],["76543","Singh",6666],["76766","Crick",6000],["83821","Brandt",7666],["98345","Kim",6666]]},
      },
    ],
    quiz: [
      {
        id: "db4-q1",
        question: { en: "Which language defines the schema?", ar: "أي لغة تعرّف المخطط؟" },
        options: { en: ["DML","DDL","Query language","Host language"], ar: ["DML","DDL","لغة الاستعلام","اللغة المضيفة"] },
        correctIndex: 1,
        explanation: { en: "DDL is the specification notation for defining the database schema; DML accesses and updates the data.", ar: "DDL هي صيغة تعريف مخطط قاعدة البيانات؛ وDML تصل إلى البيانات وتحدّثها." },
      },
    ],
    summary: { en: ["DDL defines the schema; DML queries and changes the data.","SQL is declarative and not Turing-machine equivalent.","Storage manager, query processor and transaction manager are the engine's parts.","The DBA controls schema, storage, authorization and maintenance."], ar: ["DDL تعرّف المخطط، وDML تستعلم عن البيانات وتغيّرها.","SQL تصريحية وليست مكافئة لآلة تورينج.","مدير التخزين ومعالج الاستعلامات ومدير المعاملات هي أجزاء المحرّك.","مدير قاعدة البيانات يتحكم في المخطط والتخزين والتصريح والصيانة."] },
    interviewQuestions: [
      {
        question: { en: "What does the DML compiler do?", ar: "ما الذي يفعله مترجم DML؟" },
        answer: { en: "It translates DML statements into an evaluation plan of low-level instructions, performing query optimization to pick the lowest-cost plan.", ar: "يترجم جمل DML إلى خطة تنفيذ من تعليمات منخفضة المستوى، ويقوم بتحسين الاستعلام لاختيار أقل خطة تكلفة." },
      },
    ],
  },
    ],
  },
  {
    level: "relational-model",
    title: { en: "Unit 2 — The Relational Model", ar: "الوحدة 2 — النموذج العلاقي" },
    description: { en: "Relations, keys, and the relational algebra behind every SQL query.", ar: "العلاقات والمفاتيح والجبر العلاقي الذي يقف خلف كل استعلام SQL." },
    icon: "🧮",
    color: "from-cyan-500 to-teal-600",
    lessons: [
  {
    id: "db-relations-and-keys",
    icon: "🧱",
    duration: "10 min",
    xp: 45,
    level: "beginner",
    title: { en: "Relations, Attributes and Keys", ar: "العلاقات والأعمدة والمفاتيح" },
    description: { en: "Relation schema and instance, the domain of an attribute, null, and superkey / candidate key / primary key / foreign key.", ar: "مخطط العلاقة ونسختها، ونطاق العمود، والقيمة null، والمفتاح الفائق والمرشح والأساسي والأجنبي." },
    introduction: { en: "A relation is a table. A1, A2, …, An are attributes, and R = (A1, A2, …, An) is a relation schema — for example instructor = (ID, name, dept_name, salary). A relation instance r defined over schema R is denoted r(R); its current values are shown as a table, and each element t of r is a tuple (a row).", ar: "العلاقة هي جدول. A1, A2, …, An هي الأعمدة، و R = (A1, A2, …, An) هو مخطط العلاقة — مثال: instructor = (ID, name, dept_name, salary). ونسخة العلاقة r المعرّفة على المخطط R تُكتب r(R)؛ وقيمها الحالية تُعرض كجدول، وكل عنصر t في r يُسمى صفًا (tuple)." },
    whyWeNeed: { en: "The set of allowed values for each attribute is its domain. Attribute values are normally required to be atomic (indivisible). The special value null is a member of every domain. The course book (ch3 §3.4) separates three meanings it can carry: a component is not defined yet (a grade before grading), the attribute is inapplicable to that tuple (GRE for an undergraduate), or the value is simply unknown — and the three cannot always be told apart, which is why the integrity rules below are strict.", ar: "مجموعة القيم المسموح بها لكل عمود هي نطاقه. وقيم الأعمدة يُشترط عادة أن تكون ذرّية (غير قابلة للتجزئة). والقيمة الخاصة null عضو في كل نطاق. وكتاب المادة (فصل 3 §3.4) يفصل ثلاث حالات تحملها: قيمة لم تُعرف بعد (درجة قبل التصحيح)، أو سمة لا تنطبق على الصف (GRE لطالب بكالوريوس)، أو قيمة مجهولة فعلًا، ولا يمكن دائمًا التمييز بين الثلاث، ولهذا تشدد قواعد السلامة التالية." },
    realWorldAnalogy: { en: "Relations are unordered: the order of tuples is irrelevant, and tuples may be stored in an arbitrary order. The database schema is the logical structure of the database; a database instance is a snapshot of the data at a given instant in time.", ar: "العلاقات غير مرتبة: ترتيب الصفوف غير مهم، وقد تُخزَّن الصفوف بأي ترتيب. ومخطط قاعدة البيانات هو البنية المنطقية لها؛ ونسخة قاعدة البيانات لقطة من البيانات في لحظة معينة." },
    concept: { en: "Let K ⊆ R. K is a superkey of R if values for K are sufficient to identify a unique tuple of each possible relation r(R) — for instructor, both {ID} and {ID, name} are superkeys. A superkey K is a candidate key if K is minimal: {ID} is a candidate key. One candidate key is chosen as the primary key. A foreign key constraint says a value in one relation must appear in another: dept_name in instructor is a foreign key referencing department.", ar: "لتكن K ⊆ R. K مفتاح فائق لـ R إذا كانت قيمه كافية لتحديد صف واحد بشكل فريد في كل نسخة ممكنة r(R) — في instructor كل من {ID} و{ID, name} مفتاح فائق. والمفتاح الفائق K يكون مفتاحًا مرشحًا إذا كان أصغريًا: {ID} مفتاح مرشح. ويُختار أحد المفاتيح المرشحة ليكون المفتاح الأساسي. وقيد المفتاح الأجنبي يعني أن قيمة في علاقة يجب أن تظهر في علاقة أخرى: dept_name في instructor مفتاح أجنبي يشير إلى department." },
    sourceSlides: "ch2.pptx — slides 3, 4, 5, 6, 7, 8, 9",
    syntax: {
      template: "relation = (A1, A2, …, An)",
      parts: [
        { code: "relation", explanation: { en: "The name of the table, e.g. instructor.", ar: "اسم الجدول، مثل instructor." } },
        { code: "A1 … An", explanation: { en: "The attributes (columns) of the relation.", ar: "أعمدة العلاقة." } },
      ],
    },
    examples: [
      {
        title: { en: "Schema vs instance", ar: "المخطط مقابل النسخة" },
        description: { en: "Schema: instructor(ID, name, dept_name, salary). Instance: the twelve rows shown in the slides.", ar: "المخطط: instructor(ID, name, dept_name, salary). والنسخة: الاثنا عشر صفًا المعروضة في السلايدات." },
        code: "SELECT ID, name FROM instructor ORDER BY ID;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Treating {ID, name} as a candidate key.", ar: "اعتبار {ID, name} مفتاحًا مرشحًا." },
        wrong: "{ID, name} is a candidate key",
        correct: "{ID} is the candidate key; {ID, name} is only a superkey",
        explanation: { en: "A candidate key must be minimal: {ID, name} contains {ID}, which alone identifies a tuple.", ar: "المفتاح المرشح يجب أن يكون أصغريًا: {ID, name} يحتوي {ID} الذي يحدد الصف وحده." },
      },
    ],
    tips: { en: ["A primary key cannot be null; a candidate key declared with unique may be null."], ar: ["المفتاح الأساسي لا يكون null؛ أما المفتاح المرشح المعرّف بـ unique فقد يكون null."] },
    practice: [
      {
        id: "db5-p1",
        difficulty: "easy",
        question: { en: "{ID} is a candidate key of instructor, so each ID appears once. Return the ID and name of every instructor, sorted by ID.", ar: "{ID} مفتاح مرشح في instructor، لذا يظهر كل ID مرة واحدة. أرجع ID واسم كل مدرّس مرتبين بالـID." },
        hint: { en: "Select the two attributes and add ORDER BY ID.", ar: "اختر العمودين وأضف ORDER BY ID." },
        starterCode: "-- one row per instructor, sorted by ID\n",
        solution: "SELECT ID, name FROM instructor ORDER BY ID;",
        expectedKeywords: ["NAME","INSTRUCTOR","ORDER"],
        tables: [instructor],
        orderMatters: true,
        expectedResult: {"name":"result","columns":["ID","name"],"rows":[["10101","Srinivasan"],["12121","Wu"],["15151","Mozart"],["22222","Einstein"],["32343","El Said"],["33456","Gold"],["45565","Katz"],["58583","Califieri"],["76543","Singh"],["76766","Crick"],["83821","Brandt"],["98345","Kim"]]},
      },
    ],
    quiz: [
      {
        id: "db5-q1",
        question: { en: "Which statement is true?", ar: "أي العبارات صحيحة؟" },
        options: { en: ["Every superkey is a candidate key","Every candidate key is a superkey","A relation is ordered by insertion","null equals null"], ar: ["كل مفتاح فائق مفتاح مرشح","كل مفتاح مرشح مفتاح فائق","العلاقة مرتبة بترتيب الإدخال","null يساوي null"] },
        correctIndex: 1,
        explanation: { en: "A candidate key is a minimal superkey, so every candidate key is also a superkey. Relations are unordered and null = null is unknown.", ar: "المفتاح المرشح مفتاح فائق أصغري، فكل مفتاح مرشح مفتاح فائق أيضًا. والعلاقات غير مرتبة وnull = null غير معروف." },
      },
    ],
    summary: { en: ["Relation = table; schema = structure; instance = the data now.","Attributes are atomic and drawn from a domain; null means unknown.","Superkey ⊇ candidate key; one candidate key becomes the primary key.","A foreign key value must exist in the referenced relation."], ar: ["العلاقة = جدول؛ المخطط = البنية؛ النسخة = البيانات الآن.","الأعمدة ذرّية وتأتي من نطاق؛ وnull تعني غير معروف.","المفتاح الفائق يشمل المرشح؛ وأحد المرشحات يصبح المفتاح الأساسي.","قيمة المفتاح الأجنبي يجب أن توجد في العلاقة المشار إليها."] },
    interviewQuestions: [
      {
        question: { en: "Difference between a superkey, a candidate key and a primary key?", ar: "الفرق بين المفتاح الفائق والمرشح والأساسي؟" },
        answer: { en: "A superkey identifies a tuple uniquely; a candidate key is a minimal superkey; the primary key is the candidate key chosen by the designer.", ar: "المفتاح الفائق يحدد الصف بشكل فريد؛ والمرشح مفتاح فائق أصغري؛ والأساسي هو المرشح الذي يختاره المصمم." },
      },
    ],
  },
  {
    id: "db-relational-algebra-select-project",
    icon: "🔎",
    duration: "10 min",
    xp: 45,
    level: "intermediate",
    title: { en: "Relational Algebra: Select and Project", ar: "الجبر العلاقي: الانتقاء والإسقاط" },
    description: { en: "The two unary operations every SQL query is built from: σ (select) and π (project), and composing them.", ar: "العمليتان الأحاديتان التي يُبنى منهما كل استعلام SQL: σ (الانتقاء) وπ (الإسقاط)، وتركيبهما." },
    introduction: { en: "Relational algebra is a procedural language: a set of operations that take one or two relations as input and produce a new relation as their result. There are six basic operators: select, project, union, set difference, Cartesian product and rename.", ar: "الجبر العلاقي لغة إجرائية: مجموعة عمليات تأخذ علاقة أو علاقتين كمدخل وتُنتج علاقة جديدة كنتيجة. وله ست عمليات أساسية: الانتقاء والإسقاط والاتحاد وفرق المجموعات والضرب الديكارتي وإعادة التسمية." },
    whyWeNeed: { en: "The select operation selects tuples that satisfy a predicate: σ p (r). Predicates may use =, ≠, >, ≥, <, ≤ and the connectives ∧ (and), ∨ (or), ¬ (not), and may compare two attributes.", ar: "عملية الانتقاء تختار الصفوف التي تحقق شرطًا: σ p (r). ويمكن للشرط استخدام = و≠ و> و≥ و< و≤ والروابط ∧ (و) و∨ (أو) و¬ (ليس)، ويمكنه المقارنة بين عمودين." },
    realWorldAnalogy: { en: "The project operation is unary: it returns its argument relation with certain attributes left out. π A1, A2, …, Ak (r) keeps only those k columns, and duplicate rows are removed because relations are sets.", ar: "عملية الإسقاط أحادية: تُرجع العلاقة مع حذف بعض الأعمدة. π A1, A2, …, Ak (r) تحتفظ بهذه الأعمدة فقط، وتُحذف الصفوف المكررة لأن العلاقات مجموعات." },
    concept: { en: "The result of a relational-algebra operation is a relation, so operations compose. \"Find the names of all instructors in the Physics department\" is π name (σ dept_name = 'Physics' (instructor)) — the argument of the projection is an expression, not a relation name. Two different expressions that give the same result on any database are equivalent queries.", ar: "نتيجة أي عملية جبر علاقي هي علاقة، لذا تتركب العمليات. «أوجد أسماء كل مدرّسي قسم الفيزياء» تُكتب π name (σ dept_name = 'Physics' (instructor)) — ووسيط الإسقاط تعبير وليس اسم علاقة. وأي تعبيرين يعطيان نفس النتيجة على أي قاعدة بيانات يُسمّيان استعلامين متكافئين." },
    sourceSlides: "ch2.pptx — slides 10, 11, 12, 13, 14, 15, 16, 28",
    syntax: {
      template: "π A1, A2 ( σ predicate (r) )",
      parts: [
        { code: "σ predicate (r)", explanation: { en: "Keep the tuples of r that satisfy the predicate — in SQL the where clause.", ar: "احتفظ بصفوف r التي تحقق الشرط — وفي SQL هي جملة where." } },
        { code: "π A1, A2", explanation: { en: "Keep only those attributes — in SQL the select clause.", ar: "احتفظ بهذه الأعمدة فقط — وفي SQL هي جملة select." } },
      ],
    },
    examples: [
      {
        title: { en: "Physics instructors", ar: "مدرّسو الفيزياء" },
        description: { en: "π name (σ dept_name = 'Physics' (instructor)) in SQL form.", ar: "π name (σ dept_name = 'Physics' (instructor)) بصيغة SQL." },
        code: "SELECT name FROM instructor WHERE dept_name = 'Physics';",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Mixing up σ and π.", ar: "الخلط بين σ وπ." },
        wrong: "σ name (instructor) removes a column",
        correct: "π removes columns, σ removes rows",
        explanation: { en: "σ selects tuples (rows), π projects attributes (columns).", ar: "σ تختار الصفوف، وπ تُسقط الأعمدة." },
      },
    ],
    tips: { en: ["SQL's SELECT is π and its WHERE is σ — the names are crossed compared with relational algebra."], ar: ["SELECT في SQL هي π وWHERE هي σ — الأسماء معكوسة بالمقارنة مع الجبر العلاقي."] },
    practice: [
      {
        id: "db6-p1",
        difficulty: "easy",
        question: { en: "Write π name (σ dept_name = 'Physics' (instructor)) as a SQL query.", ar: "اكتب π name (σ dept_name = 'Physics' (instructor)) كاستعلام SQL." },
        hint: { en: "Projection is the select clause, selection is the where clause.", ar: "الإسقاط هو جملة select، والانتقاء هو جملة where." },
        starterCode: "-- names of Physics instructors\n",
        solution: "SELECT name FROM instructor WHERE dept_name = 'Physics';",
        expectedKeywords: ["NAME","INSTRUCTOR","DEPT_NAME","PHYSICS"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name"],"rows":[["Einstein"],["Gold"]]},
      },
    ],
    quiz: [
      {
        id: "db6-q1",
        question: { en: "How many basic operators does relational algebra have in this chapter?", ar: "كم عدد العمليات الأساسية في الجبر العلاقي في هذا الفصل؟" },
        options: { en: ["Four","Five","Six","Seven"], ar: ["أربع","خمس","ست","سبع"] },
        correctIndex: 2,
        explanation: { en: "Six: select, project, union, set difference, Cartesian product, rename.", ar: "ست: الانتقاء والإسقاط والاتحاد وفرق المجموعات والضرب الديكارتي وإعادة التسمية." },
      },
    ],
    summary: { en: ["σ keeps rows that satisfy a predicate.","π keeps the listed columns and removes duplicates.","Operations compose because each returns a relation."], ar: ["σ تحتفظ بالصفوف التي تحقق شرطًا.","π تحتفظ بالأعمدة المذكورة وتحذف المكرر.","العمليات تتركب لأن كل واحدة تُرجع علاقة."] },
    interviewQuestions: [
      {
        question: { en: "Why does projection remove duplicate rows?", ar: "لماذا يحذف الإسقاط الصفوف المكررة؟" },
        answer: { en: "Because a relation is a set, so the result of π contains no duplicate tuples.", ar: "لأن العلاقة مجموعة، فنتيجة π لا تحتوي صفوفًا مكررة." },
      },
    ],
  },
  {
    id: "db-relational-algebra-join",
    icon: "🔗",
    duration: "12 min",
    xp: 50,
    level: "intermediate",
    title: { en: "Cartesian Product, Join and Rename", ar: "الضرب الديكارتي والوصل وإعادة التسمية" },
    description: { en: "Combining two relations: ×, the join written as a selection over a product, and ρ for naming results.", ar: "دمج علاقتين: ×، والوصل المكتوب كاختيار فوق الضرب، وρ لتسمية النتائج." },
    introduction: { en: "The Cartesian-product operation (×) combines information from any two relations: instructor × teaches builds a tuple out of each possible pair, one from instructor and one from teaches. Because ID appears in both relations, the attributes are distinguished as instructor.ID and teaches.ID.", ar: "عملية الضرب الديكارتي (×) تدمج معلومات أي علاقتين: instructor × teaches يبني صفًا من كل زوج ممكن، صف من instructor وصف من teaches. ولأن ID موجود في العلاقتين، تُميَّز الأعمدة كـ instructor.ID وteaches.ID." },
    whyWeNeed: { en: "Most rows of the product have information about instructors who did not teach that particular course. To keep only the meaningful pairs we write σ instructor.ID = teaches.ID (instructor × teaches) — that expression is the join.", ar: "معظم صفوف الضرب تحتوي معلومات عن مدرّسين لم يدرّسوا ذلك المقرر. وللاحتفاظ بالأزواج ذات المعنى فقط نكتب σ instructor.ID = teaches.ID (instructor × teaches) — وهذا التعبير هو الوصل." },
    realWorldAnalogy: { en: "The assignment operation (←) lets you write an expression as a sequence of assignments to temporary relation variables: Physics ← σ dept_name='Physics'(instructor); Music ← σ dept_name='Music'(instructor); result = Physics ∪ Music.", ar: "عملية الإسناد (←) تتيح كتابة التعبير كسلسلة إسنادات لمتغيرات علاقات مؤقتة: Physics ← σ dept_name='Physics'(instructor)؛ Music ← σ dept_name='Music'(instructor)؛ والنتيجة Physics ∪ Music." },
    concept: { en: "The rename operator ρ gives a name to the result of an expression: ρx(E) returns E under the name x, and ρx(A1,…,An)(E) also renames the attributes. Results of relational-algebra expressions have no name we can refer to, which is why rename exists.", ar: "عملية إعادة التسمية ρ تمنح اسمًا لنتيجة تعبير: ρx(E) تُرجع E بالاسم x، وρx(A1,…,An)(E) تعيد تسمية الأعمدة أيضًا. ونتائج تعبيرات الجبر العلاقي بلا اسم يمكن الرجوع إليه، ولهذا توجد إعادة التسمية." },
    sourceSlides: "ch2.pptx — slides 17, 18, 19, 20, 21, 26, 27",
    syntax: {
      template: "σ r1.ID = r2.ID ( r1 × r2 )",
      parts: [
        { code: "r1 × r2", explanation: { en: "Every pair of tuples, one from each relation.", ar: "كل زوج من الصفوف، صف من كل علاقة." } },
        { code: "σ … ", explanation: { en: "Keeps only the pairs where the join condition holds.", ar: "يحتفظ فقط بالأزواج التي يتحقق فيها شرط الوصل." } },
      ],
    },
    examples: [
      {
        title: { en: "Students and the courses they took", ar: "الطلاب والمقررات التي درسوها" },
        description: { en: "The SQL form of the join between student and takes.", ar: "صيغة SQL للوصل بين student وtakes." },
        code: "SELECT name, course_id FROM student, takes WHERE student.ID = takes.ID;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Forgetting the join condition.", ar: "نسيان شرط الوصل." },
        wrong: "SELECT * FROM student, takes",
        correct: "SELECT * FROM student, takes WHERE student.ID = takes.ID",
        explanation: { en: "Without the condition you get the full Cartesian product, where most rows pair unrelated tuples.", ar: "بدون الشرط تحصل على الضرب الديكارتي الكامل، حيث معظم الصفوف تقرن صفوفًا غير مترابطة." },
      },
    ],
    tips: { en: ["Qualify ambiguous column names with the relation name: student.ID, takes.ID."], ar: ["ميّز الأعمدة الملتبسة باسم العلاقة: student.ID وtakes.ID."] },
    practice: [
      {
        id: "db7-p1",
        difficulty: "medium",
        question: { en: "Find the names of all students together with the course_id of the courses they took (a join of student and takes).", ar: "أوجد أسماء كل الطلاب مع course_id للمقررات التي درسوها (وصل بين student وtakes)." },
        hint: { en: "List both relations in FROM and join on ID.", ar: "اذكر العلاقتين في FROM ووصّلهما على ID." },
        starterCode: "-- name and course_id\n",
        solution: "SELECT name, course_id FROM student, takes WHERE student.ID = takes.ID;",
        expectedKeywords: ["NAME","COURSE_ID","STUDENT","TAKES"],
        tables: [student, takes],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name","course_id"],"rows":[["Zhang","CS-101"],["Zhang","CS-347"],["Shankar","CS-101"],["Shankar","CS-190"],["Shankar","CS-315"],["Shankar","CS-347"],["Brandt","HIS-351"],["Chavez","FIN-201"],["Peltier","PHY-101"],["Levy","CS-101"],["Levy","CS-101"],["Levy","CS-319"],["Williams","CS-101"],["Williams","CS-190"],["Sanchez","MU-199"],["Brown","CS-101"],["Brown","CS-319"],["Aoi","EE-181"],["Bourikas","CS-101"],["Bourikas","CS-315"],["Tanaka","BIO-101"],["Tanaka","BIO-301"]]},
      },
    ],
    quiz: [
      {
        id: "db7-q1",
        question: { en: "Why do the attributes of a Cartesian product get prefixed with the relation name?", ar: "لماذا تُسبق أعمدة الضرب الديكارتي باسم العلاقة؟" },
        options: { en: ["To make them longer","Because the same attribute name can appear in both relations","Because SQL requires it","To sort the result"], ar: ["لجعلها أطول","لأن نفس اسم العمود قد يظهر في العلاقتين","لأن SQL تطلب ذلك","لترتيب النتيجة"] },
        correctIndex: 1,
        explanation: { en: "The slides: since instructor.ID appears in both relations, the attributes are distinguished by attaching the relation name.", ar: "السلايدات: بما أن ID يظهر في العلاقتين، تُميَّز الأعمدة بإضافة اسم العلاقة." },
      },
    ],
    summary: { en: ["× pairs every tuple of one relation with every tuple of the other.","A join is a selection over a Cartesian product.","ρ names results so they can be reused."], ar: ["× تقرن كل صف في علاقة بكل صف في الأخرى.","الوصل هو انتقاء فوق ضرب ديكارتي.","ρ تسمّي النتائج لإعادة استخدامها."] },
    interviewQuestions: [
      {
        question: { en: "What is a join in relational algebra?", ar: "ما هو الوصل في الجبر العلاقي؟" },
        answer: { en: "A selection over a Cartesian product: σ condition (r × s) keeps only the pairs that match the condition.", ar: "انتقاء فوق ضرب ديكارتي: σ condition (r × s) يحتفظ فقط بالأزواج التي تحقق الشرط." },
      },
    ],
  },
  {
    id: "db-relational-algebra-set-operations",
    icon: "∪",
    duration: "10 min",
    xp: 45,
    level: "intermediate",
    title: { en: "Union, Intersection and Set Difference", ar: "الاتحاد والتقاطع وفرق المجموعات" },
    description: { en: "The three set operations, the compatibility rule they require, and their SQL equivalents.", ar: "عمليات المجموعات الثلاث، وقاعدة التوافق التي تشترطها، ومكافئاتها في SQL." },
    introduction: { en: "The union operation r ∪ s combines two relations. For r ∪ s to be valid: r and s must have the same arity (same number of attributes), and their attribute domains must be compatible.", ar: "عملية الاتحاد r ∪ s تدمج علاقتين. ولكي يكون r ∪ s صحيحًا: يجب أن يكون لـ r و s نفس عدد الأعمدة، وأن تكون نطاقات الأعمدة متوافقة." },
    whyWeNeed: { en: "Set-intersection r ∩ s finds tuples that are in both input relations, under the same compatibility assumptions. Set-difference r − s finds tuples that are in one relation but not in the other.", ar: "التقاطع r ∩ s يجد الصفوف الموجودة في العلاقتين، بنفس افتراضات التوافق. وفرق المجموعات r − s يجد الصفوف الموجودة في علاقة وليست في الأخرى." },
    realWorldAnalogy: { en: "Example from the slides: courses taught in Fall 2017 or Spring 2018 is π course_id (σ semester='Fall' ∧ year=2017 (section)) ∪ π course_id (σ semester='Spring' ∧ year=2018 (section)). Replacing ∪ with ∩ gives courses taught in both; with − it gives courses taught in Fall 2017 but not in Spring 2018.", ar: "مثال من السلايدات: المقررات التي دُرِّست في خريف 2017 أو ربيع 2018 هي π course_id (σ semester='Fall' ∧ year=2017 (section)) ∪ π course_id (σ semester='Spring' ∧ year=2018 (section)). وباستبدال ∪ بـ ∩ نحصل على المقررات التي دُرِّست في الفصلين، وبـ − على التي دُرِّست في خريف 2017 وليس في ربيع 2018." },
    concept: { en: "In SQL the operators are union, intersect and except, and each automatically eliminates duplicates; union all, intersect all and except all keep duplicates.", ar: "في SQL العمليات هي union وintersect وexcept، وكل منها يحذف المكرر تلقائيًا؛ أما union all وintersect all وexcept all فتحتفظ بالمكرر." },
    sourceSlides: "ch2.pptx — slides 22, 23, 24, 25, 26, 27",
    syntax: {
      template: "( SELECT a FROM r WHERE p1 ) EXCEPT ( SELECT a FROM r WHERE p2 );",
      parts: [
        { code: "UNION", explanation: { en: "Tuples in either side, duplicates removed.", ar: "الصفوف في أي من الجانبين مع حذف المكرر." } },
        { code: "INTERSECT", explanation: { en: "Tuples in both sides.", ar: "الصفوف في الجانبين معًا." } },
        { code: "EXCEPT", explanation: { en: "Tuples in the left side that are not in the right side.", ar: "الصفوف في الجانب الأيسر وغير الموجودة في الأيمن." } },
      ],
    },
    examples: [
      {
        title: { en: "Fall 2017 but not Spring 2018", ar: "خريف 2017 وليس ربيع 2018" },
        description: { en: "Set difference over the takes relation of the university database.", ar: "فرق مجموعات على علاقة takes في قاعدة بيانات الجامعة." },
        code: "SELECT course_id FROM takes WHERE semester = 'Fall' AND year = 2017\nEXCEPT\nSELECT course_id FROM takes WHERE semester = 'Spring' AND year = 2018;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Unioning relations with different arity.", ar: "اتحاد علاقتين بعدد أعمدة مختلف." },
        wrong: "SELECT ID FROM student UNION SELECT ID, name FROM instructor",
        correct: "Both sides must have the same number of compatible columns",
        explanation: { en: "The slides require the same arity and compatible domains for r ∪ s.", ar: "السلايدات تشترط نفس عدد الأعمدة وتوافق النطاقات لـ r ∪ s." },
      },
    ],
    tips: { en: ["UNION removes duplicates; UNION ALL keeps them — the same rule as the slides' union vs union all."], ar: ["UNION تحذف المكرر، وUNION ALL تحتفظ به — نفس قاعدة union وunion all في السلايدات."] },
    practice: [
      {
        id: "db8-p1",
        difficulty: "medium",
        question: { en: "Find all course_ids taught in Fall 2017 but not in Spring 2018 (set difference).", ar: "أوجد كل course_id دُرِّست في خريف 2017 وليست في ربيع 2018 (فرق مجموعات)." },
        hint: { en: "Two selects with EXCEPT between them.", ar: "استعلامان بينهما EXCEPT." },
        starterCode: "-- Fall 2017 minus Spring 2018\n",
        solution: "SELECT course_id FROM takes WHERE semester = 'Fall' AND year = 2017 EXCEPT SELECT course_id FROM takes WHERE semester = 'Spring' AND year = 2018;",
        expectedKeywords: ["COURSE_ID","TAKES","SEMESTER","FALL"],
        tables: [takes],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["course_id"],"rows":[["CS-347"],["PHY-101"]]},
      },
    ],
    quiz: [
      {
        id: "db8-q1",
        question: { en: "What are the two conditions for r ∪ s to be valid?", ar: "ما الشرطان لصحة r ∪ s؟" },
        options: { en: ["Same relation name and same size","Same arity and compatible domains","Same primary key","Same number of tuples"], ar: ["نفس اسم العلاقة ونفس الحجم","نفس عدد الأعمدة وتوافق النطاقات","نفس المفتاح الأساسي","نفس عدد الصفوف"] },
        correctIndex: 1,
        explanation: { en: "The slides list exactly these two: same arity, compatible attribute domains.", ar: "السلايدات تذكر هذين الشرطين بالضبط: نفس عدد الأعمدة وتوافق نطاقات الأعمدة." },
      },
    ],
    summary: { en: ["∪, ∩ and − need compatible relations (same arity, compatible domains).","SQL: union, intersect, except; the all variants keep duplicates."], ar: ["∪ و∩ و− تحتاج علاقات متوافقة (نفس عدد الأعمدة وتوافق النطاقات).","في SQL: union وintersect وexcept؛ والصيغ with all تحتفظ بالمكرر."] },
    interviewQuestions: [
      {
        question: { en: "Does UNION keep duplicates in SQL?", ar: "هل تحتفظ UNION بالمكرر في SQL؟" },
        answer: { en: "No. union eliminates duplicates; union all keeps them.", ar: "لا. union تحذف المكرر، وunion all تحتفظ به." },
      },
    ],
  },
    ],
  },
  {
    level: "sql",
    title: { en: "Unit 3 — SQL", ar: "الوحدة 3 — SQL" },
    description: { en: "Defining tables, querying them, aggregating, nesting and modifying data.", ar: "تعريف الجداول والاستعلام عنها والتجميع والتداخل وتعديل البيانات." },
    icon: "💻",
    color: "from-emerald-500 to-green-600",
    lessons: [
  {
    id: "db-create-table",
    icon: "🏗️",
    duration: "12 min",
    xp: 55,
    level: "intermediate",
    title: { en: "Creating Tables and Integrity Constraints", ar: "إنشاء الجداول وقيود التكامل" },
    description: { en: "Domain types in SQL, the create table construct, primary key / foreign key / not null, and the basic table updates.", ar: "أنواع النطاقات في SQL، وصيغة create table، والمفتاح الأساسي والأجنبي وnot null، وتحديثات الجدول الأساسية." },
    introduction: { en: "The SQL data-definition language (DDL) specifies the schema of each relation, the type of values of each attribute, the integrity constraints, the indices to maintain, security information and the physical storage structure.", ar: "لغة تعريف البيانات (DDL) تحدد مخطط كل علاقة، ونوع قيم كل عمود، وقيود التكامل، والفهارس التي تُصان، ومعلومات الأمان، وبنية التخزين الفيزيائي." },
    whyWeNeed: { en: "Domain types: char(n) fixed-length string, varchar(n) variable-length string with maximum n, int, smallint, numeric(p,d) fixed point with p digits and d after the decimal point (numeric(3,1) stores 44.5 exactly but not 444.5 or 0.32), real / double precision, float(n).", ar: "أنواع النطاقات: char(n) سلسلة ثابتة الطول، وvarchar(n) سلسلة متغيرة الطول بحد أقصى n، وint، وsmallint، وnumeric(p,d) عدد عشري ثابت بـ p رقمًا وd بعد العلامة (numeric(3,1) يخزّن 44.5 بدقة لكن ليس 444.5 أو 0.32)، وreal / double precision، وfloat(n)." },
    realWorldAnalogy: { en: "The integrity constraints you can declare are primary key (A1,…,An), foreign key (Am,…,An) references r, and not null. SQL prevents any update to the database that violates an integrity constraint. Example: create table instructor (ID char(5), name varchar(20) not null, dept_name varchar(20), salary numeric(8,2), primary key (ID), foreign key (dept_name) references department).", ar: "قيود التكامل التي يمكن تعريفها هي primary key (A1,…,An)، وforeign key (Am,…,An) references r، وnot null. وSQL تمنع أي تحديث يخالف قيد تكامل. مثال: create table instructor (ID char(5), name varchar(20) not null, dept_name varchar(20), salary numeric(8,2), primary key (ID), foreign key (dept_name) references department)." },
    concept: { en: "Updates to tables: insert into instructor values ('10211', 'Smith', 'Biology', 66000); delete from student removes all tuples; drop table r removes the table; alter table r add A D adds an attribute (all existing tuples get null), and alter table r drop A removes one — dropping attributes is not supported by many databases.", ar: "تحديثات الجداول: insert into instructor values ('10211', 'Smith', 'Biology', 66000)؛ وdelete from student يحذف كل الصفوف؛ وdrop table r يحذف الجدول؛ وalter table r add A D يضيف عمودًا (كل الصفوف الموجودة تأخذ null)، وalter table r drop A يحذف عمودًا — وحذف الأعمدة غير مدعوم في كثير من قواعد البيانات." },
    sourceSlides: "ch3.pptx — slides 5, 6, 7, 8, 9, 10, 11",
    syntax: {
      template: "create table r ( A1 D1, A2 D2, …, (integrity-constraint1), … )",
      parts: [
        { code: "r", explanation: { en: "The name of the relation.", ar: "اسم العلاقة." } },
        { code: "Ai Di", explanation: { en: "An attribute name and its domain type.", ar: "اسم العمود ونوع نطاقه." } },
        { code: "primary key ( … )", explanation: { en: "Declares the attribute(s) that identify a tuple.", ar: "يعلن العمود أو الأعمدة التي تحدد الصف." } },
        { code: "foreign key ( … ) references r", explanation: { en: "Declares that the value must exist in the referenced relation.", ar: "يعلن أن القيمة يجب أن توجد في العلاقة المشار إليها." } },
      ],
    },
    examples: [
      {
        title: { en: "The student and takes relations", ar: "علاقتا student وtakes" },
        description: { en: "From the slides: takes has a composite primary key and two foreign keys.", ar: "من السلايدات: takes لها مفتاح أساسي مركب ومفتاحان أجنبيان." },
        code: "create table takes (\n  ID varchar(5),\n  course_id varchar(8),\n  sec_id varchar(8),\n  semester varchar(6),\n  year numeric(4,0),\n  grade varchar(2),\n  primary key (ID, course_id, sec_id, semester, year),\n  foreign key (ID) references student,\n  foreign key (course_id, sec_id, semester, year) references section\n);",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Putting the key columns in the wrong order in a composite key.", ar: "ترتيب أعمدة المفتاح المركب بشكل خاطئ." },
        wrong: "primary key (course_id, ID, sec_id, semester, year)",
        correct: "primary key (ID, course_id, sec_id, semester, year)",
        explanation: { en: "The slides define the key of takes in that exact order; the order matters when the key is referenced by a foreign key.", ar: "السلايدات تعرّف مفتاح takes بهذا الترتيب بالتحديد؛ والترتيب مهم عند الإشارة إلى المفتاح بمفتاح أجنبي." },
      },
    ],
    tips: { en: ["varchar is variable length and char is fixed length — a char(20) always occupies 20 characters."], ar: ["varchar متغير الطول وchar ثابت الطول — char(20) يشغل 20 حرفًا دائمًا."] },
    practice: [
      {
        id: "db9-p1",
        difficulty: "medium",
        question: { en: "Create a table instructor2 with the columns of the slides (ID char(5), name varchar(20) not null, dept_name varchar(20), salary numeric(8,2)), insert the tuple ('10211', 'Smith', 'Biology', 66000) and show the table.", ar: "أنشئ جدول instructor2 بأعمدة السلايدات (ID char(5)، name varchar(20) not null، dept_name varchar(20)، salary numeric(8,2))، وأدخل الصف ('10211', 'Smith', 'Biology', 66000) ثم اعرض الجدول." },
        hint: { en: "create table … then insert into … values (…), then SELECT * FROM instructor2.", ar: "create table ثم insert into … values (…) ثم SELECT * FROM instructor2." },
        starterCode: "-- create the table, insert the row, show it\n",
        solution: "CREATE TABLE instructor2 (ID char(5), name varchar(20) not null, dept_name varchar(20), salary numeric(8,2));\nINSERT INTO instructor2 VALUES ('10211', 'Smith', 'Biology', 66000);\nSELECT * FROM instructor2;",
        expectedKeywords: ["CREATE","TABLE","INSTRUCTOR2","CHAR"],
        tables: [],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["ID","name","dept_name","salary"],"rows":[["10211","Smith","Biology",66000]]},
      },
    ],
    quiz: [
      {
        id: "db9-q1",
        question: { en: "Which type stores 44.5 exactly but not 444.5?", ar: "أي نوع يخزّن 44.5 بدقة وليس 444.5؟" },
        options: { en: ["numeric(3,1)","varchar(3)","float(3)","smallint"], ar: ["numeric(3,1)","varchar(3)","float(3)","smallint"] },
        correctIndex: 0,
        explanation: { en: "numeric(3,1) allows three digits in total, one after the decimal point — the exact example in the slides.", ar: "numeric(3,1) يسمح بثلاثة أرقام إجمالًا، واحد بعد العلامة — وهو المثال نفسه في السلايدات." },
      },
    ],
    summary: { en: ["DDL defines relations, types and constraints.","not null, primary key and foreign key are enforced by the system.","insert / delete / drop / alter change the tables."], ar: ["DDL تعرّف العلاقات والأنواع والقيود.","not null وprimary key وforeign key ينفّذها النظام.","insert وdelete وdrop وalter تغيّر الجداول."] },
    interviewQuestions: [
      {
        question: { en: "Why declare a foreign key instead of checking it in code?", ar: "لماذا نعلن مفتاحًا أجنبيًا بدلًا من التحقق منه في الكود؟" },
        answer: { en: "The constraint lives in the schema, so SQL prevents any update that violates it, and it is not buried in program code.", ar: "القيد يعيش في المخطط، فتمنع SQL أي تحديث يخالفه، ولا يُدفن في كود البرنامج." },
      },
    ],
  },
  {
    id: "db-select-where",
    icon: "🔍",
    duration: "10 min",
    xp: 45,
    level: "intermediate",
    title: { en: "The Basic Query: select, from, where", ar: "الاستعلام الأساسي: select وfrom وwhere" },
    description: { en: "The three clauses, distinct and all, the asterisk, literals, arithmetic and the where predicates.", ar: "الجمل الثلاث، وdistinct وall، والنجمة، والثوابت، والعمليات الحسابية، وشروط where." },
    introduction: { en: "A typical SQL query has the form select A1, A2, …, An from r1, r2, …, rm where P. Each Ai is an attribute, each Ri a relation, and P a predicate. The result of an SQL query is a relation in the model's sense only when duplicates are eliminated: SQL keeps duplicates by default, so the raw result is a multiset (course book ch3 §3.2).", ar: "الاستعلام النموذجي في SQL: select A1, A2, …, An from r1, r2, …, rm where P. كل Ai عمود، وكل Ri علاقة، وP شرط. ونتيجة الاستعلام تكون علاقة بمعنى النموذج فقط عند حذف التكرار: SQL يحتفظ بالتكرار افتراضيًا، فالنتيجة الخام multiset (كتاب المادة فصل 3 §3.2)." },
    whyWeNeed: { en: "The select clause lists the attributes desired in the result and corresponds to projection. SQL names are case insensitive. SQL allows duplicates; distinct forces their elimination and all keeps them. An asterisk denotes all attributes.", ar: "جملة select تحدد الأعمدة المطلوبة في النتيجة وتقابل الإسقاط. وأسماء SQL غير حساسة لحالة الأحرف. وSQL تسمح بالتكرار؛ وdistinct تحذفه وall تحتفظ به. والنجمة تعني كل الأعمدة." },
    realWorldAnalogy: { en: "The select clause can contain literals and arithmetic: select '437' returns one row with one column, select 'A' from instructor returns that literal once per tuple, and select ID, name, salary/12 from instructor divides the salary.", ar: "جملة select يمكن أن تحتوي ثوابت وعمليات حسابية: select '437' تُرجع صفًا واحدًا بعمود واحد، وselect 'A' from instructor تُرجع الحرف مرة لكل صف، وselect ID, name, salary/12 from instructor يقسم الراتب." },
    concept: { en: "The where clause specifies conditions the result must satisfy and corresponds to the selection predicate. The logical connectives and, or, not are allowed, and the comparison operators <, <=, >, >=, =, <> apply to arithmetic expressions too: select name from instructor where dept_name = 'Comp. Sci.' and salary > 70000.", ar: "جملة where تحدد الشروط التي يجب أن تحققها النتيجة وتقابل شرط الانتقاء. ويُسمح بالروابط and وor وnot، ومعاملات المقارنة < و<= و> و>= و= و<> تنطبق على التعبيرات الحسابية أيضًا: select name from instructor where dept_name = 'Comp. Sci.' and salary > 70000." },
    sourceSlides: "ch3.pptx — slides 12, 13, 14, 15, 16, 17",
    syntax: {
      template: "SELECT A1, A2 FROM r WHERE P",
      parts: [
        { code: "SELECT A1, A2", explanation: { en: "Which attributes (or expressions) to return.", ar: "أي الأعمدة (أو التعبيرات) تُرجع." } },
        { code: "FROM r", explanation: { en: "The relations involved.", ar: "العلاقات المستخدمة." } },
        { code: "WHERE P", explanation: { en: "The condition each returned tuple must satisfy.", ar: "الشرط الذي يجب أن يحققه كل صف مُرجع." } },
      ],
    },
    examples: [
      {
        title: { en: "Two conditions", ar: "شرطان" },
        description: { en: "Comp. Sci. instructors earning more than 70000.", ar: "مدرّسو Comp. Sci. الذين يتقاضون أكثر من 70000." },
        code: "SELECT name FROM instructor WHERE dept_name = 'Comp. Sci.' AND salary > 70000;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Forgetting quotes around text values.", ar: "نسيان علامات الاقتباس حول القيم النصية." },
        wrong: "WHERE dept_name = Comp. Sci.",
        correct: "WHERE dept_name = 'Comp. Sci.'",
        explanation: { en: "A text value needs single quotes; without them the parser sees an identifier.", ar: "القيمة النصية تحتاج علامات اقتباس مفردة؛ وبدونها يعتبرها المحلل اسمًا." },
      },
    ],
    tips: { en: ["select distinct removes duplicates; select all (the default) keeps them."], ar: ["select distinct تحذف المكرر، وselect all (الافتراضي) تحتفظ به."] },
    practice: [
      {
        id: "db10-p1",
        difficulty: "easy",
        question: { en: "Find the names of all instructors in the Comp. Sci. department whose salary is greater than 70000.", ar: "أوجد أسماء كل مدرّسي قسم Comp. Sci. الذين راتبهم أكبر من 70000." },
        hint: { en: "Two conditions joined with and.", ar: "شرطان مربوطان بـ and." },
        starterCode: "-- Comp. Sci. and salary > 70000\n",
        solution: "SELECT name FROM instructor WHERE dept_name = 'Comp. Sci.' AND salary > 70000;",
        expectedKeywords: ["NAME","INSTRUCTOR","DEPT_NAME","COMP"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name"],"rows":[["Katz"],["Brandt"]]},
      },
    ],
    quiz: [
      {
        id: "db10-q1",
        question: { en: "What does select '437' return?", ar: "ماذا تُرجع select '437'؟" },
        options: { en: ["437 rows","One column and one row with the value 437","An error","All salaries"], ar: ["437 صفًا","عمود واحد وصف واحد بالقيمة 437","خطأ","كل الرواتب"] },
        correctIndex: 1,
        explanation: { en: "The slides: an attribute can be a literal with no from clause, giving one column and a single row.", ar: "السلايدات: يمكن أن يكون العمود ثابتًا بدون from، فتكون النتيجة عمودًا واحدًا وصفًا واحدًا." },
      },
    ],
    summary: { en: ["select = which columns, from = which relations, where = which rows.","distinct removes duplicates; * means all attributes.","Text values need single quotes."], ar: ["select = أي أعمدة، from = أي علاقات، where = أي صفوف.","distinct تحذف المكرر، و* تعني كل الأعمدة.","القيم النصية تحتاج علامات اقتباس مفردة."] },
    interviewQuestions: [
      {
        question: { en: "What is the difference between select and select distinct?", ar: "ما الفرق بين select وselect distinct؟" },
        answer: { en: "select keeps duplicates as they are in the relation; select distinct returns each result tuple once.", ar: "select تحتفظ بالتكرار كما في العلاقة؛ وselect distinct تُرجع كل صف مرة واحدة." },
      },
    ],
  },
  {
    id: "db-rename-strings-ordering",
    icon: "🔤",
    duration: "10 min",
    xp: 45,
    level: "intermediate",
    title: { en: "Renaming, Strings, Ordering and between", ar: "إعادة التسمية والسلاسل والترتيب وbetween" },
    description: { en: "The as clause, self joins, like patterns, order by and the between predicate.", ar: "جملة as، والوصل الذاتي، وأنماط like، وorder by، وشرط between." },
    introduction: { en: "SQL allows renaming relations and attributes using the as clause: old-name as new-name. The keyword as is optional, so instructor as T is the same as instructor T.", ar: "SQL تتيح إعادة تسمية العلاقات والأعمدة بجملة as: old-name as new-name. وكلمة as اختيارية، فـ instructor as T مثل instructor T." },
    whyWeNeed: { en: "Renaming makes self joins possible: select distinct T.name from instructor as T, instructor as S where T.salary > S.salary and S.dept_name = 'Comp. Sci.'.", ar: "إعادة التسمية تجعل الوصل الذاتي ممكنًا: select distinct T.name from instructor as T, instructor as S where T.salary > S.salary and S.dept_name = 'Comp. Sci.'." },
    realWorldAnalogy: { en: "The like operator uses % to match any substring and _ to match any single character: name like '%dar%' finds names containing dar. To match the string 100% you write like '100\\%' escape '\\'. Patterns are case sensitive.", ar: "المعامل like يستخدم % لمطابقة أي سلسلة و_ لمطابقة أي حرف واحد: name like '%dar%' يجد الأسماء التي تحتوي dar. ولمطابقة النص 100% تُكتب like '100\\%' escape '\\'. والأنماط حساسة لحالة الأحرف." },
    concept: { en: "order by sorts the result: asc is the default, desc reverses it, and you can sort on several attributes, for example order by dept_name, name. The between operator tests a range: salary between 90000 and 100000. SQL also allows tuple comparison such as (instructor.ID, dept_name) = (teaches.ID, 'Biology').", ar: "order by ترتب النتيجة: asc هي الافتراضية، وdesc تعكسها، ويمكن الترتيب بعدة أعمدة مثل order by dept_name, name. والمعامل between يختبر مدى: salary between 90000 and 100000. وتتيح SQL أيضًا مقارنة الصفوف مثل (instructor.ID, dept_name) = (teaches.ID, 'Biology')." },
    sourceSlides: "ch3.pptx — slides 20, 21, 22, 23, 24, 25",
    syntax: {
      template: "SELECT DISTINCT name FROM instructor ORDER BY name DESC;",
      parts: [
        { code: "ORDER BY", explanation: { en: "Sorts the result; ascending is the default.", ar: "ترتب النتيجة؛ والتصاعدي هو الافتراضي." } },
        { code: "DESC", explanation: { en: "Descending order for that attribute.", ar: "ترتيب تنازلي لهذا العمود." } },
      ],
    },
    examples: [
      {
        title: { en: "Alphabetical order", ar: "ترتيب أبجدي" },
        description: { en: "List in alphabetic order the names of all instructors.", ar: "اذكر أسماء كل المدرّسين بالترتيب الأبجدي." },
        code: "SELECT DISTINCT name FROM instructor ORDER BY name;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Using a case-insensitive like.", ar: "الاعتماد على like غير الحساسة لحالة الأحرف." },
        wrong: "WHERE name LIKE '%dar%'  -- expects 'DAR' to match",
        correct: "Patterns are case sensitive in standard SQL",
        explanation: { en: "The slides state that patterns are case sensitive, so the case of the pattern matters.", ar: "السلايدات تنص على أن الأنماط حساسة لحالة الأحرف، فحالة الأحرف في النمط مهمة." },
      },
    ],
    tips: { en: ["order by can list several attributes: order by dept_name, name."], ar: ["order by يمكن أن تذكر عدة أعمدة: order by dept_name, name."] },
    practice: [
      {
        id: "db11-p1",
        difficulty: "easy",
        question: { en: "List the names of all instructors in alphabetic order, each name once.", ar: "اذكر أسماء كل المدرّسين بالترتيب الأبجدي، كل اسم مرة واحدة." },
        hint: { en: "distinct plus order by name.", ar: "distinct مع order by name." },
        starterCode: "-- alphabetical, no duplicates\n",
        solution: "SELECT DISTINCT name FROM instructor ORDER BY name;",
        expectedKeywords: ["DISTINCT","NAME","INSTRUCTOR","ORDER"],
        tables: [instructor],
        orderMatters: true,
        expectedResult: {"name":"result","columns":["name"],"rows":[["Brandt"],["Califieri"],["Crick"],["Einstein"],["El Said"],["Gold"],["Katz"],["Kim"],["Mozart"],["Singh"],["Srinivasan"],["Wu"]]},
      },
      {
        id: "db11-p2",
        difficulty: "easy",
        question: { en: "Find the names of all instructors whose salary is between 90000 and 100000.", ar: "أوجد أسماء كل المدرّسين الذين راتبهم بين 90000 و100000." },
        hint: { en: "Use the between operator.", ar: "استخدم المعامل between." },
        starterCode: "-- salary in a range\n",
        solution: "SELECT name FROM instructor WHERE salary BETWEEN 90000 AND 100000;",
        expectedKeywords: ["NAME","INSTRUCTOR","SALARY","BETWEEN"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name"],"rows":[["Wu"],["Einstein"],["Brandt"]]},
      },
    ],
    quiz: [
      {
        id: "db11-q1",
        question: { en: "Which wildcard matches exactly one character in a like pattern?", ar: "أي رمز يطابق حرفًا واحدًا بالضبط في نمط like؟" },
        options: { en: ["%","_","*","?"], ar: ["%","_","*","?"] },
        correctIndex: 1,
        explanation: { en: "% matches any substring and _ matches any single character.", ar: "% تطابق أي سلسلة و_ تطابق أي حرف واحد." },
      },
    ],
    summary: { en: ["as renames relations and attributes.","like uses % and _; patterns are case sensitive.","order by sorts (asc default, desc reverses); between tests a range."], ar: ["as تعيد تسمية العلاقات والأعمدة.","like تستخدم % و_، والأنماط حساسة لحالة الأحرف.","order by ترتب (asc افتراضي وdesc تعكس)، وbetween تختبر مدى."] },
    interviewQuestions: [
      {
        question: { en: "Why do we need table aliases?", ar: "لماذا نحتاج أسماء بديلة للجداول؟" },
        answer: { en: "To refer to the same relation twice in a self join, and to shorten qualified column names.", ar: "للإشارة إلى نفس العلاقة مرتين في الوصل الذاتي، ولاختصار أسماء الأعمدة المؤهلة." },
      },
    ],
  },
  {
    id: "db-aggregates",
    icon: "📊",
    duration: "12 min",
    xp: 55,
    level: "intermediate",
    title: { en: "Aggregate Functions, GROUP BY and HAVING", ar: "دوال التجميع وGROUP BY وHAVING" },
    description: { en: "avg, min, max, sum, count, the group by clause and restricting groups with having.", ar: "avg وmin وmax وsum وcount، وجملة group by، وتقييد المجموعات بـ having." },
    introduction: { en: "Aggregate functions operate on the multiset of values of a column and return a single value: avg, min, max, sum and count. For example select avg(salary) from instructor where dept_name = 'Comp. Sci.'.", ar: "دوال التجميع تعمل على مجموعة قيم عمود وتُرجع قيمة واحدة: avg وmin وmax وsum وcount. مثال: select avg(salary) from instructor where dept_name = 'Comp. Sci.'." },
    whyWeNeed: { en: "count(distinct ID) counts distinct values, and count(*) counts tuples: select count(distinct ID) from teaches where semester = 'Spring' and year = 2018.", ar: "count(distinct ID) تعد القيم المختلفة، وcount(*) تعد الصفوف: select count(distinct ID) from teaches where semester = 'Spring' and year = 2018." },
    realWorldAnalogy: { en: "group by forms groups first: select dept_name, avg(salary) as avg_salary from instructor group by dept_name. Any attribute in the select clause outside an aggregate must appear in the group by list, so select dept_name, ID, avg(salary) from instructor group by dept_name is erroneous.", ar: "group by تكوّن المجموعات أولًا: select dept_name, avg(salary) as avg_salary from instructor group by dept_name. وأي عمود في select خارج دوال التجميع يجب أن يظهر في group by، لذا select dept_name, ID, avg(salary) from instructor group by dept_name استعلام خاطئ." },
    concept: { en: "having restricts groups after they are formed: select dept_name, avg(salary) as avg_salary from instructor group by dept_name having avg(salary) > 42000. Predicates in having are applied after the formation of groups, whereas predicates in where are applied before forming groups.", ar: "having تقيّد المجموعات بعد تكوينها: select dept_name, avg(salary) as avg_salary from instructor group by dept_name having avg(salary) > 42000. شروط having تُطبَّق بعد تكوين المجموعات، أما شروط where فتُطبَّق قبل التكوين." },
    sourceSlides: "ch3.pptx — slides 30, 31, 32, 33, 34; section 6.pptx",
    syntax: {
      template: "SELECT column, group_function(column)\nFROM table\n[WHERE condition]\n[GROUP BY group_by_expression]\n[HAVING group_condition]\n[ORDER BY column];",
      parts: [
        { code: "group_function", explanation: { en: "AVG, COUNT, MAX, MIN or SUM.", ar: "AVG أو COUNT أو MAX أو MIN أو SUM." } },
        { code: "GROUP BY", explanation: { en: "Divides the rows into groups, one result row per group.", ar: "يقسّم الصفوف إلى مجموعات، ونتيجة واحدة لكل مجموعة." } },
        { code: "HAVING", explanation: { en: "Filters the groups after aggregation.", ar: "يفلتر المجموعات بعد التجميع." } },
      ],
    },
    examples: [
      {
        title: { en: "Average per department", ar: "المتوسط لكل قسم" },
        description: { en: "Grouping the instructors by department.", ar: "تجميع المدرّسين حسب القسم." },
        code: "SELECT dept_name, AVG(salary) AS avg_salary FROM instructor GROUP BY dept_name;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Trying to filter groups in the where clause.", ar: "محاولة فلترة المجموعات في جملة where." },
        wrong: "SELECT department_id, AVG(salary) FROM employees WHERE AVG(salary) > 8000 GROUP BY department_id;",
        correct: "… GROUP BY department_id HAVING AVG(salary) > 8000;",
        explanation: { en: "The section slides: you cannot use the where clause to restrict groups and you cannot use group functions in the where clause.", ar: "سلايدات السكشن: لا يمكن استخدام where لتقييد المجموعات ولا استخدام دوال التجميع فيها." },
      },
    ],
    tips: { en: ["COUNT(*) counts rows; COUNT(column) skips nulls."], ar: ["COUNT(*) تعد الصفوف، وCOUNT(column) تتجاهل قيم null."] },
    practice: [
      {
        id: "db12-p1",
        difficulty: "medium",
        question: { en: "Find the average salary of instructors in each department, showing the department name and the average as avg_salary.", ar: "أوجد متوسط راتب المدرّسين في كل قسم، مع عرض اسم القسم والمتوسط باسم avg_salary." },
        hint: { en: "group by dept_name with avg(salary).", ar: "group by dept_name مع avg(salary)." },
        starterCode: "-- average salary per department\n",
        solution: "SELECT dept_name, AVG(salary) AS avg_salary FROM instructor GROUP BY dept_name;",
        expectedKeywords: ["DEPT_NAME","AVG","SALARY","AVG_SALARY"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["dept_name","avg_salary"],"rows":[["Biology",72000],["Comp. Sci.",77333.33333333333],["Elec. Eng.",80000],["Finance",85000],["History",61000],["Music",40000],["Physics",91000]]},
      },
      {
        id: "db12-p2",
        difficulty: "medium",
        question: { en: "Return the departments whose average salary is greater than 42000, with their average salary.", ar: "أرجع الأقسام التي متوسط رواتبها أكبر من 42000 مع متوسط الراتب." },
        hint: { en: "Aggregate per department, then restrict the groups with having.", ar: "جمّع لكل قسم ثم قيّد المجموعات بـ having." },
        starterCode: "-- departments with a high average\n",
        solution: "SELECT dept_name, AVG(salary) AS avg_salary FROM instructor GROUP BY dept_name HAVING AVG(salary) > 42000;",
        expectedKeywords: ["DEPT_NAME","AVG","SALARY","AVG_SALARY"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["dept_name","avg_salary"],"rows":[["Biology",72000],["Comp. Sci.",77333.33333333333],["Elec. Eng.",80000],["Finance",85000],["History",61000],["Physics",91000]]},
      },
    ],
    quiz: [
      {
        id: "db12-q1",
        question: { en: "Where are predicates applied after the formation of groups?", ar: "أين تُطبَّق الشروط بعد تكوين المجموعات؟" },
        options: { en: ["In where","In having","In order by","In from"], ar: ["في where","في having","في order by","في from"] },
        correctIndex: 1,
        explanation: { en: "The slides: having predicates are applied after the formation of groups, where predicates before.", ar: "السلايدات: شروط having تُطبَّق بعد تكوين المجموعات، وشروط where قبلها." },
      },
    ],
    summary: { en: ["avg, min, max, sum, count return one value per group.","Every non-aggregated attribute in select must be in group by.","having filters groups; where filters rows."], ar: ["avg وmin وmax وsum وcount تُرجع قيمة واحدة لكل مجموعة.","كل عمود غير مجمّع في select يجب أن يكون في group by.","having تفلتر المجموعات وwhere تفلتر الصفوف."] },
    interviewQuestions: [
      {
        question: { en: "Difference between where and having?", ar: "الفرق بين where وhaving؟" },
        answer: { en: "where filters rows before grouping and cannot contain aggregate functions; having filters groups after aggregation.", ar: "where تفلتر الصفوف قبل التجميع ولا يمكن أن تحتوي دوال تجميع؛ وhaving تفلتر المجموعات بعد التجميع." },
      },
    ],
  },
  {
    id: "db-subqueries",
    icon: "🪆",
    duration: "14 min",
    xp: 60,
    level: "advanced",
    title: { en: "Nested Subqueries", ar: "الاستعلامات المتداخلة" },
    description: { en: "Subqueries in where, from and select: in / not in, exists, with, and scalar subqueries.", ar: "الاستعلامات المتداخلة في where وfrom وselect: in وnot in وexists وwith والاستعلامات القياسية." },
    introduction: { en: "A subquery is a select-from-where expression nested within another query. The nesting can appear in the from clause (ri replaced by a subquery), in the where clause (B <operation> (subquery)), or in the select clause (a subquery that generates a single value).", ar: "الاستعلام المتداخل هو تعبير select-from-where داخل استعلام آخر. ويكون التداخل في جملة from (استبدال ri باستعلام)، أو في جملة where (B <operation> (subquery))، أو في جملة select (استعلام يولّد قيمة واحدة)." },
    whyWeNeed: { en: "Set membership uses in and not in: find courses offered in Fall 2017 and in Spring 2018 with course_id in (select course_id from section where semester = 'Spring' and year = 2018). A subquery that returns one row is a single-row subquery and uses single-row operators such as =, >, <.", ar: "عضوية المجموعة تستخدم in وnot in: أوجد المقررات المقدَّمة في خريف 2017 وربيع 2018 بـ course_id in (select course_id from section where semester = 'Spring' and year = 2018). والاستعلام الذي يُرجع صفًا واحدًا هو استعلام أحادي الصف ويستخدم معاملات مثل = و> و<." },
    realWorldAnalogy: { en: "The exists construct returns true if the argument subquery is nonempty. Correlated subqueries refer to the outer query by a correlation name: select course_id from section as S where semester='Fall' and year=2017 and exists (select * from section as T where semester='Spring' and year=2018 and S.course_id = T.course_id).", ar: "البنية exists تُرجع صحيحًا إذا كان الاستعلام الداخلي غير فارغ. والاستعلامات المترابطة تشير إلى الاستعلام الخارجي باسم ارتباط: select course_id from section as S where semester='Fall' and year=2017 and exists (select * from section as T where semester='Spring' and year=2018 and S.course_id = T.course_id)." },
    concept: { en: "The with clause defines a temporary relation usable only in that query: with max_budget (value) as (select max(budget) from department) select department.name from department, max_budget where department.budget = max_budget.value. A scalar subquery is used where a single value is expected, for example (select count(*) from instructor where department.dept_name = instructor.dept_name) as num_instructors; it is a runtime error if the subquery returns more than one tuple.", ar: "جملة with تعرّف علاقة مؤقتة تُستخدم في ذلك الاستعلام فقط: with max_budget (value) as (select max(budget) from department) select department.name from department, max_budget where department.budget = max_budget.value. والاستعلام القياسي يُستخدم حيث تُتوقع قيمة واحدة، مثل (select count(*) from instructor where department.dept_name = instructor.dept_name) as num_instructors؛ ويحدث خطأ وقت التشغيل إذا أرجع الاستعلام أكثر من صف." },
    sourceSlides: "ch3.pptx — slides 35, 36, 37, 38, 40, 44, 45, 48, 49, 50, 52; section 9.pptx",
    syntax: {
      template: "SELECT name FROM instructor\nWHERE salary > (SELECT AVG(salary) FROM instructor);",
      parts: [
        { code: "(SELECT …)", explanation: { en: "The inner query, enclosed in parentheses, evaluated before the outer one.", ar: "الاستعلام الداخلي بين قوسين، ويُنفَّذ قبل الخارجي." } },
        { code: "IN", explanation: { en: "True when the value appears in the subquery result (multiple-row subquery).", ar: "صحيح عندما تظهر القيمة في نتيجة الاستعلام الداخلي (متعدد الصفوف)." } },
        { code: "EXISTS", explanation: { en: "True when the subquery returns at least one tuple.", ar: "صحيح عندما يُرجع الاستعلام الداخلي صفًا واحدًا على الأقل." } },
      ],
    },
    examples: [
      {
        title: { en: "Salary above the average", ar: "راتب أعلى من المتوسط" },
        description: { en: "A single-row subquery inside the where clause.", ar: "استعلام أحادي الصف داخل جملة where." },
        code: "SELECT name FROM instructor WHERE salary > (SELECT AVG(salary) FROM instructor);",
      },
      {
        title: { en: "Courses in both semesters", ar: "مقررات في الفصلين" },
        description: { en: "Set membership with in over the takes relation.", ar: "عضوية مجموعة باستخدام in على علاقة takes." },
        code: "SELECT DISTINCT course_id FROM takes\nWHERE semester = 'Fall' AND year = 2017\n  AND course_id IN (SELECT course_id FROM takes WHERE semester = 'Spring' AND year = 2018);",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Using a multiple-row subquery with a single-row operator.", ar: "استخدام استعلام متعدد الصفوف مع معامل أحادي." },
        wrong: "WHERE salary > (SELECT salary FROM instructor WHERE dept_name = 'Biology')",
        correct: "WHERE salary > (SELECT AVG(salary) FROM instructor WHERE dept_name = 'Biology')",
        explanation: { en: "The subquery must return one row for a single-row operator; aggregate it first, or use in / exists.", ar: "يجب أن يُرجع الاستعلام صفًا واحدًا للمعامل الأحادي؛ جمّعه أولًا أو استخدم in أو exists." },
      },
    ],
    tips: { en: ["In the standard, some / all compare a value with every row of a subquery — the browser sandbox engine in this site does not support those two keywords, so write the equivalent with min/max or exists."], ar: ["في المعيار، some وall تقارنان قيمة بكل صفوف الاستعلام الداخلي — محرّك المتصفح في هذا الموقع لا يدعم هاتين الكلمتين، فاكتب المكافئ باستخدام min/max أو exists."] },
    practice: [
      {
        id: "db13-p1",
        difficulty: "medium",
        question: { en: "Find the names of all instructors whose salary is greater than the average salary of all instructors.", ar: "أوجد أسماء كل المدرّسين الذين راتبهم أكبر من متوسط رواتب كل المدرّسين." },
        hint: { en: "Compare salary with a subquery that returns avg(salary).", ar: "قارن الراتب باستعلام داخلي يُرجع avg(salary)." },
        starterCode: "-- above the average\n",
        solution: "SELECT name FROM instructor WHERE salary > (SELECT AVG(salary) FROM instructor);",
        expectedKeywords: ["NAME","INSTRUCTOR","SALARY","AVG"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name"],"rows":[["Wu"],["Einstein"],["Gold"],["Katz"],["Singh"],["Brandt"],["Kim"]]},
      },
      {
        id: "db13-p2",
        difficulty: "hard",
        question: { en: "Find the course_ids offered in Fall 2017 that were also offered in Spring 2018, using a subquery with in.", ar: "أوجد course_id المقررات المقدَّمة في خريف 2017 والتي قُدِّمت أيضًا في ربيع 2018، باستخدام استعلام داخلي مع in." },
        hint: { en: "Filter Fall 2017 rows and require course_id in the Spring 2018 subquery.", ar: "فلتر صفوف خريف 2017 واشترط أن يكون course_id داخل استعلام ربيع 2018." },
        starterCode: "-- in both semesters\n",
        solution: "SELECT DISTINCT course_id FROM takes WHERE semester = 'Fall' AND year = 2017 AND course_id IN (SELECT course_id FROM takes WHERE semester = 'Spring' AND year = 2018);",
        expectedKeywords: ["DISTINCT","COURSE_ID","TAKES","SEMESTER"],
        tables: [takes],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["course_id"],"rows":[["CS-101"]]},
      },
    ],
    quiz: [
      {
        id: "db13-q1",
        question: { en: "When does exists evaluate to true?", ar: "متى تُرجع exists القيمة صحيح؟" },
        options: { en: ["When the subquery returns no rows","When the subquery is nonempty","When the subquery returns one row","When the subquery has duplicates"], ar: ["عندما لا يُرجع الاستعلام صفوفًا","عندما يكون الاستعلام غير فارغ","عندما يُرجع صفًا واحدًا","عندما يحتوي الاستعلام على تكرار"] },
        correctIndex: 1,
        explanation: { en: "The slides: exists r is true when r is nonempty; not exists is true when r is empty.", ar: "السلايدات: exists r صحيحة عندما تكون r غير فارغة؛ وnot exists صحيحة عندما تكون فارغة." },
      },
    ],
    summary: { en: ["Subqueries nest in from, where or select.","in / not in test set membership; exists tests emptiness.","with names a temporary relation; a scalar subquery must return one value."], ar: ["الاستعلامات المتداخلة تدخل في from أو where أو select.","in وnot in تختبران العضوية، وexists تختبر الفراغ.","with تسمّي علاقة مؤقتة، والاستعلام القياسي يجب أن يُرجع قيمة واحدة."] },
    interviewQuestions: [
      {
        question: { en: "What is a correlated subquery?", ar: "ما هو الاستعلام المترابط؟" },
        answer: { en: "A subquery that refers to a tuple of the outer query through a correlation name, so it is evaluated once per outer tuple.", ar: "استعلام داخلي يشير إلى صف من الاستعلام الخارجي باسم ارتباط، فيُنفَّذ مرة لكل صف خارجي." },
      },
    ],
  },
  {
    id: "db-modifying-data",
    icon: "✏️",
    duration: "12 min",
    xp: 50,
    level: "intermediate",
    title: { en: "Modifying the Database", ar: "تعديل البيانات في قاعدة البيانات" },
    description: { en: "Deletion, insertion and update, including the case statement and updates with scalar subqueries.", ar: "الحذف والإدخال والتحديث، بما في ذلك جملة case والتحديث باستعلام قياسي." },
    introduction: { en: "Modification of the database covers deletion of tuples from a relation, insertion of new tuples, and updating values in some tuples.", ar: "تعديل قاعدة البيانات يشمل حذف صفوف من علاقة، وإدخال صفوف جديدة، وتحديث قيم بعض الصفوف." },
    whyWeNeed: { en: "Deletion: delete from instructor removes all instructors; delete from instructor where dept_name = 'Finance' removes one department. The where clause can use a subquery: delete from instructor where dept_name in (select dept_name from department where building = 'Watson').", ar: "الحذف: delete from instructor يحذف كل المدرّسين؛ وdelete from instructor where dept_name = 'Finance' يحذف قسمًا واحدًا. ويمكن أن تستخدم where استعلامًا داخليًا: delete from instructor where dept_name in (select dept_name from department where building = 'Watson')." },
    realWorldAnalogy: { en: "Deleting instructors whose salary is below average: as we delete tuples the average changes, so SQL first computes avg(salary) and finds the tuples, then deletes them without recomputing the average.", ar: "حذف المدرّسين الذين رواتبهم أقل من المتوسط: بما أن المتوسط يتغير مع الحذف، تحسب SQL أولًا avg(salary) وتحدد الصفوف، ثم تحذفها دون إعادة حساب المتوسط." },
    concept: { en: "Insertion: insert into course values ('CS-437', 'Database Systems', 'Comp. Sci.', 4), or with a column list. Insertion from a query: insert into instructor select ID, name, dept_name, 18000 from student where dept_name = 'Music' and total_cred > 144 — the select is evaluated fully before any of its results are inserted. Updates: update instructor set salary = salary * 1.05, optionally with where, and the case statement does conditional updates in one statement.", ar: "الإدخال: insert into course values ('CS-437', 'Database Systems', 'Comp. Sci.', 4)، أو بقائمة أعمدة. والإدخال من استعلام: insert into instructor select ID, name, dept_name, 18000 from student where dept_name = 'Music' and total_cred > 144 — ويُنفَّذ الاستعلام كاملًا قبل إدخال أي نتيجة. والتحديث: update instructor set salary = salary * 1.05، مع where اختياريًا، وجملة case تُجري تحديثات شرطية في جملة واحدة." },
    sourceSlides: "ch3.pptx — slides 53, 54, 55, 56, 57, 58, 59, 60, 61",
    syntax: {
      template: "UPDATE instructor SET salary = CASE WHEN salary <= 100000 THEN salary * 1.05 ELSE salary * 1.03 END;",
      parts: [
        { code: "UPDATE r", explanation: { en: "The relation to change.", ar: "العلاقة التي ستُعدَّل." } },
        { code: "SET a = e", explanation: { en: "The new value of an attribute.", ar: "القيمة الجديدة للعمود." } },
        { code: "WHERE P", explanation: { en: "Only tuples satisfying P are changed.", ar: "تُعدَّل فقط الصفوف التي تحقق P." } },
      ],
    },
    examples: [
      {
        title: { en: "5% raise for everyone", ar: "زيادة 5% للجميع" },
        description: { en: "An update with no where clause touches every tuple.", ar: "تحديث بدون where يمس كل الصفوف." },
        code: "UPDATE instructor SET salary = salary * 1.05;",
      },
      {
        title: { en: "Conditional raise", ar: "زيادة شرطية" },
        description: { en: "3% above 100000 and 5% for everyone else, in one statement.", ar: "3% لمن فوق 100000 و5% للبقية في جملة واحدة." },
        code: "UPDATE instructor SET salary = CASE WHEN salary <= 100000 THEN salary * 1.05 ELSE salary * 1.03 END;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Running two updates in the wrong order.", ar: "تنفيذ تحديثين بترتيب خاطئ." },
        wrong: "UPDATE instructor SET salary = salary * 1.05 WHERE salary <= 100000; -- then the 3% one",
        correct: "Do the > 100000 update first, or use one case statement",
        explanation: { en: "The slides note the order is important when two updates are used, and show the case statement as the better way.", ar: "السلايدات تنبّه إلى أن الترتيب مهم عند استخدام تحديثين، وتعرض جملة case كطريقة أفضل." },
      },
    ],
    tips: { en: ["Always run the select form of your where clause first to see which rows a delete or update will touch."], ar: ["نفّذ صيغة select من شرط where أولًا لترى أي الصفوف سيلمسها الحذف أو التحديث."] },
    practice: [
      {
        id: "db14-p1",
        difficulty: "medium",
        question: { en: "Give a 5% salary raise to all instructors, then show the whole instructor relation.", ar: "أعطِ كل المدرّسين زيادة 5% في الراتب، ثم اعرض علاقة instructor كاملة." },
        hint: { en: "UPDATE … SET salary = salary * 1.05; then SELECT * FROM instructor;", ar: "UPDATE … SET salary = salary * 1.05 ثم SELECT * FROM instructor." },
        starterCode: "-- raise, then show the relation\n",
        solution: "UPDATE instructor SET salary = salary * 1.05;\nSELECT * FROM instructor;",
        expectedKeywords: ["UPDATE","INSTRUCTOR","SET","SALARY"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["ID","name","dept_name","salary"],"rows":[["10101","Srinivasan","Comp. Sci.",68250],["12121","Wu","Finance",94500],["15151","Mozart","Music",42000],["22222","Einstein","Physics",99750],["32343","El Said","History",63000],["33456","Gold","Physics",91350],["45565","Katz","Comp. Sci.",78750],["58583","Califieri","History",65100],["76543","Singh","Finance",84000],["76766","Crick","Biology",75600],["83821","Brandt","Comp. Sci.",96600],["98345","Kim","Elec. Eng.",84000]]},
      },
      {
        id: "db14-p2",
        difficulty: "medium",
        question: { en: "Delete all instructors of the Finance department, then show the remaining instructors.", ar: "احذف كل مدرّسي قسم Finance، ثم اعرض المدرّسين الباقين." },
        hint: { en: "DELETE FROM instructor WHERE … then SELECT * FROM instructor.", ar: "DELETE FROM instructor WHERE … ثم SELECT * FROM instructor." },
        starterCode: "-- delete, then show what is left\n",
        solution: "DELETE FROM instructor WHERE dept_name = 'Finance';\nSELECT * FROM instructor;",
        expectedKeywords: ["DELETE","INSTRUCTOR","DEPT_NAME","FINANCE"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["ID","name","dept_name","salary"],"rows":[["10101","Srinivasan","Comp. Sci.",65000],["15151","Mozart","Music",40000],["22222","Einstein","Physics",95000],["32343","El Said","History",60000],["33456","Gold","Physics",87000],["45565","Katz","Comp. Sci.",75000],["58583","Califieri","History",62000],["76766","Crick","Biology",72000],["83821","Brandt","Comp. Sci.",92000],["98345","Kim","Elec. Eng.",80000]]},
      },
    ],
    quiz: [
      {
        id: "db14-q1",
        question: { en: "When deleting rows whose salary is below the average, why does SQL compute the average first?", ar: "عند حذف الصفوف التي راتبها أقل من المتوسط، لماذا تحسب SQL المتوسط أولًا؟" },
        options: { en: ["For speed","Because the average changes as tuples are deleted","Because where cannot use subqueries","Because delete needs a primary key"], ar: ["للسرعة","لأن المتوسط يتغير مع حذف الصفوف","لأن where لا تستخدم استعلامات داخلية","لأن الحذف يحتاج مفتاحًا أساسيًا"] },
        correctIndex: 1,
        explanation: { en: "The slides explain exactly this: the average changes as tuples are deleted, so SQL computes it once and deletes the tuples found.", ar: "السلايدات تشرح هذا بالضبط: المتوسط يتغير مع الحذف، فتحسبه SQL مرة واحدة وتحذف الصفوف المحددة." },
      },
    ],
    summary: { en: ["delete / insert / update change the data, not the schema.","An insert from a query evaluates the query fully first.","case does conditional updates in one statement."], ar: ["delete وinsert وupdate تغيّر البيانات لا المخطط.","الإدخال من استعلام ينفّذ الاستعلام كاملًا أولًا.","case تُجري تحديثات شرطية في جملة واحدة."] },
    interviewQuestions: [
      {
        question: { en: "Difference between DELETE and DROP?", ar: "الفرق بين DELETE وDROP؟" },
        answer: { en: "DELETE removes tuples from a relation (and can use where); DROP removes the relation itself, structure included.", ar: "DELETE تحذف صفوفًا من العلاقة (ويمكن استخدام where)؛ أما DROP فتحذف العلاقة نفسها ببنيتها." },
      },
    ],
  },
    ],
  },
  {
    level: "intermediate-sql",
    title: { en: "Unit 4 — Intermediate SQL", ar: "الوحدة 4 — SQL المتوسط" },
    description: { en: "Joins, views, transactions, integrity constraints, types, indexes and authorization.", ar: "الوصلات والعروض والمعاملات وقيود التكامل والأنواع والفهارس والتصريح." },
    icon: "🚀",
    color: "from-violet-500 to-purple-600",
    lessons: [
  {
    id: "db-joins",
    icon: "🔀",
    duration: "14 min",
    xp: 60,
    level: "advanced",
    title: { en: "Join Expressions: natural, using, on and outer joins", ar: "تعبيرات الوصل: natural وusing وon والوصل الخارجي" },
    description: { en: "How SQL joins two relations, the danger of natural join, and the three forms of outer join.", ar: "كيف تصل SQL علاقتين، وخطر natural join، وأشكال الوصل الخارجي الثلاثة." },
    introduction: { en: "A join operation is a Cartesian product which requires that tuples in the two relations match under some condition, and it also specifies the attributes present in the result. Join operations are typically used as subquery expressions in the from clause. The three types are natural join, inner join and outer join.", ar: "عملية الوصل هي ضرب ديكارتي يشترط تطابق الصفوف في العلاقتين وفق شرط، وتحدد أيضًا الأعمدة الموجودة في النتيجة. وتُستخدم عادة كتعبيرات داخلية في جملة from. وأنواعها الثلاثة: natural join وinner join وouter join." },
    whyWeNeed: { en: "Natural join matches tuples with the same values for all common attributes and keeps only one copy of each common column: select name, course_id from student natural join takes. The from clause can chain several natural joins.", ar: "natural join يطابق الصفوف ذات القيم المتساوية في كل الأعمدة المشتركة ويحتفظ بنسخة واحدة من كل عمود مشترك: select name, course_id from student natural join takes. ويمكن لجملة from أن تسلسل عدة وصلات طبيعية." },
    realWorldAnalogy: { en: "Natural join is dangerous: unrelated attributes with the same name get equated. select name, title from student natural join takes natural join course drops every pair where the student takes a course in a department other than the student's own. The correct version is from student natural join takes, course where takes.course_id = course.course_id, or join course using (course_id).", ar: "natural join خطر: الأعمدة غير المترابطة التي تحمل نفس الاسم تُساوى. الاستعلام select name, title from student natural join takes natural join course يُسقط كل زوج يكون فيه الطالب يدرس مقررًا في قسم غير قسمه. والصيغة الصحيحة: from student natural join takes, course where takes.course_id = course.course_id، أو join course using (course_id)." },
    concept: { en: "The on condition allows a general predicate: from student join takes on student.ID = takes.ID, equivalent to from student, takes where student.ID = takes.ID. Outer joins avoid loss of information by adding unmatched tuples with nulls: left outer join, right outer join and full outer join. In the slides' example, course left outer join prereq keeps CS-315 (no prerequisite) and right outer join keeps CS-347 (a prerequisite of a course not listed).", ar: "شرط on يسمح بشرط عام: from student join takes on student.ID = takes.ID، وهو مكافئ لـ from student, takes where student.ID = takes.ID. والوصل الخارجي يمنع فقدان المعلومات بإضافة الصفوف غير المتطابقة مع null: left outer join وright outer join وfull outer join. في مثال السلايدات، course left outer join prereq يحتفظ بـ CS-315 (بلا متطلب سابق)، وright outer join يحتفظ بـ CS-347 (متطلب سابق لمقرر غير مذكور)." },
    sourceSlides: "ch4.pptx — slides 3, 4, 5, 9, 10, 11, 13, 14, 15, 16, 17, 18; Section 7.pptx",
    syntax: {
      template: "SELECT … FROM r1 JOIN r2 ON condition;",
      parts: [
        { code: "NATURAL JOIN", explanation: { en: "Equates all common attributes automatically — check the column names first.", ar: "يساوي كل الأعمدة المشتركة تلقائيًا — تحقق من أسماء الأعمدة أولًا." } },
        { code: "JOIN … USING (a)", explanation: { en: "Equates exactly the named attribute.", ar: "يساوي العمود المذكور فقط." } },
        { code: "JOIN … ON p", explanation: { en: "Matches tuples that satisfy the predicate p.", ar: "يطابق الصفوف التي تحقق الشرط p." } },
        { code: "OUTER", explanation: { en: "Keeps unmatched tuples, filling the missing side with null.", ar: "يحتفظ بالصفوف غير المتطابقة ويملأ الجانب الناقص بـ null." } },
      ],
    },
    examples: [
      {
        title: { en: "Natural join of student and takes", ar: "natural join بين student وtakes" },
        description: { en: "The same result as the join written with a where clause.", ar: "نفس نتيجة الوصل المكتوب بجملة where." },
        code: "SELECT name, course_id FROM student NATURAL JOIN takes;",
      },
      {
        title: { en: "Full outer join", ar: "full outer join" },
        description: { en: "course natural full outer join prereq keeps the course without prerequisites and the prerequisite of a course not listed.", ar: "course natural full outer join prereq يحتفظ بالمقرر بلا متطلبات وبالمتطلب السابق لمقرر غير مذكور." },
        code: "SELECT * FROM course NATURAL FULL OUTER JOIN prereq;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Chaining natural joins blindly.", ar: "تسلسل natural join دون تفكير." },
        wrong: "student natural join takes natural join course",
        correct: "student natural join takes join course using (course_id)",
        explanation: { en: "dept_name exists in both student and course, so the second natural join equates departments and loses rows.", ar: "dept_name موجود في student وcourse، فثاني natural join يساوي الأقسام ويُسقط صفوفًا." },
      },
    ],
    tips: { en: ["Prefer join … using or join … on when the relations share more than the key you want to match."], ar: ["استخدم join … using أو join … on عندما تتشارك العلاقتان أكثر من المفتاح الذي تريد مطابقته."] },
    practice: [
      {
        id: "db15-p1",
        difficulty: "medium",
        question: { en: "List the names of students together with the course_id of the courses they took, using a natural join.", ar: "اذكر أسماء الطلاب مع course_id للمقررات التي درسوها باستخدام natural join." },
        hint: { en: "student natural join takes.", ar: "student natural join takes." },
        starterCode: "-- natural join\n",
        solution: "SELECT name, course_id FROM student NATURAL JOIN takes;",
        expectedKeywords: ["NAME","COURSE_ID","STUDENT","NATURAL"],
        tables: [student, takes],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name","course_id"],"rows":[["Zhang","CS-101"],["Zhang","CS-347"],["Shankar","CS-101"],["Shankar","CS-190"],["Shankar","CS-315"],["Shankar","CS-347"],["Brandt","HIS-351"],["Chavez","FIN-201"],["Peltier","PHY-101"],["Levy","CS-101"],["Levy","CS-101"],["Levy","CS-319"],["Williams","CS-101"],["Williams","CS-190"],["Sanchez","MU-199"],["Brown","CS-101"],["Brown","CS-319"],["Aoi","EE-181"],["Bourikas","CS-101"],["Bourikas","CS-315"],["Tanaka","BIO-101"],["Tanaka","BIO-301"]]},
      },
      {
        id: "db15-p2",
        difficulty: "hard",
        question: { en: "Run course natural full outer join prereq and show every column.", ar: "نفّذ course natural full outer join prereq واعرض كل الأعمدة." },
        hint: { en: "SELECT * FROM course NATURAL FULL OUTER JOIN prereq;", ar: "SELECT * FROM course NATURAL FULL OUTER JOIN prereq;" },
        starterCode: "-- full outer join\n",
        solution: "SELECT * FROM course NATURAL FULL OUTER JOIN prereq;",
        expectedKeywords: ["COURSE","NATURAL","FULL","OUTER"],
        tables: [course, prereq],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["course_id","title","dept_name","credits","prereq_id"],"rows":[["BIO-301","Genetics","Biology",4,"BIO-101"],["CS-190","Game Design","Comp. Sci.",4,"CS-101"],["CS-315","Robotics","Comp. Sci.",3,null],["CS-347",null,null,null,"CS-101"]]},
      },
    ],
    quiz: [
      {
        id: "db15-q1",
        question: { en: "Which join keeps tuples of the left relation that have no match?", ar: "أي وصل يحتفظ بصفوف العلاقة اليسرى التي لا مقابل لها؟" },
        options: { en: ["inner join","left outer join","right outer join","natural join"], ar: ["inner join","left outer join","right outer join","natural join"] },
        correctIndex: 1,
        explanation: { en: "left outer join computes the join and adds the left tuples that did not match, with nulls on the right.", ar: "left outer join يحسب الوصل ويضيف صفوف اليسار غير المتطابقة مع null في اليمين." },
      },
    ],
    summary: { en: ["A join is a product plus a matching condition.","natural join equates all common columns — dangerous when names collide.","using / on name the columns explicitly.","Outer joins keep unmatched tuples with nulls."], ar: ["الوصل ضرب ديكارتي مع شرط تطابق.","natural join يساوي كل الأعمدة المشتركة — خطر عند تشابه الأسماء.","using وon تحددان الأعمدة صراحة.","الوصل الخارجي يحتفظ بالصفوف غير المتطابقة مع null."] },
    interviewQuestions: [
      {
        question: { en: "Difference between inner join and outer join?", ar: "الفرق بين inner join وouter join؟" },
        answer: { en: "An inner join returns only matching pairs; an outer join also returns unmatched tuples of one or both relations, filling the other side with null.", ar: "inner join يُرجع الأزواج المتطابقة فقط؛ وouter join يُرجع أيضًا الصفوف غير المتطابقة في إحدى العلاقتين أو كلتيهما ويملأ الجانب الآخر بـ null." },
      },
    ],
  },
  {
    id: "db-views",
    icon: "🪟",
    duration: "10 min",
    xp: 45,
    level: "advanced",
    title: { en: "Views", ar: "العروض (Views)" },
    description: { en: "Virtual relations: defining a view, using it, expanding it, materialized views and which views can be updated.", ar: "العلاقات الافتراضية: تعريف العرض واستخدامه وتوسيعه والعروض المادية وأي العروض يمكن تحديثها." },
    introduction: { en: "It is not always desirable for all users to see the entire logical model. A person who needs an instructor's name and department but not the salary should see only select ID, name, dept_name from instructor. Any relation that is not part of the conceptual model but is made visible to a user as a virtual relation is called a view.", ar: "ليس دائمًا مستحبًا أن يرى كل المستخدمين النموذج المنطقي كاملًا. من يحتاج اسم المدرّس وقسمه دون الراتب يجب أن يرى فقط select ID, name, dept_name from instructor. وأي علاقة ليست من النموذج المفاهيمي لكنها تُعرض للمستخدم كعلاقة افتراضية تُسمى عرضًا (view)." },
    whyWeNeed: { en: "A view is defined with create view v as <query expression>. Once defined, the view name refers to the virtual relation it generates. The definition is not the same as creating a new relation: it saves an expression that is substituted into queries that use the view.", ar: "يُعرَّف العرض بـ create view v as <query expression>. وبعد تعريفه يشير اسم العرض إلى العلاقة الافتراضية التي يولّدها. والتعريف ليس كإنشاء علاقة جديدة: بل يحفظ تعبيرًا يُستبدل في الاستعلامات التي تستخدم العرض." },
    realWorldAnalogy: { en: "create view faculty as select ID, name, dept_name from instructor hides the salary, and create view departments_total_salary(dept_name, total_salary) as select dept_name, sum(salary) from instructor group by dept_name gives a view with its own column names.", ar: "create view faculty as select ID, name, dept_name from instructor يخفي الراتب، وcreate view departments_total_salary(dept_name, total_salary) as select dept_name, sum(salary) from instructor group by dept_name يعطي عرضًا بأسماء أعمدة خاصة به." },
    concept: { en: "View expansion replaces each view relation by its defining expression until no view remains — this terminates as long as the definitions are not recursive. A materialized view is physically stored; it becomes out of date when the underlying relations change, so it must be maintained. Most SQL implementations allow updates only on simple views: one relation in from, only attribute names in select (no expressions, aggregates or distinct), and no group by or having.", ar: "توسيع العرض يستبدل كل عرض بتعبيره المعرِّف حتى لا يبقى عرض — وينتهي ما دامت التعريفات غير تكرارية. والعرض المادي يُخزَّن فيزيائيًا ويصبح قديمًا عند تغيّر العلاقات الأساسية، فيجب صيانته. ومعظم التطبيقات تسمح بالتحديث على العروض البسيطة فقط: علاقة واحدة في from، وأسماء أعمدة فقط في select (بلا تعبيرات أو تجميع أو distinct)، وبلا group by أو having." },
    sourceSlides: "ch4.pptx — slides 22, 23, 24, 25, 26, 27, 29, 30, 33; view & stored procedure.ppt",
    syntax: {
      template: "CREATE VIEW v AS <query expression>",
      parts: [
        { code: "CREATE VIEW", explanation: { en: "Saves the query expression under a name instead of evaluating it now.", ar: "يحفظ تعبير الاستعلام باسم بدلًا من تنفيذه الآن." } },
        { code: "v", explanation: { en: "The view name, usable anywhere a relation name is allowed.", ar: "اسم العرض، ويُستخدم في أي موضع يُسمح فيه باسم علاقة." } },
      ],
    },
    examples: [
      {
        title: { en: "A view without the salary", ar: "عرض بدون الراتب" },
        description: { en: "The faculty view hides the salary column from the user.", ar: "عرض faculty يخفي عمود الراتب عن المستخدم." },
        code: "CREATE VIEW faculty AS SELECT ID, name, dept_name FROM instructor;",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Expecting every view to be updatable.", ar: "توقع أن كل عرض قابل للتحديث." },
        wrong: "INSERT INTO departments_total_salary VALUES ('Music', 1000);",
        correct: "Only simple views accept updates",
        explanation: { en: "A view with an aggregate and a group by cannot translate an insert into changes on the underlying relation.", ar: "عرض فيه تجميع وgroup by لا يستطيع ترجمة الإدخال إلى تغييرات على العلاقة الأساسية." },
      },
    ],
    tips: { en: ["Granting a privilege on a view does not grant anything on the underlying relations."], ar: ["منح صلاحية على عرض لا يمنح شيئًا على العلاقات الأساسية."] },
    practice: [
      {
        id: "db16-p1",
        difficulty: "medium",
        question: { en: "Create a view faculty that contains ID, name and dept_name of instructors, then list the names of Biology instructors from the view.", ar: "أنشئ عرض faculty يحتوي ID وname وdept_name للمدرّسين، ثم اذكر أسماء مدرّسي Biology من العرض." },
        hint: { en: "CREATE VIEW faculty AS … then SELECT name FROM faculty WHERE dept_name = 'Biology'.", ar: "CREATE VIEW faculty AS … ثم SELECT name FROM faculty WHERE dept_name = 'Biology'." },
        starterCode: "-- create the view, then query it\n",
        solution: "CREATE VIEW faculty AS SELECT ID, name, dept_name FROM instructor;\nSELECT name FROM faculty WHERE dept_name = 'Biology';",
        expectedKeywords: ["CREATE","VIEW","FACULTY","NAME"],
        tables: [instructor],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["name"],"rows":[["Crick"]]},
      },
    ],
    quiz: [
      {
        id: "db16-q1",
        question: { en: "What does create view v as … actually store?", ar: "ماذا يخزّن create view v as … فعليًا؟" },
        options: { en: ["A copy of the rows","The query expression","An index","A transaction log"], ar: ["نسخة من الصفوف","تعبير الاستعلام","فهرسًا","سجل معاملات"] },
        correctIndex: 1,
        explanation: { en: "The slides: a view definition causes the saving of an expression, which is substituted into queries using the view.", ar: "السلايدات: تعريف العرض يحفظ تعبيرًا يُستبدل في الاستعلامات التي تستخدم العرض." },
      },
    ],
    summary: { en: ["A view is a virtual relation defined by a query.","View expansion substitutes definitions; recursive views never terminate.","Materialized views are stored and must be maintained.","Only simple views are updatable."], ar: ["العرض علاقة افتراضية يعرّفها استعلام.","توسيع العرض يستبدل التعريفات؛ والعروض التكرارية لا تنتهي.","العروض المادية تُخزَّن ويجب صيانتها.","العروض البسيطة فقط قابلة للتحديث."] },
    interviewQuestions: [
      {
        question: { en: "Why use a view instead of a table?", ar: "لماذا نستخدم عرضًا بدل جدول؟" },
        answer: { en: "To hide columns from users for security, to present a simpler virtual relation, and to give applications a stable name even if the underlying tables change.", ar: "لإخفاء أعمدة عن المستخدمين لأغراض الأمان، ولعرض علاقة افتراضية أبسط، ولمنح التطبيقات اسمًا ثابتًا حتى لو تغيّرت الجداول الأساسية." },
      },
    ],
  },
  {
    id: "db-transactions-integrity",
    icon: "🔒",
    duration: "12 min",
    xp: 50,
    level: "advanced",
    title: { en: "Transactions and Integrity Constraints", ar: "المعاملات وقيود التكامل" },
    description: { en: "commit and rollback, not null, unique, check, referential integrity with cascading actions, and assertions.", ar: "commit وrollback، وnot null وunique وcheck، والتكامل المرجعي مع الأفعال المتسلسلة، والتوكيدات." },
    introduction: { en: "A transaction consists of a sequence of query and/or update statements and is a unit of work. It begins implicitly when an SQL statement is executed, and must end with commit work (the updates become permanent) or rollback work (all updates are undone). A transaction is atomic and isolated from concurrent transactions.", ar: "المعاملة سلسلة من جمل الاستعلام و/أو التحديث وتُعد وحدة عمل. تبدأ ضمنيًا عند تنفيذ جملة SQL، ويجب أن تنتهي بـ commit work (فتصبح التحديثات دائمة) أو rollback work (فيلغى كل التحديث). والمعاملة ذرّية ومعزولة عن المعاملات المتزامنة." },
    whyWeNeed: { en: "Integrity constraints guard against accidental damage by ensuring that authorized changes do not result in a loss of data consistency: a checking account must have a balance greater than 10000, a salary must be at least 4.00 an hour, a customer must have a non-null phone number.", ar: "قيود التكامل تحمي من الضرر العارض بضمان أن التغييرات المصرح بها لا تُفقد اتساق البيانات: حساب جارٍ يجب أن يكون رصيده أكبر من 10000، والراتب لا يقل عن 4.00 في الساعة، ويجب أن يكون للعميل رقم هاتف غير null." },
    realWorldAnalogy: { en: "Constraints on a single relation are not null, primary key, unique and check (P). unique declares a candidate key and, unlike a primary key, allows nulls. Example: create table section (…, check (semester in ('Fall', 'Winter', 'Spring', 'Summer'))).", ar: "القيود على علاقة واحدة هي not null وprimary key وunique وcheck (P). وunique يعلن مفتاحًا مرشحًا ويسمح بـ null بخلاف المفتاح الأساسي. مثال: create table section (…, check (semester in ('Fall', 'Winter', 'Spring', 'Summer')))." },
    concept: { en: "Referential integrity: a foreign key value in one relation must appear in the referenced relation. When the constraint is violated the normal procedure is to reject the action; alternatively delete or update can cascade (on delete cascade / on update cascade), or use set null / set default. An assertion is a predicate the database must always satisfy: create assertion <name> check (<predicate>).", ar: "التكامل المرجعي: قيمة المفتاح الأجنبي في علاقة يجب أن تظهر في العلاقة المشار إليها. وعند مخالفة القيد فالإجراء الطبيعي رفض العملية؛ وبدلًا من ذلك يمكن أن يتسلسل الحذف أو التحديث (on delete cascade / on update cascade)، أو استخدام set null / set default. والتوكيد (assertion) شرط يجب أن تحققه قاعدة البيانات دائمًا: create assertion <name> check (<predicate>)." },
    sourceSlides: "ch4.pptx — slides 34, 35, 36, 37, 38, 39, 40, 41, 42, 45",
    syntax: {
      template: "CREATE TABLE section (…, CHECK (semester IN ('Fall','Winter','Spring','Summer')));",
      parts: [
        { code: "CHECK (P)", explanation: { en: "Every tuple must satisfy the predicate P.", ar: "كل صف يجب أن يحقق الشرط P." } },
        { code: "UNIQUE ( … )", explanation: { en: "Declares a candidate key; nulls are allowed.", ar: "يعلن مفتاحًا مرشحًا؛ ويسمح بـ null." } },
        { code: "ON DELETE CASCADE", explanation: { en: "Deleting the referenced tuple deletes the referencing tuples too.", ar: "حذف الصف المشار إليه يحذف الصفوف المشاركة أيضًا." } },
      ],
    },
    examples: [
      {
        title: { en: "A checked domain of values", ar: "نطاق قيم مقيّد" },
        description: { en: "The section table only accepts the four semesters.", ar: "جدول section يقبل الفصول الأربعة فقط." },
        code: "CREATE TABLE section (\n  course_id varchar(8), sec_id varchar(8),\n  semester varchar(6), year numeric(4,0),\n  building varchar(15), room_number varchar(7),\n  time_slot_id varchar(4),\n  PRIMARY KEY (course_id, sec_id, semester, year),\n  CHECK (semester IN ('Fall','Winter','Spring','Summer'))\n);",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Thinking a failed statement leaves the transaction committed.", ar: "الاعتقاد أن جملة فاشلة تترك المعاملة منتهية بالتثبيت." },
        wrong: "half of a transfer applied after a crash",
        correct: "rollback work undoes every update of the transaction",
        explanation: { en: "The slides: a transaction is atomic — either fully executed or rolled back as if it never occurred.", ar: "السلايدات: المعاملة ذرّية — إما تُنفَّذ كاملة أو تُلغى كأنها لم تحدث." },
      },
    ],
    tips: { en: ["A check condition can include a subquery, and then it must also be checked when the referenced relation changes."], ar: ["يمكن أن يتضمن شرط check استعلامًا داخليًا، وحينها يجب فحصه أيضًا عند تغيّر العلاقة المشار إليها."] },
    practice: [
      {
        id: "db17-p1",
        difficulty: "medium",
        question: { en: "Create the section table of the slides (with the check on semester) and insert the row ('CS-101','1','Fall',2017,'Packard','101','A'), then show the table.", ar: "أنشئ جدول section كما في السلايدات (مع check على semester) وأدخل الصف ('CS-101','1','Fall',2017,'Packard','101','A')، ثم اعرض الجدول." },
        hint: { en: "Write the create table exactly as in the slide, then insert and select.", ar: "اكتب create table كما في السلايد بالضبط، ثم insert ثم select." },
        starterCode: "-- create, insert two rows, show the table\n",
        solution: "CREATE TABLE section (course_id varchar(8), sec_id varchar(8), semester varchar(6), year numeric(4,0), building varchar(15), room_number varchar(7), time_slot_id varchar(4), PRIMARY KEY (course_id, sec_id, semester, year), CHECK (semester IN ('Fall','Winter','Spring','Summer')));\nINSERT INTO section VALUES ('CS-101','1','Fall',2017,'Packard','101','A');\nSELECT * FROM section;",
        expectedKeywords: ["CREATE","TABLE","SECTION","COURSE_ID"],
        tables: [],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["course_id","sec_id","semester","year","building","room_number","time_slot_id"],"rows":[["CS-101","1","Fall",2017,"Packard","101","A"]]},
      },
    ],
    quiz: [
      {
        id: "db17-q1",
        question: { en: "Which constraint allows null values but forbids duplicates?", ar: "أي قيد يسمح بـ null ويمنع التكرار؟" },
        options: { en: ["primary key","unique","not null","check"], ar: ["primary key","unique","not null","check"] },
        correctIndex: 1,
        explanation: { en: "The slides: unique states that the attributes form a candidate key, and candidate keys are permitted to be null (in contrast to primary keys).", ar: "السلايدات: unique يعني أن الأعمدة تكوّن مفتاحًا مرشحًا، والمفاتيح المرشحة يسمح فيها بـ null بخلاف المفاتيح الأساسية." },
      },
    ],
    summary: { en: ["A transaction ends with commit work or rollback work.","not null, primary key, unique and check constrain single relations.","Foreign keys give referential integrity; cascade / set null / set default decide what happens on violation.","Assertions express conditions the whole database must satisfy."], ar: ["المعاملة تنتهي بـ commit work أو rollback work.","not null وprimary key وunique وcheck تقيّد العلاقة الواحدة.","المفاتيح الأجنبية تعطي التكامل المرجعي، وcascade / set null / set default تحدد ما يحدث عند المخالفة.","التوكيدات تعبّر عن شروط يجب أن تحققها قاعدة البيانات كلها."] },
    interviewQuestions: [
      {
        question: { en: "What does rollback work do?", ar: "ماذا يفعل rollback work؟" },
        answer: { en: "It undoes all the updates performed by the SQL statements in the transaction, as if they never happened.", ar: "يلغي كل التحديثات التي نفذتها جمل SQL في المعاملة، كأنها لم تحدث." },
      },
    ],
  },
  {
    id: "db-types-index-authorization",
    icon: "🔑",
    duration: "12 min",
    xp: 50,
    level: "advanced",
    title: { en: "Data Types, Indexes and Authorization", ar: "أنواع البيانات والفهارس والتصريح" },
    description: { en: "date / time / timestamp / interval, blob and clob, user-defined types and domains, create index, and grant / revoke with roles.", ar: "date وtime وtimestamp وinterval، وblob وclob، والأنواع والنطاقات المعرّفة من المستخدم، وcreate index، وgrant وrevoke مع الأدوار." },
    introduction: { en: "Built-in data types: date ('2005-7-27'), time ('09:00:30'), timestamp ('2005-7-27 09:00:30.75') and interval ('1' day). Subtracting one date/time/timestamp from another gives an interval, and intervals can be added to them. Large objects are stored as blob (binary large object) or clob (character large object); a query returns a pointer to the object, not the object itself.", ar: "الأنواع المدمجة: date ('2005-7-27') وtime ('09:00:30') وtimestamp ('2005-7-27 09:00:30.75') وinterval ('1' day). وطرح قيمة تاريخ/وقت من أخرى يعطي interval، ويمكن إضافة interval إليها. والأجسام الكبيرة تُخزَّن كـ blob (كائن ثنائي كبير) أو clob (كائن حرفي كبير)؛ ويُرجع الاستعلام مؤشرًا إلى الكائن لا الكائن نفسه." },
    whyWeNeed: { en: "create type Dollars as numeric(12,2) final defines a user-defined type; create domain person_name char(20) not null defines a domain, which is like a type but can carry constraints. Indexes: many queries reference only a small proportion of the records, and reading every record is inefficient, so create index <name> on <relation>(attribute) lets the system find tuples without scanning.", ar: "create type Dollars as numeric(12,2) final يعرّف نوعًا من إنشاء المستخدم؛ وcreate domain person_name char(20) not null يعرّف نطاقًا يشبه النوع لكنه يحمل قيودًا. والفهارس: كثير من الاستعلامات تشير إلى نسبة صغيرة من السجلات، وقراءة كل السجلات غير فعّالة، لذا create index <name> on <relation>(attribute) يتيح للنظام إيجاد الصفوف دون مسح." },
    realWorldAnalogy: { en: "Authorization assigns privileges on parts of the database: read, insert, update and delete. Schema privileges are index, resources, alteration and drop. The grant statement confers them: grant select on department to Amit, Satoshi. The revoke statement takes them back: revoke select on student from U1, U2, U3.", ar: "التصريح يمنح صلاحيات على أجزاء من قاعدة البيانات: read وinsert وupdate وdelete. وصلاحيات المخطط: index وresources وalteration وdrop. وجملة grant تمنحها: grant select on department to Amit, Satoshi. وجملة revoke تسحبها: revoke select on student from U1, U2, U3." },
    concept: { en: "A role distinguishes users by what they can access: create role instructor; grant instructor to Amit; grant select on takes to instructor; and roles can be granted to other roles, so an instructor inherits the privileges of a teaching_assistant. Privileges can be granted with grant option, and revoked with cascade or restrict.", ar: "الدور (role) يميّز المستخدمين حسب ما يمكنهم الوصول إليه: create role instructor؛ grant instructor to Amit؛ grant select on takes to instructor؛ ويمكن منح الأدوار لأدوار أخرى، فيرث المدرّس صلاحيات مساعد التدريس. ويمكن منح الصلاحيات مع grant option، وسحبها بـ cascade أو restrict." },
    sourceSlides: "ch4.pptx — slides 46, 47, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58",
    syntax: {
      template: "GRANT <privilege list> ON <relation or view> TO <user list>",
      parts: [
        { code: "GRANT", explanation: { en: "Confers the privilege; the grantor must already hold it.", ar: "يمنح الصلاحية؛ ويجب أن يكون المانح يحملها أصلًا." } },
        { code: "public", explanation: { en: "A user list entry that allows all valid users the privilege.", ar: "عنصر في قائمة المستخدمين يمنح الصلاحية لكل المستخدمين الصالحين." } },
        { code: "REVOKE", explanation: { en: "Takes the privilege back, optionally cascading to privileges that depended on it.", ar: "يسحب الصلاحية، ويمكن أن يتسلسل إلى الصلاحيات التي اعتمدت عليها." } },
      ],
    },
    examples: [
      {
        title: { en: "An index on a key", ar: "فهرس على مفتاح" },
        description: { en: "The query select * from student where ID = '12345' can use the index instead of scanning the table.", ar: "الاستعلام select * from student where ID = '12345' يمكن أن يستخدم الفهرس بدل مسح الجدول." },
        code: "CREATE INDEX studentID_index ON student(ID);",
      },
      {
        title: { en: "Default values", ar: "القيم الافتراضية" },
        description: { en: "The slides' student table gives tot_cred a default of 0.", ar: "جدول student في السلايدات يعطي tot_cred قيمة افتراضية 0." },
        code: "CREATE TABLE student (ID varchar(5), name varchar(20) not null, dept_name varchar(20), tot_cred numeric(3,0) DEFAULT 0, PRIMARY KEY (ID));",
      },
    ],
    commonMistakes: [
      {
        mistake: { en: "Assuming a view privilege covers the base tables.", ar: "افتراض أن صلاحية على عرض تشمل الجداول الأساسية." },
        wrong: "grant select on geo_instructor — then query instructor directly",
        correct: "The view privilege applies to the view only",
        explanation: { en: "The slides: granting a privilege on a view does not imply granting any privileges on the underlying relations.", ar: "السلايدات: منح صلاحية على عرض لا يعني منح أي صلاحية على العلاقات الأساسية." },
      },
    ],
    tips: { en: ["The browser sandbox in this site cannot run GRANT / REVOKE, CREATE ROLE or CREATE ASSERTION — those statements are SQL Server / standard SQL features you will use on a real server."], ar: ["محرّك المتصفح في هذا الموقع لا يستطيع تنفيذ GRANT / REVOKE أو CREATE ROLE أو CREATE ASSERTION — وهذه أوامر SQL Server / SQL القياسية التي ستستخدمها على سيرفر حقيقي."] },
    practice: [
      {
        id: "db18-p1",
        difficulty: "medium",
        question: { en: "Create the student table of the slides with DEFAULT 0 on tot_cred, insert ('12345', 'Shankar', 'Comp. Sci.') without the fourth column, then show the table.", ar: "أنشئ جدول student كما في السلايدات مع DEFAULT 0 على tot_cred، وأدخل ('12345', 'Shankar', 'Comp. Sci.') بدون العمود الرابع، ثم اعرض الجدول." },
        hint: { en: "Name the three columns in the insert so the default fills tot_cred.", ar: "اذكر الأعمدة الثلاثة في insert ليملأ الافتراضي tot_cred." },
        starterCode: "-- default value\n",
        solution: "CREATE TABLE student (ID varchar(5), name varchar(20) not null, dept_name varchar(20), tot_cred numeric(3,0) DEFAULT 0, PRIMARY KEY (ID));\nINSERT INTO student (ID, name, dept_name) VALUES ('12345', 'Shankar', 'Comp. Sci.');\nSELECT * FROM student;",
        expectedKeywords: ["CREATE","TABLE","STUDENT","VARCHAR"],
        tables: [],
        orderMatters: false,
        expectedResult: {"name":"result","columns":["ID","name","dept_name","tot_cred"],"rows":[["12345","Shankar","Comp. Sci.",0]]},
      },
    ],
    quiz: [
      {
        id: "db18-q1",
        question: { en: "Why create an index?", ar: "لماذا ننشئ فهرسًا؟" },
        options: { en: ["To store a copy of the table","To find tuples with a given value without scanning all tuples","To enforce a foreign key","To compress the database"], ar: ["لتخزين نسخة من الجدول","لإيجاد الصفوف ذات قيمة معينة دون مسح كل الصفوف","لتنفيذ مفتاح أجنبي","لضغط قاعدة البيانات"] },
        correctIndex: 1,
        explanation: { en: "The slides: an index lets the system find tuples with a specified value efficiently, without scanning through all the tuples.", ar: "السلايدات: الفهرس يتيح للنظام إيجاد الصفوف ذات قيمة معينة بكفاءة دون مسح كل الصفوف." },
      },
    ],
    summary: { en: ["date / time / timestamp / interval are built-in types; blob and clob hold large objects.","create type and create domain define your own types.","create index speeds up lookups on an attribute.","grant / revoke (with roles) control who may read or change what."], ar: ["date وtime وtimestamp وinterval أنواع مدمجة، وblob وclob للأجسام الكبيرة.","create type وcreate domain تعرّفان أنواعك.","create index يسرّع البحث على عمود.","grant وrevoke (مع الأدوار) يتحكمان في من يقرأ أو يغيّر ماذا."] },
    interviewQuestions: [
      {
        question: { en: "Difference between a type and a domain?", ar: "الفرق بين النوع والنطاق؟" },
        answer: { en: "They are similar, but a domain can carry constraints such as not null or a check, while a type is just a definition of the representation.", ar: "متشابهان، لكن النطاق يمكن أن يحمل قيودًا مثل not null أو check، أما النوع فمجرد تعريف للتمثيل." },
      },
    ],
  },
    ],
  },
];

export const totalDbLessons = dbFundamentalsLevels.reduce(
  (acc, l) => acc + l.lessons.length,
  0
);
export const totalDbXP = dbFundamentalsLevels.reduce(
  (acc, l) => acc + l.lessons.reduce((a, les) => a + les.xp, 0),
  0
);
