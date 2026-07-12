import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, slideLeft, slideRight, stagger, scaleIn, viewport } from '../lib/animations'
import TiltCard from './TiltCard'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    const data = new FormData()
    data.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY)
    data.append('name', form.name)
    data.append('email', form.email)
    data.append('message', form.message)

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const json = await res.json()
      if (json.success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative py-24 px-6 bg-slate-950 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-150 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 65%)' }} />

      <div className="max-w-6xl mx-auto relative">
        <motion.div className="text-center mb-14" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          <motion.p variants={fadeUp} className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-2">Say Hello</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl font-bold text-white">Get in Touch</motion.h2>
          <motion.div variants={scaleIn} className="mt-3 mx-auto h-1 rounded-full w-14"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #818cf8)' }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div variants={slideLeft} initial="hidden" whileInView="visible" viewport={viewport}>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              I&apos;m open to new opportunities, collaborations, and conversations. Whether you have a question,
              a project idea, or just want to connect — feel free to reach out!
            </p>
            <div className="flex flex-col gap-5">
              {[
                {
                  href: 'mailto:trkalansooriya@gmail.com',
                  label: 'trkalansooriya@gmail.com',
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                },
                {
                  href: 'https://www.linkedin.com/in/tarini-kalansooriya-4706a8311/',
                  label: 'LinkedIn Profile',
                  target: '_blank',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                },
                {
                  href: 'tel:+94741220715',
                  label: '+94 741 220 715',
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                },
              ].map(({ href, label, target, icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={target}
                  rel={target ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center shrink-0 group-hover:border-blue-700/40 transition-colors">
                    {icon}
                  </div>
                  <span className="text-sm">{label}</span>
                </motion.a>
              ))}
              <div className="flex items-center gap-4 text-slate-400">
                <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-sm">Galle, Sri Lanka</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={viewport}>
            <TiltCard className="glass-card rounded-2xl p-8" intensity={6}>
              {status === 'success' ? (
                <motion.div
                  className="text-center py-8"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'linear-gradient(135deg, #1e1b4b, #312e81)', border: '1px solid rgba(99,102,241,0.3)' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  >
                    <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <h3 className="text-lg font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-400 text-sm">Thank you for reaching out. I'll get back to you soon.</p>
                  <button onClick={() => setStatus('idle')} className="mt-5 text-sm text-blue-400 hover:underline cursor-pointer">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {['name', 'email'].map((field) => (
                    <div key={field}>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5 block">
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <input
                        type={field === 'email' ? 'email' : 'text'}
                        name={field}
                        value={form[field]}
                        onChange={handleChange}
                        required
                        placeholder={field === 'email' ? 'your@email.com' : 'Your name'}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5 block">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Write your message..."
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition resize-none"
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-red-400 text-sm text-center -mt-1">
                      Something went wrong. Please try again.
                    </p>
                  )}
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={status !== 'loading' ? { scale: 1.02 } : {}}
                    whileTap={status !== 'loading' ? { scale: 0.97 } : {}}
                    className="w-full py-3 text-white font-semibold rounded-xl cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(90deg, #3b82f6, #6366f1)', boxShadow: '0 4px 20px rgba(99,102,241,0.35)' }}
                  >
                    {status === 'loading' ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending…
                      </>
                    ) : 'Send Message'}
                  </motion.button>
                </form>
              )}
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
