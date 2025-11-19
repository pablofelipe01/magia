'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MagicSpinner from '@/components/MagicSpinner';
import { useConfetti } from '@/components/useConfetti';
import SecretQuiz from '@/components/SecretQuiz';

interface Card {
  value: string;
  suit: string;
  color: string;
}

const initialCards: Card[] = [
  { value: 'A', suit: '♠', color: 'text-gray-900' },
  { value: '7', suit: '♥', color: 'text-red-600' },
  { value: 'K', suit: '♦', color: 'text-red-600' },
  { value: '3', suit: '♣', color: 'text-gray-900' },
  { value: '9', suit: '♠', color: 'text-gray-900' },
  { value: 'Q', suit: '♥', color: 'text-red-600' },
];

const newCards: Card[] = [
  { value: '5', suit: '♦', color: 'text-red-600' },
  { value: '2', suit: '♣', color: 'text-gray-900' },
  { value: 'J', suit: '♠', color: 'text-gray-900' },
  { value: '8', suit: '♥', color: 'text-red-600' },
  { value: '4', suit: '♦', color: 'text-red-600' },
  { value: '6', suit: '♣', color: 'text-gray-900' },
];

function CardDisplay({ card, animate = false }: { card: Card; animate?: boolean }) {
  return (
    <div className={`bg-white rounded-lg p-3 shadow-lg flex flex-col items-center justify-center aspect-[3/4] ${animate ? 'hover:scale-110 transition-transform cursor-pointer' : ''}`}>
      <span className={`text-2xl font-bold ${card.color}`}>{card.value}</span>
      <span className={`text-3xl ${card.color}`}>{card.suit}</span>
    </div>
  );
}

export default function CartaFantasma() {
  const [step, setStep] = useState(0);
  const [showSecret, setShowSecret] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const { fireConfetti, fireStars } = useConfetti();

  const handleContinue = () => {
    if (step === 1) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        setStep(2);
        setTimeout(() => fireStars(), 500);
      }, 3000);
    } else if (step < 3) {
      setStep(step + 1);
      if (step === 2) {
        setTimeout(() => fireConfetti(), 300);
      }
    }
  };

  const reset = () => {
    setStep(0);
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
            className="text-4xl md:text-5xl font-bold mb-2 text-blue-400"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            🃏 La Carta Fantasma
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
                  Voy a mostrarte 6 cartas. <span className="text-blue-400 font-bold">Piensa en UNA de ellas</span> y memorízala bien.
                </p>
                <p className="text-gray-500 mb-6">No me digas cuál es... solo piénsala.</p>

                <div className="grid grid-cols-3 gap-4 mb-8 max-w-sm mx-auto">
                  {initialCards.map((card, index) => (
                    <motion.div
                      key={`${card.value}${card.suit}`}
                      initial={{ opacity: 0, rotateY: 180 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <CardDisplay card={card} animate />
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  onClick={() => setStep(1)}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Ya la tengo en mente 🧠
                </motion.button>
              </motion.div>
            )}

            {step === 1 && !isThinking && (
              <motion.div
                key="step1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <p className="text-lg mb-6 text-gray-300">
                  Perfecto. Ahora voy a <span className="text-blue-400 font-bold">conectar con tu mente</span> y encontrar tu carta...
                </p>

                <div className="grid grid-cols-3 gap-4 mb-8 max-w-sm mx-auto">
                  {initialCards.map((card, index) => (
                    <motion.div
                      key={`${card.value}${card.suit}`}
                      animate={{
                        boxShadow: [
                          '0 0 0 rgba(59, 130, 246, 0)',
                          '0 0 30px rgba(59, 130, 246, 0.5)',
                          '0 0 0 rgba(59, 130, 246, 0)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    >
                      <CardDisplay card={card} />
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  onClick={handleContinue}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-colors pulse-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Leer mi mente! 🔮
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
                <MagicSpinner text="Conectando con tu mente" />
                <p className="text-center text-gray-400 text-sm mt-4">
                  Estoy buscando tu carta entre las sombras...
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <motion.p
                  className="text-2xl mb-6 text-blue-400 font-bold"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ¡LA HE ENCONTRADO!
                </motion.p>

                <p className="text-lg mb-6 text-gray-300">
                  He <span className="text-red-400 font-bold">eliminado tu carta</span> de la baraja. Mira las cartas restantes... tu carta ya no está.
                </p>

                <div className="grid grid-cols-3 gap-4 mb-8 max-w-sm mx-auto">
                  {newCards.map((card, index) => (
                    <motion.div
                      key={`${card.value}${card.suit}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.15 }}
                    >
                      <CardDisplay card={card} />
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  onClick={handleContinue}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl font-bold transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Increíble! 🤯
                </motion.button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✨🎩✨
                </motion.div>

                <p className="text-xl text-gray-300 mb-4">
                  ¿Busca y busca... pero tu carta no está?
                </p>
                <p className="text-lg text-purple-400 mb-6">
                  ¡La magia de la mente es real! 🧙‍♂️
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    onClick={reset}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-colors"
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
                className="mt-6 p-4 bg-gray-800/50 rounded-xl border border-blue-500/30"
              >
                <h3 className="text-lg font-bold text-blue-400 mb-2">🎓 ¿Cómo funciona?</h3>
                <p className="text-gray-300 text-sm mb-4">
                  ¡El truco es muy simple pero muy efectivo!
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Cartas iniciales:</p>
                    <div className="flex gap-1 flex-wrap">
                      {initialCards.map((card) => (
                        <span key={`${card.value}${card.suit}`} className={`text-sm bg-white rounded px-1 ${card.color}`}>
                          {card.value}{card.suit}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Cartas finales:</p>
                    <div className="flex gap-1 flex-wrap">
                      {newCards.map((card) => (
                        <span key={`${card.value}${card.suit}`} className={`text-sm bg-white rounded px-1 ${card.color}`}>
                          {card.value}{card.suit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 text-sm">
                  <span className="text-blue-400 font-bold">¡TODAS las cartas son diferentes!</span> El cerebro humano no memoriza bien los detalles específicos de las cartas.
                  Solo recuerda que eligió &quot;una carta&quot;, y cuando no la ve en el segundo grupo, asume que fue eliminada.
                  Pero en realidad, ninguna de las cartas originales está en el segundo grupo.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
