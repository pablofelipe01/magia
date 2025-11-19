'use client';

import { motion } from 'framer-motion';
import TrickCard from '@/components/TrickCard';
import Link from 'next/link';

const tricks = [
  {
    id: 'numero-1089',
    emoji: '🔢',
    title: 'El Número Mágico 1089',
    description: 'Dame cualquier número de 3 dígitos y siempre llegaré al mismo resultado misterioso...',
    difficulty: 'Fácil' as const,
    color: 'purple',
  },
  {
    id: 'carta-fantasma',
    emoji: '🃏',
    title: 'La Carta Fantasma',
    description: 'Piensa en una carta y la haré desaparecer usando poderes psíquicos...',
    difficulty: 'Fácil' as const,
    color: 'blue',
  },
  {
    id: 'adivina-edad',
    emoji: '🎂',
    title: 'Adivina tu Edad',
    description: 'Con solo unos cálculos matemáticos puedo descubrir tu edad exacta...',
    difficulty: 'Medio' as const,
    color: 'pink',
  },
  {
    id: 'simbolo-misterioso',
    emoji: '🔮',
    title: 'El Símbolo Misterioso',
    description: 'Piensa en un número y adivinaré el símbolo que elegiste telepáticamente...',
    difficulty: 'Medio' as const,
    color: 'cyan',
  },
  {
    id: 'calendario-mental',
    emoji: '📅',
    title: 'El Calendario Mental',
    description: 'Dime tu fecha de nacimiento y revelaré secretos ocultos sobre ti...',
    difficulty: 'Difícil' as const,
    color: 'gold',
  },
  {
    id: 'prediccion-total',
    emoji: '🌟',
    title: 'La Predicción Total',
    description: 'Antes de empezar ya sé el resultado... ¿Coincidencia? No lo creo...',
    difficulty: 'Difícil' as const,
    color: 'purple',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Mystical Genio Section */}
          <div className="relative w-full max-w-lg mx-auto mb-8">
            {/* Smoke/Mist Effects - Left */}
            <motion.div
              className="absolute -left-10 top-1/2 -translate-y-1/2 w-32 h-64 bg-gradient-to-r from-purple-600/30 via-purple-500/20 to-transparent blur-3xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                x: [-10, 10, -10],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Smoke/Mist Effects - Right */}
            <motion.div
              className="absolute -right-10 top-1/2 -translate-y-1/2 w-32 h-64 bg-gradient-to-l from-cyan-600/30 via-blue-500/20 to-transparent blur-3xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                x: [10, -10, 10],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />

            {/* Mystical Glow Behind */}
            <motion.div
              className="absolute inset-0 bg-gradient-radial from-purple-600/40 via-purple-900/20 to-transparent blur-2xl"
              animate={{
                opacity: [0.4, 0.8, 0.4],
                scale: [0.8, 1.1, 0.8],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Sparkles */}
            {[
              { left: '25%', top: '20%' },
              { left: '75%', top: '15%' },
              { left: '15%', top: '60%' },
              { left: '85%', top: '50%' },
              { left: '40%', top: '80%' },
              { left: '60%', top: '35%' },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-300 rounded-full"
                style={pos}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Magic Circle */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-gradient-to-t from-purple-500/50 to-transparent blur-xl rounded-full"
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scaleX: [1, 1.3, 1],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Video in Circular Frame */}
            <motion.div
              className="relative w-48 h-48 md:w-64 md:h-64 mx-auto z-10"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Outer Glow Ring */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 p-1"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ filter: 'blur(4px)' }}
              />

              {/* Border Ring */}
              <div className="absolute inset-1 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 p-1">
                {/* Video Container */}
                <div className="relative w-full h-full rounded-full overflow-hidden bg-gray-900">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src="/video1.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>

              {/* Animated Smoke Ring Around */}
              <motion.div
                className="absolute -inset-4 rounded-full border-4 border-purple-500/30"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -inset-8 rounded-full border-2 border-cyan-500/20"
                animate={{
                  scale: [1.1, 1, 1.1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Rising Smoke from Bottom */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-32 bg-gradient-to-t from-purple-500/40 via-purple-400/20 to-transparent blur-2xl"
              animate={{
                y: [0, -30, 0],
                opacity: [0.5, 0.8, 0.5],
                scaleY: [1, 1.5, 1],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <motion.p
            className="text-xl md:text-2xl text-purple-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Tu Profesor Psíquico
          </motion.p>

          <motion.p
            className="text-gray-400 mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            ¿Crees que puedo leer tu mente? Elige un truco y prepárate para quedarte asombrado...
          </motion.p>
        </motion.div>

        {/* Trick Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {tricks.map((trick, index) => (
            <motion.div
              key={trick.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <TrickCard {...trick} />
            </motion.div>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.footer
          className="text-center text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="mb-2">
            ¿Quieres saber cómo funcionan estos trucos?
            <span className="text-purple-400"> Cada truco tiene un botón &quot;Revelar Secreto&quot;</span>
          </p>
          <Link
            href="/about"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            Sobre el Mago →
          </Link>
        </motion.footer>
      </div>
    </main>
  );
}
