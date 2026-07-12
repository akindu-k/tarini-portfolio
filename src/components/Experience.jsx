import { motion } from 'framer-motion'
import { fadeUp, stagger, scaleIn, viewport } from '../lib/animations'
import TiltCard from './TiltCard'

const experiences = [
  {
    role: 'Secretary',
    company: 'Leo Club of University of Moratuwa',
    period: '2026/27',
    description:
      'Managing all club documentation and reporting, including meeting agendas, minutes, records, and submissions to the Leo District.',
    tags: ['Leadership', 'Documentation', 'Leo Club'],
  },
  {
    role: 'Industry Orientation Programme',
    company: 'MAS Unichela, Koggala EPZ',
    period: 'Apr 2026',
    description:
      'Factory visit covering production operations and quality assurance processes at MAS Holdings.',
    tags: ['Industry Visit', 'Production', 'Quality Assurance'],
  },
  {
    role: 'Assistant Secretary',
    company: 'Leo Club of University of Moratuwa',
    period: '2025/26',
    description:
      'Supported documentation and official reporting for nearly 100 projects across the Leoistic year. Prepared meeting agendas and minutes and maintained structured club records.',
    tags: ['Leadership', 'Documentation', 'Leo Club'],
  },
  {
    role: 'Field Visit',
    company: 'Ocean Lanka',
    period: 'Oct 2025',
    description:
      'Observed knitting mill operations and fabric production workflows firsthand at Ocean Lanka (Pvt) Ltd.',
    tags: ['Industry Visit', 'Knitting', 'Fabric Production'],
  },
  {
    role: 'Industry Orientation Programme',
    company: 'MAS Unichela, Koggala EPZ',
    period: 'Jan 2025',
    description:
      'Comprehensive exposure to factory operations: cutting, production, work-study, quality control, finishing, packaging, and fabric and accessory inspection.',
    tags: ['Industry Visit', 'Production', 'Quality Control'],
  },
  {
    role: 'Member, Corporate Development Pillar',
    company: 'MoraSpirit Initiative, University of Moratuwa',
    period: '2024/25',
    description:
      'Contributed to corporate development initiatives within the university; recognized as Best Pillar Member for January 2025.',
    tags: ['Leadership', 'Corporate Development', 'Community'],
  },
  {
    role: 'School Leadership Roles',
    company: 'Southlands College, Galle',
    period: '2017 – 2022',
    description:
      'Served as Junior and Senior Prefect and elected House Captain, leading student welfare and house activities.',
    tags: ['Leadership', 'School'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6 bg-slate-950 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 65%)' }} />

      <div className="max-w-6xl mx-auto relative">
        <motion.div className="text-center mb-14" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-2">What I've Done</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-white">Experience</motion.h2>
          <motion.div variants={scaleIn} className="mt-3 mx-auto h-1 rounded-full w-14"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }} />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-700/50 hidden md:block" />
          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <motion.div key={i} className="flex gap-8 items-start" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}>
                <motion.div
                  className="hidden md:flex shrink-0 w-12 h-12 rounded-full items-center justify-center shadow-lg z-10"
                  style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)', boxShadow: '0 4px 20px rgba(99,102,241,0.4)' }}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </motion.div>

                <div className="flex-1">
                  <TiltCard className="glass-card rounded-2xl p-7" intensity={6}>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                        <p className="text-transparent bg-clip-text font-medium"
                          style={{ backgroundImage: 'linear-gradient(90deg, #60a5fa, #818cf8)' }}>
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-xs text-slate-400 whitespace-nowrap bg-slate-700/60 px-3 py-1 rounded-full border border-slate-600/60 self-start">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="text-xs font-medium text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-900/50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
