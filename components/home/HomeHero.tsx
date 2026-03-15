'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, Shield } from 'lucide-react';

export default function HomeHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full object-cover opacity-60 scale-105"
        >
          <source 
            src="https://res.cloudinary.com/deeejohfw/video/upload/v1773588410/7578552-uhd_3840_2160_30fps_xg1yoc.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Professional Overlay for Contrast & Apple-esque Finish */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-white backdrop-blur-[2px]" />
        
        {/* Animated background orbs (preserved but subtle) */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(197,160,89,0.2) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 text-center">
        {/* Trust Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 text-[#C5A059] text-sm font-medium mb-8 backdrop-blur-sm"
        >
          <Shield className="w-4 h-4" />
          RERA Registered · Clear Titles Guaranteed
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-extrabold text-[#1A2B48] leading-tight tracking-tight mb-6"
        >
          Premium Residential{' '}
          <span className="text-transparent bg-clip-text" style={{
            backgroundImage: 'linear-gradient(135deg, #C5A059 0%, #D4B57A 100%)'
          }}>
            Plots
          </span>
          <br />
          with Clear Titles
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-[#1A2B48]/70 max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
        >
          Discover RUDA, DTCP & Clear-Title approved residential plots in South India's
          most promising locations. Build your dream home on land you can truly own.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/plots"
            className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#C5A059] text-white font-semibold text-base shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            Explore All Plots
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/plots"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/60 border border-gray-200/50 text-[#1A2B48] font-bold text-base backdrop-blur-md hover:bg-white/80 hover:-translate-y-1 transition-all duration-300 shadow-sm"
          >
            <PlayCircle className="w-5 h-5 text-[#C5A059]" />
            Virtual Tour
          </Link>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-[#1A2B48]/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[#C5A059]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
