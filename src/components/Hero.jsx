import { motion, useSpring, useTransform } from 'framer-motion'
import { fadeUp, stagger, slideRight } from '../lib/animations'
import { useMousePosition } from '../hooks/useMousePosition'

function Needle({ style }) {
  return (
    <motion.div style={style} className="absolute top-24 right-16 hidden lg:block">
      <svg width="32" height="110" viewBox="0 0 32 110" fill="none">
        <rect x="14" y="8" width="4" height="80" rx="2" fill="#818cf8" opacity="0.3" />
        <ellipse cx="16" cy="10" rx="4" ry="6" fill="none" stroke="#818cf8" strokeWidth="1.5" opacity="0.35" />
        <path d="M14 88 L16 104 L18 88Z" fill="#818cf8" opacity="0.3" />
      </svg>
    </motion.div>
  )
}

function Spool({ style }) {
  return (
    <motion.div style={style} className="absolute bottom-28 left-10 hidden lg:block">
      <svg width="56" height="64" viewBox="0 0 56 64" fill="none">
        <ellipse cx="28" cy="12" rx="22" ry="8" fill="none" stroke="#60a5fa" strokeWidth="1.5" opacity="0.25" />
        <rect x="6" y="12" width="44" height="36" rx="2" fill="none" stroke="#60a5fa" strokeWidth="1.5" opacity="0.25" />
        <ellipse cx="28" cy="48" rx="22" ry="8" fill="none" stroke="#60a5fa" strokeWidth="1.5" opacity="0.25" />
        <line x1="6" y1="22" x2="50" y2="22" stroke="#60a5fa" strokeWidth="1" opacity="0.18" />
        <line x1="6" y1="30" x2="50" y2="30" stroke="#60a5fa" strokeWidth="1" opacity="0.18" />
        <line x1="6" y1="38" x2="50" y2="38" stroke="#60a5fa" strokeWidth="1" opacity="0.18" />
      </svg>
    </motion.div>
  )
}

function Scissors({ style }) {
  return (
    <motion.div style={style} className="absolute top-36 left-24 hidden lg:block">
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <circle cx="14" cy="14" r="8" fill="none" stroke="#818cf8" strokeWidth="1.5" opacity="0.25" />
        <circle cx="14" cy="38" r="8" fill="none" stroke="#818cf8" strokeWidth="1.5" opacity="0.25" />
        <line x1="20" y1="20" x2="46" y2="46" stroke="#818cf8" strokeWidth="1.5" opacity="0.25" />
        <line x1="20" y1="32" x2="46" y2="6" stroke="#818cf8" strokeWidth="1.5" opacity="0.25" />
      </svg>
    </motion.div>
  )
}

export default function Hero() {
  const { x: mouseX, y: mouseY } = useMousePosition()

  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 22 })
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 22 })

  // Parallax layers — each decor moves at a different depth
  const needleX  = useTransform(smoothX, [0, 1], [18, -18])
  const needleY  = useTransform(smoothY, [0, 1], [12, -12])
  const spoolX   = useTransform(smoothX, [0, 1], [-14, 14])
  const spoolY   = useTransform(smoothY, [0, 1], [-10, 10])
  const scissorsX = useTransform(smoothX, [0, 1], [22, -22])
  const scissorsY = useTransform(smoothY, [0, 1], [16, -16])

  // 3D image tilt
  const imgRotateX = useTransform(smoothY, [0, 1], [6, -6])
  const imgRotateY = useTransform(smoothX, [0, 1], [-10, 10])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20"
      style={{ background: 'linear-gradient(135deg, #07090f 0%, #0d1117 40%, #0d1225 100%)' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(99,102,241,0.07) 0%, transparent 70%)', zIndex: 1 }}
      />

      {/* Parallax textile decorations */}
      <Needle style={{ x: needleX, y: needleY, zIndex: 2 }} />
      <Spool  style={{ x: spoolX,  y: spoolY,  zIndex: 2 }} />
      <Scissors style={{ x: scissorsX, y: scissorsY, zIndex: 2 }} />

      {/* Stitching dots */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block" style={{ zIndex: 2 }}>
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-blue-400/20"
            style={{ left: `${12 + i * 5}%`, top: `${55 + (i % 3) * 5}%` }}
            animate={{ opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 py-16 relative" style={{ zIndex: 3 }}>

        {/* Text block */}
        <motion.div
          className="flex-1 text-center md:text-left"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-3">
            Hello, I&apos;m
          </motion.p>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
            Tarini<br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(90deg, #60a5fa, #818cf8)' }}
            >
              Kalansooriya
            </span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-slate-300 mb-2 font-medium">
            Textile &amp; Apparel Engineering Undergraduate
          </motion.p>
          <motion.p variants={fadeUp} className="text-slate-500 mb-8 max-w-md mx-auto md:mx-0">
            University of Moratuwa
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3 text-white rounded-full font-semibold text-sm cursor-pointer"
              style={{ background: 'linear-gradient(90deg, #3b82f6, #6366f1)', boxShadow: '0 8px 24px rgba(99,102,241,0.35)' }}
            >
              Get in Touch
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3 border border-slate-600 text-slate-300 rounded-full font-semibold text-sm hover:border-indigo-500 hover:text-indigo-300 transition-colors cursor-pointer"
            >
              Learn More
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-5 mt-8 justify-center md:justify-start">
            <motion.a
              href="https://www.linkedin.com/in/tarini-kalansooriya-4706a8311/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.25, color: '#818cf8' }}
              className="text-slate-500 transition-colors cursor-pointer"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </motion.a>
            <motion.a
              href="mailto:trkalansooriya@gmail.com"
              whileHover={{ scale: 1.25, color: '#818cf8' }}
              className="text-slate-500 transition-colors cursor-pointer"
              aria-label="Email"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* 3D image — parallax tilt + float */}
        <motion.div
          className="shrink-0"
          variants={slideRight}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <motion.div
            style={{
              rotateX: imgRotateX,
              rotateY: imgRotateY,
              transformStyle: 'preserve-3d',
              perspective: '800px',
            }}
          >
            <motion.div
              className="relative"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Outer glow */}
              <div
                className="absolute -inset-4 rounded-full opacity-40 pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 70%)' }}
              />
              {/* Spinning rings */}
              <motion.div
                className="absolute -inset-3 rounded-full border-2 border-dashed border-indigo-500/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -inset-6 rounded-full border border-dashed border-blue-400/15"
                animate={{ rotate: -360 }}
                transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              />
              {/* Photo */}
              <div
                className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4"
                style={{ borderColor: '#1e293b', boxShadow: '0 0 60px rgba(99,102,241,0.3), 0 0 0 1px rgba(99,102,241,0.1)' }}
              >
                <img
                  src="/tarini.jpeg"
                  alt="Tarini Kalansooriya"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
