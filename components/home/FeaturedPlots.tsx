'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import PlotCard from '@/components/plots/PlotCard';

interface FeaturedPlotsProps {
  plots: any[];
}

export default function FeaturedPlots({ plots }: FeaturedPlotsProps) {
  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#C5A059] text-sm font-semibold uppercase tracking-widest mb-3">Handpicked Selection</p>
            <h2 className="text-4xl font-extrabold text-[#1A2B48] leading-tight">
              Featured Residential Plots
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link 
              href="/plots" 
              className="group flex items-center gap-2 text-[#1A2B48] font-bold hover:text-[#C5A059] transition-colors"
            >
              View All Opportunities
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {plots.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plots.map((plot, i) => (
              <motion.div
                key={plot._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <PlotCard plot={plot} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-card rounded-3xl border-dashed">
            <p className="text-gray-500 font-medium">No featured plots available at the moment.</p>
            <Link href="/plots" className="text-[#C5A059] font-bold mt-2 inline-block hover:underline">
              Browse all listings
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
