/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — About Page
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { motion } from 'framer-motion';

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2',
    icon: '💼',
    color: 'from-blue-500 to-blue-700',
    description: 'Professional Network',
  },
  {
    name: 'Tableau Public',
    url: 'https://share.google/1xIgSgVUR512y8cIu',
    icon: '📊',
    color: 'from-orange-500 to-red-600',
    description: 'Data Visualizations',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/share/1ChXyLywSz/',
    icon: '📘',
    color: 'from-blue-600 to-indigo-700',
    description: 'Social Profile',
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/201028056862',
    icon: '💬',
    color: 'from-green-500 to-emerald-600',
    description: 'Direct Contact',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@yehiakhalaf5',
    icon: '🎵',
    color: 'from-pink-500 to-rose-600',
    description: 'Short Videos',
  },
];

const skills = [
  { name: 'SQL Server', level: 95, color: 'from-cyan-500 to-blue-500' },
  { name: 'Database Design', level: 90, color: 'from-purple-500 to-pink-500' },
  { name: 'Data Analysis', level: 88, color: 'from-orange-500 to-red-500' },
  { name: 'Python', level: 85, color: 'from-green-500 to-emerald-500' },
  { name: 'Tableau', level: 82, color: 'from-blue-500 to-indigo-500' },
  { name: 'Web Development', level: 80, color: 'from-yellow-500 to-orange-500' },
];

const achievements = [
  { icon: '🎓', title: 'CS & AI Student', desc: 'Beni Suef University' },
  { icon: '💻', title: 'Full Stack Developer', desc: 'Building real-world applications' },
  { icon: '📊', title: 'Data Analyst', desc: 'Tableau & SQL expertise' },
  { icon: '🏆', title: 'SQL Academy Creator', desc: 'Teaching SQL to the community' },
  { icon: '🌟', title: 'Open Source Contributor', desc: 'Sharing knowledge freely' },
  { icon: '🚀', title: 'Tech Enthusiast', desc: 'Always learning new technologies' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Hero Profile Card */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass rounded-3xl p-8 sm:p-12 mb-10 relative overflow-hidden"
        >
          {/* Background effects */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="relative"
            >
              <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-3xl bg-dark-900 flex items-center justify-center">
                  <span className="text-7xl">👨‍💻</span>
                </div>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center text-white text-lg shadow-lg shadow-green-500/30"
              >
                ✓
              </motion.div>
            </motion.div>

            {/* Info */}
            <div className="text-center md:text-left flex-1">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h1 className="text-4xl sm:text-5xl font-black mb-2">
                  <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    Yehia Khalaf
                  </span>
                </h1>
                <p className="text-xl text-gray-300 mb-1">بشمهندس يحيي خلف</p>
                <p className="text-cyan-400 font-medium mb-4">
                  Computer Science & AI Student
                </p>
                <div className="flex items-center gap-2 justify-center md:justify-start mb-4 flex-wrap">
                  <span className="px-3 py-1 rounded-full glass text-xs text-gray-300">
                    🏛️ Faculty of CS & AI
                  </span>
                  <span className="px-3 py-1 rounded-full glass text-xs text-gray-300">
                    🎓 Beni Suef University
                  </span>
                </div>
                <p className="text-gray-400 text-sm max-w-lg">
                  Passionate computer science student specializing in databases, data analysis,
                  and full-stack development. Creator of the YK SQL Academy —
                  making SQL learning fun and accessible for everyone.
                </p>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start"
              >
                <a
                  href="https://wa.me/201028056862"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-green-500/20 transition-shadow"
                >
                  💬 WhatsApp
                </a>
                <a
                  href="https://www.linkedin.com/in/yehia-khalaf-5b98443a2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-blue-500/20 transition-shadow"
                >
                  💼 LinkedIn
                </a>
                <button
                  className="px-6 py-2.5 rounded-xl glass text-white font-bold text-sm flex items-center gap-2 cursor-pointer hover:bg-white/10 transition-colors"
                  onClick={() => alert('CV download coming soon!')}
                >
                  📄 Download CV
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 sm:p-8 mb-10"
        >
          <h2 className="text-2xl font-black text-white mb-6">⚡ Skills & Expertise</h2>
          <div className="space-y-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white font-medium text-sm">{skill.name}</span>
                  <span className="text-gray-400 text-sm">{skill.level}%</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 sm:p-8 mb-10"
        >
          <h2 className="text-2xl font-black text-white mb-6">🏆 Achievements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((ach, i) => (
              <motion.div
                key={ach.title}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
              >
                <span className="text-3xl block mb-2">{ach.icon}</span>
                <h3 className="text-white font-bold text-sm">{ach.title}</h3>
                <p className="text-gray-500 text-xs">{ach.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Social Links / Contact */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 sm:p-8 mb-10"
        >
          <h2 className="text-2xl font-black text-white mb-6">🌐 Connect with Me</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                className={`p-5 rounded-2xl bg-gradient-to-br ${link.color} bg-opacity-10 card-hover flex items-center gap-4 group`}
                style={{ background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))` }}
              >
                <span className="text-4xl group-hover:scale-110 transition-transform">{link.icon}</span>
                <div>
                  <h3 className="text-white font-bold">{link.name}</h3>
                  <p className="text-gray-400 text-sm">{link.description}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 sm:p-8 mb-10 text-center"
        >
          <h2 className="text-2xl font-black text-white mb-3">📱 Quick Contact</h2>
          <p className="text-gray-400 mb-6">Have questions or want to collaborate? Reach out directly!</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.a
              href="https://wa.me/201028056862"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg shadow-lg shadow-green-500/25 flex items-center gap-2"
            >
              💬 Chat on WhatsApp
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                navigator.clipboard.writeText('+201028056862');
                alert('Phone number copied!');
              }}
              className="px-8 py-3 rounded-2xl glass text-white font-bold cursor-pointer hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              📋 Copy Number
            </motion.button>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center py-8 border-t border-white/10"
        >
          <p className="text-gray-500 text-sm mb-1">© 2026 Yehia Khalaf — All Rights Reserved.</p>
          <p className="text-gray-600 text-xs">
            Designed & Developed by <span className="text-purple-400">Yehia Khalaf</span>
          </p>
          <p className="text-gray-700 text-xs mt-1">
            Faculty of Computer Science and Artificial Intelligence — Beni Suef University
          </p>
        </motion.div>
      </div>
    </div>
  );
}
