'use client';

import { motion } from 'framer-motion';

interface MagicSpinnerProps {
  text?: string;
}

export default function MagicSpinner({ text = "Leyendo tu mente" }: MagicSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-8">
      <div className="relative">
        {/* Outer ring */}
        <motion.div
          className="w-24 h-24 rounded-full border-4 border-purple-500/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />

        {/* Middle ring */}
        <motion.div
          className="absolute top-2 left-2 w-20 h-20 rounded-full border-4 border-t-cyan-400 border-r-pink-500 border-b-purple-500 border-l-blue-500"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />

        {/* Inner ring */}
        <motion.div
          className="absolute top-4 left-4 w-16 h-16 rounded-full border-4 border-yellow-400/50"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Center sparkle */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          ✨
        </motion.div>
      </div>

      <motion.p
        className="text-xl text-purple-300 font-medium"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {text}
        <span className="loading-dots"></span>
      </motion.p>
    </div>
  );
}
