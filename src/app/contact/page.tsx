'use client';

import { useState, FormEvent } from 'react';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const socialLinks = [
  {
    name: 'GitHub',
    handle: 'github.com/codecell-tsec',
    url: 'https://github.com/codecell-tsec',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/company/codecell',
    url: 'https://linkedin.com/company/codecell',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    handle: '@codecell_tsec',
    url: 'https://instagram.com/codecell_tsec',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: 'X / Twitter',
    handle: '@codecell_tsec',
    url: 'https://x.com/codecell_tsec',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="min-h-screen bg-void relative overflow-hidden">
      {/* Background */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(74,124,255,0.03) 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Header */}
      <section className="relative z-10 pt-32 pb-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-mono-label text-accent-yellow mb-4 tracking-widest"
            >
              {'// ESTABLISH_LINK'}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-display-large text-text-primary mb-4"
            >
              ESTABLISH
              <br />
              <span className="text-accent-green text-glow-green">CONNECTION</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="font-[family-name:var(--font-mono)] text-sm text-text-secondary"
            >
              {'// Reach the CODECELL network'}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main Content: Form + Info */}
      <section className="relative z-10 px-6 md:px-12 lg:px-24 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name */}
              <div className="group">
                <label className="font-[family-name:var(--font-mono)] text-xs text-text-secondary mb-2 block tracking-wider">
                  {'>'} IDENTIFIER
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full bg-transparent border-b border-border py-3 font-[family-name:var(--font-mono)] text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-green transition-colors duration-300"
                />
              </div>

              {/* Email */}
              <div className="group">
                <label className="font-[family-name:var(--font-mono)] text-xs text-text-secondary mb-2 block tracking-wider">
                  {'>'} SIGNAL
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-border py-3 font-[family-name:var(--font-mono)] text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-green transition-colors duration-300"
                />
              </div>

              {/* Subject */}
              <div className="group">
                <label className="font-[family-name:var(--font-mono)] text-xs text-text-secondary mb-2 block tracking-wider">
                  {'>'} HEADER
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Subject of transmission"
                  className="w-full bg-transparent border-b border-border py-3 font-[family-name:var(--font-mono)] text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-green transition-colors duration-300"
                />
              </div>

              {/* Message */}
              <div className="group">
                <label className="font-[family-name:var(--font-mono)] text-xs text-text-secondary mb-2 block tracking-wider">
                  {'>'} PAYLOAD
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Enter your message..."
                  rows={5}
                  className="w-full bg-transparent border-b border-border py-3 font-[family-name:var(--font-mono)] text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-green transition-colors duration-300 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="relative group px-8 py-3.5 bg-accent-green text-void font-[family-name:var(--font-display)] font-semibold text-sm tracking-wide rounded transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,124,255,0.3)] hover:scale-[1.02] active:scale-[0.98]"
              >
                {submitted ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    TRANSMITTED
                  </span>
                ) : (
                  'TRANSMIT'
                )}
              </button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-[family-name:var(--font-mono)] text-xs text-accent-yellow"
                >
                  {'>'} signal_sent: true | status: QUEUED | eta: 24h
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="space-y-10"
          >
            {/* Node Location */}
            <div>
              <p className="text-mono-label text-accent-warm mb-3">{'>'} NODE LOCATION</p>
              <div className="space-y-1">
                <p className="text-body">Thadomal Shahani Engineering College</p>
                <p className="text-body-small">Bandra (W), Mumbai — 400050</p>
                <p className="text-body-small">Maharashtra, India</p>
              </div>
            </div>

            {/* Frequencies */}
            <div>
              <p className="text-mono-label text-accent-warm mb-3">{'>'} FREQUENCIES</p>
              <a
                href="mailto:codecell@tsec.edu"
                className="font-[family-name:var(--font-mono)] text-sm text-text-primary hover:text-accent-green transition-colors duration-300"
              >
                codecell@tsec.edu
              </a>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-mono-label text-accent-warm mb-4">{'>'} NETWORK LINKS</p>
              <div className="space-y-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 py-2 px-3 -ml-3 rounded transition-all duration-300 hover:bg-surface-elevated"
                  >
                    <span className="text-text-secondary group-hover:text-accent-green transition-colors duration-300">
                      {link.icon}
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-sm text-text-primary group-hover:text-accent-green transition-colors duration-300">
                        {link.name}
                      </p>
                      <p className="font-[family-name:var(--font-mono)] text-xs text-text-tertiary">
                        {link.handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Network Status */}
            <div className="p-4 rounded-lg border border-border bg-surface-elevated">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-yellow opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-yellow" />
                </span>
                <span className="font-[family-name:var(--font-mono)] text-sm text-accent-yellow">
                  NETWORK STATUS: ONLINE
                </span>
              </div>
              <p className="font-[family-name:var(--font-mono)] text-xs text-text-tertiary mt-2 ml-6">
                avg_response: 24h | uptime: 99.2%
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom terminal line */}
      <section className="relative z-10 px-6 md:px-12 lg:px-24 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="h-px bg-gradient-to-r from-transparent via-border-hover to-transparent mb-8" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-[family-name:var(--font-mono)] text-xs text-text-tertiary text-center"
          >
            {'>'} connection_type: OPEN | encryption: NONE | node: CODECELL_TSEC
          </motion.p>
        </div>
      </section>

      <div className="h-12" />
    </main>
  );
}
