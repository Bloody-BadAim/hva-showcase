import { motion } from 'framer-motion'
import { Mail, Globe, Instagram, Linkedin } from 'lucide-react'
import type { Studievereniging } from '../lib/types'
import { getContrastText, getDarkerShade, getTagBackground } from '../lib/colors'

interface Props {
  sv: Studievereniging
  accentKleur: string
  index: number
}

export function SVCard({ sv, accentKleur, index }: Props) {
  const initials = sv.naam
    .replace(/^(SV |A\.S\.V\. |S\.)/, '')
    .slice(0, 2)
    .toUpperCase()

  const opleidingen = sv.opleidingen.split(',').map(s => s.trim())
  const initialsTextColor = getContrastText(accentKleur)
  const tagTextColor = getDarkerShade(accentKleur, 0.55)
  const tagBg = getTagBackground(accentKleur)
  const buttonTextColor = getContrastText(accentKleur)

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 md:p-8 group"
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
    >
      <div className="flex flex-col sm:flex-row gap-5 md:gap-8">
        <div className="flex-shrink-0">
          <div
            className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center font-black text-xl md:text-2xl"
            style={{ backgroundColor: accentKleur, color: initialsTextColor }}
          >
            {initials}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl md:text-2xl font-bold text-[#1a1a1a] mb-2">{sv.naam}</h3>
          <p className="text-gray-700 leading-relaxed mb-4">{sv.beschrijving}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {opleidingen.map(opl => (
              <span
                key={opl}
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: tagBg,
                  color: tagTextColor,
                }}
              >
                {opl}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {sv.email && (
              <a
                href={`mailto:${sv.email}`}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title={sv.email}
              >
                <Mail className="w-5 h-5 text-gray-500 hover:text-gray-700" />
              </a>
            )}
            {sv.websiteUrl && (
              <a
                href={sv.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-sm font-medium transition-transform hover:scale-105"
                style={{ backgroundColor: accentKleur, color: buttonTextColor }}
              >
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Website
                </span>
              </a>
            )}
            {sv.instagramUrl && (
              <a
                href={sv.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Instagram className="w-5 h-5 text-gray-500 hover:text-gray-700" />
              </a>
            )}
            {sv.linkedinUrl && (
              <a
                href={sv.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-gray-500 hover:text-gray-700" />
              </a>
            )}
            {!sv.websiteUrl && !sv.instagramUrl && !sv.linkedinUrl && sv.email && (
              <a
                href={`mailto:${sv.email}`}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-transform hover:scale-105"
                style={{ backgroundColor: accentKleur, color: buttonTextColor }}
              >
                Contact
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
