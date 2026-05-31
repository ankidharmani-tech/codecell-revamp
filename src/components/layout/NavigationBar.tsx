"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/common/Logo";

const navLinks = [
  { href: "/challenges", label: "Challenges" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/events", label: "Events" },
  { href: "/tsec-hacks", label: "TSEC Hacks" },
  { href: "/contact", label: "Contact" },
];

export function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      // On home page, nav appears after hero section
      setVisible(isHome ? y > window.innerHeight * 0.15 : true);
    };

    // Non-home pages: always visible
    if (!isHome) {
      setVisible(true);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled
              ? "glass"
              : "bg-transparent border-b border-transparent"
          }`}
        >
          <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              <Logo className="w-10 h-10 group-hover:scale-105 transition-transform duration-300" />
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-[family-name:var(--font-mono)] tracking-[0.06em] uppercase transition-colors duration-300 ${
                    pathname === link.href
                      ? "text-accent-green"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Login Button */}
            <Link
              href="/login"
              className="hidden md:flex items-center justify-center px-5 py-2 text-xs font-mono tracking-widest font-bold uppercase text-accent-green border border-accent-green/30 hover:border-accent-green hover:bg-accent-green/10 transition-all duration-300 rounded"
            >
              [ LOGIN ]
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Open menu"
            >
              <span className="w-5 h-px bg-text-secondary" />
              <span className="w-3.5 h-px bg-text-secondary" />
              <span className="w-5 h-px bg-text-secondary" />
            </button>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
