/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Footer
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { motion } from 'framer-motion';
import Icon, { type IconName } from './Icon';

const socialLinks = [
  {
    name: 'LinkedIn', icon: 'external',
    url: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2',
        color: 'hover:text-blue-400',
  },
  {
    name: 'Tableau',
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
              An interactive learning platform to master SQL Server from zero to hero.
              Built with passion by Yehia Khalaf.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-xl glass flex items-center justify-center text-lg transition-colors ${link.color} cursor-pointer`}
                  title={link.name}
                >
                  <Icon name={(link as { icon: IconName }).icon} size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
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
                    className="text-gray-400 hover:text-cyan-400 text-sm transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Yehia Khalaf</li>
              <li>CS & AI Student</li>
              <li>Beni Suef University</li>
              <li>
                <a
                  href="https://wa.me/201028056862"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 transition-colors"
                >
                  WhatsApp Contact →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center">
            © 2026 Yehia Khalaf — All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs text-center">
            Designed & Developed by{' '}
            <span className="text-purple-400 font-medium">Yehia Khalaf</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
