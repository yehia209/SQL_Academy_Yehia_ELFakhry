/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Achievements & Progress
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { motion } from 'framer-motion';
import Icon, { type IconName } from './Icon';
import { useLanguage } from '../context/LanguageContext';
import type { UserProgress } from '../store/useStore';
import { totalLessons, totalAvailableXP } from '../lib/xp';

interface AchievementsPageProps {
  progress: UserProgress;
}

const allBadges = [
  { id: 'first_steps', name: 'First Steps', icon: '🏅', description: 'Earn 100 XP', requirement: 100, type: 'xp' },
  { id: 'sql_apprentice', name: 'SQL Apprentice', icon: '⭐', description: 'Earn 500 XP', requirement: 500, type: 'xp' },
  { id: 'sql_warrior', name: 'SQL Warrior', icon: '🏆', description: 'Earn 1000 XP', requirement: 1000, type: 'xp' },
  { id: 'sql_master', name: 'SQL Master', icon: '👑', description: 'Earn 1200 XP', requirement: 1200, type: 'xp' },
  { id: 'five_lessons', name: 'Knowledge Seeker', icon: '📚', description: 'Complete 5 Lessons', requirement: 5, type: 'lessons' },
  { id: 'ten_lessons', name: 'Scholar', icon: '🎓', description: 'Complete 10 Lessons', requirement: 10, type: 'lessons' },
  { id: 'challenger', name: 'Challenger', icon: '⚔️', description: 'Complete 3 Challenges', requirement: 3, type: 'challenges' },
  { id: 'streak_3', name: 'On Fire', icon: '🔥', description: '3 Day Streak', requirement: 3, type: 'streak' },
  { id: 'streak_7', name: 'Unstoppable', icon: '💪', description: '7 Day Streak', requirement: 7, type: 'streak' },
];

export default function AchievementsPage({ progress }: AchievementsPageProps) {
  const { t } = useLanguage();
  const levelProgress = (progress.xp % 200) / 200 * 100;
  const overallProgress = totalLessons > 0 ? (progress.completedLessons.length / totalLessons) * 100 : 0;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">Progress &amp; Achievements</h1>
          <p className="text-gray-400">Track your SQL mastery journey</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        >
          {[
            { label: 'Total XP', value: progress.xp, icon: 'zap' as IconName },
            { label: 'Level', value: progress.level, icon: 'award' as IconName },
            { label: 'Lessons Done', value: progress.completedLessons.length, icon: 'bookOpen' as IconName },
            { label: 'Day Streak', value: progress.streak, icon: 'flame' as IconName },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="glass rounded-2xl p-5 text-center card-hover"
            >
              <span className="icon-tile icon-tile-sm mx-auto">
                <Icon name={stat.icon} size={16} />
              </span>
              <p className="text-3xl font-black mt-2 text-white mono">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Level Progress */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 mb-10"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-bold text-lg">Level Progress</h3>
              <p className="text-gray-500 text-sm">Level {progress.level} → Level {progress.level + 1}</p>
            </div>
            <span className="text-xl font-black text-white mono">
              {progress.xp} / {progress.level * 200} XP
            </span>
          </div>
          <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'var(--accent)' }}
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress}%` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-gray-600 text-xs">Overall: {overallProgress.toFixed(0)}% complete</span>
            <span className="text-gray-600 text-xs">{Math.max(0, totalAvailableXP - progress.xp)} XP remaining</span>
          </div>
        </motion.div>

        <div className="glass rounded-2xl p-6 mb-6 flex items-center gap-4 flex-wrap">
          <span className="icon-tile"><Icon name="award" size={16} /></span>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-lg">{t('cards.fromProgress')}</h3>
            <p className="text-gray-500 text-sm">{t('cards.subtitle')}</p>
          </div>
          <a href="#/cards" className="btn btn-sm btn-primary flex-shrink-0">{t('cards.title')}</a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Badges */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="flex items-center gap-2 text-white font-bold text-lg mb-4"><Icon name="award" size={17} /> Badges</h3>
            <div className="grid grid-cols-3 gap-3">
              {allBadges.map((badge) => {
                const isUnlocked = progress.badges.includes(badge.id);
                return (
                  <motion.div
                    key={badge.id}
                    whileHover={{ scale: 1.05 }}
                    className={`p-3 rounded-xl text-center transition-all ${
                      isUnlocked
                        ? 'glass border-yellow-500/30 bg-yellow-500/5'
                        : 'bg-white/5 opacity-40'
                    }`}
                  >
                    <span className={`icon-tile icon-tile-sm mx-auto mb-1 ${!isUnlocked ? 'opacity-40' : ''}`}>
                      <Icon name={isUnlocked ? 'award' : 'lock'} size={15} />
                    </span>
                    <p className="text-white text-xs font-bold">{badge.name}</p>
                    <p className="text-gray-500 text-[10px]">{badge.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Achievements History */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="flex items-center gap-2 text-white font-bold text-lg mb-4"><Icon name="star" size={17} /> Achievement History</h3>
            {progress.achievements.length > 0 ? (
              <div className="space-y-2">
                {progress.achievements.map((ach, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 rounded-xl bg-white/5 text-sm text-gray-300"
                  >
                    {ach}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-600">
                <span className="icon-tile mx-auto mb-3"><Icon name="target" size={18} /></span>
                <p className="text-sm">Complete lessons and challenges to earn achievements!</p>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  );
}
