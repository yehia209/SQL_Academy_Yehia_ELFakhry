/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Global State
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { useState, useCallback } from 'react';

export interface UserProgress {
  xp: number;
  level: number;
  completedLessons: string[];
  completedChallenges: string[];
  streak: number;
  lastLoginDate: string;
  badges: string[];
  achievements: string[];
}

const INITIAL_PROGRESS: UserProgress = {
  xp: 0,
  level: 1,
  completedLessons: [],
  completedChallenges: [],
  streak: 0,
  lastLoginDate: new Date().toISOString().split('T')[0],
  badges: [],
  achievements: [],
};

function loadProgress(): UserProgress {
  try {
    const saved = localStorage.getItem('yk_sql_progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check streak
      const today = new Date().toISOString().split('T')[0];
      const lastLogin = parsed.lastLoginDate;
      const dayDiff = Math.floor(
        (new Date(today).getTime() - new Date(lastLogin).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (dayDiff > 1) {
        parsed.streak = 0;
      } else if (dayDiff === 1) {
        parsed.streak += 1;
      }
      parsed.lastLoginDate = today;
      return parsed;
    }
  } catch { /* ignore */ }
  return { ...INITIAL_PROGRESS };
}

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  const saveProgress = useCallback((p: UserProgress) => {
    localStorage.setItem('yk_sql_progress', JSON.stringify(p));
  }, []);

  const addXP = useCallback((amount: number) => {
    setProgress(prev => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 200) + 1;
      const newBadges = [...prev.badges];
      const newAchievements = [...prev.achievements];

      // Badge checks
      if (newXP >= 100 && !newBadges.includes('first_steps')) {
        newBadges.push('first_steps');
        newAchievements.push('🏅 First Steps — Earned 100 XP');
      }
      if (newXP >= 500 && !newBadges.includes('sql_apprentice')) {
        newBadges.push('sql_apprentice');
        newAchievements.push('⭐ SQL Apprentice — Earned 500 XP');
      }
      if (newXP >= 1000 && !newBadges.includes('sql_warrior')) {
        newBadges.push('sql_warrior');
        newAchievements.push('🏆 SQL Warrior — Earned 1000 XP');
      }
      if (newXP >= 2000 && !newBadges.includes('sql_master')) {
        newBadges.push('sql_master');
        newAchievements.push('👑 SQL Master — Earned 2000 XP');
      }

      const updated = { ...prev, xp: newXP, level: newLevel, badges: newBadges, achievements: newAchievements };
      saveProgress(updated);
      return updated;
    });
  }, [saveProgress]);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress(prev => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      const newCompleted = [...prev.completedLessons, lessonId];
      const newBadges = [...prev.badges];
      const newAchievements = [...prev.achievements];

      if (newCompleted.length >= 5 && !newBadges.includes('five_lessons')) {
        newBadges.push('five_lessons');
        newAchievements.push('📚 Knowledge Seeker — Completed 5 Lessons');
      }
      if (newCompleted.length >= 10 && !newBadges.includes('ten_lessons')) {
        newBadges.push('ten_lessons');
        newAchievements.push('🎓 Scholar — Completed 10 Lessons');
      }

      const updated = { ...prev, completedLessons: newCompleted, badges: newBadges, achievements: newAchievements };
      saveProgress(updated);
      return updated;
    });
  }, [saveProgress]);

  const completeChallenge = useCallback((challengeId: string) => {
    setProgress(prev => {
      if (prev.completedChallenges.includes(challengeId)) return prev;
      const newCompleted = [...prev.completedChallenges, challengeId];
      const newBadges = [...prev.badges];
      const newAchievements = [...prev.achievements];

      if (newCompleted.length >= 3 && !newBadges.includes('challenger')) {
        newBadges.push('challenger');
        newAchievements.push('⚔️ Challenger — Completed 3 Challenges');
      }

      const updated = { ...prev, completedChallenges: newCompleted, badges: newBadges, achievements: newAchievements };
      saveProgress(updated);
      return updated;
    });
  }, [saveProgress]);

  const incrementStreak = useCallback(() => {
    setProgress(prev => {
      const newStreak = prev.streak + 1;
      const newBadges = [...prev.badges];
      const newAchievements = [...prev.achievements];

      if (newStreak >= 3 && !newBadges.includes('streak_3')) {
        newBadges.push('streak_3');
        newAchievements.push('🔥 On Fire — 3 Day Streak');
      }
      if (newStreak >= 7 && !newBadges.includes('streak_7')) {
        newBadges.push('streak_7');
        newAchievements.push('💪 Unstoppable — 7 Day Streak');
      }

      const updated = { ...prev, streak: newStreak, badges: newBadges, achievements: newAchievements };
      saveProgress(updated);
      return updated;
    });
  }, [saveProgress]);

  return {
    progress,
    addXP,
    completeLesson,
    completeChallenge,
    incrementStreak,
  };
}
