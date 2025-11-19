'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MagicSpinner from '@/components/MagicSpinner';
import { useConfetti } from '@/components/useConfetti';
import SecretQuiz from '@/components/SecretQuiz';

export default function AdivinaEdad() {
  const [step, setStep] = useState(0);
  const [age, setAge] = useState('');
  const [favoriteNumber, setFavoriteNumber] = useState('');
  const [calculations, setCalculations] = useState<number[]>([]);
  const [showSecret, setShowSecret] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const { fireConfetti } = useConfetti();

  const handleStart = () => {
    const ageNum = parseInt(age);
    const favNum = parseInt(favoriteNumber);

    if (ageNum < 5 || ageNum > 120 || favNum < 1 || favNum > 9) return;

    // Calculations that will reveal the age
    // (age * 2 + 5) * 50 + favNum - 365 = age*100 + favNum - 115
    // Adding 115 gives: age*100 + favNum
    const step1 = ageNum * 2;
    const step2 = step1 + 5;
    const step3 = step2 * 50;
    const step4 = step3 + favNum;
    const step5 = step4 - 365;
    const final = step5 + 115;

    setCalculations([step1, step2, step3, step4, step5, final]);
    setIsCalculating(true);

    setTimeout(() => {
      setIsCalculating(false);
      setStep(1);
    }, 2000);
  };

  const nextStep = () => {
    if (step < 7) {
      setStep(step + 1);
      if (step === 6) {
        setTimeout(() => fireConfetti(), 500);
      }
    }
  };

  const reset = () => {
    setStep(0);
    setAge('');
    setFavoriteNumber('');
    setCalculations([]);
    setShowSecret(false);
  };

  const extractedAge = calculations[5] ? Math.floor(calculations[5] / 100) : 0;
  const extractedFav = calculations[5] ? calculations[5] % 10 : 0;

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
            className="text-4xl md:text-5xl font-bold mb-2 text-pink-400"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            🎂 Adivina tu Edad
          </h1>
          {step > 0 && step < 7 && <p className="text-gray-400">Paso {step}/6</p>}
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
                  Voy a adivinar tu edad con un simple cálculo matemático. ¡No hagas trampa!
                </p>

                <div className="space-y-4 max-w-xs mx-auto mb-6">
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Tu edad (no me la digas, solo escríbela):</label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Tu edad"
                      min="5"
                      max="120"
                      className="w-full bg-gray-800 border-2 border-pink-500/50 rounded-xl px-4 py-3 text-center text-xl text-white focus:border-pink-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Tu número favorito del 1 al 9:</label>
                    <input
                      type="number"
                      value={favoriteNumber}
                      onChange={(e) => setFavoriteNumber(e.target.value)}
                      placeholder="1-9"
                      min="1"
                      max="9"
                      className="w-full bg-gray-800 border-2 border-pink-500/50 rounded-xl px-4 py-3 text-center text-xl text-white focus:border-pink-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-500 mb-4">
                  (Solo tú puedes ver estos números... yo los &quot;adivinaré&quot;)
                </p>

                <motion.button
                  onClick={handleStart}
                  disabled={!age || !favoriteNumber || parseInt(age) < 5 || parseInt(age) > 120 || parseInt(favoriteNumber) < 1 || parseInt(favoriteNumber) > 9}
                  className="px-8 py-3 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Comenzar! ✨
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
                <MagicSpinner text="Preparando la magia" />
              </motion.div>
            )}

            {step === 1 && !isCalculating && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Primero, multiplica tu edad por <span className="text-pink-400 font-bold">2</span>
                </p>
                <p className="text-3xl mb-6 text-white font-mono">
                  {age} × 2 = <span className="text-pink-400 font-bold">{calculations[0]}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-bold transition-colors"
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
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Ahora suma <span className="text-pink-400 font-bold">5</span>
                </p>
                <p className="text-3xl mb-6 text-white font-mono">
                  {calculations[0]} + 5 = <span className="text-cyan-400 font-bold">{calculations[1]}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-bold transition-colors"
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
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Multiplica el resultado por <span className="text-pink-400 font-bold">50</span>
                </p>
                <p className="text-3xl mb-6 text-white font-mono">
                  {calculations[1]} × 50 = <span className="text-yellow-400 font-bold">{calculations[2]}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Suma tu <span className="text-pink-400 font-bold">número favorito</span>
                </p>
                <p className="text-3xl mb-6 text-white font-mono">
                  {calculations[2]} + {favoriteNumber} = <span className="text-purple-400 font-bold">{calculations[3]}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Resta <span className="text-pink-400 font-bold">365</span> (los días del año)
                </p>
                <p className="text-3xl mb-6 text-white font-mono">
                  {calculations[3]} - 365 = <span className="text-blue-400 font-bold">{calculations[4]}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continuar →
                </motion.button>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="text-center"
              >
                <p className="text-lg mb-4 text-gray-300">
                  Dame ese número y yo sumaré <span className="text-pink-400 font-bold">115</span> (mi número mágico)
                </p>
                <p className="text-3xl mb-6 text-white font-mono">
                  {calculations[4]} + 115 = <span className="text-green-400 font-bold">{calculations[5]}</span>
                </p>

                <motion.button
                  onClick={nextStep}
                  className="px-8 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 rounded-xl font-bold transition-colors pulse-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Revelar la magia! 🎩
                </motion.button>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div
                key="step7"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <motion.p
                  className="text-2xl mb-4 text-pink-400"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ¡YA LO SÉ TODO!
                </motion.p>

                <div className="bg-gray-800/50 rounded-xl p-6 mb-6">
                  <p className="text-lg text-gray-300 mb-4">
                    El número final es: <span className="text-3xl text-green-400 font-bold">{calculations[5]}</span>
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-pink-500/20 rounded-lg p-4">
                      <p className="text-sm text-gray-400">Tu edad es:</p>
                      <p className="text-4xl font-bold text-pink-400">{extractedAge}</p>
                    </div>
                    <div className="bg-cyan-500/20 rounded-lg p-4">
                      <p className="text-sm text-gray-400">Tu número favorito:</p>
                      <p className="text-4xl font-bold text-cyan-400">{extractedFav}</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 mb-6">
                  Los primeros dígitos = tu edad, el último = tu número favorito 🤯
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    onClick={reset}
                    className="px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-bold transition-colors"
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
                className="mt-6 p-4 bg-gray-800/50 rounded-xl border border-pink-500/30"
              >
                <h3 className="text-lg font-bold text-pink-400 mb-2">🎓 ¿Cómo funciona?</h3>
                <p className="text-gray-300 text-sm mb-2">
                  Este truco usa álgebra simple. Si llamamos a tu edad &quot;E&quot; y tu número favorito &quot;F&quot;:
                </p>
                <p className="text-gray-300 text-sm mb-2 font-mono bg-gray-900/50 p-2 rounded">
                  ((E × 2 + 5) × 50 + F - 365) + 115
                </p>
                <p className="text-gray-300 text-sm mb-2">
                  Simplificando: E × 100 + F
                </p>
                <p className="text-gray-300 text-sm">
                  Esto coloca tu edad en las decenas/centenas y tu número favorito en las unidades.
                  Por ejemplo: edad 25, favorito 7 = <span className="text-pink-400 font-bold">257</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
