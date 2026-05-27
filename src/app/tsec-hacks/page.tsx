'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Participants', value: '500+' },
  { label: 'Hours', value: '48' },
  { label: 'Prizes', value: '₹2L+' },
  { label: 'Editions', value: '5' },
];

const editions = [
  {
    year: '2024',
    theme: 'Build for Tomorrow',
    teams: 120,
    status: 'COMPLETED',
    description:
      'Our biggest edition yet — teams tackled sustainability, AI accessibility, and civic tech challenges across 48 hours of nonstop innovation.',
  },
  {
    year: '2023',
    theme: 'Code the Change',
    teams: 95,
    status: 'COMPLETED',
    description:
      'Focused on social impact, participants built solutions addressing education gaps, healthcare access, and environmental monitoring.',
  },
  {
    year: '2022',
    theme: 'Hack the Future',
    teams: 80,
    status: 'COMPLETED',
    description:
      'The comeback edition post-pandemic — hybrid format with tracks in Web3, ML/AI, and developer tooling.',
  },
];

const fadeUp: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export default function TSECHacksPage() {
  const [hoveredEdition, setHoveredEdition] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-void relative overflow-hidden">
      {/* Subtle background grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(74,124,255,0.03) 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-mono-label text-accent-green mb-4 tracking-widest"
            >
              {'// FLAGSHIP_EVENT'}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-display-hero text-text-primary mb-6"
            >
              TSEC
              <br />
              <span className="text-accent-green text-glow-green">HACKS</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-body max-w-2xl text-text-secondary text-lg md:text-xl leading-relaxed"
            >
              The Premier Hackathon of Thadomal Shahani Engineering College.
              <br />
              <span className="text-text-tertiary">
                Where raw ideas compile into reality in 48 hours.
              </span>
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 px-6 md:px-12 lg:px-24 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden border border-border"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={i + 3}
                className="bg-surface-elevated p-6 md:p-8 text-center group hover:bg-surface-hover transition-colors duration-300"
              >
                <p className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-text-primary mb-1 group-hover:text-accent-green transition-colors">
                  {stat.value}
                </p>
                <p className="text-mono-label text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative z-10 px-6 md:px-12 lg:px-24 pb-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-mono-label text-accent-yellow mb-3">{'> ABOUT'}</p>
            <h2 className="text-display-medium text-text-primary">
              What is
              <br />
              TSEC Hacks?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="space-y-6"
          >
            <p className="text-body text-lg leading-relaxed">
              TSEC Hacks is a 48-hour hackathon organized by CODECELL — the competitive
              programming club of Thadomal Shahani Engineering College. It brings together
              students, developers, and innovators from across Mumbai to build, break, and
              ship products that solve real-world problems.
            </p>
            <p className="text-body leading-relaxed">
              From ideation to deployment, teams work with cutting-edge tech stacks, receive
              mentorship from industry professionals, and compete for prizes that recognize
              both technical excellence and creative problem-solving. TSEC Hacks isn&apos;t just a
              competition — it&apos;s a launchpad for the next wave of builders.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Innovation', 'Community', 'Open Source', 'Real Impact'].map((tag) => (
                <span
                  key={tag}
                  className="font-[family-name:var(--font-mono)] text-xs px-3 py-1.5 rounded border border-border bg-surface-card text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="h-px bg-gradient-to-r from-transparent via-border-hover to-transparent" />
      </div>

      {/* Timeline Section */}
      <section className="relative z-10 px-6 md:px-12 lg:px-24 py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <p className="text-mono-label text-accent-warm mb-3">{'> ARCHIVE'}</p>
            <h2 className="text-display-medium text-text-primary">Past Editions</h2>
          </motion.div>

          <div className="space-y-6">
            {editions.map((edition, i) => (
              <motion.div
                key={edition.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: "easeOut",
                }}
                onMouseEnter={() => setHoveredEdition(edition.year)}
                onMouseLeave={() => setHoveredEdition(null)}
                className={`group relative border border-border rounded-lg p-6 md:p-8 transition-all duration-500 cursor-default ${
                  hoveredEdition === edition.year
                    ? 'bg-surface-elevated border-border-hover'
                    : 'bg-surface'
                }`}
              >
                {/* Glow line on left */}
                <div
                  className={`absolute left-0 top-4 bottom-4 w-px transition-all duration-500 ${
                    hoveredEdition === edition.year
                      ? 'bg-accent-green shadow-[0_0_8px_rgba(74,124,255,0.4)]'
                      : 'bg-border'
                  }`}
                />

                <div className="grid md:grid-cols-[120px_1fr_auto] gap-4 md:gap-8 items-start">
                  {/* Year */}
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-text-primary group-hover:text-accent-green transition-colors duration-300">
                      {edition.year}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-heading text-text-primary">
                        TSEC Hacks {edition.year}
                      </h3>
                      <span className="font-[family-name:var(--font-mono)] text-xs px-2.5 py-1 rounded bg-accent-yellow-dim/30 text-accent-yellow border border-accent-yellow/20">
                        {edition.status}
                      </span>
                    </div>

                    <p className="font-[family-name:var(--font-mono)] text-sm text-accent-warm">
                      Theme: &quot;{edition.theme}&quot;
                    </p>

                    <p className="text-body-small max-w-2xl">{edition.description}</p>
                  </div>

                  {/* Team count */}
                  <div className="text-right">
                    <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-text-primary">
                      {edition.teams}
                    </p>
                    <p className="text-mono-label text-xs">Teams</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="h-px bg-gradient-to-r from-transparent via-border-hover to-transparent" />
      </div>

      {/* CTA Section */}
      <section className="relative z-10 px-6 md:px-12 lg:px-24 py-24">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <p className="text-mono-label text-accent-green tracking-widest">
              {'// NEXT_ITERATION'}
            </p>

            <h2 className="text-display-large text-text-primary">
              TSEC Hacks <span className="text-accent-green text-glow-green">2025</span>
            </h2>

            <p className="text-body text-lg max-w-xl mx-auto">
              Registrations opening soon. Subscribe to the network to receive priority
              access when applications go live.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button className="relative group px-8 py-3.5 bg-accent-green text-void font-[family-name:var(--font-display)] font-semibold text-sm tracking-wide rounded transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,124,255,0.3)] hover:scale-[1.02] active:scale-[0.98]">
                <span className="relative z-10">GET NOTIFIED</span>
              </button>

              <button className="px-8 py-3.5 border border-border text-text-secondary font-[family-name:var(--font-mono)] text-sm rounded transition-all duration-300 hover:border-border-hover hover:text-text-primary hover:bg-surface-elevated">
                VIEW ARCHIVE →
              </button>
            </div>

            {/* Terminal-style footer note */}
            <div className="pt-8">
              <p className="font-[family-name:var(--font-mono)] text-xs text-text-tertiary">
                {'>'} expected_date: Q3_2025 | format: HYBRID | duration: 48h
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom spacer */}
      <div className="h-24" />
    </main>
  );
}
