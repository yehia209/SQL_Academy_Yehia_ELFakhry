/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Footer
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { motion } from 'framer-motion';
import Icon, { type IconName } from './Icon';
import { totalEnhancedLessons } from '../data/enhancedLessons';
import { totalDbLessons } from '../data/databaseFundamentals';
import { totalDbDesignLessons } from '../data/databaseDesign';
import { totalDbDesign2Lessons } from '../data/databaseDesign2';
import { totalDbDesign3Lessons } from '../data/databaseDesign3';
import { totalDbDesign4Lessons } from '../data/databaseDesign4';

const totalLessonCount =
  totalEnhancedLessons + totalDbLessons + totalDbDesignLessons +
  totalDbDesign2Lessons + totalDbDesign3Lessons + totalDbDesign4Lessons;

const socialLinks = [
  {
    name: 'LinkedIn', icon: 'external',
    url: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2',
        color: 'hover:text-blue-400',
  },
  {
    name: 'Tableau', icon: 'chart',
    url: 'https://share.google/1xIgSgVUR512y8cIu',
        color: 'hover:text-orange-400',
  },
  {
    name: 'Facebook', icon: 'globe',
    url: 'https://www.facebook.com/share/1ChXyLywSz/',
        color: 'hover:text-blue-500',
  },
  {
    name: 'WhatsApp', icon: 'send',
    url: 'https://wa.me/201028056862',
        color: 'hover:text-green-400',
  },
  {
    name: 'TikTok', icon: 'star',
    url: 'https://www.tiktok.com/@yehiakhalaf5',
        color: 'hover:text-pink-400',
  },
];

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative mt-20" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="icon-tile icon-tile-sm"><Icon name="cap" size={16} /></span>
              <span className="text-[15px] font-semibold tracking-tight">
                Yehia Khalaf SQL Academy
              </span>
            </div>
            <p className="muted text-sm mb-4 max-w-md">
              Two tracks, {totalLessonCount} lessons, and a real SQL engine in the browser. Write the query,
              run it against the tables, and get graded on the rows you return.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
                  title={link.name}
                >
                  <Icon name={(link as { icon: IconName }).icon} size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[13px] font-semibold mb-3 eyebrow">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Lessons', page: 'lessons' },
                { label: 'SQL Labs', page: 'playground' },
                { label: 'Interview Prep', page: 'interview' },
                { label: 'Progress', page: 'achievements' },
              ].map((item) => (
                <li key={item.page}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="muted hover:text-white text-sm transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[13px] font-semibold mb-3 eyebrow">Contact</h3>
            <ul className="space-y-2 text-sm muted">
              <li>Yehia Khalaf</li>
              <li>CS & AI Student</li>
              <li>Beni Suef University</li>
              <li>
                <a
                  href="https://wa.me/201028056862"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors" style={{ color: 'var(--accent)' }}
                >
                  WhatsApp contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="faint text-sm text-center">
            © 2026 Yehia Khalaf — All Rights Reserved.
          </p>
          <p className="faint text-xs text-center">
            Designed & Developed by{' '}
            <span className="font-medium">Yehia Khalaf</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
