/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Enhanced Lessons Data
 * Complete Educational Content with Full Explanations
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { TableData } from '../sqllabs/challenges';

export interface LessonSection {
  type: 'text' | 'code' | 'table' | 'visual' | 'tip' | 'warning' | 'quiz' | 'practice';
  content: any;
}

export interface PracticeQuestion {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: {
    en: string;
    ar: string;
  };
  hint: {
    en: string;
    ar: string;
  };
  starterCode: string;
  solution: string;
  expectedKeywords: string[];
  /** When present, the exercise is graded by running it on the real engine. */
  tables?: TableData[];
  expectedResult?: TableData;
  /** Row order counts only when the solution asks for ORDER BY. */
  orderMatters?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: {
    en: string;
    ar: string;
  };
  options: {
    en: string[];
    ar: string[];
  };
  correctIndex: number;
  explanation: {
    en: string;
    ar: string;
  };
}

export interface EnhancedLesson {
  id: string;
  /** Where this lesson's content comes from, e.g. "ch3.pptx — slides 30-34". */
  sourceSlides?: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  level: 'beginner' | 'intermediate' | 'advanced';
  xp: number;
  icon: string;
  duration: string;
  
  // Introduction
  introduction: {
    en: string;
    ar: string;
  };
  
  // Why we need this
  whyWeNeed: {
    en: string;
    ar: string;
  };
  
  // Real world analogy
  realWorldAnalogy: {
    en: string;
    ar: string;
  };
  
  // Core concept explanation
  concept: {
    en: string;
    ar: string;
  };
  
  // Visual data for demonstrations
  visualData?: {
    tables: {
      name: string;
      columns: string[];
      rows: string[][];
    }[];
    resultTable?: {
      name: string;
      columns: string[];
      rows: string[][];
    };
    animation?: string;
  };
  
  // Syntax breakdown
  syntax: {
    template: string;
    parts: {
      code: string;
      explanation: {
        en: string;
        ar: string;
      };
    }[];
  };
  
  // Code examples with explanations
  examples: {
    title: {
      en: string;
      ar: string;
    };
    description: {
      en: string;
      ar: string;
    };
    code: string;
    output?: string[][];
  }[];
  
  // Common mistakes
  commonMistakes: {
    mistake: {
      en: string;
      ar: string;
    };
    wrong: string;
    correct: string;
    explanation: {
      en: string;
      ar: string;
    };
  }[];
  
  // Pro tips
  tips: {
    en: string[];
    ar: string[];
  };
  
  // Practice questions
  practice: PracticeQuestion[];
  
  // Quiz questions
  quiz: QuizQuestion[];
  
  // Summary / Key takeaways
  summary: {
    en: string[];
    ar: string[];
  };
  
  // Interview questions related to this topic
  interviewQuestions: {
    question: {
      en: string;
      ar: string;
    };
    answer: {
      en: string;
      ar: string;
    };
  }[];
}

export interface LevelGroup {
  level: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  icon: string;
  color: string;
  lessons: EnhancedLesson[];
}

// ═══════════════════════════════════════════════════════════════
// BEGINNER LESSONS
// ═══════════════════════════════════════════════════════════════

const beginnerLessons: EnhancedLesson[] = [
  {
    id: 'intro-databases',
    sourceSlides: 'ch1 slides 3-8; course book ch1 1.1-1.3',
    title: {
      en: 'Introduction to Databases',
      ar: 'مقدمة في قواعد البيانات',
    },
    description: {
      en: 'What are databases and why do we need them?',
      ar: 'ما هي قواعد البيانات ولماذا نحتاجها؟',
    },
    level: 'beginner',
    xp: 50,
    icon: '📚',
    duration: '15 min',
    
    introduction: {
      en: `A database system is a collection of interrelated data plus a set of programs to access that data, in an environment that is both convenient and efficient to use (course book ch1 1.1; lecture ch1 slides 3-5). The course uses one running example throughout: a university database of students, instructors and the courses they take.`,
      ar: `نظام قواعد البيانات مجموعة من البيانات المترابطة مع مجموعة من البرامج للوصول إليها، في بيئة مريحة وفعّالة (كتاب المادة فصل 1، 1.1؛ سلايدات ch1 من 3 إلى 5). والمادة تستخدم مثالًا واحدًا متكررًا: قاعدة بيانات جامعة فيها الطلاب والمدرّسون والمقررات.`,
    },
    
    whyWeNeed: {
      en: `**The Problem Without Databases:**

Imagine trying to manage a school with 10,000 students using only Excel files:
- Multiple people editing at the same time = chaos and data corruption
- Finding a specific student's grades from 3 years ago = hours of searching
- Ensuring no two students have the same ID = manual checking nightmare
- Tracking relationships (which student is in which class) = complex and error-prone

**The Solution with Databases:**
- ✅ Multiple users can work simultaneously without conflicts
- ✅ Find any data instantly with powerful search (queries)
- ✅ Automatic rules to prevent duplicate or invalid data
- ✅ Built-in relationships between different types of data
- ✅ Secure access control (who can see/edit what)
- ✅ Backup and recovery if something goes wrong`,
      ar: `**المشكلة بدون قواعد البيانات:**

تخيل محاولة إدارة مدرسة بها 10,000 طالب باستخدام ملفات Excel فقط:
- عدة أشخاص يعدلون في نفس الوقت = فوضى وتلف البيانات
- إيجاد درجات طالب معين من 3 سنوات = ساعات من البحث
- التأكد أنه لا يوجد طالبان لهما نفس الـ ID = كابوس فحص يدوي
- تتبع العلاقات (أي طالب في أي فصل) = معقد ومعرض للأخطاء

**الحل مع قواعد البيانات:**
- ✅ عدة مستخدمين يعملون معًا بدون تعارض
- ✅ إيجاد أي بيانات فورًا مع بحث قوي (استعلامات)
- ✅ قواعد تلقائية لمنع البيانات المكررة أو غير الصحيحة
- ✅ علاقات مدمجة بين أنواع البيانات المختلفة
- ✅ تحكم آمن في الوصول (من يمكنه رؤية/تعديل ماذا)
- ✅ نسخ احتياطي واسترجاع إذا حدث خطأ`,
    },
    
    realWorldAnalogy: {
      en: `**Think of a database like a library:**

📚 **The Library Building** = The Database
Contains all the organized information in one place.

📖 **Bookshelves (Sections)** = Tables
Each section holds a specific type of item (Fiction, Science, History = Students, Courses, Grades).

📕 **Individual Books** = Rows/Records
Each book is one complete item with all its details.

📋 **Book Properties** = Columns/Fields
Title, Author, ISBN, Year Published — these are the characteristics of each book.

🔖 **Library Card Number** = Primary Key
A unique identifier so no two books can be confused.

🔗 **Book References** = Foreign Keys
When a book references another book (like a sequel referencing the original).

👩‍💼 **Librarian** = Database Management System (SQL Server)
The system that organizes, searches, and manages everything.`,
      ar: `**فكر في قاعدة البيانات كمكتبة:**

📚 **مبنى المكتبة** = قاعدة البيانات
تحتوي على كل المعلومات المنظمة في مكان واحد.

📖 **رفوف الكتب (الأقسام)** = الجداول
كل قسم يحمل نوع معين من العناصر (روايات، علوم، تاريخ = طلاب، مواد، درجات).

📕 **الكتب الفردية** = الصفوف/السجلات
كل كتاب هو عنصر كامل بكل تفاصيله.

📋 **خصائص الكتاب** = الأعمدة/الحقول
العنوان، المؤلف، الرقم، سنة النشر — هذه خصائص كل كتاب.

🔖 **رقم بطاقة المكتبة** = المفتاح الرئيسي
معرف فريد حتى لا يتم الخلط بين كتابين.

🔗 **مراجع الكتاب** = المفاتيح الخارجية
عندما يشير كتاب لكتاب آخر (مثل جزء ثاني يشير للجزء الأول).

👩‍💼 **أمين المكتبة** = نظام إدارة قواعد البيانات (SQL Server)
النظام الذي ينظم ويبحث ويدير كل شيء.`,
    },
    
    concept: {
      en: `Before database systems, applications were built directly on file systems, and the slides list what that costs: data redundancy and inconsistency, difficulty of access (a new program for every new task), data isolation, integrity problems, atomicity problems, concurrent-access anomalies and security problems (ch1 slides 6-8). A database system answers each of those. The book adds a point the slides leave implicit: the same college data could be kept on paper, and what computers change is how much data we can hold and how sophisticated the use can be (book ch1 1.1).`,
      ar: `قبل أنظمة قواعد البيانات كانت التطبيقات تُبنى مباشرة على نظام الملفات، والسلايدات تسرد تكلفة ذلك: تكرار البيانات وتناقضها، وصعوبة الوصول (برنامج جديد لكل مهمة)، وعزل البيانات، ومشاكل السلامة، ومشاكل الذرّية، وشذوذ التزامن، ومشاكل الأمان (ch1 سلايدات 6-8). ونظام قواعد البيانات يعالج كل ذلك. ويضيف الكتاب نقطة ضمنها السلايدات: بيانات الكلية نفسها كان يمكن حفظها على ورق، وما تغيّره الحواسيب هو حجم البيانات الممكن وقدرة الاستخدام (كتاب فصل 1، 1.1).`,
    },
    
    visualData: {
      tables: [
        {
          name: 'Students',
          columns: ['StudentID', 'FirstName', 'LastName', 'Age', 'Grade'],
          rows: [
            ['1', 'Ahmed', 'Hassan', '20', 'A'],
            ['2', 'Sara', 'Mohamed', '22', 'B'],
            ['3', 'Omar', 'Ali', '21', 'A'],
            ['4', 'Fatma', 'Ibrahim', '19', 'C'],
          ],
        },
      ],
    },
    
    syntax: {
      template: `CREATE DATABASE DatabaseName;
GO
USE DatabaseName;
GO
CREATE TABLE TableName (
    Column1 DataType PRIMARY KEY,
    Column2 DataType,
    Column3 DataType
);`,
      parts: [
        {
          code: 'CREATE DATABASE',
          explanation: {
            en: 'Command to create a new database container',
            ar: 'أمر لإنشاء حاوية قاعدة بيانات جديدة',
          },
        },
        {
          code: 'GO',
          explanation: {
            en: 'Batch separator - tells SQL Server to execute previous commands',
            ar: 'فاصل دفعات - يخبر SQL Server بتنفيذ الأوامر السابقة',
          },
        },
        {
          code: 'USE',
          explanation: {
            en: 'Switch to use a specific database',
            ar: 'التبديل لاستخدام قاعدة بيانات معينة',
          },
        },
        {
          code: 'CREATE TABLE',
          explanation: {
            en: 'Command to create a new table in the database',
            ar: 'أمر لإنشاء جدول جديد في قاعدة البيانات',
          },
        },
        {
          code: 'PRIMARY KEY',
          explanation: {
            en: 'Marks the column as the unique identifier',
            ar: 'يحدد العمود كمعرف فريد',
          },
        },
      ],
    },
    
    examples: [
      {
        title: {
          en: 'Creating Your First Database',
          ar: 'إنشاء قاعدة بياناتك الأولى',
        },
        description: {
          en: 'Let\'s create a simple school database with a students table.',
          ar: 'لننشئ قاعدة بيانات مدرسة بسيطة مع جدول طلاب.',
        },
        code: `-- Create the database
CREATE DATABASE SchoolDB;
GO

-- Switch to use it
USE SchoolDB;
GO

-- Create a students table
CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    FirstName NVARCHAR(50),
    LastName NVARCHAR(50),
    Age INT,
    Grade NVARCHAR(2)
);`,
      },
      {
        title: {
          en: 'Inserting Data',
          ar: 'إدخال البيانات',
        },
        description: {
          en: 'Add some students to our table.',
          ar: 'إضافة بعض الطلاب لجدولنا.',
        },
        code: `-- Insert students into the table
INSERT INTO Students (StudentID, FirstName, LastName, Age, Grade)
VALUES 
    (1, 'Ahmed', 'Hassan', 20, 'A'),
    (2, 'Sara', 'Mohamed', 22, 'B'),
    (3, 'Omar', 'Ali', 21, 'A');`,
      },
    ],
    
    commonMistakes: [
      {
        mistake: {
          en: 'Forgetting GO between commands',
          ar: 'نسيان GO بين الأوامر',
        },
        wrong: `CREATE DATABASE SchoolDB
USE SchoolDB  -- Error!`,
        correct: `CREATE DATABASE SchoolDB;
GO
USE SchoolDB;`,
        explanation: {
          en: 'GO separates batches. CREATE DATABASE must complete before USE.',
          ar: 'GO يفصل الدفعات. CREATE DATABASE يجب أن يكتمل قبل USE.',
        },
      },
      {
        mistake: {
          en: 'Using reserved keywords as names',
          ar: 'استخدام الكلمات المحجوزة كأسماء',
        },
        wrong: `CREATE TABLE Order (...)  -- 'Order' is reserved!`,
        correct: `CREATE TABLE Orders (...)  -- Add 's' or use brackets [Order]`,
        explanation: {
          en: 'Words like ORDER, SELECT, TABLE are reserved. Use different names or brackets.',
          ar: 'كلمات مثل ORDER, SELECT, TABLE محجوزة. استخدم أسماء مختلفة أو أقواس.',
        },
      },
    ],
    
    tips: {
      en: [
        'Always use meaningful names for databases and tables',
        'Use singular or plural consistently (Students vs Student)',
        'Primary keys should be simple and unchanging (usually INT)',
        'Back up your database regularly',
        'Use NVARCHAR instead of VARCHAR for Unicode/Arabic support',
      ],
      ar: [
        'استخدم دائمًا أسماء ذات معنى لقواعد البيانات والجداول',
        'استخدم المفرد أو الجمع بشكل متسق',
        'المفاتيح الرئيسية يجب أن تكون بسيطة وثابتة (عادة INT)',
        'انسخ قاعدة بياناتك احتياطيًا بانتظام',
        'استخدم NVARCHAR بدلاً من VARCHAR لدعم Unicode/العربية',
      ],
    },
    
    practice: [
      {
        id: 'intro-p1',
        difficulty: 'easy',
        question: {
          en: 'Create a database called "CompanyDB"',
          ar: 'أنشئ قاعدة بيانات اسمها "CompanyDB"',
        },
        hint: {
          en: 'Use CREATE DATABASE followed by the name',
          ar: 'استخدم CREATE DATABASE متبوعًا بالاسم',
        },
        starterCode: '-- Create the database\n',
        solution: 'CREATE DATABASE CompanyDB;',
        expectedKeywords: ['CREATE', 'DATABASE', 'CompanyDB'],
      },
      {
        id: 'intro-p2',
        difficulty: 'medium',
        question: {
          en: 'Create a table called "Employees" with columns: EmpID (INT, Primary Key), Name (NVARCHAR(100)), Salary (DECIMAL)',
          ar: 'أنشئ جدول اسمه "Employees" بأعمدة: EmpID (INT, Primary Key), Name (NVARCHAR(100)), Salary (DECIMAL)',
        },
        hint: {
          en: 'Use CREATE TABLE with column definitions inside parentheses',
          ar: 'استخدم CREATE TABLE مع تعريفات الأعمدة داخل الأقواس',
        },
        starterCode: '-- Create the Employees table\n',
        solution: `CREATE TABLE Employees (
    EmpID INT PRIMARY KEY,
    Name NVARCHAR(100),
    Salary DECIMAL
);`,
        expectedKeywords: ['CREATE', 'TABLE', 'Employees', 'EmpID', 'INT', 'PRIMARY KEY', 'Name', 'NVARCHAR', 'Salary', 'DECIMAL'],
      },
    ],
    
    quiz: [
      {
        id: 'intro-q1',
        question: {
          en: 'What is a Primary Key?',
          ar: 'ما هو المفتاح الرئيسي (Primary Key)؟',
        },
        options: {
          en: [
            'The first column in any table',
            'A unique identifier for each row in a table',
            'The password to access the database',
            'The name of the database',
          ],
          ar: [
            'أول عمود في أي جدول',
            'معرف فريد لكل صف في الجدول',
            'كلمة المرور للوصول لقاعدة البيانات',
            'اسم قاعدة البيانات',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'A Primary Key uniquely identifies each row. No two rows can have the same primary key value, and it cannot be NULL.',
          ar: 'المفتاح الرئيسي يعرّف كل صف بشكل فريد. لا يمكن لصفين أن يكون لهما نفس قيمة المفتاح الرئيسي، ولا يمكن أن يكون NULL.',
        },
      },
      {
        id: 'intro-q2',
        question: {
          en: 'Which command creates a new database?',
          ar: 'أي أمر ينشئ قاعدة بيانات جديدة؟',
        },
        options: {
          en: ['NEW DATABASE', 'CREATE DATABASE', 'MAKE DATABASE', 'ADD DATABASE'],
          ar: ['NEW DATABASE', 'CREATE DATABASE', 'MAKE DATABASE', 'ADD DATABASE'],
        },
        correctIndex: 1,
        explanation: {
          en: 'CREATE DATABASE is the correct SQL command to create a new database.',
          ar: 'CREATE DATABASE هو أمر SQL الصحيح لإنشاء قاعدة بيانات جديدة.',
        },
      },
    ],
    
    summary: {
      en: [
        '📚 A **database** is an organized collection of data stored electronically',
        '📊 **Tables** contain related data organized in rows and columns',
        '🔑 A **Primary Key** uniquely identifies each row',
        '🔗 A **Foreign Key** creates relationships between tables',
        '💻 **SQL Server** is Microsoft\'s relational database management system',
        '📝 Use **CREATE DATABASE** to create a new database',
        '📋 Use **CREATE TABLE** to create tables with defined columns',
      ],
      ar: [
        '📚 **قاعدة البيانات** هي مجموعة منظمة من البيانات المخزنة إلكترونيًا',
        '📊 **الجداول** تحتوي على بيانات مرتبطة منظمة في صفوف وأعمدة',
        '🔑 **المفتاح الرئيسي** يعرّف كل صف بشكل فريد',
        '🔗 **المفتاح الخارجي** ينشئ علاقات بين الجداول',
        '💻 **SQL Server** هو نظام إدارة قواعد البيانات العلائقية من Microsoft',
        '📝 استخدم **CREATE DATABASE** لإنشاء قاعدة بيانات جديدة',
        '📋 استخدم **CREATE TABLE** لإنشاء جداول بأعمدة محددة',
      ],
    },
    
    interviewQuestions: [
      {
        question: {
          en: 'What is the difference between a Database and a Table?',
          ar: 'ما الفرق بين قاعدة البيانات والجدول؟',
        },
        answer: {
          en: 'A Database is a container that holds multiple tables and other objects. A Table is a specific structure within a database that stores related data in rows and columns. Think of the database as a folder and tables as files inside it.',
          ar: 'قاعدة البيانات هي حاوية تحتوي على عدة جداول وكائنات أخرى. الجدول هو هيكل محدد داخل قاعدة البيانات يخزن البيانات المرتبطة في صفوف وأعمدة. فكر في قاعدة البيانات كمجلد والجداول كملفات بداخله.',
        },
      },
      {
        question: {
          en: 'Why do we need Primary Keys?',
          ar: 'لماذا نحتاج المفاتيح الرئيسية؟',
        },
        answer: {
          en: 'Primary Keys ensure each row in a table is uniquely identifiable. They prevent duplicate records, enable efficient data retrieval, and are essential for creating relationships between tables through Foreign Keys.',
          ar: 'المفاتيح الرئيسية تضمن أن كل صف في الجدول يمكن تعريفه بشكل فريد. تمنع السجلات المكررة، وتمكن من استرجاع البيانات بكفاءة، وهي ضرورية لإنشاء علاقات بين الجداول من خلال المفاتيح الخارجية.',
        },
      },
    ],
  },
  
  // SELECT STATEMENTS
  {
    id: 'select-basics',
    sourceSlides: 'ch3 slides 12-16 (The select Clause); course book ch3 3.2.1',
    title: {
      en: 'SELECT Statements - Retrieving Data',
      ar: 'جملة SELECT - استرجاع البيانات',
    },
    description: {
      en: 'Learn how to retrieve data from tables - the most important SQL skill!',
      ar: 'تعلم كيفية استرجاع البيانات من الجداول - أهم مهارة في SQL!',
    },
    level: 'beginner',
    xp: 75,
    icon: '🔍',
    duration: '20 min',
    
    introduction: {
      en: `The select clause lists the attributes you want in the result; it is the projection of relational algebra written in SQL (ch3 slides 12-16; book ch4 projection).`,
      ar: `جملة select تحدد الأعمدة المطلوبة في النتيجة، وهي إسقاط الجبر العلاقي مكتوبًا في SQL (ch3 سلايدات 12-16؛ كتاب فصل 4، الإسقاط).`,
    },
    
    whyWeNeed: {
      en: `**The Problem:**
You have a table with 10,000 students. You need to:
- Show all students? ✅ SELECT
- Show only names? ✅ SELECT
- Show only top 10 students? ✅ SELECT
- Show unique grades? ✅ SELECT

Without SELECT, your database is just a storage box you can never open!

**Real Scenarios:**
- 🛒 E-commerce: "Show me all products under $50"
- 👥 HR System: "List all employees in the IT department"
- 📊 Analytics: "Get total sales for this month"
- 🏥 Hospital: "Find all patients with appointments today"`,
      ar: `**المشكلة:**
لديك جدول به 10,000 طالب. تحتاج أن:
- تعرض كل الطلاب؟ ✅ SELECT
- تعرض الأسماء فقط؟ ✅ SELECT
- تعرض أفضل 10 طلاب فقط؟ ✅ SELECT
- تعرض الدرجات الفريدة؟ ✅ SELECT

بدون SELECT، قاعدة بياناتك مجرد صندوق تخزين لا تستطيع فتحه!

**سيناريوهات واقعية:**
- 🛒 متجر إلكتروني: "أرني كل المنتجات بأقل من 50$"
- 👥 نظام HR: "اعرض كل الموظفين في قسم IT"
- 📊 تحليلات: "احصل على إجمالي المبيعات لهذا الشهر"
- 🏥 مستشفى: "جد كل المرضى الذين لديهم مواعيد اليوم"`,
    },
    
    realWorldAnalogy: {
      en: `**Think of SELECT like ordering at a restaurant:**

🍽️ **The Menu** = Your Table
All available items (data) you can choose from.

👆 **Pointing at items** = SELECT columns
"I want the burger, fries, and a drink" = SELECT Name, Price, Category

📋 **The whole menu** = SELECT *
"Show me everything you have!" (But be careful - expensive in large tables!)

🥗 **"Just salads please"** = SELECT with WHERE
"Only show me vegetarian options"

🔢 **"Top 5 most popular"** = SELECT TOP 5
Limit what you get back

🎯 **"No duplicates"** = SELECT DISTINCT
"What unique categories do you have?"`,
      ar: `**فكر في SELECT كالطلب في مطعم:**

🍽️ **القائمة** = جدولك
كل العناصر المتاحة (البيانات) التي يمكنك الاختيار منها.

👆 **الإشارة للعناصر** = SELECT الأعمدة
"أريد البرجر والبطاطس ومشروب" = SELECT Name, Price, Category

📋 **القائمة كلها** = SELECT *
"أرني كل شيء عندك!" (لكن انتبه - مكلف في الجداول الكبيرة!)

🥗 **"سلطات فقط من فضلك"** = SELECT مع WHERE
"أرني فقط الخيارات النباتية"

🔢 **"أشهر 5"** = SELECT TOP 5
حدد ما تسترجعه

🎯 **"بدون تكرار"** = SELECT DISTINCT
"ما الفئات الفريدة عندك؟"`,
    },
    
    concept: {
      en: `SQL keeps duplicates unless you ask it not to: select dept_name from instructor returns one row per instructor, while select distinct dept_name removes the repeats, and the asterisk means all attributes (ch3 slides 12-16). The select list may also hold arithmetic on attributes and constants. Here the textbook model and SQL part company, and it is worth knowing: the result of a query is a relation only when you force distinct, otherwise it is a multiset.`,
      ar: `SQL يحتفظ بالتكرار ما لم تطلب خلاف ذلك: select dept_name from instructor يعيد صفًا لكل مدرّس، أما select distinct dept_name فيحذف المكرر، والنجمة تعني كل الأعمدة (ch3 سلايدات 12-16). وقد تحمل قائمة select حسابات على الأعمدة والثوابت. وهنا يفترق النموذج النظري عن SQL، ومن المهم معرفته: نتيجة الاستعلام تكون علاقة فقط عند فرض distinct، وإلا فهي multiset.`,
    },
    
    visualData: {
      tables: [
        {
          name: 'Students',
          columns: ['StudentID', 'FirstName', 'LastName', 'Age', 'Grade', 'City'],
          rows: [
            ['1', 'Ahmed', 'Hassan', '20', 'A', 'Cairo'],
            ['2', 'Sara', 'Mohamed', '22', 'B', 'Giza'],
            ['3', 'Omar', 'Ali', '21', 'A', 'Cairo'],
            ['4', 'Fatma', 'Ibrahim', '19', 'C', 'Alex'],
            ['5', 'Youssef', 'Ahmed', '20', 'B', 'Cairo'],
          ],
        },
      ],
      resultTable: {
        name: 'SELECT FirstName, Age FROM Students',
        columns: ['FirstName', 'Age'],
        rows: [
          ['Ahmed', '20'],
          ['Sara', '22'],
          ['Omar', '21'],
          ['Fatma', '19'],
          ['Youssef', '20'],
        ],
      },
    },
    
    syntax: {
      template: `SELECT [DISTINCT] [TOP n] column1, column2, ...
FROM table_name;`,
      parts: [
        {
          code: 'SELECT',
          explanation: {
            en: 'The command to retrieve data - always starts your query',
            ar: 'الأمر لاسترجاع البيانات - دائمًا يبدأ استعلامك',
          },
        },
        {
          code: 'DISTINCT',
          explanation: {
            en: '(Optional) Returns only unique/different values',
            ar: '(اختياري) يرجع القيم الفريدة/المختلفة فقط',
          },
        },
        {
          code: 'TOP n',
          explanation: {
            en: '(Optional) Limits results to first n rows',
            ar: '(اختياري) يحدد النتائج لأول n صفوف',
          },
        },
        {
          code: 'column1, column2',
          explanation: {
            en: 'The columns you want to retrieve (or * for all)',
            ar: 'الأعمدة التي تريد استرجاعها (أو * للكل)',
          },
        },
        {
          code: 'FROM table_name',
          explanation: {
            en: 'Specifies which table to get data from',
            ar: 'يحدد أي جدول تأخذ منه البيانات',
          },
        },
      ],
    },
    
    examples: [
      {
        title: {
          en: 'Select All Columns',
          ar: 'اختيار كل الأعمدة',
        },
        description: {
          en: 'Get everything from the Students table',
          ar: 'احصل على كل شيء من جدول Students',
        },
        code: `-- Select ALL columns from Students
SELECT * FROM Students;

-- Result: All 5 columns, all rows`,
        output: [
          ['StudentID', 'FirstName', 'LastName', 'Age', 'Grade'],
          ['1', 'Ahmed', 'Hassan', '20', 'A'],
          ['2', 'Sara', 'Mohamed', '22', 'B'],
          ['3', 'Omar', 'Ali', '21', 'A'],
        ],
      },
      {
        title: {
          en: 'Select Specific Columns',
          ar: 'اختيار أعمدة محددة',
        },
        description: {
          en: 'Get only the columns you need - more efficient!',
          ar: 'احصل على الأعمدة التي تحتاجها فقط - أكثر كفاءة!',
        },
        code: `-- Select only name columns
SELECT FirstName, LastName 
FROM Students;`,
        output: [
          ['FirstName', 'LastName'],
          ['Ahmed', 'Hassan'],
          ['Sara', 'Mohamed'],
          ['Omar', 'Ali'],
        ],
      },
      {
        title: {
          en: 'Using Column Aliases',
          ar: 'استخدام الأسماء المستعارة للأعمدة',
        },
        description: {
          en: 'Rename columns in your results for clarity',
          ar: 'أعد تسمية الأعمدة في نتائجك للوضوح',
        },
        code: `-- AS keyword creates an alias
SELECT 
    FirstName AS [First Name],
    LastName AS [Last Name],
    Age AS [Student Age]
FROM Students;`,
        output: [
          ['First Name', 'Last Name', 'Student Age'],
          ['Ahmed', 'Hassan', '20'],
          ['Sara', 'Mohamed', '22'],
        ],
      },
      {
        title: {
          en: 'SELECT DISTINCT',
          ar: 'SELECT DISTINCT',
        },
        description: {
          en: 'Get unique values only - no duplicates',
          ar: 'احصل على القيم الفريدة فقط - بدون تكرار',
        },
        code: `-- What unique grades exist?
SELECT DISTINCT Grade FROM Students;

-- What unique cities?
SELECT DISTINCT City FROM Students;`,
        output: [
          ['Grade'],
          ['A'],
          ['B'],
          ['C'],
        ],
      },
      {
        title: {
          en: 'SELECT TOP',
          ar: 'SELECT TOP',
        },
        description: {
          en: 'Limit the number of results',
          ar: 'حدد عدد النتائج',
        },
        code: `-- Get first 3 students
SELECT TOP 3 * FROM Students;

-- Get top 5 with specific columns
SELECT TOP 5 FirstName, Grade FROM Students;

-- Get top 10 percent
SELECT TOP 10 PERCENT * FROM Students;`,
      },
    ],
    
    commonMistakes: [
      {
        mistake: {
          en: 'Using SELECT * in production',
          ar: 'استخدام SELECT * في الإنتاج',
        },
        wrong: `SELECT * FROM Customers; -- Gets ALL columns, even unused ones`,
        correct: `SELECT CustomerID, Name, Email FROM Customers; -- Only what you need`,
        explanation: {
          en: 'SELECT * is slow on large tables and wastes resources. Always specify columns in production code.',
          ar: 'SELECT * بطيء على الجداول الكبيرة ويهدر الموارد. دائمًا حدد الأعمدة في كود الإنتاج.',
        },
      },
      {
        mistake: {
          en: 'Forgetting FROM clause',
          ar: 'نسيان جملة FROM',
        },
        wrong: `SELECT FirstName, LastName;  -- Error: No table specified!`,
        correct: `SELECT FirstName, LastName FROM Students;`,
        explanation: {
          en: 'SELECT needs to know WHERE to get data from (unless selecting constants/functions).',
          ar: 'SELECT يحتاج أن يعرف من أين يأخذ البيانات (إلا إذا كنت تختار ثوابت/دوال).',
        },
      },
      {
        mistake: {
          en: 'Wrong column names',
          ar: 'أسماء أعمدة خاطئة',
        },
        wrong: `SELECT StudentName FROM Students;  -- Column doesn't exist!`,
        correct: `SELECT FirstName FROM Students;  -- Correct column name`,
        explanation: {
          en: 'Column names must exactly match what\'s in the table. Check spelling and case.',
          ar: 'أسماء الأعمدة يجب أن تطابق تمامًا ما في الجدول. تحقق من الإملاء.',
        },
      },
    ],
    
    tips: {
      en: [
        '⚡ Always specify columns instead of using * for better performance',
        '📝 Use meaningful aliases to make results clearer',
        '🔄 DISTINCT can be slow on large datasets - use wisely',
        '📊 TOP is great for testing queries before running on full data',
        '🎯 You can SELECT without FROM for calculations: SELECT 1+1, GETDATE()',
      ],
      ar: [
        '⚡ دائمًا حدد الأعمدة بدلاً من استخدام * لأداء أفضل',
        '📝 استخدم أسماء مستعارة ذات معنى لجعل النتائج أوضح',
        '🔄 DISTINCT قد يكون بطيئًا على البيانات الكبيرة - استخدمه بحكمة',
        '📊 TOP رائع لاختبار الاستعلامات قبل تشغيلها على كل البيانات',
        '🎯 يمكنك SELECT بدون FROM للحسابات: SELECT 1+1, GETDATE()',
      ],
    },
    
    practice: [
      {
        id: 'select-p1',
        difficulty: 'easy',
        question: {
          en: 'Select all columns from the Students table',
          ar: 'اختر كل الأعمدة من جدول Students',
        },
        hint: {
          en: 'Use * to select all columns',
          ar: 'استخدم * لاختيار كل الأعمدة',
        },
        starterCode: '-- Select all from Students\n',
        solution: 'SELECT * FROM Students;',
        expectedKeywords: ['SELECT', '*', 'FROM', 'Students'],
      },
      {
        id: 'select-p2',
        difficulty: 'easy',
        question: {
          en: 'Select only FirstName and Age from Students',
          ar: 'اختر FirstName و Age فقط من Students',
        },
        hint: {
          en: 'List the column names separated by commas',
          ar: 'اذكر أسماء الأعمدة مفصولة بفواصل',
        },
        starterCode: '-- Select name and age\n',
        solution: 'SELECT FirstName, Age FROM Students;',
        expectedKeywords: ['SELECT', 'FirstName', 'Age', 'FROM', 'Students'],
      },
      {
        id: 'select-p3',
        difficulty: 'medium',
        question: {
          en: 'Get all unique grades from the Students table',
          ar: 'احصل على كل الدرجات الفريدة من جدول Students',
        },
        hint: {
          en: 'Use DISTINCT to remove duplicates',
          ar: 'استخدم DISTINCT لإزالة التكرار',
        },
        starterCode: '-- Get unique grades\n',
        solution: 'SELECT DISTINCT Grade FROM Students;',
        expectedKeywords: ['SELECT', 'DISTINCT', 'Grade', 'FROM', 'Students'],
      },
      {
        id: 'select-p4',
        difficulty: 'hard',
        question: {
          en: 'Select the top 5 students showing FirstName as "Name" and Age as "Years Old"',
          ar: 'اختر أعلى 5 طلاب بإظهار FirstName كـ "Name" و Age كـ "Years Old"',
        },
        hint: {
          en: 'Use TOP 5 and AS for aliases',
          ar: 'استخدم TOP 5 و AS للأسماء المستعارة',
        },
        starterCode: '-- Top 5 with aliases\n',
        solution: `SELECT TOP 5 
    FirstName AS [Name], 
    Age AS [Years Old] 
FROM Students;`,
        expectedKeywords: ['SELECT', 'TOP', '5', 'FirstName', 'AS', 'Age', 'FROM', 'Students'],
      },
    ],
    
    quiz: [
      {
        id: 'select-q1',
        question: {
          en: 'What does SELECT * do?',
          ar: 'ماذا يفعل SELECT *؟',
        },
        options: {
          en: [
            'Selects all tables in the database',
            'Selects all columns from the specified table',
            'Selects all databases on the server',
            'Creates a new table',
          ],
          ar: [
            'يختار كل الجداول في قاعدة البيانات',
            'يختار كل الأعمدة من الجدول المحدد',
            'يختار كل قواعد البيانات على السيرفر',
            'ينشئ جدول جديد',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'The asterisk (*) is a wildcard that means "all columns" from the specified table.',
          ar: 'النجمة (*) هي علامة شاملة تعني "كل الأعمدة" من الجدول المحدد.',
        },
      },
      {
        id: 'select-q2',
        question: {
          en: 'How do you get unique values only?',
          ar: 'كيف تحصل على القيم الفريدة فقط؟',
        },
        options: {
          en: [
            'SELECT UNIQUE column',
            'SELECT DIFFERENT column',
            'SELECT DISTINCT column',
            'SELECT SINGLE column',
          ],
          ar: [
            'SELECT UNIQUE column',
            'SELECT DIFFERENT column',
            'SELECT DISTINCT column',
            'SELECT SINGLE column',
          ],
        },
        correctIndex: 2,
        explanation: {
          en: 'DISTINCT removes duplicate values from the result set.',
          ar: 'DISTINCT يزيل القيم المكررة من مجموعة النتائج.',
        },
      },
      {
        id: 'select-q3',
        question: {
          en: 'What is the AS keyword used for?',
          ar: 'لماذا يستخدم AS؟',
        },
        options: {
          en: [
            'To filter rows',
            'To sort results',
            'To create an alias (rename) for a column',
            'To join tables',
          ],
          ar: [
            'لتصفية الصفوف',
            'لترتيب النتائج',
            'لإنشاء اسم مستعار (إعادة تسمية) للعمود',
            'لربط الجداول',
          ],
        },
        correctIndex: 2,
        explanation: {
          en: 'AS creates an alias - a temporary name for a column in the result set.',
          ar: 'AS ينشئ اسمًا مستعارًا - اسم مؤقت للعمود في مجموعة النتائج.',
        },
      },
    ],
    
    summary: {
      en: [
        '🔍 **SELECT** is the command to retrieve data from tables',
        '📋 **SELECT *** gets all columns (avoid in production)',
        '✅ **SELECT col1, col2** gets specific columns (recommended)',
        '🎯 **DISTINCT** removes duplicate values',
        '🔝 **TOP n** limits results to n rows',
        '🏷️ **AS** creates column aliases for clearer results',
        '📊 SELECT is a read-only operation - it\'s safe to experiment!',
      ],
      ar: [
        '🔍 **SELECT** هو الأمر لاسترجاع البيانات من الجداول',
        '📋 **SELECT *** يحصل على كل الأعمدة (تجنبه في الإنتاج)',
        '✅ **SELECT col1, col2** يحصل على أعمدة محددة (موصى به)',
        '🎯 **DISTINCT** يزيل القيم المكررة',
        '🔝 **TOP n** يحدد النتائج لـ n صفوف',
        '🏷️ **AS** ينشئ أسماء مستعارة للأعمدة لنتائج أوضح',
        '📊 SELECT عملية قراءة فقط - آمن للتجريب!',
      ],
    },
    
    interviewQuestions: [
      {
        question: {
          en: 'What is the difference between SELECT * and SELECT specific columns?',
          ar: 'ما الفرق بين SELECT * واختيار أعمدة محددة؟',
        },
        answer: {
          en: 'SELECT * retrieves all columns which can be slower and use more memory. Selecting specific columns is more efficient, clearer to read, and won\'t break if new columns are added to the table.',
          ar: 'SELECT * يسترجع كل الأعمدة مما قد يكون أبطأ ويستخدم ذاكرة أكثر. اختيار أعمدة محددة أكثر كفاءة، وأوضح للقراءة، ولن ينكسر إذا أُضيفت أعمدة جديدة للجدول.',
        },
      },
      {
        question: {
          en: 'Can you use SELECT without FROM?',
          ar: 'هل يمكنك استخدام SELECT بدون FROM؟',
        },
        answer: {
          en: 'Yes! You can use SELECT without FROM for calculations, system functions, or constants. Examples: SELECT 1+1, SELECT GETDATE(), SELECT @@VERSION.',
          ar: 'نعم! يمكنك استخدام SELECT بدون FROM للحسابات، ودوال النظام، أو الثوابت. أمثلة: SELECT 1+1, SELECT GETDATE(), SELECT @@VERSION.',
        },
      },
    ],
  },
  
  // WHERE CLAUSE
  {
    id: 'where-clause',
    sourceSlides: 'ch3 slides 12-17 and Null Values; course book ch3 3.4',
    title: {
      en: 'WHERE Clause - Filtering Data',
      ar: 'جملة WHERE - تصفية البيانات',
    },
    description: {
      en: 'Filter your results to get exactly what you need',
      ar: 'صفِّ نتائجك للحصول على ما تحتاجه بالضبط',
    },
    level: 'beginner',
    xp: 100,
    icon: '🎯',
    duration: '25 min',
    
    introduction: {
      en: `The where clause states the condition the result must satisfy; it is the selection of relational algebra (ch3 slides 12-17; book ch4 selection).`,
      ar: `جملة where تحدد الشرط الذي يجب أن تحققه النتيجة، وهي اختيار الجبر العلاقي (ch3 سلايدات 12-17؛ كتاب فصل 4، الاختيار).`,
    },
    
    whyWeNeed: {
      en: `**Without WHERE:**
- Retrieve ALL 10 million rows (slow, wasteful)
- Load everything into memory
- Filter in your application (inefficient)

**With WHERE:**
- Database filters at the source
- Only relevant rows are sent
- Lightning fast with proper indexes
- Reduces network traffic and memory usage

**Example:** 
Amazon doesn't load ALL products then filter for "laptops under $500" — they use WHERE to get only matching products directly from the database!`,
      ar: `**بدون WHERE:**
- استرجاع كل 10 مليون صف (بطيء، مهدر)
- تحميل كل شيء في الذاكرة
- التصفية في تطبيقك (غير فعال)

**مع WHERE:**
- قاعدة البيانات تصفي من المصدر
- فقط الصفوف المطلوبة تُرسل
- سريع جدًا مع الفهارس المناسبة
- يقلل حركة الشبكة واستخدام الذاكرة

**مثال:**
أمازون لا تحمل كل المنتجات ثم تصفي "لابتوبات بأقل من 500$" — يستخدمون WHERE للحصول على المنتجات المطابقة مباشرة من قاعدة البيانات!`,
    },
    
    realWorldAnalogy: {
      en: `**Think of WHERE like a smart search filter:**

🔍 **Google Search**: When you search "cats videos 2024" — that's a WHERE clause!
WHERE topic = 'cats' AND type = 'video' AND year = 2024

🛒 **Online Shopping**: Filter by price, size, color, brand
WHERE price < 100 AND size = 'M' AND color = 'blue'

📱 **Email**: Show unread emails from last week
WHERE is_read = 0 AND date >= last_week

🗓️ **Calendar**: Show meetings for today
WHERE date = TODAY AND type = 'meeting'`,
      ar: `**فكر في WHERE كفلتر بحث ذكي:**

🔍 **بحث جوجل**: عندما تبحث "فيديوهات قطط 2024" — هذا WHERE!
WHERE topic = 'cats' AND type = 'video' AND year = 2024

🛒 **تسوق إلكتروني**: فلتر حسب السعر، المقاس، اللون، الماركة
WHERE price < 100 AND size = 'M' AND color = 'blue'

📱 **البريد**: أظهر الرسائل غير المقروءة من الأسبوع الماضي
WHERE is_read = 0 AND date >= last_week

🗓️ **التقويم**: أظهر اجتماعات اليوم
WHERE date = TODAY AND type = 'meeting'`,
    },
    
    concept: {
      en: `Conditions combine comparisons (=, <, <=, >, >=, <>) with and, or and not, and they may compare two attributes as well as an attribute with a constant (ch3 slides 12-17). Nulls need care: the slides say null means an unknown value or that a value does not exist, while the course book splits it into three cases: not defined yet, inapplicable to that tuple, or unknown. A comparison with null is neither true nor false, so those rows are not returned.`,
      ar: `الشروط تجمع المقارنات (=, <, <=, >, >=, <>) بـ and و or و not، وقد تقارن عمودين أو عمودًا بقيمة ثابتة (ch3 سلايدات 12-17). والقيم الفارغة تحتاج حذرًا: السلايدات تقول إن null تعني قيمة مجهولة أو غير موجودة، أما كتاب المادة فيفصلها إلى ثلاث حالات: لم تُعرف بعد، أو لا تنطبق على الصف، أو مجهولة. والمقارنة مع null ليست صحيحة ولا خاطئة، فلا تُعاد تلك الصفوف.`,
    },
    
    visualData: {
      tables: [
        {
          name: 'Students',
          columns: ['ID', 'Name', 'Age', 'Grade', 'City'],
          rows: [
            ['1', 'Ahmed', '20', 'A', 'Cairo'],
            ['2', 'Sara', '22', 'B', 'Giza'],
            ['3', 'Omar', '19', 'A', 'Cairo'],
            ['4', 'Fatma', '21', 'C', 'Alex'],
            ['5', 'Youssef', '25', 'B', 'Cairo'],
          ],
        },
      ],
      resultTable: {
        name: "WHERE Grade = 'A' AND City = 'Cairo'",
        columns: ['ID', 'Name', 'Age', 'Grade', 'City'],
        rows: [
          ['1', 'Ahmed', '20', 'A', 'Cairo'],
          ['3', 'Omar', '19', 'A', 'Cairo'],
        ],
      },
      animation: 'filter',
    },
    
    syntax: {
      template: `SELECT columns
FROM table
WHERE condition1 [AND|OR condition2...];`,
      parts: [
        {
          code: 'WHERE',
          explanation: {
            en: 'Starts the filter condition - comes after FROM',
            ar: 'يبدأ شرط التصفية - يأتي بعد FROM',
          },
        },
        {
          code: 'condition1',
          explanation: {
            en: 'A comparison like: column = value, column > value, etc.',
            ar: 'مقارنة مثل: column = value، column > value، إلخ.',
          },
        },
        {
          code: 'AND',
          explanation: {
            en: 'Both conditions must be true for the row to be included',
            ar: 'كلا الشرطين يجب أن يكونا صحيحين ليُضمّن الصف',
          },
        },
        {
          code: 'OR',
          explanation: {
            en: 'Either condition can be true for the row to be included',
            ar: 'أي شرط يمكن أن يكون صحيحًا ليُضمّن الصف',
          },
        },
      ],
    },
    
    examples: [
      {
        title: {
          en: 'Simple Comparison',
          ar: 'مقارنة بسيطة',
        },
        description: {
          en: 'Filter by exact value',
          ar: 'تصفية بقيمة محددة',
        },
        code: `-- Students with grade A
SELECT * FROM Students WHERE Grade = 'A';

-- Students older than 20
SELECT * FROM Students WHERE Age > 20;

-- Students NOT in Cairo
SELECT * FROM Students WHERE City <> 'Cairo';`,
      },
      {
        title: {
          en: 'Multiple Conditions (AND)',
          ar: 'شروط متعددة (AND)',
        },
        description: {
          en: 'ALL conditions must be true',
          ar: 'كل الشروط يجب أن تكون صحيحة',
        },
        code: `-- Grade A students from Cairo
SELECT * FROM Students 
WHERE Grade = 'A' AND City = 'Cairo';

-- Young top students
SELECT * FROM Students 
WHERE Age < 21 AND Grade = 'A';`,
      },
      {
        title: {
          en: 'Multiple Conditions (OR)',
          ar: 'شروط متعددة (OR)',
        },
        description: {
          en: 'ANY condition can be true',
          ar: 'أي شرط يمكن أن يكون صحيحًا',
        },
        code: `-- Grade A OR Grade B
SELECT * FROM Students 
WHERE Grade = 'A' OR Grade = 'B';

-- From Cairo OR Alex
SELECT * FROM Students 
WHERE City = 'Cairo' OR City = 'Alex';`,
      },
      {
        title: {
          en: 'BETWEEN - Range Filter',
          ar: 'BETWEEN - تصفية النطاق',
        },
        description: {
          en: 'Filter values within a range (inclusive)',
          ar: 'تصفية القيم ضمن نطاق (شامل)',
        },
        code: `-- Age between 18 and 22 (includes 18 and 22)
SELECT * FROM Students 
WHERE Age BETWEEN 18 AND 22;

-- Same as:
SELECT * FROM Students 
WHERE Age >= 18 AND Age <= 22;`,
      },
      {
        title: {
          en: 'IN - Multiple Values',
          ar: 'IN - قيم متعددة',
        },
        description: {
          en: 'Match any value in a list',
          ar: 'مطابقة أي قيمة في قائمة',
        },
        code: `-- Students in specific cities
SELECT * FROM Students 
WHERE City IN ('Cairo', 'Giza', 'Alex');

-- Same as:
SELECT * FROM Students 
WHERE City = 'Cairo' OR City = 'Giza' OR City = 'Alex';`,
      },
      {
        title: {
          en: 'LIKE - Pattern Matching',
          ar: 'LIKE - مطابقة الأنماط',
        },
        description: {
          en: 'Search with wildcards: % (any characters) and _ (single character)',
          ar: 'بحث باستخدام أحرف البدل: % (أي أحرف) و _ (حرف واحد)',
        },
        code: `-- Names starting with 'A'
SELECT * FROM Students WHERE Name LIKE 'A%';

-- Names ending with 'a'
SELECT * FROM Students WHERE Name LIKE '%a';

-- Names containing 'ar'
SELECT * FROM Students WHERE Name LIKE '%ar%';

-- Names with exactly 4 letters
SELECT * FROM Students WHERE Name LIKE '____';`,
      },
    ],
    
    commonMistakes: [
      {
        mistake: {
          en: 'Using = for NULL comparison',
          ar: 'استخدام = للمقارنة مع NULL',
        },
        wrong: `SELECT * FROM Students WHERE Phone = NULL;  -- WRONG!`,
        correct: `SELECT * FROM Students WHERE Phone IS NULL;  -- CORRECT!`,
        explanation: {
          en: 'NULL is not a value, it\'s the absence of value. Use IS NULL or IS NOT NULL.',
          ar: 'NULL ليست قيمة، إنها غياب القيمة. استخدم IS NULL أو IS NOT NULL.',
        },
      },
      {
        mistake: {
          en: 'Forgetting quotes for strings',
          ar: 'نسيان علامات الاقتباس للنصوص',
        },
        wrong: `SELECT * FROM Students WHERE City = Cairo;  -- Error!`,
        correct: `SELECT * FROM Students WHERE City = 'Cairo';`,
        explanation: {
          en: 'String values must be enclosed in single quotes.',
          ar: 'القيم النصية يجب أن تكون بين علامات اقتباس مفردة.',
        },
      },
      {
        mistake: {
          en: 'Wrong operator precedence',
          ar: 'أولوية معاملات خاطئة',
        },
        wrong: `WHERE Grade = 'A' OR Grade = 'B' AND City = 'Cairo'
-- AND is evaluated first!`,
        correct: `WHERE (Grade = 'A' OR Grade = 'B') AND City = 'Cairo'
-- Use parentheses to be explicit`,
        explanation: {
          en: 'AND has higher precedence than OR. Use parentheses to control order.',
          ar: 'AND له أولوية أعلى من OR. استخدم الأقواس للتحكم في الترتيب.',
        },
      },
    ],
    
    tips: {
      en: [
        '🎯 Use BETWEEN for range queries - it\'s more readable',
        '📋 Use IN instead of multiple ORs for cleaner code',
        '⚡ WHERE with indexed columns is super fast',
        '🔍 LIKE with leading % (\'%text\') cannot use indexes efficiently',
        '✅ Always test your WHERE conditions on a small dataset first',
      ],
      ar: [
        '🎯 استخدم BETWEEN لاستعلامات النطاق - أكثر قابلية للقراءة',
        '📋 استخدم IN بدلاً من عدة OR لكود أنظف',
        '⚡ WHERE مع أعمدة مفهرسة سريع جدًا',
        '🔍 LIKE مع % في البداية (\'%text\') لا يمكنه استخدام الفهارس بكفاءة',
        '✅ دائمًا اختبر شروط WHERE على بيانات صغيرة أولاً',
      ],
    },
    
    practice: [
      {
        id: 'where-p1',
        difficulty: 'easy',
        question: {
          en: 'Select all students with Grade = "A"',
          ar: 'اختر كل الطلاب بتقدير "A"',
        },
        hint: {
          en: 'Use WHERE Grade = \'A\'',
          ar: 'استخدم WHERE Grade = \'A\'',
        },
        starterCode: '-- Filter by grade A\n',
        solution: "SELECT * FROM Students WHERE Grade = 'A';",
        expectedKeywords: ['SELECT', 'FROM', 'Students', 'WHERE', 'Grade', 'A'],
      },
      {
        id: 'where-p2',
        difficulty: 'easy',
        question: {
          en: 'Select students older than 20',
          ar: 'اختر الطلاب الأكبر من 20 سنة',
        },
        hint: {
          en: 'Use WHERE Age > 20',
          ar: 'استخدم WHERE Age > 20',
        },
        starterCode: '-- Filter by age\n',
        solution: 'SELECT * FROM Students WHERE Age > 20;',
        expectedKeywords: ['SELECT', 'FROM', 'Students', 'WHERE', 'Age', '>'],
      },
      {
        id: 'where-p3',
        difficulty: 'medium',
        question: {
          en: 'Select students from Cairo with Grade A or B',
          ar: 'اختر الطلاب من القاهرة بتقدير A أو B',
        },
        hint: {
          en: 'Use AND with parentheses around the OR condition',
          ar: 'استخدم AND مع أقواس حول شرط OR',
        },
        starterCode: '-- Cairo students with A or B\n',
        solution: "SELECT * FROM Students WHERE City = 'Cairo' AND (Grade = 'A' OR Grade = 'B');",
        expectedKeywords: ['SELECT', 'FROM', 'Students', 'WHERE', 'City', 'Cairo', 'AND', 'Grade', 'OR'],
      },
      {
        id: 'where-p4',
        difficulty: 'hard',
        question: {
          en: 'Select students whose name starts with "A" and age is between 18 and 25',
          ar: 'اختر الطلاب الذين يبدأ اسمهم بـ "A" وعمرهم بين 18 و 25',
        },
        hint: {
          en: 'Use LIKE \'A%\' and BETWEEN',
          ar: 'استخدم LIKE \'A%\' و BETWEEN',
        },
        starterCode: '-- Name starts with A, age 18-25\n',
        solution: "SELECT * FROM Students WHERE Name LIKE 'A%' AND Age BETWEEN 18 AND 25;",
        expectedKeywords: ['SELECT', 'FROM', 'Students', 'WHERE', 'Name', 'LIKE', 'A%', 'AND', 'Age', 'BETWEEN'],
      },
    ],
    
    quiz: [
      {
        id: 'where-q1',
        question: {
          en: 'Which operator is used for pattern matching with wildcards?',
          ar: 'أي معامل يستخدم لمطابقة الأنماط مع أحرف البدل؟',
        },
        options: {
          en: ['MATCH', 'LIKE', 'SIMILAR', 'PATTERN'],
          ar: ['MATCH', 'LIKE', 'SIMILAR', 'PATTERN'],
        },
        correctIndex: 1,
        explanation: {
          en: 'LIKE is used with % (any characters) and _ (single character) wildcards.',
          ar: 'LIKE يستخدم مع % (أي أحرف) و _ (حرف واحد) كأحرف بدل.',
        },
      },
      {
        id: 'where-q2',
        question: {
          en: 'How do you check if a value is NULL?',
          ar: 'كيف تتحقق إذا كانت القيمة NULL؟',
        },
        options: {
          en: ['column = NULL', 'column == NULL', 'column IS NULL', 'column EQUALS NULL'],
          ar: ['column = NULL', 'column == NULL', 'column IS NULL', 'column EQUALS NULL'],
        },
        correctIndex: 2,
        explanation: {
          en: 'NULL is special - you must use IS NULL or IS NOT NULL to check for it.',
          ar: 'NULL خاصة - يجب استخدام IS NULL أو IS NOT NULL للتحقق منها.',
        },
      },
    ],
    
    summary: {
      en: [
        '🎯 **WHERE** filters rows based on conditions',
        '⚖️ Use comparison operators: =, <>, >, <, >=, <=',
        '🔗 Combine conditions with **AND** (all true) and **OR** (any true)',
        '📏 **BETWEEN** for range filtering (inclusive)',
        '📋 **IN** for matching a list of values',
        '🔍 **LIKE** for pattern matching with % and _',
        '❓ **IS NULL** to check for missing values',
        '🔢 AND has higher precedence than OR - use parentheses!',
      ],
      ar: [
        '🎯 **WHERE** يصفي الصفوف بناءً على الشروط',
        '⚖️ استخدم معاملات المقارنة: =, <>, >, <, >=, <=',
        '🔗 اجمع الشروط مع **AND** (كل صحيح) و **OR** (أي صحيح)',
        '📏 **BETWEEN** لتصفية النطاق (شامل)',
        '📋 **IN** لمطابقة قائمة من القيم',
        '🔍 **LIKE** لمطابقة الأنماط مع % و _',
        '❓ **IS NULL** للتحقق من القيم المفقودة',
        '🔢 AND له أولوية أعلى من OR - استخدم الأقواس!',
      ],
    },
    
    interviewQuestions: [
      {
        question: {
          en: 'What is the difference between WHERE and HAVING?',
          ar: 'ما الفرق بين WHERE و HAVING؟',
        },
        answer: {
          en: 'WHERE filters individual rows BEFORE grouping, and cannot use aggregate functions. HAVING filters groups AFTER GROUP BY, and CAN use aggregate functions. WHERE is more efficient as it filters early.',
          ar: 'WHERE يصفي الصفوف الفردية قبل التجميع، ولا يمكنه استخدام دوال التجميع. HAVING يصفي المجموعات بعد GROUP BY، ويمكنه استخدام دوال التجميع. WHERE أكثر كفاءة لأنه يصفي مبكرًا.',
        },
      },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// INTERMEDIATE LESSONS  
// ═══════════════════════════════════════════════════════════════

const intermediateLessons: EnhancedLesson[] = [
  {
    id: 'joins',
    sourceSlides: 'ch4 slides 3-18; Section 7; course book ch4 4.1.5-4.1.6',
    title: {
      en: 'JOINs - Connecting Tables',
      ar: 'JOINs - ربط الجداول',
    },
    description: {
      en: 'The most powerful concept in SQL - combine related data from multiple tables',
      ar: 'أقوى مفهوم في SQL - اجمع البيانات المرتبطة من جداول متعددة',
    },
    level: 'intermediate',
    xp: 200,
    icon: '🔗',
    duration: '35 min',
    
    introduction: {
      en: `A join combines rows of two relations that match under some condition, and it fixes which attributes the result carries (ch4 slides 3-18; book ch4 join).`,
      ar: `الوصل يجمع صفوف علاقتين تتحقق فيهما بعض الشروط، ويحدد أعمدة النتيجة (ch4 سلايدات 3-18؛ كتاب فصل 4، الوصل).`,
    },
    
    whyWeNeed: {
      en: `**Why not put everything in one table?**

Imagine a school database with ONE table:
| Student | Course | Professor | Building |
|---------|--------|-----------|----------|
| Ahmed | Math | Dr. Hassan | Building A |
| Ahmed | Physics | Dr. Ali | Building B |
| Sara | Math | Dr. Hassan | Building A |

**Problems with this approach:**
- ❌ "Dr. Hassan" is repeated — what if his name changes?
- ❌ "Building A" is repeated for Math — update nightmare!
- ❌ Data inconsistency risk
- ❌ Wasted storage

**Better approach with multiple tables:**
- Students table (student info)
- Courses table (course info)
- Professors table (professor info)
- Enrollments table (who takes what)

**JOINs reconnect this data when you need it!**`,
      ar: `**لماذا لا نضع كل شيء في جدول واحد؟**

تخيل قاعدة بيانات مدرسة بجدول واحد:
| طالب | مادة | أستاذ | مبنى |
|------|------|-------|------|
| أحمد | رياضيات | د. حسن | مبنى أ |
| أحمد | فيزياء | د. علي | مبنى ب |
| سارة | رياضيات | د. حسن | مبنى أ |

**مشاكل هذا الأسلوب:**
- ❌ "د. حسن" متكرر — ماذا لو تغير اسمه؟
- ❌ "مبنى أ" متكرر للرياضيات — كابوس التحديث!
- ❌ خطر عدم اتساق البيانات
- ❌ تخزين مهدر

**أسلوب أفضل مع جداول متعددة:**
- جدول الطلاب (معلومات الطالب)
- جدول المواد (معلومات المادة)
- جدول الأساتذة (معلومات الأستاذ)
- جدول التسجيل (من يأخذ ماذا)

**JOINs تعيد ربط هذه البيانات عندما تحتاجها!**`,
    },
    
    realWorldAnalogy: {
      en: `**Think of JOINs like matching puzzle pieces:**

🧩 **INNER JOIN** = Perfect matches only
Like finding puzzle pieces that fit together perfectly. If a piece doesn't have a match, it's not included.

📍 **LEFT JOIN** = All from left + matches
Like keeping all your pieces and adding any matching pieces from another box. Unmatched pieces on your side stay, but show blank for the missing match.

📍 **RIGHT JOIN** = All from right + matches
Same but from the other perspective.

🌐 **FULL OUTER JOIN** = Everything from both
Like dumping both boxes together — all pieces from both sides, matched or not.

❌ **CROSS JOIN** = Every possible combination
Like trying to match EVERY piece with EVERY other piece — usually creates a mess!`,
      ar: `**فكر في JOINs مثل مطابقة قطع الأحجية:**

🧩 **INNER JOIN** = التطابقات المثالية فقط
مثل إيجاد قطع الأحجية التي تتناسب معًا بشكل مثالي. إذا لم يكن للقطعة تطابق، لا تُضمّن.

📍 **LEFT JOIN** = كل اليسار + التطابقات
مثل الاحتفاظ بكل قطعك وإضافة أي قطع مطابقة من صندوق آخر. القطع غير المتطابقة في جانبك تبقى، لكن تُظهر فراغًا للتطابق المفقود.

📍 **RIGHT JOIN** = كل اليمين + التطابقات
نفس الشيء لكن من المنظور الآخر.

🌐 **FULL OUTER JOIN** = كل شيء من الاثنين
مثل إفراغ كلا الصندوقين معًا — كل القطع من كلا الجانبين، متطابقة أم لا.

❌ **CROSS JOIN** = كل تركيبة ممكنة
مثل محاولة مطابقة كل قطعة مع كل قطعة أخرى — عادة ينتج فوضى!`,
    },
    
    concept: {
      en: `The slides give three forms: natural join matches on all common attributes and keeps one copy of them; join ... using names the common attribute; join ... on takes any predicate, so from student join takes on student.ID = takes.ID means the same as the two tables in from with that predicate in where (ch4 slides). Outer joins (left, right, full) keep unmatched rows and fill the other side with nulls, which is how the slides keep a course that has no prerequisite. The book's definition is the same idea: two tuples are joinable when they agree on every common attribute, and the join of the tables is the table of all joins of joinable tuples.`,
      ar: `السلايدات تعرض ثلاث صور: natural join يطابق على كل الأعمدة المشتركة ويحتفظ بنسخة واحدة منها؛ و join ... using يذكر العمود المشترك؛ و join ... on يأخذ أي شرط، فـ from student join takes on student.ID = takes.ID تعني نفس معنى الجدولين في from مع الشرط في where (ch4). والوصل الخارجي (left و right و full) يحتفظ بالصفوف غير المتطابقة ويملأ الجانب الآخر بـ null، وهكذا تُبقي السلايدات مقررًا بلا متطلب سابق. وتعريف الكتاب هو الفكرة نفسها: الصفان قابلان للوصل إذا اتفقا في كل عمود مشترك، ووصل الجدولين جدول كل أوصال الصفوف القابلة للوصل.`,
    },
    
    visualData: {
      tables: [
        {
          name: 'Students',
          columns: ['StudentID', 'Name'],
          rows: [
            ['1', 'Ahmed'],
            ['2', 'Sara'],
            ['3', 'Omar'],
          ],
        },
        {
          name: 'Enrollments',
          columns: ['StudentID', 'CourseID'],
          rows: [
            ['1', '101'],
            ['1', '102'],
            ['2', '101'],
          ],
        },
        {
          name: 'Courses',
          columns: ['CourseID', 'CourseName'],
          rows: [
            ['101', 'Math'],
            ['102', 'Physics'],
            ['103', 'Chemistry'],
          ],
        },
      ],
      resultTable: {
        name: 'INNER JOIN Result',
        columns: ['Name', 'CourseName'],
        rows: [
          ['Ahmed', 'Math'],
          ['Ahmed', 'Physics'],
          ['Sara', 'Math'],
        ],
      },
      animation: 'join',
    },
    
    syntax: {
      template: `SELECT columns
FROM table1
[INNER|LEFT|RIGHT|FULL OUTER] JOIN table2
ON table1.column = table2.column;`,
      parts: [
        {
          code: 'FROM table1',
          explanation: {
            en: 'The first (left) table in the join',
            ar: 'الجدول الأول (اليسار) في الربط',
          },
        },
        {
          code: 'JOIN table2',
          explanation: {
            en: 'The second (right) table to join with',
            ar: 'الجدول الثاني (اليمين) للربط معه',
          },
        },
        {
          code: 'ON condition',
          explanation: {
            en: 'The matching condition (usually foreign key = primary key)',
            ar: 'شرط المطابقة (عادة المفتاح الخارجي = المفتاح الرئيسي)',
          },
        },
      ],
    },
    
    examples: [
      {
        title: {
          en: 'INNER JOIN - Matching Records Only',
          ar: 'INNER JOIN - السجلات المتطابقة فقط',
        },
        description: {
          en: 'Get students with their enrolled courses (only students who have enrollments)',
          ar: 'احصل على الطلاب مع موادهم المسجلة (فقط الطلاب الذين لديهم تسجيل)',
        },
        code: `SELECT 
    s.Name AS StudentName,
    c.CourseName
FROM Students s
INNER JOIN Enrollments e ON s.StudentID = e.StudentID
INNER JOIN Courses c ON e.CourseID = c.CourseID;

-- Omar is not in results because he has no enrollments`,
      },
      {
        title: {
          en: 'LEFT JOIN - All Left Table Records',
          ar: 'LEFT JOIN - كل سجلات الجدول الأيسر',
        },
        description: {
          en: 'Get ALL students, even those without enrollments',
          ar: 'احصل على كل الطلاب، حتى الذين ليس لديهم تسجيل',
        },
        code: `SELECT 
    s.Name AS StudentName,
    c.CourseName
FROM Students s
LEFT JOIN Enrollments e ON s.StudentID = e.StudentID
LEFT JOIN Courses c ON e.CourseID = c.CourseID;

-- Result includes Omar with NULL for CourseName`,
      },
      {
        title: {
          en: 'Finding Unmatched Records',
          ar: 'إيجاد السجلات غير المتطابقة',
        },
        description: {
          en: 'Find students who are NOT enrolled in any course',
          ar: 'جد الطلاب الذين ليسوا مسجلين في أي مادة',
        },
        code: `-- Students with NO enrollments
SELECT s.Name
FROM Students s
LEFT JOIN Enrollments e ON s.StudentID = e.StudentID
WHERE e.StudentID IS NULL;

-- Courses with NO enrollments
SELECT c.CourseName
FROM Courses c
LEFT JOIN Enrollments e ON c.CourseID = e.CourseID
WHERE e.CourseID IS NULL;`,
      },
      {
        title: {
          en: 'SELF JOIN - Table with Itself',
          ar: 'SELF JOIN - الجدول مع نفسه',
        },
        description: {
          en: 'Find employees and their managers (both in same table)',
          ar: 'جد الموظفين ومدرائهم (كلاهما في نفس الجدول)',
        },
        code: `-- Employees table has: EmpID, Name, ManagerID
SELECT 
    e.Name AS Employee,
    m.Name AS Manager
FROM Employees e
LEFT JOIN Employees m ON e.ManagerID = m.EmpID;`,
      },
    ],
    
    commonMistakes: [
      {
        mistake: {
          en: 'Forgetting table aliases with same column names',
          ar: 'نسيان الأسماء المستعارة للجداول مع أسماء أعمدة متشابهة',
        },
        wrong: `SELECT StudentID, Name -- Which StudentID?
FROM Students
JOIN Enrollments ON StudentID = StudentID;`,
        correct: `SELECT s.StudentID, s.Name
FROM Students s
JOIN Enrollments e ON s.StudentID = e.StudentID;`,
        explanation: {
          en: 'When columns have the same name in both tables, use aliases to be specific.',
          ar: 'عندما يكون للأعمدة نفس الاسم في كلا الجدولين، استخدم أسماء مستعارة للتحديد.',
        },
      },
      {
        mistake: {
          en: 'Using wrong JOIN type',
          ar: 'استخدام نوع JOIN خاطئ',
        },
        wrong: `-- Want ALL students but using INNER JOIN
SELECT s.Name, e.CourseID
FROM Students s
INNER JOIN Enrollments e ON s.StudentID = e.StudentID;
-- Missing students with no enrollments!`,
        correct: `-- Use LEFT JOIN to include all students
SELECT s.Name, e.CourseID
FROM Students s
LEFT JOIN Enrollments e ON s.StudentID = e.StudentID;`,
        explanation: {
          en: 'Choose the right JOIN type based on what data you need to see.',
          ar: 'اختر نوع JOIN الصحيح بناءً على البيانات التي تريد رؤيتها.',
        },
      },
    ],
    
    tips: {
      en: [
        '🏷️ Always use table aliases (s, e, c) for cleaner code',
        '🔗 The ON clause usually matches foreign key to primary key',
        '📊 INNER JOIN is most common — use it when you only want matches',
        '🔍 LEFT JOIN + WHERE IS NULL = find missing relationships',
        '⚠️ CROSS JOIN creates N×M rows — be careful with large tables!',
      ],
      ar: [
        '🏷️ دائمًا استخدم أسماء مستعارة للجداول (s, e, c) لكود أنظف',
        '🔗 جملة ON عادة تطابق المفتاح الخارجي مع المفتاح الرئيسي',
        '📊 INNER JOIN الأكثر شيوعًا — استخدمه عندما تريد التطابقات فقط',
        '🔍 LEFT JOIN + WHERE IS NULL = إيجاد العلاقات المفقودة',
        '⚠️ CROSS JOIN ينشئ N×M صفوف — انتبه مع الجداول الكبيرة!',
      ],
    },
    
    practice: [
      {
        id: 'join-p1',
        difficulty: 'easy',
        question: {
          en: 'Write an INNER JOIN between Students (alias s) and Enrollments (alias e) on StudentID',
          ar: 'اكتب INNER JOIN بين Students (اسم مستعار s) و Enrollments (اسم مستعار e) على StudentID',
        },
        hint: {
          en: 'Use INNER JOIN with ON s.StudentID = e.StudentID',
          ar: 'استخدم INNER JOIN مع ON s.StudentID = e.StudentID',
        },
        starterCode: '-- Join Students and Enrollments\nSELECT s.Name, e.CourseID\nFROM Students s\n',
        solution: `SELECT s.Name, e.CourseID
FROM Students s
INNER JOIN Enrollments e ON s.StudentID = e.StudentID;`,
        expectedKeywords: ['SELECT', 'FROM', 'INNER JOIN', 'ON', 'StudentID'],
      },
      {
        id: 'join-p2',
        difficulty: 'medium',
        question: {
          en: 'Get ALL students with their course names (include students with no courses)',
          ar: 'احصل على كل الطلاب مع أسماء موادهم (اشمل الطلاب بدون مواد)',
        },
        hint: {
          en: 'Use LEFT JOIN to include all students',
          ar: 'استخدم LEFT JOIN لتشمل كل الطلاب',
        },
        starterCode: '-- All students with their courses\n',
        solution: `SELECT s.Name, c.CourseName
FROM Students s
LEFT JOIN Enrollments e ON s.StudentID = e.StudentID
LEFT JOIN Courses c ON e.CourseID = c.CourseID;`,
        expectedKeywords: ['SELECT', 'FROM', 'LEFT JOIN', 'ON'],
      },
      {
        id: 'join-p3',
        difficulty: 'hard',
        question: {
          en: 'Find students who are NOT enrolled in any course',
          ar: 'جد الطلاب الذين ليسوا مسجلين في أي مادة',
        },
        hint: {
          en: 'Use LEFT JOIN and check for NULL in the right table',
          ar: 'استخدم LEFT JOIN وتحقق من NULL في الجدول الأيمن',
        },
        starterCode: '-- Students with no enrollments\n',
        solution: `SELECT s.Name
FROM Students s
LEFT JOIN Enrollments e ON s.StudentID = e.StudentID
WHERE e.StudentID IS NULL;`,
        expectedKeywords: ['SELECT', 'FROM', 'LEFT JOIN', 'ON', 'WHERE', 'IS NULL'],
      },
    ],
    
    quiz: [
      {
        id: 'join-q1',
        question: {
          en: 'Which JOIN returns only matching rows from both tables?',
          ar: 'أي JOIN يُرجع الصفوف المتطابقة فقط من كلا الجدولين؟',
        },
        options: {
          en: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL OUTER JOIN'],
          ar: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL OUTER JOIN'],
        },
        correctIndex: 2,
        explanation: {
          en: 'INNER JOIN returns only rows that have matching values in both tables.',
          ar: 'INNER JOIN يُرجع فقط الصفوف التي لها قيم متطابقة في كلا الجدولين.',
        },
      },
      {
        id: 'join-q2',
        question: {
          en: 'How do you find records in Table A that have NO match in Table B?',
          ar: 'كيف تجد السجلات في الجدول A التي ليس لها تطابق في الجدول B؟',
        },
        options: {
          en: [
            'INNER JOIN + WHERE IS NULL',
            'LEFT JOIN + WHERE IS NULL',
            'RIGHT JOIN + WHERE IS NOT NULL',
            'CROSS JOIN',
          ],
          ar: [
            'INNER JOIN + WHERE IS NULL',
            'LEFT JOIN + WHERE IS NULL',
            'RIGHT JOIN + WHERE IS NOT NULL',
            'CROSS JOIN',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'LEFT JOIN keeps all rows from the left table. WHERE IS NULL on the right table\'s column finds unmatched rows.',
          ar: 'LEFT JOIN يحتفظ بكل صفوف الجدول الأيسر. WHERE IS NULL على عمود الجدول الأيمن يجد الصفوف غير المتطابقة.',
        },
      },
    ],
    
    summary: {
      en: [
        '🔗 **JOINs** combine data from multiple related tables',
        '🎯 **INNER JOIN**: Only matching rows from both tables',
        '⬅️ **LEFT JOIN**: All left table rows + matching right rows',
        '➡️ **RIGHT JOIN**: All right table rows + matching left rows',
        '🌐 **FULL OUTER JOIN**: All rows from both tables',
        '🔄 **SELF JOIN**: A table joined with itself',
        '🔑 The **ON** clause specifies how to match rows',
        '📋 Always use **table aliases** for clarity',
      ],
      ar: [
        '🔗 **JOINs** تجمع البيانات من جداول متعددة مرتبطة',
        '🎯 **INNER JOIN**: فقط الصفوف المتطابقة من كلا الجدولين',
        '⬅️ **LEFT JOIN**: كل صفوف الجدول الأيسر + صفوف اليمين المتطابقة',
        '➡️ **RIGHT JOIN**: كل صفوف الجدول الأيمن + صفوف اليسار المتطابقة',
        '🌐 **FULL OUTER JOIN**: كل الصفوف من كلا الجدولين',
        '🔄 **SELF JOIN**: جدول مربوط مع نفسه',
        '🔑 جملة **ON** تحدد كيفية مطابقة الصفوف',
        '📋 دائمًا استخدم **أسماء مستعارة للجداول** للوضوح',
      ],
    },
    
    interviewQuestions: [
      {
        question: {
          en: 'What is the difference between INNER JOIN and LEFT JOIN?',
          ar: 'ما الفرق بين INNER JOIN و LEFT JOIN؟',
        },
        answer: {
          en: 'INNER JOIN returns only rows with matches in BOTH tables. LEFT JOIN returns ALL rows from the left table, plus matching rows from the right (with NULL for non-matches). Use INNER JOIN when you only want matched data; use LEFT JOIN when you want all records from one side.',
          ar: 'INNER JOIN يُرجع فقط الصفوف التي لها تطابقات في كلا الجدولين. LEFT JOIN يُرجع كل الصفوف من الجدول الأيسر، بالإضافة للصفوف المتطابقة من اليمين (مع NULL لغير المتطابقة). استخدم INNER JOIN عندما تريد فقط البيانات المتطابقة؛ استخدم LEFT JOIN عندما تريد كل السجلات من جانب واحد.',
        },
      },
      {
        question: {
          en: 'How would you find all customers who have never made an order?',
          ar: 'كيف ستجد كل العملاء الذين لم يقوموا بأي طلب أبدًا؟',
        },
        answer: {
          en: 'Use LEFT JOIN from Customers to Orders, then filter WHERE Orders.OrderID IS NULL. This returns customers with no matching orders.',
          ar: 'استخدم LEFT JOIN من Customers إلى Orders، ثم صفِّ WHERE Orders.OrderID IS NULL. هذا يُرجع العملاء الذين ليس لديهم طلبات متطابقة.',
        },
      },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
// IMPORT ADDITIONAL LESSONS
// ═══════════════════════════════════════════════════════════════

import { orderByLesson, aggregateFunctionsLesson, groupByLesson } from './enhancedLessons2';
import { subqueriesLesson, storedProceduresLesson, indexesLesson } from './enhancedLessons3';

// Add remaining lessons to beginner
beginnerLessons.push(orderByLesson, aggregateFunctionsLesson);

// Add remaining lessons to intermediate
intermediateLessons.push(groupByLesson, subqueriesLesson);

// Add advanced lessons
const advancedLessons: EnhancedLesson[] = [storedProceduresLesson, indexesLesson];

// ═══════════════════════════════════════════════════════════════
// EXPORT
// ═══════════════════════════════════════════════════════════════

export const enhancedLevels: LevelGroup[] = [
  {
    level: 'beginner',
    title: {
      en: 'Level 1 — SQL Foundations',
      ar: 'المستوى 1 — أساسيات SQL',
    },
    description: {
      en: 'Start your SQL journey from absolute zero. Learn the basics of databases and SQL syntax.',
      ar: 'ابدأ رحلتك مع SQL من الصفر المطلق. تعلم أساسيات قواعد البيانات وصيغة SQL.',
    },
    icon: '🌱',
    color: 'from-green-500 to-emerald-600',
    lessons: beginnerLessons,
  },
  {
    level: 'intermediate',
    title: {
      en: 'Level 2 — SQL Power-Ups',
      ar: 'المستوى 2 — قوة SQL',
    },
    description: {
      en: 'Master GROUP BY, JOINs, Subqueries, and take your SQL skills to the next level.',
      ar: 'أتقن GROUP BY و JOINs و Subqueries وارتقِ بمهاراتك في SQL للمستوى التالي.',
    },
    icon: '⚡',
    color: 'from-blue-500 to-cyan-500',
    lessons: intermediateLessons,
  },
  {
    level: 'advanced',
    title: {
      en: 'Level 3 — SQL Mastery',
      ar: 'المستوى 3 — إتقان SQL',
    },
    description: {
      en: 'Stored Procedures, Functions, Triggers, Indexes — become a SQL expert.',
      ar: 'Stored Procedures و Functions و Triggers و Indexes — كن خبير SQL.',
    },
    icon: '🏆',
    color: 'from-purple-500 to-pink-500',
    lessons: advancedLessons,
  },
];

export const totalEnhancedLessons = enhancedLevels.reduce((acc, l) => acc + l.lessons.length, 0);
export const totalEnhancedXP = enhancedLevels.reduce(
  (acc, l) => acc + l.lessons.reduce((a, les) => a + les.xp, 0), 0
);
