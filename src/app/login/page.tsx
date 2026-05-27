'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setTimeout(() => setIsAuthenticating(false), 2000);
  };

  return (
    <main className="min-h-screen bg-void relative overflow-hidden flex items-center justify-center px-6">
      {/* Animated dot grid background (CSS only) */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(74,124,255,0.04) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Subtle radial glow behind card */}
      <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center">
        <div
          className="w-[600px] h-[600px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(74,124,255,0.04) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Corner scan lines */}
      <div className="pointer-events-none fixed top-0 left-0 w-32 h-32 z-0">
        <div className="absolute top-8 left-8 w-12 h-px bg-border-hover" />
        <div className="absolute top-8 left-8 h-12 w-px bg-border-hover" />
      </div>
      <div className="pointer-events-none fixed bottom-0 right-0 w-32 h-32 z-0">
        <div className="absolute bottom-8 right-8 w-12 h-px bg-border-hover" />
        <div className="absolute bottom-8 right-8 h-12 w-px bg-border-hover" />
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass rounded-xl p-8 md:p-10 relative overflow-hidden">
          {/* Noise overlay */}
          <div className="noise absolute inset-0 rounded-xl" />

          <div className="relative z-10">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex items-center justify-center mb-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded border border-accent-green/40 bg-accent-green/10 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-accent-green">
                    C
                  </span>
                </div>
                <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wider text-text-secondary">
                  CODECELL
                </span>
              </div>
            </motion.div>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-center mb-10"
            >
              <h1 className="text-display-medium text-text-primary mb-2">
                ACCESS THE
                <br />
                <span className="text-accent-green text-glow-green">NETWORK</span>
              </h1>
              <p className="font-[family-name:var(--font-mono)] text-xs text-text-secondary">
                {'// Authentication required'}
              </p>
            </motion.div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="space-y-6"
            >
              {/* Email */}
              <div>
                <label className="font-[family-name:var(--font-mono)] text-xs text-text-secondary mb-2 block tracking-wider">
                  {'>'} IDENTIFIER
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agent@codecell.network"
                  className="w-full bg-surface-card/50 border-b border-border py-3 px-4 rounded-t font-[family-name:var(--font-mono)] text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-green transition-colors duration-300"
                />
              </div>

              {/* Password */}
              <div>
                <label className="font-[family-name:var(--font-mono)] text-xs text-text-secondary mb-2 block tracking-wider">
                  {'>'} PASSKEY
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-surface-card/50 border-b border-border py-3 px-4 rounded-t font-[family-name:var(--font-mono)] text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-green transition-colors duration-300"
                />
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className={`w-4 h-4 rounded border transition-all duration-300 ${
                        remember
                          ? 'bg-accent-green border-accent-green'
                          : 'border-border group-hover:border-border-hover'
                      }`}
                    >
                      {remember && (
                        <svg
                          className="w-4 h-4 text-void"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-text-secondary group-hover:text-text-primary transition-colors">
                    Remember this terminal
                  </span>
                </label>

                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="font-[family-name:var(--font-mono)] text-xs text-text-tertiary hover:text-accent-green transition-colors duration-300"
                >
                  Forgot passkey?
                </a>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isAuthenticating}
                className="w-full relative py-3.5 bg-accent-green text-void font-[family-name:var(--font-display)] font-semibold text-sm tracking-wide rounded transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,124,255,0.3)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isAuthenticating ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    AUTHENTICATING...
                  </span>
                ) : (
                  'AUTHENTICATE'
                )}
              </button>
            </motion.form>

            {/* Footer Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-8 space-y-3 text-center"
            >
              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

              <p className="font-[family-name:var(--font-mono)] text-xs text-text-secondary pt-2">
                Don&apos;t have access?{' '}
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-accent-green hover:text-accent-green/80 transition-colors duration-300"
                >
                  Request Entry
                </a>
              </p>
            </motion.div>
          </div>
        </div>

        {/* Terminal-style footer below card */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="font-[family-name:var(--font-mono)] text-[10px] text-text-tertiary text-center mt-6"
        >
          {'>'} secure_node: CODECELL_GATEWAY | protocol: VISUAL_MOCK | auth: DISABLED
        </motion.p>
      </motion.div>
    </main>
  );
}
