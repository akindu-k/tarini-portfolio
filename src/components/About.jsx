import { motion } from 'framer-motion'
import { fadeUp, slideLeft, slideRight, stagger, scaleIn, viewport } from '../lib/animations'
import TiltCard from './TiltCard'

const interests = [
  { label: 'Merchandising', icon: '🛍️' },
  { label: 'Product Development', icon: '🧵' },
  { label: 'Supplier Management', icon: '🤝' },
  { label: 'Leadership', icon: '🌟' },
  { label: 'Public Speaking', icon: '🎤' },
  { label: 'Documentation', icon: '📝' },
]

const achievements = [
  'Best Pillar Member — Jan 2025, Corporate Development Pillar, MoraSpirit Initiative',
  'Speech Crafters Program graduate, Colombo Toastmasters Club',
  'House Captain — Southlands College, Galle',
  'Skills for Work — personal grooming & soft skills workshop',
]

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6 bg-slate-900 overflow-hidden">
      {/* Background blobs for glassmorphism depth */}
      <div className="absolute top-16 -left-24 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.09) 0%, transparent 70%)' }} />
      <div className="absolute bottom-16 -right-24 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto relative">
        <motion.div className="text-center mb-14" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-2">Get to Know Me</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-white">About Me</motion.h2>
          <motion.div variants={scaleIn} className="mt-3 mx-auto h-1 rounded-full w-14"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }} />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-14 items-center">
          <motion.div className="shrink-0 w-full md:w-80" variants={slideLeft} initial="hidden" whileInView="visible" viewport={viewport}>
            <TiltCard className="glass-card rounded-2xl p-8 text-center" intensity={8}>
              <motion.div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-5 border-4 border-white/10 shadow-md"
                whileHover={{ scale: 1.05 }}>
                <img src="/tarini.jpeg" alt="Tarini Kalansooriya" className="w-full h-full object-cover object-top" />
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-1">Tarini Kalansooriya</h3>
              <p className="text-transparent bg-clip-text text-sm font-medium mb-4"
                style={{ backgroundImage: 'linear-gradient(90deg, #60a5fa, #818cf8)' }}>
                Textile &amp; Apparel Engineering
              </p>
              <div className="flex flex-col gap-2 text-sm text-slate-400">
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Galle, Sri Lanka
                </span>
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  University of Moratuwa
                </span>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div className="flex-1" variants={slideRight} initial="hidden" whileInView="visible" viewport={viewport}>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Enthusiastic and hardworking undergraduate pursuing a BSc (Hons) in Textile and Apparel Engineering
              at the University of Moratuwa, while pursuing CIMA, with a strong interest in merchandising, product
              development, and apparel management. Possesses industry exposure and practical knowledge in apparel
              production processes, product development, sourcing, and cross-functional collaboration.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Demonstrated leadership through active involvement in student organizations and university
              activities, with strong communication, teamwork, planning, and problem-solving skills. Passionate
              about contributing to the apparel industry through continuous learning, innovation, and effective
              management practices.
            </p>
            <motion.div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
              {interests.map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04 }}
                  className="flex items-center gap-2 glass-card rounded-xl px-3 py-2 text-sm text-slate-300 font-medium cursor-default"
                >
                  <span>{item.icon}</span>
                  {item.label}
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}>
              <h3 className="text-sm font-bold text-white uppercase tracking-wide mb-3">Achievements &amp; Recognition</h3>
              <ul className="flex flex-col gap-2">
                {achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
