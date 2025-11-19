'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Question {
  question: string;
  options: string[];
  correct: number;
  category: 'HTML' | 'CSS' | 'JavaScript';
}

const questions: Question[] = [
  // HTML Questions
  {
    question: '¿Qué etiqueta HTML se usa para crear un enlace?',
    options: ['<link>', '<a>', '<href>', '<url>'],
    correct: 1,
    category: 'HTML'
  },
  {
    question: '¿Qué significa HTML?',
    options: ['Hyper Text Markup Language', 'Home Tool Markup Language', 'Hyperlinks Text Mark Language', 'Hyper Tool Multi Language'],
    correct: 0,
    category: 'HTML'
  },
  {
    question: '¿Cuál es la etiqueta correcta para insertar una imagen?',
    options: ['<image src="...">', '<img src="...">', '<picture src="...">', '<src img="...">'],
    correct: 1,
    category: 'HTML'
  },
  {
    question: '¿Qué etiqueta se usa para el título más grande?',
    options: ['<head>', '<h6>', '<heading>', '<h1>'],
    correct: 3,
    category: 'HTML'
  },
  {
    question: '¿Cuál etiqueta crea una lista ordenada?',
    options: ['<ul>', '<list>', '<ol>', '<dl>'],
    correct: 2,
    category: 'HTML'
  },
  {
    question: '¿Dónde se coloca el código JavaScript en HTML?',
    options: ['<script>', '<javascript>', '<js>', '<code>'],
    correct: 0,
    category: 'HTML'
  },
  {
    question: '¿Qué atributo especifica una URL alternativa para una imagen?',
    options: ['src', 'alt', 'title', 'href'],
    correct: 1,
    category: 'HTML'
  },

  // CSS Questions
  {
    question: '¿Qué propiedad CSS cambia el color del texto?',
    options: ['text-color', 'font-color', 'color', 'text-style'],
    correct: 2,
    category: 'CSS'
  },
  {
    question: '¿Cómo seleccionas un elemento con id="demo"?',
    options: ['.demo', '#demo', 'demo', '*demo'],
    correct: 1,
    category: 'CSS'
  },
  {
    question: '¿Qué propiedad CSS controla el tamaño del texto?',
    options: ['text-size', 'font-size', 'text-style', 'font-style'],
    correct: 1,
    category: 'CSS'
  },
  {
    question: '¿Cómo seleccionas elementos con clase "intro"?',
    options: ['#intro', '.intro', 'intro', '*intro'],
    correct: 1,
    category: 'CSS'
  },
  {
    question: '¿Qué propiedad añade espacio dentro de un elemento?',
    options: ['margin', 'spacing', 'padding', 'border'],
    correct: 2,
    category: 'CSS'
  },
  {
    question: '¿Cuál es el valor por defecto de position?',
    options: ['relative', 'fixed', 'absolute', 'static'],
    correct: 3,
    category: 'CSS'
  },
  {
    question: '¿Qué propiedad CSS hace un elemento flexible?',
    options: ['display: flex', 'display: block', 'display: grid', 'display: inline'],
    correct: 0,
    category: 'CSS'
  },

  // JavaScript Questions
  {
    question: '¿Cómo declaras una variable en JavaScript?',
    options: ['variable x', 'v x', 'let x', 'var: x'],
    correct: 2,
    category: 'JavaScript'
  },
  {
    question: '¿Cuál es el resultado de: typeof []?',
    options: ['array', 'object', 'list', 'undefined'],
    correct: 1,
    category: 'JavaScript'
  },
  {
    question: '¿Qué método añade un elemento al final de un array?',
    options: ['add()', 'push()', 'append()', 'insert()'],
    correct: 1,
    category: 'JavaScript'
  },
  {
    question: '¿Cómo escribes un comentario en JavaScript?',
    options: ['<!-- comentario -->', '// comentario', '# comentario', '** comentario **'],
    correct: 1,
    category: 'JavaScript'
  },
  {
    question: '¿Qué operador compara valor Y tipo?',
    options: ['==', '===', '!=', '='],
    correct: 1,
    category: 'JavaScript'
  },
  {
    question: '¿Cuál es el resultado de: 2 + "2"?',
    options: ['4', '22', 'Error', 'NaN'],
    correct: 1,
    category: 'JavaScript'
  },
  {
    question: '¿Qué método convierte JSON a objeto JavaScript?',
    options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.toObject()'],
    correct: 0,
    category: 'JavaScript'
  },
  {
    question: '¿Cómo se crea una función flecha?',
    options: ['function => {}', '() => {}', 'function() {}', '=> function()'],
    correct: 1,
    category: 'JavaScript'
  },
  {
    question: '¿Qué método elimina el último elemento de un array?',
    options: ['pop()', 'remove()', 'delete()', 'shift()'],
    correct: 0,
    category: 'JavaScript'
  },
  {
    question: '¿Cuál es el resultado de: Boolean("")?',
    options: ['true', 'false', 'null', 'undefined'],
    correct: 1,
    category: 'JavaScript'
  },
];

interface SecretQuizProps {
  children: React.ReactNode;
  onCorrect: () => void;
  isRevealed: boolean;
}

export default function SecretQuiz({ children, onCorrect, isRevealed }: SecretQuizProps) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);

  const getRandomQuestion = () => {
    const randomIndex = Math.floor(Math.random() * questions.length);
    return questions[randomIndex];
  };

  const handleRevealClick = () => {
    if (isRevealed) {
      onCorrect(); // Toggle off
    } else {
      setCurrentQuestion(getRandomQuestion());
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowQuiz(true);
    }
  };

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return; // Already answered

    setSelectedAnswer(index);
    const correct = index === currentQuestion?.correct;
    setIsCorrect(correct);

    if (correct) {
      setTimeout(() => {
        setShowQuiz(false);
        onCorrect();
      }, 1500);
    } else {
      setAttempts(prev => prev + 1);
      setTimeout(() => {
        setCurrentQuestion(getRandomQuestion());
        setSelectedAnswer(null);
        setIsCorrect(null);
      }, 2000);
    }
  };

  const categoryColors = {
    'HTML': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    'CSS': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'JavaScript': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  };

  return (
    <>
      <motion.button
        onClick={handleRevealClick}
        className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isRevealed ? 'Ocultar secreto' : 'Revelar secreto 🔍'}
      </motion.button>

      <AnimatePresence>
        {showQuiz && currentQuestion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowQuiz(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-4">
                <span className="text-3xl mb-2 block">🔐</span>
                <h3 className="text-xl font-bold text-purple-400" style={{ fontFamily: 'var(--font-fredoka)' }}>
                  ¡Responde para desbloquear!
                </h3>
                {attempts > 0 && (
                  <p className="text-sm text-gray-500 mt-1">
                    Intentos: {attempts}
                  </p>
                )}
              </div>

              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 border ${categoryColors[currentQuestion.category]}`}>
                {currentQuestion.category}
              </div>

              <p className="text-gray-200 mb-4 font-medium">
                {currentQuestion.question}
              </p>

              <div className="space-y-2">
                {currentQuestion.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      selectedAnswer === null
                        ? 'bg-gray-800 border-gray-700 hover:border-purple-500 hover:bg-gray-750'
                        : selectedAnswer === index
                          ? isCorrect
                            ? 'bg-green-500/20 border-green-500 text-green-400'
                            : 'bg-red-500/20 border-red-500 text-red-400'
                          : index === currentQuestion.correct && selectedAnswer !== null
                            ? 'bg-green-500/20 border-green-500 text-green-400'
                            : 'bg-gray-800 border-gray-700 opacity-50'
                    }`}
                    whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                  >
                    <span className="text-gray-400 mr-2">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </motion.button>
                ))}
              </div>

              {isCorrect !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 p-3 rounded-lg text-center ${
                    isCorrect
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <span className="text-2xl">✅</span>
                      <p className="font-bold">¡Correcto! Desbloqueando secreto...</p>
                    </>
                  ) : (
                    <>
                      <span className="text-2xl">❌</span>
                      <p className="font-bold">Incorrecto. ¡Intenta con otra pregunta!</p>
                    </>
                  )}
                </motion.div>
              )}

              <button
                onClick={() => setShowQuiz(false)}
                className="mt-4 text-gray-500 hover:text-gray-400 text-sm w-full"
              >
                Cancelar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </>
  );
}
