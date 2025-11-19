'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function About() {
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
            className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            Sobre el Mago 🎩
          </h1>
        </motion.div>

        {/* Content */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* About Section */}
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 md:p-8">
            <motion.div
              className="text-6xl text-center mb-6"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🧙‍♂️
            </motion.div>

            <h2 className="text-2xl font-bold text-purple-400 mb-4 text-center" style={{ fontFamily: 'var(--font-fredoka)' }}>
              ¿Quién creó esta magia?
            </h2>

            <p className="text-gray-300 mb-4 text-center">
              Esta aplicación fue creada para demostrar que las matemáticas pueden ser
              <span className="text-purple-400 font-bold"> divertidas y mágicas</span>.
            </p>

            <p className="text-gray-400 text-sm text-center mb-6">
              Perfecta para profesores que quieren sorprender a sus estudiantes
              y enseñarles que detrás de cada &quot;truco&quot; hay lógica y matemáticas.
            </p>

            <div className="border-t border-gray-700 pt-6">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">¿Para qué sirve?</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✨</span>
                  <span>Introducir conceptos matemáticos de forma entretenida</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✨</span>
                  <span>Captar la atención de estudiantes de 9-16 años</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✨</span>
                  <span>Mostrar que las matemáticas están en todas partes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">✨</span>
                  <span>Fomentar el pensamiento lógico y la curiosidad</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Educational Value */}
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-pink-400 mb-4" style={{ fontFamily: 'var(--font-fredoka)' }}>
              📚 Valor Educativo
            </h2>

            <div className="grid gap-4">
              <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/20">
                <h4 className="font-bold text-purple-400 mb-1">Álgebra</h4>
                <p className="text-gray-400 text-sm">Los trucos de edad y 1089 usan operaciones algebraicas básicas.</p>
              </div>

              <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                <h4 className="font-bold text-blue-400 mb-1">Propiedades de los números</h4>
                <p className="text-gray-400 text-sm">El símbolo misterioso enseña sobre múltiplos y divisibilidad.</p>
              </div>

              <div className="bg-pink-500/10 rounded-lg p-4 border border-pink-500/20">
                <h4 className="font-bold text-pink-400 mb-1">Psicología cognitiva</h4>
                <p className="text-gray-400 text-sm">La carta fantasma muestra cómo funciona la memoria humana.</p>
              </div>

              <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/20">
                <h4 className="font-bold text-cyan-400 mb-1">Pensamiento crítico</h4>
                <p className="text-gray-400 text-sm">Revelar los secretos fomenta el análisis y la deducción.</p>
              </div>
            </div>
          </div>

          {/* Tips for Teachers */}
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4" style={{ fontFamily: 'var(--font-fredoka)' }}>
              💡 Tips para Profesores
            </h2>

            <ol className="text-gray-300 space-y-3 text-sm list-decimal list-inside">
              <li>
                <span className="font-bold text-yellow-400">Genera misterio:</span> No reveles el secreto inmediatamente. Deja que los estudiantes intenten adivinar.
              </li>
              <li>
                <span className="font-bold text-yellow-400">Hazlo participativo:</span> Pide voluntarios para ingresar los números.
              </li>
              <li>
                <span className="font-bold text-yellow-400">Conecta con el currículo:</span> Después de cada truco, explica la matemática detrás.
              </li>
              <li>
                <span className="font-bold text-yellow-400">Reta a tus estudiantes:</span> Pídeles que creen sus propios trucos matemáticos.
              </li>
              <li>
                <span className="font-bold text-yellow-400">Úsalo como introducción:</span> Perfecto para comenzar una clase sobre álgebra o probabilidad.
              </li>
            </ol>
          </div>

          {/* Credits */}
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">
              Creado con ❤️ para la educación
            </p>
            <p className="text-gray-500 text-xs">
              Next.js • Tailwind CSS • Framer Motion
            </p>
            <motion.div
              className="mt-4 text-2xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌟
            </motion.div>
          </div>

          {/* Back to tricks */}
          <div className="text-center">
            <Link href="/">
              <motion.button
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl font-bold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ¡Volver a la magia! ✨
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
