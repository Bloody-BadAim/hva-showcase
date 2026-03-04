import { motion } from 'framer-motion'
import type { Faculteit } from '../lib/types'
import type { Studievereniging } from '../lib/types'
import { getContrastText } from '../lib/colors'

interface Props {
  faculteiten: Faculteit[]
  studieverenigingen: Studievereniging[]
}

export function FaculteitKiezer({ faculteiten, studieverenigingen }: Props) {
  function getSvCount(faculteitId: string) {
    return studieverenigingen.filter(sv => sv.faculteitId === faculteitId).length
  }

  function scrollToFaculteit(id: string) {
    const el = document.getElementById(`faculteit-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="py-24 md:py-32 px-6 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-black text-[#1a1a1a] mb-4">
            Kies je faculteit
          </h2>
          <p className="text-gray-600 text-lg">
            Elke faculteit heeft unieke studieverenigingen
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculteiten.map((fac, index) => {
            const textColor = getContrastText(fac.accentKleur)
            return (
              <motion.button
                key={fac.id}
                onClick={() => scrollToFaculteit(fac.id)}
                className="group relative rounded-3xl p-8 text-left overflow-hidden cursor-pointer"
                style={{ backgroundColor: fac.accentKleur, color: textColor }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    boxShadow: `0 20px 60px ${fac.accentKleur}60`,
                  }}
                />

                <div
                  className="absolute top-4 right-4 text-5xl md:text-6xl opacity-30 group-hover:opacity-50 transition-opacity"
                >
                  {fac.emoji}
                </div>

                <div className="relative z-10">
                  <span className="text-4xl mb-4 block">{fac.emoji}</span>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 leading-tight">
                    {fac.naam.replace('Faculteit ', '')}
                  </h3>
                  <p
                    className="text-sm font-medium"
                    style={{ color: textColor, opacity: 0.8 }}
                  >
                    {getSvCount(fac.id)} studievereniging{getSvCount(fac.id) !== 1 ? 'en' : ''}
                  </p>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
