'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface TrickCardProps {
  id: string;
  emoji: string;
  title: string;
  description: string;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  color: string;
}

export default function TrickCard({ id, emoji, title, description, difficulty, color }: TrickCardProps) {
  const difficultyColors = {
    'Fácil': 'bg-green-500/20 text-green-400 border-green-500/30',
    'Medio': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'Difícil': 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  const glowColors: Record<string, string> = {
    purple: 'hover:glow-purple',
    blue: 'hover:glow-blue',
    pink: 'hover:glow-pink',
    cyan: 'hover:glow-cyan',
    gold: 'hover:glow-gold',
  };

  return (
    <Link href={`/trucos/${id}`}>
      <motion.div
        className={`magic-card bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 cursor-pointer ${glowColors[color]}`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-5xl mb-4 float">{emoji}</div>

        <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-fredoka)' }}>
          {title}
        </h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center justify-between">
          <span className={`text-xs px-3 py-1 rounded-full border ${difficultyColors[difficulty]}`}>
            {difficulty}
          </span>

          <motion.span
            className="text-purple-400 text-sm font-medium"
            whileHover={{ x: 5 }}
          >
            Jugar →
          </motion.span>
        </div>
      </motion.div>
    </Link>
  );
}
