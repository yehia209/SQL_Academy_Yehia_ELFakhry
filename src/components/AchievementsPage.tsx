/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Achievements & Progress
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { motion } from 'framer-motion';
import type { UserProgress } from '../store/useStore';
import { totalEnhancedLessons, totalEnhancedXP } from '../data/enhancedLessons';

interface AchievementsPageProps {
  progress: UserProgress;
}

const allBadges = [
  { id: 'first_steps', name: 'First Steps', icon: '🏅', description: 'Earn 100 XP', requirement: 100, type: 'xp' },
  { id: 'sql_apprentice', name: 'SQL Apprentice', icon: '⭐', description: 'Earn 500 XP', requirement: 500, type: 'xp' },
  { id: 'sql_warrior', name: 'SQL Warrior', icon: '🏆', description: 'Earn 1000 XP', requirement: 1000, type: 'xp' },
  { id: 'sql_master', name: 'SQL Master', icon: '👑', description: 'Earn 2000 XP', requirement: 2000, type: 'xp' },
  { id: 'five_lessons', name: 'Knowledge Seeker', icon: '📚', description: 'Complete 5 Lessons', requirement: 5, type: 'lessons' },
  { id: 'ten_lessons', name: 'Scholar', icon: '🎓', description: 'Complete 10 Lessons', requirement: 10, type: 'lessons' },
  { id: 'challenger', name: 'Challenger', icon: '⚔️', description: 'Complete 3 Challenges', requirement: 3, type: 'challenges' },
  { id: 'streak_3', name: 'On Fire', icon: '🔥', description: '3 Day Streak', requirement: 3, type: 'streak' },
  { id: 'streak_7', name: 'Unstoppable', icon: '💪', description: '7 Day Streak', requirement: 7, type: 'streak' },
];

const leaderboard = [
  { name: 'Yehia Khalaf', xp: 9999, level: 50, badge: '👑' },
  { name: 'Ahmed Hassan', xp: 2450, level: 13, badge: '🏆' },
  { name: 'Sara Mohamed', xp: 1890, level: 10, badge: '⭐' },
  { name: 'Omar Ali', xp: 1560, level: 8, badge: '⭐' },
  { name: 'Fatma Ibrahim', xp: 1200, level: 7, badge: '🏅' },
  { name: 'Mohamed Khalil', xp: 980, level: 5, badge: '🏅' },
  { name: 'Nour Ahmed', xp: 750, level: 4, badge: '🏅' },
  { name: 'Ali Youssef', xp: 520, level: 3, badge: '🌱' },
];

const dailyChallenges = [
  { title: 'Write a JOIN query', description: 'Create an INNER JOIN between two tables', xp: 50, icon: '🔗' },
  { title: 'Use a Window Function', description: 'Write a query using ROW_NUMBER()', xp: 75, icon: '🪟' },
  { title: 'Create a Stored Procedure', description: 'Build a procedure with parameters', xp: 100, icon: '⚙️' },
];

export default function AchievementsPage({ progress }: AchievementsPageProps) {
  const levelProgress = (progress.xp % 200) / 200 * 100;
  const overallProgress = totalEnhancedLessons > 0 ? (progress.completedLessons.length / totalEnhancedLessons) * 100 : 0;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-3">🏆 Progress & Achievements</h1>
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
            { label: 'Total XP', value: progress.xp, icon: '⚡', color: 'from-yellow-500 to-orange-500' },
            { label: 'Level', value: progress.level, icon: '🎖️', color: 'from-purple-500 to-pink-500' },
            { label: 'Lessons Done', value: progress.completedLessons.length, icon: '📚', color: 'from-cyan-500 to-blue-500' },
            { label: 'Day Streak', value: progress.streak, icon: '🔥', color: 'from-orange-500 to-red-500' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="glass rounded-2xl p-5 text-center card-hover"
            >
              <span className="text-3xl">{stat.icon}</span>
              <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </p>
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
            <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {progress.xp} / {progress.level * 200} XP
            </span>
          </div>
          <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress}%` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-gray-600 text-xs">Overall: {overallProgress.toFixed(0)}% complete</span>
            <span className="text-gray-600 text-xs">{totalEnhancedXP - progress.xp} XP remaining</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Badges */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-white font-bold text-lg mb-4">🏅 Badges</h3>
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
                    <span className={`text-3xl block mb-1 ${!isUnlocked && 'grayscale'}`}>
                      {isUnlocked ? badge.icon : '🔒'}
                    </span>
                    <p className="text-white text-xs font-bold">{badge.name}</p>
                    <p className="text-gray-500 text-[10px]">{badge.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Daily Challenges */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-white font-bold text-lg mb-4">⚔️ Daily Challenges</h3>
            <div className="space-y-3">
              {dailyChallenges.map((challenge, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer flex items-center gap-4"
                >
                  <span className="text-2xl">{challenge.icon}</span>
                  <div className="flex-1">
                    <h4 className="text-white font-bold text-sm">{challenge.title}</h4>
                    <p className="text-gray-500 text-xs">{challenge.description}</p>
                  </div>
                  <span className="text-yellow-400 text-sm font-bold">+{challenge.xp} XP</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements History */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-white font-bold text-lg mb-4">🎖️ Achievement History</h3>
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
                <span className="text-4xl block mb-2">🎯</span>
                <p className="text-sm">Complete lessons and challenges to earn achievements!</p>
              </div>
            )}
          </motion.div>

          {/* Leaderboard */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-white font-bold text-lg mb-4">🏅 Leaderboard</h3>
            <div className="space-y-2">
              {leaderboard.map((user, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                    i === 0 ? 'bg-yellow-500/10 border border-yellow-500/20' :
                    i === 1 ? 'bg-gray-400/10 border border-gray-400/20' :
                    i === 2 ? 'bg-orange-700/10 border border-orange-700/20' :
                    'bg-white/5'
                  }`}
                >
                  <span className="text-lg font-black text-gray-500 w-6">
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`}
                  </span>
                  <span className="text-lg">{user.badge}</span>
                  <div className="flex-1">
                    <span className={`text-sm font-bold ${i === 0 ? 'text-yellow-400' : 'text-white'}`}>
                      {user.name}
                    </span>
                    <span className="text-gray-600 text-xs ml-2">Lv.{user.level}</span>
                  </div>
                  <span className="text-yellow-400 text-sm font-bold">{user.xp.toLocaleString()} XP</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
