import { motion } from 'framer-motion'
import { fadeUp, stagger, scaleIn, viewport } from '../lib/animations'
import TiltCard from './TiltCard'

const gradIcon = (
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M12 14l9-5-9-5-9 5 9 5z" />
    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
  </svg>
)

const certIcon = (
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
)

const bookIcon = (
  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
)

const education = [
  {
    degree: 'BSc (Hons), Textile and Apparel Engineering',
    institution: 'University of Moratuwa',
    period: 'Jun 2024 – Present',
    description:
      'Studying the science, engineering, and technology behind textiles and apparel — covering fibre science, fabric formation, garment manufacturing, and sustainable production.',
    highlights: ['Fabric Technology', 'Sustainable Production', 'Garment Engineering'],
    icon: gradIcon,
  },
  {
    degree: 'CIMA — Management Accounting',
    institution: 'Chartered Institute of Management Accountants',
    period: '2026 – Present',
    description:
      'Pursuing management accounting qualification, building financial management and business strategy skills alongside the engineering degree.',
    highlights: ['Management Accounting', 'Financial Management', 'Business Strategy'],
    icon: certIcon,
  },
  {
    degree: 'Advanced Certificate in Human Resource Management (HRM)',
    institution: 'Chartered Institute of Personnel Management (CIPM), Sri Lanka',
    period: '2024',
    description:
      'Completed an advanced certification covering core HR principles including recruitment, employee relations, performance management, and organisational behaviour.',
    highlights: ['Leadership & Communication', 'HR Management', 'Organisational Behaviour'],
    icon: certIcon,
  },
  {
    degree: 'G.C.E. Advanced Level — Physical Science Stream',
    institution: 'Southlands College, Galle',
    period: '2022',
    description: 'Results: 1A, 2B',
    highlights: ['Physical Science'],
    icon: bookIcon,
  },
  {
    degree: 'G.C.E. Ordinary Level',
    institution: 'Southlands College, Galle',
    period: '2018',
    description: "Results: 9 A's",
    highlights: [],
    icon: bookIcon,
  },
]

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-6 bg-slate-900 overflow-hidden">
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)' }} />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto relative">
        <motion.div className="text-center mb-14" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-2">My Background</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-white">Education</motion.h2>
          <motion.div variants={scaleIn} className="mt-3 mx-auto h-1 rounded-full w-14"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }} />
        </motion.div>

        <motion.div className="grid md:grid-cols-2 gap-8" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          {education.map((edu, i) => (
            <motion.div key={i} variants={fadeUp}>
              <TiltCard className="glass-card rounded-2xl p-7 h-full" intensity={8}>
                <div className="flex items-start gap-4 mb-5">
                  <motion.div
                    className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center shadow-md"
                    style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)', boxShadow: '0 4px 16px rgba(99,102,241,0.35)' }}
                    whileHover={{ rotate: 8, scale: 1.1 }}
                  >
                    {edu.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-snug">{edu.degree}</h3>
                    <p className="text-transparent bg-clip-text text-sm font-medium mt-0.5"
                      style={{ backgroundImage: 'linear-gradient(90deg, #60a5fa, #818cf8)' }}>
                      {edu.institution}
                    </p>
                  </div>
                </div>
                <span className="inline-block text-xs text-slate-400 bg-slate-700/50 border border-slate-600/50 px-3 py-1 rounded-full mb-4">
                  {edu.period}
                </span>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{edu.description}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((h) => (
                    <span key={h} className="text-xs font-medium text-indigo-400 bg-indigo-950/60 border border-indigo-900/50 px-3 py-1 rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
