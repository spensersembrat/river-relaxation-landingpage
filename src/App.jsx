import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay },
  }),
}

const slideUp = {
  hidden: { opacity: 0, y: 80 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut', delay },
  }),
}

const APP_STORE_URL = 'https://apps.apple.com'
const PLAY_STORE_URL = 'https://play.google.com'

function AppStoreBadge() {
  return (
    <svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" className="store-badge">
      <rect x=".5" y=".5" width="119" height="39" rx="4.5" fill="none" stroke="#fff" strokeWidth="1" />
      <g fill="none" stroke="#fff" strokeWidth="1">
        <path d="M24.77 20.3a4.95 4.95 0 012.36-4.15 5.07 5.07 0 00-3.99-2.16c-1.68-.18-3.31 1.01-4.17 1.01-.87 0-2.19-.99-3.62-.96a5.32 5.32 0 00-4.48 2.73c-1.93 3.34-.49 8.27 1.36 10.97.93 1.33 2.02 2.81 3.45 2.76 1.39-.06 1.92-.89 3.6-.89 1.68 0 2.16.89 3.62.86 1.5-.02 2.44-1.34 3.34-2.68a11.05 11.05 0 001.51-3.1 4.78 4.78 0 01-2.98-4.39z" />
        <path d="M22.04 12.21a4.87 4.87 0 001.12-3.49 4.96 4.96 0 00-3.21 1.66 4.64 4.64 0 00-1.15 3.36 4.1 4.1 0 003.24-1.53z" />
      </g>
      <g fill="#fff">
        <text x="42" y="15" fontSize="7.5" fontFamily="Arial,sans-serif" fontWeight="400" letterSpacing=".03em">Download on the</text>
        <text x="42" y="28" fontSize="13" fontFamily="Arial,sans-serif" fontWeight="600">App Store</text>
      </g>
    </svg>
  )
}

function PlayStoreBadge() {
  return (
    <svg viewBox="0 0 135 40" xmlns="http://www.w3.org/2000/svg" className="store-badge">
      <rect x=".5" y=".5" width="134" height="39" rx="4.5" fill="none" stroke="#fff" strokeWidth="1" />
      <path d="M15 10l14 10-14 10V10z" fill="none" stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
      <g fill="#fff">
        <text x="42" y="13" fontSize="6" fontFamily="Arial,sans-serif" fontWeight="400" letterSpacing=".04em">GET IT ON</text>
        <text x="42" y="28" fontSize="12.5" fontFamily="Arial,sans-serif" fontWeight="600">Google Play</text>
      </g>
    </svg>
  )
}

function HomePage() {
  return (
    <>
      <div className="hero-text">
        <motion.img
          src="/img/icon.png"
          alt="River Relaxation"
          className="hero-icon"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          A New Way To Get A Massage
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
        >
          With River Relaxation, you can book a massage right to your poker
          table and pay from your phone.
        </motion.p>
        <motion.div
          className="store-badges"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.35}
        >
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            <AppStoreBadge />
          </a>
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            <PlayStoreBadge />
          </a>
        </motion.div>
      </div>

      <div className="phones">
        <motion.div
          className="phone"
          variants={slideUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
        >
          <img src="/img/Phone-2.png" alt="Massage request screen" />
        </motion.div>

        <motion.div
          className="phone phone-center"
          variants={slideUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
        >
          <img src="/img/Phone.png" alt="Therapist selection screen" />
        </motion.div>

        <motion.div
          className="phone"
          variants={slideUp}
          initial="hidden"
          animate="visible"
          custom={0.6}
        >
          <img src="/img/Phone-1.png" alt="Mobile payment screen" />
        </motion.div>
      </div>
    </>
  )
}

function SupportPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <motion.div
      className="support"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <h1>Support</h1>
      <p>Have a question or need help? Send us a message.</p>

      {submitted ? (
        <motion.div
          className="support-success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          Thanks for reaching out! We'll get back to you soon.
        </motion.div>
      ) : (
        <form className="support-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" required />
          <input type="email" name="email" placeholder="Email address" required />
          <textarea name="body" placeholder="How can we help?" rows={5} required />
          <button type="submit">Send Message</button>
        </form>
      )}
    </motion.div>
  )
}

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <section className="hero">
      <motion.header
        className="header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="header-logo">
          <img src="/img/icon.png" alt="River Relaxation" />
          <span>River Relaxation</span>
        </div>
        <nav className="header-nav">
          <a
            href="#"
            className={`nav-link${page === 'home' ? ' active' : ''}`}
            onClick={(e) => { e.preventDefault(); setPage('home') }}
          >
            Home
          </a>
          <a
            href="#"
            className={`nav-link${page === 'support' ? ' active' : ''}`}
            onClick={(e) => { e.preventDefault(); setPage('support') }}
          >
            Support
          </a>
        </nav>
      </motion.header>

      <AnimatePresence mode="wait">
        {page === 'home' ? (
          <HomePage key="home" />
        ) : (
          <SupportPage key="support" />
        )}
      </AnimatePresence>
    </section>
  )
}
