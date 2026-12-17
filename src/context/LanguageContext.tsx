/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Language Context
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.lessons': 'Lessons',
    'nav.revision': 'Revision',
    'nav.daily': 'Daily',
    'nav.playground': 'SQL Labs',
    'nav.interview': 'Interview',
    'nav.progress': 'Progress',
    'nav.about': 'About',
    
    // Home Page
    'home.badge': 'Independent SQL learning platform · Built by Yehia Khalaf',
    'home.title1': 'Learn SQL by writing it,',
    'home.title2': 'not by watching it.',
    'daily.kicker': 'Question of the day',
    'daily.title': 'One question a day',
    'daily.correct': 'Correct.',
    'daily.wrong': 'Not this one.',
    'daily.openLesson': 'Open the lesson',
    'daily.note': 'A question taken from the lessons themselves. This is practice: XP comes from completing lessons, not from answering here.',
    'daily.previous': 'Previous day',
    'daily.next': 'Next day',
    'daily.today': 'Today',
    'daily.empty': 'The daily question is not available right now.',
    'daily.shareImage': 'Download question image',
    'daily.copyLink': 'Copy link',
    'revision.dailyCta': 'Question of the day: test yourself on one question',
    'revision.printHint': 'This sheet prints cleanly: use your browser print to keep a copy before the exam.',
    'cards.disclosure': 'A card is a personal learning record. Progress is saved in this browser on this device, so it does not follow you to another device or browser, and a card is not an official certificate.',
    'cards.kicker': 'Achievement cards',
    'cards.title': 'Turn what you finished into a card',
    'cards.subtitle': 'One card for each lesson and each unit you actually completed, with the XP it paid. Download it as an image and keep it or send it yourself.',
    'cards.empty': 'No cards yet. Finish a lesson and its card appears here.',
    'cards.goLessons': 'Go to the lessons',
    'cards.download': 'Download image',
    'cards.fromProgress': 'Achievement cards',
    'revision.kicker': 'Revision',
    'revision.title': 'Revise a whole unit in one page',
    'revision.subtitle': 'Pick a unit and read its key takeaways in order, then open any lesson that needs a second pass. Every line here comes from the lesson it belongs to.',
    'revision.done': 'done',
    'revision.open': 'Open lesson',
    'home.subtitle': '{n} lessons across two tracks and a real SQL engine in the browser: write a query, run it against the tables, and get graded on the rows you return. Free, no account.',
    'home.startLearning': 'Start Learning',
    'home.openLab': 'Open SQL Labs',
    'home.yourProgress': 'Your Progress',
    'home.level': 'Level',
    'home.lessonsCompleted': 'lessons completed',
    
    // Stats
    'stats.totalLessons': 'Total Lessons',
    'stats.totalXP': 'Total XP Available',
    'stats.interviewQ': 'Interview Questions',
    'stats.skillLevels': 'Skill Levels',
    
    // Features
    'features.title': 'Everything You Need to Master SQL',
    'features.subtitle': 'A complete learning ecosystem with interactive lessons, hands-on practice, and interview preparation.',
    'features.lessons.title': 'Interactive Lessons',
    'features.lessons.desc': 'missions across 3 SQL levels, plus a Database Fundamentals track built from your course slides.',
    'features.playground.title': 'SQL Labs',
    'features.playground.desc': 'Interactive challenges to practice SQL with visual table transformations and smart feedback.',
    'features.interview.title': 'Interview Prep',
    'features.interview.desc': 'real interview questions with expert answers, examples, and tips.',
    'features.gamification.title': 'Gamification',
    'features.gamification.desc': 'Earn XP, unlock badges, maintain streaks, and track your progress to mastery.',
    
    // Roadmap
    'roadmap.title': 'Your Learning Path',
    'roadmap.subtitle': 'Three SQL levels that build on each other, from your first SELECT to subqueries',
    
    // CTA
    'cta.title': 'Start with lesson one',
    'cta.subtitle': 'No setup, no account, no SQL Server install. Open a lesson, write the query, and see the result.',
    'cta.button': 'Open the lessons',
    
    // Lessons
    'lessons.title': 'Learning Paths',
    'lessons.subtitle': 'Pick a track, then a level. Every lesson is explained first, then practiced.',
    'lessons.completed': 'Completed',
    'lessons.new': 'New',
    'lessons.locked': 'Locked',
    'lessons.xp': 'XP',
    
    // Lesson View
    'lesson.back': 'Back to lessons',
    'lesson.completed': 'Completed',
    'lesson.tabs.learn': 'Learn',
    'lesson.tabs.visual': 'Visual',
    'lesson.tabs.examples': 'Examples',
    'lesson.tabs.practice': 'Practice',
    'lesson.tabs.quiz': 'Quiz',
    'lesson.tabs.challenge': 'Challenge',
    'lesson.tabs.summary': 'Summary',
    
    // Sections
    'section.introduction': 'Introduction',
    'section.concept': 'The Concept',
    'section.whyNeed': 'Why Do We Need This?',
    'section.realWorld': 'Real World Example',
    'section.syntax': 'Syntax',
    'section.breakdown': 'Query Breakdown',
    'section.commonMistakes': 'Common Mistakes',
    'section.tips': 'Pro Tips',
    'section.keyTakeaways': 'Key Takeaways',
    'section.nextSteps': 'Next Steps',
    
    // Practice
    'practice.easy': 'Easy',
    'practice.medium': 'Medium',
    'practice.hard': 'Hard',
    'practice.checkAnswer': 'Check Answer',
    'practice.showHint': 'Show Hint',
    'practice.showSolution': 'Show Solution',
    'practice.correct': 'Correct! Great job!',
    'practice.tryAgain': 'Not quite. Try again!',
    
    // Playground
    'playground.title': 'SQL Lab',
    'playground.subtitle': 'Write, execute, and learn from your SQL queries with intelligent feedback',
    'playground.templates': 'Quick Templates:',
    'playground.run': '▶ Run Query',
    'playground.clear': 'Clear',
    'playground.results': 'Results',
    'playground.success': 'Success',
    'playground.error': 'Error',
    'playground.explanation': 'Explanation',
    'playground.suggestion': 'Suggestion',
    'playground.history': 'Query History',
    'playground.tips': 'SQL Playground Tips',
    
    // Interview
    'interview.title': 'Top SQL Interview Questions',
    'interview.subtitle': 'Master the most frequently asked SQL interview questions with expert answers, code examples, and pro tips.',
    'interview.all': 'All Questions',
    'interview.beginner': 'Beginner',
    'interview.intermediate': 'Intermediate',
    'interview.advanced': 'Advanced',
    'interview.quickAnswer': 'Quick Answer',
    'interview.explanation': 'Detailed Explanation',
    'interview.code': 'Code Example',
    'interview.tips': 'Interview Tips',
    'interview.proTips': 'Interview Pro Tips',
    
    // Progress
    'progress.title': 'Progress & Achievements',
    'progress.subtitle': 'Track your SQL mastery journey',
    'progress.totalXP': 'Total XP',
    'progress.level': 'Level',
    'progress.lessonsDone': 'Lessons Done',
    'progress.streak': 'Day Streak',
    'progress.levelProgress': 'Level Progress',
    'progress.badges': 'Badges',
    'progress.dailyChallenges': 'Daily Challenges',
    'progress.achievementHistory': 'Achievement History',
    'progress.leaderboard': 'Leaderboard',
    
    // About
    'about.connect': 'Connect with Me',
    'about.skills': 'Skills & Expertise',
    'about.achievements': 'Achievements',
    'about.quickContact': 'Quick Contact',
    'about.downloadCV': 'Download CV',
    'about.copyNumber': 'Copy Number',
    
    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.contact': 'Contact',
    'footer.rights': '© 2026 Yehia Khalaf — All Rights Reserved.',
    'footer.designed': 'Designed & Developed by',
    
    // Common
    'common.loading': 'Loading...',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.continue': 'Continue',
    'common.finish': 'Finish',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.lessons': 'الدروس',
    'nav.revision': 'مراجعة',
    'nav.daily': 'سؤال اليوم',
    'nav.playground': 'معامل SQL',
    'nav.interview': 'المقابلات',
    'nav.progress': 'التقدم',
    'nav.about': 'عن المنصة',
    
    // Home Page
    'home.badge': 'منصة تعلم مستقلة · من تطوير يحيى خلف',
    'home.title1': 'اتعلم SQL وانت بتكتبه،',
    'home.title2': 'مش وانت بتتفرج عليه.',
    'daily.kicker': 'سؤال اليوم',
    'daily.title': 'سؤال كل يوم',
    'daily.correct': 'إجابة صحيحة.',
    'daily.wrong': 'مش الإجابة دي.',
    'daily.openLesson': 'افتح الدرس',
    'daily.note': 'سؤال من الدروس نفسها. ده تدريب: النقاط بتيجي من إكمال الدروس مش من الإجابة هنا.',
    'daily.previous': 'اليوم اللي فات',
    'daily.next': 'اليوم اللي بعده',
    'daily.today': 'النهارده',
    'daily.empty': 'سؤال اليوم مش متاح دلوقتي.',
    'daily.shareImage': 'نزّل صورة السؤال',
    'daily.copyLink': 'انسخ اللينك',
    'revision.dailyCta': 'سؤال اليوم: جرّب نفسك في سؤال واحد',
    'revision.printHint': 'الصفحة دي تطلع مطبوعة كويسة: اطبعها من المتصفح قبل الامتحان.',
    'cards.disclosure': 'الكارت سجل تعلم شخصي. التقدم محفوظ في المتصفح ده على الجهاز ده، فمش بيتنقل لجهاز أو متصفح تاني، والكارت مش شهادة رسمية.',
    'cards.kicker': 'كروت الإنجاز',
    'cards.title': 'حوّل اللي خلصته لكارت',
    'cards.subtitle': 'كارت لكل درس وكل وحدة خلصتها فعلًا، بالنقاط اللي خدتها. نزّله صورة واحتفظ بيه أو ابعته بنفسك.',
    'cards.empty': 'مفيش كروت لسه. خلّص درس وهتلاقي كارت بيظهر هنا.',
    'cards.goLessons': 'روح للدروس',
    'cards.download': 'نزّل الصورة',
    'cards.fromProgress': 'كروت الإنجاز',
    'revision.kicker': 'مراجعة',
    'revision.title': 'راجع وحدة كاملة في صفحة واحدة',
    'revision.subtitle': 'اختر وحدة واقرأ أهم النقاط بالترتيب، وافتح أي درس محتاج تراجعه تاني. كل سطر هنا جاي من الدرس بتاعه.',
    'revision.done': 'مكتمل',
    'revision.open': 'افتح الدرس',
    'home.subtitle': '{n} درس في مسارين، ومحرك SQL حقيقي جوه المتصفح: اكتب الاستعلام، شغّله على الجداول، واتقيّم على النتيجة اللي رجعتها. مجانًا ومن غير تسجيل.',
    'home.startLearning': 'ابدأ التعلم',
    'home.openLab': 'افتح المعمل',
    'home.yourProgress': 'تقدمك',
    'home.level': 'المستوى',
    'home.lessonsCompleted': 'درس مكتمل',
    
    // Stats
    'stats.totalLessons': 'إجمالي الدروس',
    'stats.totalXP': 'إجمالي النقاط',
    'stats.interviewQ': 'أسئلة المقابلات',
    'stats.skillLevels': 'مستويات المهارة',
    
    // Features
    'features.title': 'كل ما تحتاجه لإتقان SQL',
    'features.subtitle': 'نظام تعليمي متكامل مع دروس تفاعلية وتدريب عملي والتحضير للمقابلات.',
    'features.lessons.title': 'دروس تفاعلية',
    'features.lessons.desc': 'مهمة عبر 3 مستويات في SQL، مع مسار «أساسيات قواعد البيانات» من سلايدات المادة.',
    'features.playground.title': 'معامل SQL',
    'features.playground.desc': 'تحديات تفاعلية لتدريب SQL مع تحويلات مرئية للجداول وردود فعل ذكية.',
    'features.interview.title': 'التحضير للمقابلات',
    'features.interview.desc': 'أسئلة مقابلات حقيقية مع إجابات خبراء وأمثلة ونصائح.',
    'features.gamification.title': 'نظام الألعاب',
    'features.gamification.desc': 'اكسب نقاط واحصل على شارات وحافظ على سلسلة التعلم.',
    
    // Roadmap
    'roadmap.title': 'مسارك التعليمي',
    'roadmap.subtitle': 'ثلاثة مستويات مبنية على بعض، من أول SELECT لحد الـsubqueries',
    
    // CTA
    'cta.title': 'ابدأ من الدرس الأول',
    'cta.subtitle': 'من غير تسجيل ولا تثبيت SQL Server. افتح الدرس، اكتب الاستعلام، وشوف النتيجة.',
    'cta.button': 'افتح الدروس',
    
    // Lessons
    'lessons.title': 'مسارات التعلم',
    'lessons.subtitle': 'اختر المسار ثم المستوى. كل درس شرحه الأول وبعده تدريب.',
    'lessons.completed': 'مكتمل',
    'lessons.new': 'جديد',
    'lessons.locked': 'مغلق',
    'lessons.xp': 'نقطة',
    
    // Lesson View
    'lesson.back': 'العودة للدروس',
    'lesson.completed': 'مكتمل',
    'lesson.tabs.learn': 'تعلم',
    'lesson.tabs.visual': 'توضيح',
    'lesson.tabs.examples': 'أمثلة',
    'lesson.tabs.practice': 'تدريب',
    'lesson.tabs.quiz': 'اختبار',
    'lesson.tabs.challenge': 'تحدي',
    'lesson.tabs.summary': 'ملخص',
    
    // Sections
    'section.introduction': 'مقدمة',
    'section.concept': 'الفكرة',
    'section.whyNeed': 'لماذا نحتاج هذا؟',
    'section.realWorld': 'مثال من الواقع',
    'section.syntax': 'الصيغة',
    'section.breakdown': 'تحليل الاستعلام',
    'section.commonMistakes': 'الأخطاء الشائعة',
    'section.tips': 'نصائح احترافية',
    'section.keyTakeaways': 'النقاط الرئيسية',
    'section.nextSteps': 'الخطوات التالية',
    
    // Practice
    'practice.easy': 'سهل',
    'practice.medium': 'متوسط',
    'practice.hard': 'صعب',
    'practice.checkAnswer': 'تحقق من الإجابة',
    'practice.showHint': 'إظهار التلميح',
    'practice.showSolution': 'إظهار الحل',
    'practice.correct': 'صحيح! أحسنت!',
    'practice.tryAgain': 'ليس تمامًا. حاول مرة أخرى!',
    
    // Playground
    'playground.title': 'معمل SQL',
    'playground.subtitle': 'اكتب ونفذ وتعلم من استعلاماتك مع ردود فعل ذكية',
    'playground.templates': 'قوالب سريعة:',
    'playground.run': '▶ تشغيل',
    'playground.clear': 'مسح',
    'playground.results': 'النتائج',
    'playground.success': 'نجح',
    'playground.error': 'خطأ',
    'playground.explanation': 'الشرح',
    'playground.suggestion': 'اقتراح',
    'playground.history': 'سجل الاستعلامات',
    'playground.tips': 'نصائح المعمل',
    
    // Interview
    'interview.title': 'أهم أسئلة المقابلات',
    'interview.subtitle': 'أتقن أكثر أسئلة SQL تكرارًا في المقابلات مع إجابات الخبراء وأمثلة الكود والنصائح.',
    'interview.all': 'كل الأسئلة',
    'interview.beginner': 'مبتدئ',
    'interview.intermediate': 'متوسط',
    'interview.advanced': 'متقدم',
    'interview.quickAnswer': 'إجابة سريعة',
    'interview.explanation': 'شرح تفصيلي',
    'interview.code': 'مثال برمجي',
    'interview.tips': 'نصائح المقابلة',
    'interview.proTips': 'نصائح احترافية للمقابلات',
    
    // Progress
    'progress.title': 'التقدم والإنجازات',
    'progress.subtitle': 'تتبع رحلتك في إتقان SQL',
    'progress.totalXP': 'إجمالي النقاط',
    'progress.level': 'المستوى',
    'progress.lessonsDone': 'الدروس المكتملة',
    'progress.streak': 'أيام متتالية',
    'progress.levelProgress': 'تقدم المستوى',
    'progress.badges': 'الشارات',
    'progress.dailyChallenges': 'التحديات اليومية',
    'progress.achievementHistory': 'سجل الإنجازات',
    'progress.leaderboard': 'قائمة المتصدرين',
    
    // About
    'about.connect': 'تواصل معي',
    'about.skills': 'المهارات والخبرات',
    'about.achievements': 'الإنجازات',
    'about.quickContact': 'تواصل سريع',
    'about.downloadCV': 'تحميل السيرة الذاتية',
    'about.copyNumber': 'نسخ الرقم',
    
    // Footer
    'footer.quickLinks': 'روابط سريعة',
    'footer.contact': 'تواصل',
    'footer.rights': '© 2026 يحيي خلف — جميع الحقوق محفوظة.',
    'footer.designed': 'تصميم وتطوير',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    'common.continue': 'استمر',
    'common.finish': 'إنهاء',
  },
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('yk_sql_lang');
    return (saved as Language) || 'en';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('yk_sql_lang', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string): string => {
    return translations[lang][key] || key;
  };

  const isRTL = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
