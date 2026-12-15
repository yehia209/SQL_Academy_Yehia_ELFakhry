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
    'nav.playground': 'SQL Labs',
    'nav.interview': 'Interview',
    'nav.progress': 'Progress',
    'nav.about': 'About',
    
    // Home Page
    'home.badge': 'Powered by',
    'home.title1': 'Master SQL Server',
    'home.title2': 'From Zero to Hero',
    'home.subtitle': 'An interactive, gamified learning platform designed to make SQL Server learning fun, engaging, and effective. Built for students, job seekers, and SQL enthusiasts.',
    'home.startLearning': '🚀 Start Learning',
    'home.openLab': '🧪 Open SQL Labs',
    'home.yourProgress': '📊 Your Progress',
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
    'roadmap.title': 'Your Learning Path 🗺️',
    'roadmap.subtitle': 'Progress through three levels of SQL mastery',
    
    // CTA
    'cta.title': 'Ready to Start Your SQL Journey?',
    'cta.subtitle': 'Join the academy and master SQL Server step by step with interactive lessons and real-world challenges.',
    'cta.button': 'Begin Now →',
    
    // Lessons
    'lessons.title': '📚 Mission Control',
    'lessons.subtitle': 'Choose your mission and level up your SQL skills',
    'lessons.completed': 'Completed',
    'lessons.new': 'New',
    'lessons.locked': 'Locked',
    'lessons.xp': 'XP',
    
    // Lesson View
    'lesson.back': '← Back to Missions',
    'lesson.completed': '✓ Completed',
    'lesson.tabs.learn': '📖 Learn',
    'lesson.tabs.visual': '🎨 Visual',
    'lesson.tabs.examples': '💻 Examples',
    'lesson.tabs.practice': '✏️ Practice',
    'lesson.tabs.quiz': '❓ Quiz',
    'lesson.tabs.challenge': '⚔️ Challenge',
    'lesson.tabs.summary': '📋 Summary',
    
    // Sections
    'section.introduction': '🎯 Introduction',
    'section.concept': '💡 The Concept',
    'section.whyNeed': '🤔 Why Do We Need This?',
    'section.realWorld': '🌍 Real World Example',
    'section.syntax': '📝 Syntax',
    'section.breakdown': '🔍 Query Breakdown',
    'section.commonMistakes': '⚠️ Common Mistakes',
    'section.tips': '💡 Pro Tips',
    'section.keyTakeaways': '🎯 Key Takeaways',
    'section.nextSteps': '➡️ Next Steps',
    
    // Practice
    'practice.easy': 'Easy',
    'practice.medium': 'Medium',
    'practice.hard': 'Hard',
    'practice.checkAnswer': 'Check Answer',
    'practice.showHint': 'Show Hint',
    'practice.showSolution': 'Show Solution',
    'practice.correct': '🎉 Correct! Great job!',
    'practice.tryAgain': '❌ Not quite. Try again!',
    
    // Playground
    'playground.title': '💻 SQL Lab',
    'playground.subtitle': 'Write, execute, and learn from your SQL queries with intelligent feedback',
    'playground.templates': 'Quick Templates:',
    'playground.run': '▶ Run Query',
    'playground.clear': 'Clear',
    'playground.results': 'Results',
    'playground.success': '✓ Success',
    'playground.error': '✗ Error',
    'playground.explanation': '🧠 Explanation',
    'playground.suggestion': '💡 Suggestion',
    'playground.history': '🕐 Query History',
    'playground.tips': '💡 SQL Playground Tips',
    
    // Interview
    'interview.title': '🎯 Top SQL Interview Questions',
    'interview.subtitle': 'Master the most frequently asked SQL interview questions with expert answers, code examples, and pro tips.',
    'interview.all': 'All Questions',
    'interview.beginner': 'Beginner',
    'interview.intermediate': 'Intermediate',
    'interview.advanced': 'Advanced',
    'interview.quickAnswer': '✅ Quick Answer',
    'interview.explanation': '📖 Detailed Explanation',
    'interview.code': '💻 Code Example',
    'interview.tips': '💡 Interview Tips',
    'interview.proTips': 'Interview Pro Tips',
    
    // Progress
    'progress.title': '🏆 Progress & Achievements',
    'progress.subtitle': 'Track your SQL mastery journey',
    'progress.totalXP': 'Total XP',
    'progress.level': 'Level',
    'progress.lessonsDone': 'Lessons Done',
    'progress.streak': 'Day Streak',
    'progress.levelProgress': 'Level Progress',
    'progress.badges': '🏅 Badges',
    'progress.dailyChallenges': '⚔️ Daily Challenges',
    'progress.achievementHistory': '🎖️ Achievement History',
    'progress.leaderboard': '🏅 Leaderboard',
    
    // About
    'about.connect': '🌐 Connect with Me',
    'about.skills': '⚡ Skills & Expertise',
    'about.achievements': '🏆 Achievements',
    'about.quickContact': '📱 Quick Contact',
    'about.downloadCV': '📄 Download CV',
    'about.copyNumber': '📋 Copy Number',
    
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
    'nav.playground': 'معامل SQL',
    'nav.interview': 'المقابلات',
    'nav.progress': 'التقدم',
    'nav.about': 'عن المنصة',
    
    // Home Page
    'home.badge': 'من تطوير',
    'home.title1': 'أتقن SQL Server',
    'home.title2': 'من الصفر للاحتراف',
    'home.subtitle': 'منصة تعليمية تفاعلية مصممة لجعل تعلم SQL Server ممتعًا وفعالًا. مبنية للطلاب والباحثين عن عمل وعشاق SQL.',
    'home.startLearning': '🚀 ابدأ التعلم',
    'home.openLab': '💻 افتح المعمل',
    'home.yourProgress': '📊 تقدمك',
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
    'roadmap.title': 'مسارك التعليمي 🗺️',
    'roadmap.subtitle': 'تقدم عبر ثلاثة مستويات من إتقان SQL',
    
    // CTA
    'cta.title': 'مستعد لبدء رحلتك مع SQL؟',
    'cta.subtitle': 'انضم للأكاديمية وأتقن SQL Server خطوة بخطوة مع دروس تفاعلية وتحديات واقعية.',
    'cta.button': 'ابدأ الآن ←',
    
    // Lessons
    'lessons.title': '📚 مركز التحكم',
    'lessons.subtitle': 'اختر مهمتك وارفع مستوى مهاراتك',
    'lessons.completed': 'مكتمل',
    'lessons.new': 'جديد',
    'lessons.locked': 'مغلق',
    'lessons.xp': 'نقطة',
    
    // Lesson View
    'lesson.back': '→ العودة للدروس',
    'lesson.completed': '✓ مكتمل',
    'lesson.tabs.learn': '📖 تعلم',
    'lesson.tabs.visual': '🎨 توضيح',
    'lesson.tabs.examples': '💻 أمثلة',
    'lesson.tabs.practice': '✏️ تدريب',
    'lesson.tabs.quiz': '❓ اختبار',
    'lesson.tabs.challenge': '⚔️ تحدي',
    'lesson.tabs.summary': '📋 ملخص',
    
    // Sections
    'section.introduction': '🎯 مقدمة',
    'section.concept': '💡 الفكرة',
    'section.whyNeed': '🤔 لماذا نحتاج هذا؟',
    'section.realWorld': '🌍 مثال من الواقع',
    'section.syntax': '📝 الصيغة',
    'section.breakdown': '🔍 تحليل الاستعلام',
    'section.commonMistakes': '⚠️ الأخطاء الشائعة',
    'section.tips': '💡 نصائح احترافية',
    'section.keyTakeaways': '🎯 النقاط الرئيسية',
    'section.nextSteps': '➡️ الخطوات التالية',
    
    // Practice
    'practice.easy': 'سهل',
    'practice.medium': 'متوسط',
    'practice.hard': 'صعب',
    'practice.checkAnswer': 'تحقق من الإجابة',
    'practice.showHint': 'إظهار التلميح',
    'practice.showSolution': 'إظهار الحل',
    'practice.correct': '🎉 صحيح! أحسنت!',
    'practice.tryAgain': '❌ ليس تمامًا. حاول مرة أخرى!',
    
    // Playground
    'playground.title': '💻 معمل SQL',
    'playground.subtitle': 'اكتب ونفذ وتعلم من استعلاماتك مع ردود فعل ذكية',
    'playground.templates': 'قوالب سريعة:',
    'playground.run': '▶ تشغيل',
    'playground.clear': 'مسح',
    'playground.results': 'النتائج',
    'playground.success': '✓ نجح',
    'playground.error': '✗ خطأ',
    'playground.explanation': '🧠 الشرح',
    'playground.suggestion': '💡 اقتراح',
    'playground.history': '🕐 سجل الاستعلامات',
    'playground.tips': '💡 نصائح المعمل',
    
    // Interview
    'interview.title': '🎯 أهم أسئلة المقابلات',
    'interview.subtitle': 'أتقن أكثر أسئلة SQL تكرارًا في المقابلات مع إجابات الخبراء وأمثلة الكود والنصائح.',
    'interview.all': 'كل الأسئلة',
    'interview.beginner': 'مبتدئ',
    'interview.intermediate': 'متوسط',
    'interview.advanced': 'متقدم',
    'interview.quickAnswer': '✅ إجابة سريعة',
    'interview.explanation': '📖 شرح تفصيلي',
    'interview.code': '💻 مثال برمجي',
    'interview.tips': '💡 نصائح المقابلة',
    'interview.proTips': 'نصائح احترافية للمقابلات',
    
    // Progress
    'progress.title': '🏆 التقدم والإنجازات',
    'progress.subtitle': 'تتبع رحلتك في إتقان SQL',
    'progress.totalXP': 'إجمالي النقاط',
    'progress.level': 'المستوى',
    'progress.lessonsDone': 'الدروس المكتملة',
    'progress.streak': 'أيام متتالية',
    'progress.levelProgress': 'تقدم المستوى',
    'progress.badges': '🏅 الشارات',
    'progress.dailyChallenges': '⚔️ التحديات اليومية',
    'progress.achievementHistory': '🎖️ سجل الإنجازات',
    'progress.leaderboard': '🏅 قائمة المتصدرين',
    
    // About
    'about.connect': '🌐 تواصل معي',
    'about.skills': '⚡ المهارات والخبرات',
    'about.achievements': '🏆 الإنجازات',
    'about.quickContact': '📱 تواصل سريع',
    'about.downloadCV': '📄 تحميل السيرة الذاتية',
    'about.copyNumber': '📋 نسخ الرقم',
    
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
