/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Interview Questions
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { interviewQuestions } from '../data/interviewQuestions';

export default function InterviewPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredQuestions = selectedLevel === 'all'
    ? interviewQuestions
    : interviewQuestions.filter(q => q.level === selectedLevel);

  const levelFilters = [
    { id: 'all', label: 'All Questions', icon: '📋', count: interviewQuestions.length },
    { id: 'beginner', label: 'Beginner', icon: '🌱', count: interviewQuestions.filter(q => q.level === 'beginner').length },
    { id: 'intermediate', label: 'Intermediate', icon: '⚡', count: interviewQuestions.filter(q => q.level === 'intermediate').length },
    { id: 'advanced', label: 'Advanced', icon: '🏆', count: interviewQuestions.filter(q => q.level === 'advanced').length },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            🎯 Top SQL Interview Questions
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Master the most frequently asked SQL interview questions with expert answers,
            code examples, and pro tips.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-3 mb-8 justify-center"
        >
          {levelFilters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => setSelectedLevel(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                selectedLevel === filter.id
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white border border-cyan-500/30'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              <span>{filter.icon}</span>
              <span>{filter.label}</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white/10 text-xs">{filter.count}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map((question, i) => (
            <motion.div
              key={question.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl overflow-hidden"
            >
              {/* Question Header */}
              <motion.button
                onClick={() => setExpandedId(expandedId === question.id ? null : question.id)}
                className="w-full px-6 py-5 text-left cursor-pointer flex items-start gap-4 hover:bg-white/5 transition-colors"
              >
                <span className="text-2xl mt-0.5 flex-shrink-0">
                  {question.level === 'beginner' ? '🌱' : question.level === 'intermediate' ? '⚡' : '🏆'}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                      question.level === 'beginner'
                        ? 'bg-green-500/20 text-green-400'
                        : question.level === 'intermediate'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {question.level}
                    </span>
                    <span className="text-gray-600 text-xs">Q{question.id}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{question.question}</h3>
                  <p className="text-gray-500 text-sm mt-1 line-clamp-1">{question.answer}</p>
                </div>
                <motion.span
                  animate={{ rotate: expandedId === question.id ? 180 : 0 }}
                  className="text-gray-500 text-xl flex-shrink-0"
                >
                  ▼
                </motion.span>
              </motion.button>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedId === question.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 space-y-4 border-t border-white/10 pt-4">
                      {/* Short Answer */}
                      <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                        <h4 className="text-cyan-400 font-bold text-sm mb-2">✅ Quick Answer</h4>
                        <p className="text-gray-300 text-sm">{question.answer}</p>
                      </div>

                      {/* Detailed Explanation */}
                      <div className="p-4 rounded-xl bg-white/5">
                        <h4 className="text-white font-bold text-sm mb-2">📖 Detailed Explanation</h4>
                        <div className="text-gray-300 text-sm whitespace-pre-line leading-relaxed">
                          {question.explanation.split('\n').map((line, idx) => {
                            const trimmed = line.trim();
                            if (trimmed.startsWith('**') && trimmed.endsWith('**:')) {
                              return <p key={idx} className="text-cyan-400 font-bold mt-3 mb-1">{trimmed.replace(/\*\*/g, '')}</p>;
                            }
                            if (trimmed.startsWith('**')) {
                              const parts = trimmed.split('**');
                              return (
                                <p key={idx} className="mb-1">
                                  {parts.map((part, j) => j % 2 === 1 ? <strong key={j} className="text-white">{part}</strong> : <span key={j}>{part}</span>)}
                                </p>
                              );
                            }
                            if (trimmed.startsWith('- ')) {
                              return (
                                <div key={idx} className="flex gap-2 ml-4 mb-0.5">
                                  <span className="text-cyan-500">•</span>
                                  <span>{trimmed.slice(2)}</span>
                                </div>
                              );
                            }
                            return <p key={idx} className="mb-1">{trimmed}</p>;
                          })}
                        </div>
                      </div>

                      {/* Code Example */}
                      <div>
                        <h4 className="text-white font-bold text-sm mb-2">💻 Code Example</h4>
                        <pre className="bg-black/50 rounded-xl p-4 overflow-x-auto">
                          <code className="text-sm font-mono">
                            {question.codeExample.split('\n').map((line, idx) => (
                              <div key={idx}>
                                <span className={
                                  line.trim().startsWith('--')
                                    ? 'text-green-500'
                                    : 'text-cyan-400'
                                }>
                                  {line || '\u00A0'}
                                </span>
                              </div>
                            ))}
                          </code>
                        </pre>
                      </div>

                      {/* Interview Tips */}
                      <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                        <h4 className="text-yellow-400 font-bold text-sm mb-3">💡 Interview Tips</h4>
                        <div className="space-y-2">
                          {question.tips.map((tip, idx) => (
                            <div key={idx} className="flex gap-2 text-sm">
                              <span className="text-yellow-500 flex-shrink-0">★</span>
                              <span className="text-gray-300">{tip}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Pro Tips Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 glass rounded-2xl p-8 text-center"
        >
          <span className="text-4xl mb-4 block">🎯</span>
          <h3 className="text-2xl font-black text-white mb-4">Interview Pro Tips</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {[
              { icon: '📝', text: 'Always write SQL code on paper/whiteboard during interviews' },
              { icon: '🗣️', text: 'Explain your thought process out loud while solving' },
              { icon: '💡', text: 'Mention edge cases and NULL handling' },
              { icon: '⚡', text: 'Talk about query optimization and performance' },
              { icon: '🔄', text: 'Practice writing queries without an IDE' },
              { icon: '📊', text: 'Understand execution plans and index usage' },
            ].map((tip, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-white/5">
                <span className="text-xl">{tip.icon}</span>
                <span className="text-gray-300 text-sm">{tip.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
