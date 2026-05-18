import { motion } from 'framer-motion'
import { fadeUp, stagger, scaleIn, viewport } from '../lib/animations'
import TiltCard from './TiltCard'

const skillGroups = [
  {
    category: 'Textile & Apparel',
    skills: [
      { name: 'Fabric Technology', level: 80 },
      { name: 'Garment Manufacturing', level: 75 },
      { name: 'Sustainable Textiles', level: 70 },
      { name: 'Fibre Science', level: 72 },
    ],
  },
  {
    category: 'Professional',
    skills: [
      { name: 'HR Management', level: 78 },
      { name: 'Leadership', level: 82 },
      { name: 'Communication', level: 85 },
      { name: 'Team Collaboration', level: 88 },
    ],
  },
  {
    category: 'Tools & Software',
    skills: [
      { name: 'Microsoft Office', level: 85 },
      { name: 'Adobe Illustrator', level: 60 },
      { name: 'Research & Analysis', level: 75 },
      { name: 'Project Management', level: 70 },
    ],
  },
]

function SkillBar({ name, level, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="text-xs font-semibold text-indigo-400">{level}%</span>
      </div>
      <div className="h-2 bg-slate-700/60 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6 bg-slate-950 overflow-hidden">
      <div className="absolute top-10 left-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto relative">
        <motion.div className="text-center mb-14" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-2">What I Bring</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-white">Skills</motion.h2>
          <motion.div variants={scaleIn} className="mt-3 mx-auto h-1 rounded-full w-14"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }} />
        </motion.div>

        <motion.div className="grid md:grid-cols-3 gap-8" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          {skillGroups.map((group) => (
            <motion.div key={group.category} variants={fadeUp}>
              <TiltCard className="glass-card rounded-2xl p-7 h-full" intensity={7}>
                <h3 className="text-base font-bold text-white mb-6 pb-3 border-b border-white/10">
                  {group.category}
                </h3>
                <div className="flex flex-col gap-5">
                  {group.skills.map((skill, i) => (
                    <SkillBar key={skill.name} {...skill} index={i} />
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
