import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/60 py-8 px-6 text-center text-sm">
      <motion.p
        className="mb-1 text-slate-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Designed &amp; built by{' '}
        <span className="font-medium text-transparent bg-clip-text"
          style={{ backgroundImage: 'linear-gradient(90deg, #60a5fa, #818cf8)' }}>
          Tarini Kalansooriya
        </span>
      </motion.p>
      <p className="text-slate-700 text-xs">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  )
}
