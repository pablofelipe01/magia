'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MagicSpinner from '@/components/MagicSpinner';
import { useConfetti } from '@/components/useConfetti';
import SecretQuiz from '@/components/SecretQuiz';

export default function Numero1089() {
  const [step, setStep] = useState(0);
  const [number, setNumber] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [calculations, setCalculations] = useState<{
    original: number;
    reversed: number;
    difference: number;
    diffReversed: number;
    final: number;
  } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { fireConfetti } = useConfetti();

  const isValidNumber = (num: string) => {
    if (num.length !== 3) return false;
    const n = parseInt(num);
    if (isNaN(n)) return false;
    const firstDigit = parseInt(num[0]);
    const lastDigit = parseInt(num[2]);
    return firstDigit > lastDigit && firstDigit !== lastDigit;
  };

  const reverseNumber = (num: number): number => {
    return parseInt(num.toString().split('').reverse().join('').padStart(3, '0'));
  };

  const handleStart = () => {
    if (!isValidNumber(number)) return;

    setIsCalculating(true);
    const original = parseInt(number);
    const reversed = reverseNumber(original);
    const difference = Math.abs(original - reversed);
    const diffReversed = reverseNumber(difference);
    const final = difference + diffReversed;

    setCalculations({ original, reversed, difference, diffReversed, final });

    // Simulate calculation steps
    setTimeout(() => {
      setIsCalculating(false);
      setStep(1);
    }, 2000);
  };

  const nextStep = () => {
    if (step < 5) {
      setStep(step + 1);
      if (step === 4) {
        setTimeout(() => fireConfetti(), 500);
      }
    }
  };

  const reset = () => {
    setStep(0);
    setNumber('');
    setCalculations(null);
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
            className="text-4xl md:text-5xl font-bold mb-2 text-purple-400"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            🔢 El Número Mágico 1089
          </h1>
          <p className="text-gray-400">Paso {step}/5</p>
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
                  Piensa en un número de 3 dígitos donde el <span className="text-purple-400 font-bold">primer dígito sea mayor que el último</span>.
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Por ejemplo: 521, 732, 941... (pero NO 123 o 555)
                </p>

                <input
                  type="text"
                  value={number}
                  onChange={(e) => setNumber(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  placeholder="Escribe tu número"
                  className="w-full max-w-xs mx-auto block bg-gray-800 border-2 border-purple-500/50 rounded-xl px-4 py-3 text-center text-2xl text-white focus:border-purple-500 focus:outline-none transition-colors"
                />

                {number.length === 3 && !isValidNumber(number) && (
                  <p className="text-red-400 text-sm mt-2">
                    El primer dígito debe ser mayor que el último
                  </p>
                )}

                <motion.button
                  onClick={handleStart}
                  disabled={!isValidNumber(number)}
                  className="mt-6 px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Comenzar la magia! ✨
                </motion.button>
              </motion.div>
            )}

            {isCalculating && (
              <motion.div
                key="calculating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <MagicSpinner text="Analizando tu número" />
              </motion.div>
            )}

            {step === 1 && calculations && !isCalculating && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Tu número es: <span className="text-2xl text-purple-400 font-bold">{calculations.original}</span>
                </p>
                <p className="text-lg mb-6 text-gray-300">
                  Ahora lo volteamos: <span className="text-2xl text-cyan-400 font-bold">{calculations.reversed.toString().padStart(3, '0')}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 2 && calculations && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Restamos el menor del mayor:
                </p>
                <p className="text-2xl mb-6 text-white font-mono">
                  {calculations.original} - {calculations.reversed.toString().padStart(3, '0')} = <span className="text-pink-400 font-bold">{calculations.difference.toString().padStart(3, '0')}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 3 && calculations && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Volteamos este resultado:
                </p>
                <p className="text-2xl mb-6 text-white font-mono">
                  {calculations.difference.toString().padStart(3, '0')} → <span className="text-cyan-400 font-bold">{calculations.diffReversed.toString().padStart(3, '0')}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 4 && calculations && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Finalmente, sumamos ambos:
                </p>
                <p className="text-2xl mb-6 text-white font-mono">
                  {calculations.difference.toString().padStart(3, '0')} + {calculations.diffReversed.toString().padStart(3, '0')} = <span className="text-yellow-400 font-bold">?</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl font-bold transition-colors pulse-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Revelar resultado! 🎩
                </motion.button>
              </motion.div>
            )}

            {step === 5 && calculations && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <motion.div
                  className="text-7xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 mb-6"
                  style={{ fontFamily: 'var(--font-fredoka)' }}
                  animate={{
                    textShadow: [
                      '0 0 20px rgba(168, 85, 247, 0.5)',
                      '0 0 60px rgba(168, 85, 247, 0.8)',
                      '0 0 20px rgba(168, 85, 247, 0.5)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  1089
                </motion.div>

                <p className="text-xl text-gray-300 mb-4">
                  ¡El resultado SIEMPRE es <span className="text-purple-400 font-bold">1089</span>!
                </p>
                <p className="text-gray-500 mb-6">
                  Sin importar qué número de 3 dígitos elijas... 🤯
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
                  Este truco se basa en las propiedades matemáticas de los números y sus dígitos.
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Cuando restas un número de 3 dígitos de su reverso (donde el primer dígito es mayor que el último),
                  el resultado siempre tiene la forma X9Y donde X + Y = 9.
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Por ejemplo: 198, 297, 396, 495, 594, 693, 792, 891.
                </p>
                <p className="text-gray-300 text-sm">
                  Al sumar cualquiera de estos números con su reverso, siempre obtienes <span className="text-purple-400 font-bold">1089</span>.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
