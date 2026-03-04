import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FloatingBlobs } from './FloatingBlobs'

const titleWords = ['Ontdek', 'jouw', 'studievereniging']

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background: 'linear-gradient(135deg, #fef3c7, #fce7f3, #dbeafe, #ede9fe, #d1fae5)',
          backgroundSize: '400% 400%',
        }}
      />

      <FloatingBlobs />

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#1a1a1a] mb-6 leading-tight">
          {titleWords.map((word, i) => (
            <motion.span
              key={word}
              className="inline-block mr-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.6, ease: 'easeOut' }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          29 verenigingen. 6 faculteiten. Duizenden studenten.{' '}
          <span className="font-semibold text-[#1a1a1a]">Welke past bij jou?</span>
        </motion.p>
      </div>

      <motion.div
        className="absolute bottom-12 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <span className="text-sm text-gray-600 font-medium">Scroll om te ontdekken</span>
        <ChevronDown className="w-6 h-6 text-gray-500 animate-bounce-arrow" />
      </motion.div>
    </section>
  )
}
