'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MagicSpinner from '@/components/MagicSpinner';
import { useConfetti } from '@/components/useConfetti';
import SecretQuiz from '@/components/SecretQuiz';

export default function PrediccionTotal() {
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState(0);
  const [userNumbers, setUserNumbers] = useState<number[]>([0, 0, 0, 0]);
  const [magicNumbers, setMagicNumbers] = useState<number[]>([0, 0]);
  const [showSecret, setShowSecret] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const { fireConfetti, fireStars } = useConfetti();

  // Generate prediction (always will be this number)
  useEffect(() => {
    // The sum of two pairs that each sum to 99999 is always 199998
    setPrediction(199998);
  }, []);

  const handleUserInput = (index: number, value: string) => {
    const num = parseInt(value) || 0;
    if (num > 99999) return;

    const newNumbers = [...userNumbers];
    newNumbers[index] = num;
    setUserNumbers(newNumbers);

    // Calculate magic numbers to make sum = prediction
    if (index === 0 || index === 2) {
      // Magic number = 99999 - user number (this ensures each pair sums to 99999)
      const magicIndex = index === 0 ? 0 : 1;
      const newMagic = [...magicNumbers];
      newMagic[magicIndex] = 99999 - num;
      setMagicNumbers(newMagic);
    }
  };

  const handleStart = () => {
    setStep(1);
  };

  const handleNext = () => {
    if (step === 1 && userNumbers[0] > 0) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3 && userNumbers[2] > 0) {
      setStep(4);
    } else if (step === 4) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        setStep(5);
        setTimeout(() => {
          fireConfetti();
          fireStars();
        }, 500);
      }, 3000);
    }
  };

  const reset = () => {
    setStep(0);
    setUserNumbers([0, 0, 0, 0]);
    setMagicNumbers([0, 0]);
    setShowSecret(false);
    // Prediction is always the same
    setPrediction(199998);
  };

  // Calculate total
  const total = userNumbers[0] + magicNumbers[0] + userNumbers[2] + magicNumbers[1];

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
            className="text-4xl md:text-5xl font-bold mb-2 text-purple-400"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            🌟 La Predicción Total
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
                <p className="text-lg mb-4 text-gray-300">
                  Antes de comenzar, voy a hacer una <span className="text-purple-400 font-bold">predicción</span>.
                </p>

                <motion.div
                  className="bg-gray-800/50 rounded-xl p-6 mb-6 border-2 border-purple-500/50"
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(168, 85, 247, 0.3)',
                      '0 0 40px rgba(168, 85, 247, 0.5)',
                      '0 0 20px rgba(168, 85, 247, 0.3)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <p className="text-sm text-gray-400 mb-2">Mi predicción es:</p>
                  <p className="text-4xl md:text-5xl font-bold text-purple-400" style={{ fontFamily: 'var(--font-fredoka)' }}>
                    {prediction.toLocaleString()}
                  </p>
                </motion.div>

                <p className="text-gray-400 mb-6">
                  Vamos a sumar 4 números... y el resultado será exactamente mi predicción. 🎩
                </p>

                <motion.button
                  onClick={handleStart}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Comenzar! ✨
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
                  Escribe un número de <span className="text-purple-400 font-bold">hasta 5 dígitos</span>:
                </p>

                <input
                  type="number"
                  value={userNumbers[0] || ''}
                  onChange={(e) => handleUserInput(0, e.target.value)}
                  placeholder="Tu número"
                  className="w-full max-w-xs mx-auto block bg-gray-800 border-2 border-purple-500/50 rounded-xl px-4 py-3 text-center text-2xl text-white focus:border-purple-500 focus:outline-none transition-colors mb-6"
                />

                <motion.button
                  onClick={handleNext}
                  disabled={userNumbers[0] === 0}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Ahora yo escribo un número:
                </p>

                <div className="bg-gray-800/50 rounded-xl p-4 mb-6">
                  <div className="space-y-2 text-xl font-mono">
                    <p className="text-gray-400">{userNumbers[0].toString().padStart(5, ' ')}</p>
                    <p className="text-cyan-400">+ {magicNumbers[0].toString().padStart(5, ' ')}</p>
                  </div>
                </div>

                <motion.button
                  onClick={handleNext}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Escribe otro número:
                </p>

                <div className="bg-gray-800/50 rounded-xl p-4 mb-4">
                  <div className="space-y-2 text-xl font-mono text-left max-w-xs mx-auto">
                    <p className="text-gray-400">{userNumbers[0].toString().padStart(5, ' ')}</p>
                    <p className="text-cyan-400">{magicNumbers[0].toString().padStart(5, ' ')}</p>
                  </div>
                </div>

                <input
                  type="number"
                  value={userNumbers[2] || ''}
                  onChange={(e) => handleUserInput(2, e.target.value)}
                  placeholder="Tu número"
                  className="w-full max-w-xs mx-auto block bg-gray-800 border-2 border-purple-500/50 rounded-xl px-4 py-3 text-center text-2xl text-white focus:border-purple-500 focus:outline-none transition-colors mb-6"
                />

                <motion.button
                  onClick={handleNext}
                  disabled={userNumbers[2] === 0}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 4 && !isThinking && (
              <motion.div
                key="step4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Yo escribo el último número:
                </p>

                <div className="bg-gray-800/50 rounded-xl p-4 mb-6">
                  <div className="space-y-2 text-xl font-mono text-right max-w-xs mx-auto">
                    <p className="text-gray-400">{userNumbers[0]}</p>
                    <p className="text-cyan-400">{magicNumbers[0]}</p>
                    <p className="text-gray-400">{userNumbers[2]}</p>
                    <p className="text-cyan-400 border-t border-gray-600 pt-2">+ {magicNumbers[1]}</p>
                  </div>
                </div>

                <motion.button
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl font-bold transition-colors pulse-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Calcular el total! 🎩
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
                <MagicSpinner text="Sumando los números" />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="bg-gray-800/50 rounded-xl p-4 mb-6">
                  <div className="space-y-2 text-xl font-mono text-right max-w-xs mx-auto">
                    <p className="text-gray-400">{userNumbers[0]}</p>
                    <p className="text-cyan-400">{magicNumbers[0]}</p>
                    <p className="text-gray-400">{userNumbers[2]}</p>
                    <p className="text-cyan-400">{magicNumbers[1]}</p>
                    <p className="border-t-2 border-purple-500 pt-2 text-3xl text-purple-400 font-bold">
                      = {total.toLocaleString()}
                    </p>
                  </div>
                </div>

                <motion.div
                  className="bg-purple-500/20 rounded-xl p-6 mb-6 border-2 border-purple-500/50"
                  animate={{
                    scale: [1, 1.02, 1],
                    boxShadow: [
                      '0 0 20px rgba(168, 85, 247, 0.3)',
                      '0 0 60px rgba(168, 85, 247, 0.6)',
                      '0 0 20px rgba(168, 85, 247, 0.3)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <p className="text-sm text-gray-400 mb-2">Mi predicción era:</p>
                  <p className="text-4xl font-bold text-purple-400" style={{ fontFamily: 'var(--font-fredoka)' }}>
                    {prediction.toLocaleString()}
                  </p>
                </motion.div>

                <p className="text-xl text-green-400 mb-6">
                  ¡COINCIDEN EXACTAMENTE! 🤯✨
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    onClick={reset}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition-colors"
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
                className="mt-6 p-4 bg-gray-800/50 rounded-xl border border-purple-500/30"
              >
                <h3 className="text-lg font-bold text-purple-400 mb-2">🎓 ¿Cómo funciona?</h3>
                <p className="text-gray-300 text-sm mb-2">
                  Este truco usa un concepto matemático muy ingenioso:
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Cada vez que tú escribes un número, yo escribo el <span className="text-cyan-400 font-bold">complemento a 99,999</span>.
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Ejemplo: Si tú pones 12345, yo pongo 87654 (porque 12345 + 87654 = 99999)
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Como tenemos dos pares de números que suman 99,999 cada uno:
                </p>
                <p className="text-gray-300 text-sm font-mono bg-gray-900/50 p-2 rounded mb-2">
                  Total = 99,999 + 99,999 = 199,998
                </p>
                <p className="text-gray-300 text-sm">
                  ¡Siempre sé que el total será <span className="text-purple-400 font-bold">199,998</span>!
                  La &quot;predicción&quot; parece diferente porque la presento de forma creativa.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
