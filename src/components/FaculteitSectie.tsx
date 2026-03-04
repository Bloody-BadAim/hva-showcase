import { motion } from 'framer-motion'
import type { Faculteit, Studievereniging } from '../lib/types'
import { SVCard } from './SVCard'
import { funFacts } from '../data/seed'
import { getContrastText, getTagBackground, getDarkerShade } from '../lib/colors'

interface Props {
  faculteit: Faculteit
  studieverenigingen: Studievereniging[]
}

export function FaculteitSectie({ faculteit, studieverenigingen }: Props) {
  const svs = studieverenigingen.filter(sv => sv.faculteitId === faculteit.id)
  const facts = funFacts[faculteit.id] || []
  const bannerText = getContrastText(faculteit.accentKleur)

  return (
    <section
      id={`faculteit-${faculteit.id}`}
      className="py-20 md:py-28 px-6"
      style={{ backgroundColor: getTagBackground(faculteit.accentKleur) }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="rounded-2xl p-6 md:p-10 mb-12"
          style={{ backgroundColor: faculteit.accentKleur, color: bannerText }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-4xl md:text-5xl mb-3 block">{faculteit.emoji}</span>
          <h2 className="text-2xl md:text-4xl font-black leading-tight">
            {faculteit.naam}
          </h2>
          <p className="mt-2 text-lg" style={{ color: bannerText, opacity: 0.8 }}>
            {svs.length} studievereniging{svs.length !== 1 ? 'en' : ''}
          </p>
        </motion.div>

        <div className="space-y-6">
          {svs.map((sv, index) => (
            <div key={sv.id}>
              <SVCard sv={sv} accentKleur={faculteit.accentKleur} index={index} />

              {facts[index] && index < svs.length - 1 && (
                <motion.div
                  className="my-8 py-4 px-6 rounded-xl text-center italic text-lg"
                  style={{
                    backgroundColor: getTagBackground(faculteit.accentKleur),
                    color: getDarkerShade(faculteit.accentKleur, 0.5),
                  }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  {facts[index]}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
