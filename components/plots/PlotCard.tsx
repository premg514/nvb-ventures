'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Maximize2, ShieldCheck, Heart, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface PlotCardProps {
  plot: {
    _id: string;
    title: string;
    location: string;
    sizeAcres: number;
    approvalStatus: 'RUDA' | 'DTCP' | 'Clear Title';
    price?: number;
    isFeatured?: boolean;
    availability: 'Available' | 'Sold' | 'Reserved';
    images?: string[];
    advantages?: string[];
  };
  isWishlisted?: boolean;
  onWishlistToggle?: (id: string) => void;
}

const approvalColors: Record<string, string> = {
  'RUDA': 'bg-blue-50 text-blue-700 border-blue-200',
  'DTCP': 'bg-purple-50 text-purple-700 border-purple-200',
  'Clear Title': 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const availabilityColors: Record<string, string> = {
  'Available': 'bg-green-50 text-green-700',
  'Sold': 'bg-red-50 text-red-700',
  'Reserved': 'bg-orange-50 text-orange-700',
};

export default function PlotCard({ plot, isWishlisted = false, onWishlistToggle }: PlotCardProps) {
  const [wishlisted, setWishlisted] = useState(isWishlisted);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setWishlisted(!wishlisted);
    onWishlistToggle?.(plot._id);
  };

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(26,43,72,0.12)' }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
    >
      <Link href={`/plots/${plot._id}`} className="block">
        {/* Image */}
        <div className="relative h-52 bg-gradient-to-br from-[#1A2B48] to-[#2a4572] overflow-hidden">
          {plot.images && plot.images[0] ? (
            <img
              src={plot.images[0]}
              alt={plot.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center text-white/40">
                <Maximize2 className="w-10 h-10 mx-auto mb-2" />
                <p className="text-sm">No Image</p>
              </div>
            </div>
          )}

          {/* Overlay badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {plot.isFeatured && (
              <span className="flex items-center gap-1 px-2.5 py-1 bg-[#C5A059] text-white text-xs font-semibold rounded-full shadow-md">
                <Star className="w-3 h-3" fill="white" /> Featured
              </span>
            )}
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${availabilityColors[plot.availability]}`}>
              {plot.availability}
            </span>
          </div>

          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
              wishlisted ? 'bg-red-500 text-white shadow-md' : 'bg-white/80 text-gray-500 hover:bg-white hover:text-red-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-bold text-[#1A2B48] text-lg mb-1 group-hover:text-[#C5A059] transition-colors line-clamp-1">
            {plot.title}
          </h3>
          <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            {plot.location}
          </div>

          {/* Key Stats */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 bg-[#1A2B48]/5 rounded-xl px-3 py-2.5 text-center">
              <p className="text-xs text-gray-500 mb-0.5">Plot Size</p>
              <p className="text-sm font-bold text-[#1A2B48]">{plot.sizeAcres} Acres</p>
            </div>
            <div className="flex-1 bg-[#1A2B48]/5 rounded-xl px-3 py-2.5 text-center">
              <p className="text-xs text-gray-500 mb-0.5">Approval</p>
              <p className="text-xs font-semibold text-[#1A2B48]">{plot.approvalStatus}</p>
            </div>
          </div>

          {/* Approval Badge */}
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${approvalColors[plot.approvalStatus]}`}>
              <ShieldCheck className="w-3 h-3" />
              {plot.approvalStatus}
            </span>
            {plot.price && (
              <p className="text-[#C5A059] font-bold text-sm">
                ₹{(plot.price / 100000).toFixed(1)}L
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
