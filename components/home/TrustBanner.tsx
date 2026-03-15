'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, MapPin, Users, Award } from 'lucide-react';

const stats = [
  { icon: Award,     value: 19,   suffix: '+', label: 'Years of Trust',     desc: 'Serving families since 2005' },
  { icon: MapPin,    value: 450,  suffix: '+', label: 'Acres Developed',    desc: 'Across prime locations' },
  { icon: Users,     value: 2500, suffix: '+', label: 'Happy Families',     desc: 'Who call our plots home' },
  { icon: TrendingUp, value: 98,  suffix: '%', label: 'Appreciation Rate',  desc: 'In past 5 years' },
];

function CountUp({ to, duration = 2 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function TrustBanner() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A2B48]/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#C5A059] text-sm font-semibold uppercase tracking-widest mb-3">Why NVB Ventures</p>
          <h2 className="text-4xl font-extrabold text-[#1A2B48] leading-tight">
            Trusted by Thousands
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-2xl p-6 text-center group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C5A059]/20 transition-colors">
                <stat.icon className="w-6 h-6 text-[#C5A059]" />
              </div>
              <div className="text-4xl font-extrabold text-[#1A2B48] mb-1">
                <CountUp to={stat.value} />
                <span className="text-[#C5A059]">{stat.suffix}</span>
              </div>
              <p className="text-sm font-semibold text-[#1A2B48] mb-1">{stat.label}</p>
              <p className="text-xs text-gray-500">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
