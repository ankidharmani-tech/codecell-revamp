"use client";

import Link from "next/link";

interface FooterProps {
  scrollProgress: number;
}

export function Footer({ scrollProgress }: FooterProps) {
  // Footer appears at the very end of scroll (95-100%)
  const opacity = Math.max(0, Math.min((scrollProgress - 0.95) / 0.05, 1));
  const isVisible = scrollProgress > 0.94;

  if (!isVisible) return null;

  return (
    <footer 
      className="fixed bottom-0 left-0 w-full p-8 md:p-12 z-50 pointer-events-auto flex flex-col md:flex-row justify-between items-end bg-gradient-to-t from-void to-transparent"
      style={{ opacity, transform: `translateY(${(1 - opacity) * 20}px)` }}
    >
      <div>
        <h3 className="text-display-medium tracking-widest mb-2">CODECELL</h3>
        <p className="text-mono text-text-secondary text-sm">TSEC • Mumbai</p>
      </div>

      <div className="flex flex-col items-end gap-4 mt-8 md:mt-0">
        <div className="flex gap-6 text-mono text-sm uppercase">
          <Link href="/challenges" className="hover:text-accent-green transition-colors">Challenges</Link>
          <Link href="/events" className="hover:text-accent-green transition-colors">Events</Link>
          <Link href="/contact" className="hover:text-accent-green transition-colors">Contact</Link>
        </div>
        <div className="text-text-secondary text-xs font-[family-name:var(--font-body)]">
          © {new Date().getFullYear()} CODECELL. System initialized.
        </div>
      </div>
    </footer>
  );
}
