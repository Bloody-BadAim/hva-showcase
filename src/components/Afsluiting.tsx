import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { Confetti } from './Confetti'

export function Afsluiting() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="relative py-24 md:py-32 px-6 text-center overflow-hidden">
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background: 'linear-gradient(135deg, #d1fae5, #dbeafe, #ede9fe, #fef3c7, #fce7f3, #fee2e2)',
          backgroundSize: '400% 400%',
        }}
      />

      <Confetti />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Klaar om erbij te horen?
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Zoek je studievereniging op en word lid.{' '}
          <span className="font-semibold text-[#1a1a1a]">Je toekomstige vrienden wachten op je.</span>
        </motion.p>

        <motion.button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a1a1a] text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowUp className="w-5 h-5" />
          Terug naar boven
        </motion.button>
      </div>
    </section>
  )
}
