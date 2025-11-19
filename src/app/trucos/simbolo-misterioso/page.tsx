'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MagicSpinner from '@/components/MagicSpinner';
import { useConfetti } from '@/components/useConfetti';
import SecretQuiz from '@/components/SecretQuiz';

const symbols = ['🌟', '🔮', '🎭', '🦋', '🌙', '🔥', '💎', '🌸', '⚡', '🍀'];

export default function SimboloMisterioso() {
  const [step, setStep] = useState(0);
  const [selectedNumber, setSelectedNumber] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const { fireConfetti, fireStars } = useConfetti();

  // Generate symbol mapping where all multiples of 9 have the same symbol
  const symbolMapping = useMemo(() => {
    const mapping: Record<number, string> = {};
    const magicSymbol = symbols[Math.floor(Math.random() * symbols.length)];

    for (let i = 1; i <= 99; i++) {
      if (i % 9 === 0) {
        mapping[i] = magicSymbol;
      } else {
        // Random symbol for non-multiples of 9
        const availableSymbols = symbols.filter(s => s !== magicSymbol);
        mapping[i] = availableSymbols[Math.floor(Math.random() * availableSymbols.length)];
      }
    }
    return { mapping, magicSymbol };
  }, []);

  const handleStart = () => {
    const num = parseInt(selectedNumber);
    if (num < 10 || num > 99) return;
    setStep(1);
  };

  const handleReveal = () => {
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setStep(3);
      setTimeout(() => {
        fireConfetti();
        fireStars();
      }, 500);
    }, 3000);
  };

  const reset = () => {
    setStep(0);
    setSelectedNumber('');
    setShowSecret(false);
  };

  return (
    <main className="min-h-screen py-8 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link href="/" className="text-purple-400 hover:text-purple-300 text-sm mb-4 inline-block">
            ← Volver al menú
          </Link>
          <h1
            className="text-4xl md:text-5xl font-bold mb-2 text-cyan-400"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            🔮 El Símbolo Misterioso
          </h1>
        </motion.div>

        {/* Content */}
        <motion.div
          className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-6 text-gray-300">
                  Piensa en un número de <span className="text-cyan-400 font-bold">dos dígitos</span> (del 10 al 99).
                </p>

                <input
                  type="number"
                  value={selectedNumber}
                  onChange={(e) => setSelectedNumber(e.target.value)}
                  placeholder="10-99"
                  min="10"
                  max="99"
                  className="w-full max-w-xs mx-auto block bg-gray-800 border-2 border-cyan-500/50 rounded-xl px-4 py-3 text-center text-2xl text-white focus:border-cyan-500 focus:outline-none transition-colors mb-6"
                />

                <motion.button
                  onClick={handleStart}
                  disabled={!selectedNumber || parseInt(selectedNumber) < 10 || parseInt(selectedNumber) > 99}
                  className="px-8 py-3 bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar ✨
                </motion.button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Ahora haz lo siguiente con tu número <span className="text-cyan-400 font-bold">{selectedNumber}</span>:
                </p>

                <div className="bg-gray-800/50 rounded-xl p-4 mb-6 text-left">
                  <ol className="list-decimal list-inside space-y-2 text-gray-300">
                    <li>Suma ambos dígitos: {selectedNumber[0]} + {selectedNumber[1]} = <span className="text-cyan-400">{parseInt(selectedNumber[0]) + parseInt(selectedNumber[1])}</span></li>
                    <li>Resta esa suma de tu número original: {selectedNumber} - {parseInt(selectedNumber[0]) + parseInt(selectedNumber[1])} = <span className="text-yellow-400 font-bold">{parseInt(selectedNumber) - (parseInt(selectedNumber[0]) + parseInt(selectedNumber[1]))}</span></li>
                  </ol>
                </div>

                <p className="text-gray-400 mb-6">
                  Ahora busca tu resultado en la tabla y <span className="text-cyan-400">memoriza el símbolo</span>.
                </p>

                <motion.button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Ver la tabla de símbolos →
                </motion.button>
              </motion.div>
            )}

            {step === 2 && !isThinking && (
              <motion.div
                key="step2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Encuentra tu número y <span className="text-cyan-400 font-bold">memoriza el símbolo</span>:
                </p>

                <div className="grid grid-cols-5 gap-2 mb-6 text-sm max-h-64 overflow-y-auto p-2 bg-gray-800/30 rounded-xl">
                  {Array.from({ length: 99 }, (_, i) => i + 1).map((num) => (
                    <motion.div
                      key={num}
                      className="bg-gray-800 rounded-lg p-2 flex flex-col items-center"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: num * 0.005 }}
                    >
                      <span className="text-gray-400 text-xs">{num}</span>
                      <span className="text-lg">{symbolMapping.mapping[num]}</span>
                    </motion.div>
                  ))}
                </div>

                <p className="text-gray-500 text-sm mb-4">
                  ¿Ya memorizaste tu símbolo? No me lo digas...
                </p>

                <motion.button
                  onClick={handleReveal}
                  className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 rounded-xl font-bold transition-colors pulse-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Adivinar mi símbolo! 🔮
                </motion.button>
              </motion.div>
            )}

            {isThinking && (
              <motion.div
                key="thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <MagicSpinner text="Conectando telepáticamente" />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <p className="text-xl mb-4 text-gray-300">
                  Tu símbolo es...
                </p>

                <motion.div
                  className="text-8xl md:text-9xl mb-6"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {symbolMapping.magicSymbol}
                </motion.div>

                <p className="text-lg text-cyan-400 mb-6">
                  ¿Acerté? ¡Por supuesto que sí! 😎
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    onClick={reset}
                    className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-xl font-bold transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Intentar de nuevo
                  </motion.button>
                  <SecretQuiz onCorrect={() => setShowSecret(!showSecret)} isRevealed={showSecret}>
                    <></>
                  </SecretQuiz>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Secret explanation */}
          <AnimatePresence>
            {showSecret && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 p-4 bg-gray-800/50 rounded-xl border border-cyan-500/30"
              >
                <h3 className="text-lg font-bold text-cyan-400 mb-2">🎓 ¿Cómo funciona?</h3>
                <p className="text-gray-300 text-sm mb-2">
                  Este truco usa una propiedad matemática increíble:
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Cuando restas la suma de los dígitos de un número de dos dígitos al número original,
                  <span className="text-cyan-400 font-bold"> ¡siempre obtienes un múltiplo de 9!</span>
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Ejemplos: 23 - (2+3) = 18, 45 - (4+5) = 36, 99 - (9+9) = 81
                </p>
                <p className="text-gray-300 text-sm">
                  El truco es que <span className="text-cyan-400 font-bold">todos los múltiplos de 9 en la tabla tienen el mismo símbolo</span> (9, 18, 27, 36, 45, 54, 63, 72, 81).
                  Solo necesito saber cuál es ese símbolo... ¡y siempre acierto!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
