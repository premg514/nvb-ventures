'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Search, Heart, Menu, X, Building2, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/plots', label: 'Explore Plots', icon: Search },
  { href: '/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/contact', label: 'Contact', icon: Phone },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass-nav shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center nvb-gradient shadow-md group-hover:shadow-lg transition-shadow">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span
                className={`text-lg font-bold tracking-tight transition-colors duration-300 ${
                  isScrolled ? 'text-[#1A2B48]' : 'text-[#1A2B48]/90'
                }`}
              >
                NVB{' '}
                <span className="text-[#C5A059]">Ventures</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                  isScrolled
                    ? 'text-[#1A2B48] hover:bg-[#1A2B48]/5'
                    : 'text-[#1A2B48]/80 hover:text-[#1A2B48] hover:bg-[#1A2B48]/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/plots"
              className="px-5 py-2.5 rounded-xl bg-[#C5A059] text-white text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Book a Visit
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`md:hidden p-2 rounded-xl transition-colors ${
              isScrolled ? 'text-[#1A2B48]' : 'text-[#1A2B48]'
            }`}
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 right-0 z-40 glass-nav border-b border-white/30 md:hidden"
          >
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#1A2B48] font-medium hover:bg-[#1A2B48]/5 transition-colors"
                >
                  <link.icon className="w-4 h-4 text-[#C5A059]" />
                  {link.label}
                </Link>
              ))}
              <Link
                href="/plots"
                onClick={() => setIsMobileOpen(false)}
                className="mt-2 px-4 py-3 rounded-xl bg-[#C5A059] text-white font-semibold text-center"
              >
                Book a Visit
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
