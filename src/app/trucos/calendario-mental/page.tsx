'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MagicSpinner from '@/components/MagicSpinner';
import { useConfetti } from '@/components/useConfetti';
import SecretQuiz from '@/components/SecretQuiz';

const zodiacSigns = [
  { name: 'Capricornio', emoji: '♑', start: [12, 22], end: [1, 19] },
  { name: 'Acuario', emoji: '♒', start: [1, 20], end: [2, 18] },
  { name: 'Piscis', emoji: '♓', start: [2, 19], end: [3, 20] },
  { name: 'Aries', emoji: '♈', start: [3, 21], end: [4, 19] },
  { name: 'Tauro', emoji: '♉', start: [4, 20], end: [5, 20] },
  { name: 'Géminis', emoji: '♊', start: [5, 21], end: [6, 20] },
  { name: 'Cáncer', emoji: '♋', start: [6, 21], end: [7, 22] },
  { name: 'Leo', emoji: '♌', start: [7, 23], end: [8, 22] },
  { name: 'Virgo', emoji: '♍', start: [8, 23], end: [9, 22] },
  { name: 'Libra', emoji: '♎', start: [9, 23], end: [10, 22] },
  { name: 'Escorpio', emoji: '♏', start: [10, 23], end: [11, 21] },
  { name: 'Sagitario', emoji: '♐', start: [11, 22], end: [12, 21] },
];

const dayOfWeekNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export default function CalendarioMental() {
  const [step, setStep] = useState(0);
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const { fireConfetti, fireStars } = useConfetti();

  const getZodiacSign = (month: number, day: number) => {
    for (const sign of zodiacSigns) {
      if (sign.start[0] === 12 && sign.end[0] === 1) {
        // Capricorn special case (spans December-January)
        if ((month === 12 && day >= sign.start[1]) || (month === 1 && day <= sign.end[1])) {
          return sign;
        }
      } else if (
        (month === sign.start[0] && day >= sign.start[1]) ||
        (month === sign.end[0] && day <= sign.end[1])
      ) {
        return sign;
      }
    }
    return zodiacSigns[0];
  };

  const getDayOfWeek = (year: number, month: number, day: number) => {
    const date = new Date(year, month - 1, day);
    return dayOfWeekNames[date.getDay()];
  };

  const getAge = (year: number, month: number, day: number) => {
    const today = new Date();
    let age = today.getFullYear() - year;
    const monthDiff = today.getMonth() + 1 - month;
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
      age--;
    }
    return age;
  };

  const handleStart = () => {
    const month = parseInt(birthMonth);
    const day = parseInt(birthDay);
    const year = parseInt(birthYear);

    if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2024) return;

    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setStep(1);
      setTimeout(() => {
        fireStars();
      }, 500);
    }, 3000);
  };

  const revealMore = () => {
    if (step < 4) {
      setStep(step + 1);
      if (step === 3) {
        setTimeout(() => fireConfetti(), 300);
      }
    }
  };

  const reset = () => {
    setStep(0);
    setBirthMonth('');
    setBirthDay('');
    setBirthYear('');
    setShowSecret(false);
  };

  const month = parseInt(birthMonth);
  const day = parseInt(birthDay);
  const year = parseInt(birthYear);
  const zodiac = getZodiacSign(month, day);
  const dayOfWeek = getDayOfWeek(year, month, day);
  const age = getAge(year, month, day);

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
            className="text-4xl md:text-5xl font-bold mb-2 text-yellow-400"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            📅 El Calendario Mental
          </h1>
        </motion.div>

        {/* Content */}
        <motion.div
          className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AnimatePresence mode="wait">
            {step === 0 && !isThinking && (
              <motion.div
                key="step0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-6 text-gray-300">
                  Dime tu fecha de nacimiento y revelaré <span className="text-yellow-400 font-bold">secretos ocultos</span> sobre ti...
                </p>

                <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Día</label>
                    <input
                      type="number"
                      value={birthDay}
                      onChange={(e) => setBirthDay(e.target.value)}
                      placeholder="DD"
                      min="1"
                      max="31"
                      className="w-full bg-gray-800 border-2 border-yellow-500/50 rounded-xl px-3 py-2 text-center text-lg text-white focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Mes</label>
                    <input
                      type="number"
                      value={birthMonth}
                      onChange={(e) => setBirthMonth(e.target.value)}
                      placeholder="MM"
                      min="1"
                      max="12"
                      className="w-full bg-gray-800 border-2 border-yellow-500/50 rounded-xl px-3 py-2 text-center text-lg text-white focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Año</label>
                    <input
                      type="number"
                      value={birthYear}
                      onChange={(e) => setBirthYear(e.target.value)}
                      placeholder="AAAA"
                      min="1900"
                      max="2024"
                      className="w-full bg-gray-800 border-2 border-yellow-500/50 rounded-xl px-3 py-2 text-center text-lg text-white focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <motion.button
                  onClick={handleStart}
                  disabled={!birthDay || !birthMonth || !birthYear}
                  className="px-8 py-3 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl font-bold transition-colors text-black"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Revelar mis secretos! ✨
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
                <MagicSpinner text="Consultando las estrellas" />
              </motion.div>
            )}

            {step >= 1 && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <motion.p
                  className="text-xl mb-6 text-yellow-400"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ¡Los astros me han revelado todo!
                </motion.p>

                <div className="space-y-4 mb-6">
                  {/* Zodiac Sign */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-purple-500/20 rounded-xl p-4 border border-purple-500/30"
                  >
                    <p className="text-sm text-gray-400 mb-2">Tu signo zodiacal es:</p>
                    <p className="text-3xl">
                      <span className="mr-2">{zodiac.emoji}</span>
                      <span className="text-purple-400 font-bold">{zodiac.name}</span>
                    </p>
                  </motion.div>

                  {/* Day of Week */}
                  {step >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-blue-500/20 rounded-xl p-4 border border-blue-500/30"
                    >
                      <p className="text-sm text-gray-400 mb-2">Naciste un día:</p>
                      <p className="text-3xl text-blue-400 font-bold">{dayOfWeek}</p>
                    </motion.div>
                  )}

                  {/* Age */}
                  {step >= 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-pink-500/20 rounded-xl p-4 border border-pink-500/30"
                    >
                      <p className="text-sm text-gray-400 mb-2">Tu edad actual es:</p>
                      <p className="text-3xl text-pink-400 font-bold">{age} años</p>
                    </motion.div>
                  )}

                  {/* Fun fact */}
                  {step >= 4 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-yellow-500/20 rounded-xl p-4 border border-yellow-500/30"
                    >
                      <p className="text-sm text-gray-400 mb-2">Dato curioso:</p>
                      <p className="text-lg text-yellow-400">
                        Has vivido aproximadamente <span className="font-bold">{Math.floor(age * 365.25)}</span> días
                        y tu corazón ha latido cerca de <span className="font-bold">{(age * 365.25 * 24 * 60 * 72).toLocaleString()}</span> veces 💓
                      </p>
                    </motion.div>
                  )}
                </div>

                {step < 4 ? (
                  <motion.button
                    onClick={revealMore}
                    className="px-8 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-xl font-bold transition-colors text-black"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Revelar más... ✨
                  </motion.button>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.button
                      onClick={reset}
                      className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-xl font-bold transition-colors text-black"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Intentar de nuevo
                    </motion.button>
                    <SecretQuiz onCorrect={() => setShowSecret(!showSecret)} isRevealed={showSecret}>
                      <></>
                    </SecretQuiz>
                  </div>
                )}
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
                className="mt-6 p-4 bg-gray-800/50 rounded-xl border border-yellow-500/30"
              >
                <h3 className="text-lg font-bold text-yellow-400 mb-2">🎓 ¿Cómo funciona?</h3>
                <p className="text-gray-300 text-sm mb-2">
                  Este truco usa varios cálculos que parecen mágicos pero son pura matemática:
                </p>
                <ul className="text-gray-300 text-sm space-y-2">
                  <li>• <span className="text-purple-400">Signo zodiacal:</span> Cada signo tiene fechas definidas. Solo comparo el día y mes con esas fechas.</li>
                  <li>• <span className="text-blue-400">Día de la semana:</span> Hay una fórmula matemática (algoritmo de Zeller) que calcula el día de cualquier fecha.</li>
                  <li>• <span className="text-pink-400">Edad:</span> Simplemente resto el año de nacimiento del año actual, ajustando si aún no ha pasado el cumpleaños.</li>
                  <li>• <span className="text-yellow-400">Latidos:</span> Multiplico los días vividos por 72 latidos por minuto (promedio).</li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
