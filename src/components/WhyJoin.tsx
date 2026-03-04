import { motion } from 'framer-motion'
import { Users, PartyPopper, Rocket } from 'lucide-react'
import { useAnimatedCounter } from '../hooks/useAnimatedCounter'

const reasons = [
  {
    icon: Users,
    number: 1,
    title: 'Vrienden voor het leven',
    description: 'Je studietijd is meer dan alleen colleges. Bij een studievereniging ontmoet je mensen die dezelfde passie delen en bouw je vriendschappen op die verder gaan dan je diploma.',
    color: '#10b981',
  },
  {
    icon: PartyPopper,
    number: 2,
    title: 'Onvergetelijke events',
    description: 'Van legendarische feestjes tot inspirerende gastsprekers, van studiereizen tot sporttoernooien. Er is altijd iets te doen en het is altijd vet.',
    color: '#8b5cf6',
  },
  {
    icon: Rocket,
    number: 3,
    title: 'Boost je carrière',
    description: 'Netwerken met bedrijven, workshops volgen en bestuurservaring opdoen. Je CV wordt een stuk indrukwekkender en je staat sterker op de arbeidsmarkt.',
    color: '#3b82f6',
  },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const { count, ref } = useAnimatedCounter(target, 2500)
  return (
    <div ref={ref} className="text-center">
      <span className="text-4xl md:text-5xl font-black text-[#1a1a1a]">{count}+</span>
      <p className="text-gray-600 mt-1 text-sm font-semibold">{suffix}</p>
    </div>
  )
}

export function WhyJoin() {
  return (
    <section className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #fafafa 0%, #f0fdf4 30%, #faf5ff 70%, #fafafa 100%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-black text-center text-[#1a1a1a] mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Waarom lid worden?
        </motion.h2>

        <div className="space-y-16 md:space-y-24">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.number}
              className="relative flex flex-col md:flex-row items-start gap-6 md:gap-10"
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <span
                className="absolute -left-4 md:-left-8 top-0 text-[120px] md:text-[200px] font-black leading-none select-none pointer-events-none"
                style={{ color: reason.color, opacity: 0.07 }}
              >
                {reason.number}
              </span>

              <div
                className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center relative z-10"
                style={{ backgroundColor: reason.color + '15' }}
              >
                <reason.icon className="w-8 h-8 md:w-10 md:h-10" style={{ color: reason.color }} />
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-3">{reason.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed max-w-xl">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-24 flex flex-wrap justify-center gap-12 md:gap-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Counter target={500} suffix="actieve leden" />
          <Counter target={100} suffix="events per jaar" />
          <Counter target={29} suffix="verenigingen" />
        </motion.div>
      </div>
    </section>
  )
}
