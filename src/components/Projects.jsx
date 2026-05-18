import { motion } from 'framer-motion'
import { fadeUp, stagger, scaleIn, viewport } from '../lib/animations'
import TiltCard from './TiltCard'

const projects = [
  {
    title: 'Sustainable Fabric Research',
    description:
      'Explored eco-friendly fabric alternatives and their manufacturing processes, with a focus on reducing environmental impact in the textile supply chain.',
    tags: ['Research', 'Sustainability', 'Textiles'],
    emoji: '🌿',
    status: 'Ongoing',
  },
  {
    title: 'Garment Quality Analysis',
    description:
      'Conducted a comparative study on quality control methods in garment manufacturing, analyzing industry standards and best practices for defect reduction.',
    tags: ['Quality Control', 'Manufacturing', 'Analysis'],
    emoji: '👗',
    status: 'Completed',
  },
  {
    title: 'HR Policy Framework',
    description:
      'Developed a comprehensive HR policy framework as part of CIPM coursework, covering recruitment, performance management, and employee retention strategies.',
    tags: ['HR Management', 'Policy', 'Leadership'],
    emoji: '📋',
    status: 'Completed',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6 bg-slate-900 overflow-hidden">
      <div className="absolute -top-16 -left-16 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)' }} />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto relative">
        <motion.div className="text-center mb-14" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-2">My Work</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-white">Projects</motion.h2>
          <motion.div variants={scaleIn} className="mt-3 mx-auto h-1 rounded-full w-14"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }} />
        </motion.div>

        <motion.div className="grid md:grid-cols-3 gap-8" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          {projects.map((project) => (
            <motion.div key={project.title} variants={fadeUp}>
              <TiltCard className="glass-card rounded-2xl p-7 flex flex-col h-full" intensity={9}>
                <motion.div
                  className="text-4xl mb-4 w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                  transition={{ duration: 0.4 }}
                >
                  {project.emoji}
                </motion.div>

                <div className="flex items-start justify-between mb-3 gap-2">
                  <h3 className="text-base font-bold text-white leading-snug">{project.title}</h3>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${
                    project.status === 'Ongoing'
                      ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-900/60'
                      : 'bg-indigo-950/60 text-indigo-400 border border-indigo-900/50'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium text-blue-400 bg-blue-950/50 border border-blue-900/50 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="text-center text-slate-600 text-sm mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ delay: 0.4 }}
        >
          More projects coming soon — stay tuned!
        </motion.p>
      </div>
    </section>
  )
}
