export const dynamic = 'force-dynamic';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getPlotById } from '@/lib/actions/plot.actions';
import { notFound } from 'next/navigation';
import { 
  ShieldCheck, 
  MapPin, 
  Maximize2, 
  Calendar, 
  CheckCircle2, 
  ArrowLeft,
  Youtube,
  ImageIcon
} from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import BookingForm from '@/components/plots/BookingForm';
import { auth } from '@/auth';

interface PlotDetailsPageProps {
  params: { id: string };
}

export default async function PlotDetailsPage({ params }: PlotDetailsPageProps) {
  const session = await auth();
  const { data: plot, success } = await getPlotById(params.id);

  if (!success || !plot) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <Navbar />

      <div className="pt-32 max-w-7xl mx-auto px-6">
        <Link 
          href="/plots" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5A059] mb-8 hover:translate-x-[-4px] transition-transform"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Visual Section (Video or Image) */}
            <div className="glass-card rounded-[2rem] overflow-hidden bg-white shadow-2xl shadow-[#1A2B48]/5">
              {plot.mediaType === 'youtube' && plot.youtubeUrl ? (
                <div className="aspect-video">
                  <iframe 
                    className="w-full h-full"
                    src={plot.youtubeUrl.replace('watch?v=', 'embed/')} 
                    title="Plot Virtual Tour"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
              ) : (
                <div className="relative aspect-[16/10]">
                  {plot.images && plot.images.length > 0 ? (
                    <img 
                      src={plot.images[0]} 
                      alt={plot.title} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-400">
                      <ImageIcon className="w-16 h-16 mb-4" />
                      <p className="font-medium">No Images Available</p>
                    </div>
                  )}
                  <div className="absolute top-6 left-6 flex gap-2">
                    <Badge className="bg-[#C5A059] text-white border-0 py-1.5 px-4 shadow-lg text-sm rounded-full">
                      {plot.approvalStatus}
                    </Badge>
                  </div>
                </div>
              )}
            </div>

            {/* Plot Info */}
            <div className="glass-card p-10 rounded-[2rem] bg-white shadow-sm border-white/60">
              <h1 className="text-4xl font-extrabold text-[#1A2B48] mb-4 leading-tight">
                {plot.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600 font-medium">
                <div className="flex items-center gap-2 bg-[#1A2B48]/5 px-4 py-2 rounded-xl">
                  <MapPin className="w-4 h-4 text-[#C5A059]" />
                  {plot.location}
                </div>
                <div className="flex items-center gap-2 bg-[#1A2B48]/5 px-4 py-2 rounded-xl">
                  <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                  {plot.sizeAcres} Acres
                </div>
                <div className="flex items-center gap-2 bg-[#1A2B48]/5 px-4 py-2 rounded-xl">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                  {plot.approvalStatus} Approved
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1A2B48]">About this Property</h3>
                <p className="text-gray-600 leading-relaxed text-lg pb-6 border-b border-gray-100">
                  {plot.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-[#1A2B48] mb-5 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                    Property Advantages
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {plot.advantages?.map((adv: string, i: number) => (
                      <span key={i} className="px-4 py-2 bg-gray-100 text-[#1A2B48] text-sm font-semibold rounded-xl border border-white/80 backdrop-blur-sm grayscale group hover:grayscale-0 transition-all">
                        {adv}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-[#1A2B48] mb-5 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#C5A059]" />
                    Nearby Landmarks
                  </h4>
                  <div className="space-y-3">
                    {plot.landmarks?.map((mark: any, i: number) => (
                      <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                        <span className="text-sm font-semibold text-[#1A2B48]">{mark.name}</span>
                        <span className="text-xs font-bold text-[#C5A059] bg-[#C5A059]/10 px-2 py-1 rounded-lg">{mark.distance}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Booking */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="glass-card p-8 rounded-[2rem] bg-white border-[#1A2B48]/10 shadow-xl shadow-[#1A2B48]/10">
                <div className="mb-6">
                  <p className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-widest">Listing Price</p>
                  <p className="text-4xl font-extrabold text-[#C5A059]">
                    {plot.price ? `₹${(plot.price / 100000).toFixed(1)} Lakhs` : 'Call for Price'}
                  </p>
                </div>

                <div className="space-y-4 mb-8 p-4 bg-gray-50 rounded-2xl border border-gray-100 italic text-sm text-gray-500">
                  "Build your dream home in a community that values luxury and transparency."
                </div>

                <h4 className="font-bold text-[#1A2B48] mb-4">Book a Site Visit</h4>
                <BookingForm 
                  plotId={plot._id} 
                  plotTitle={plot.title} 
                  userId={(session?.user as any)?.id} 
                />
              </div>
              
              {/* Trust Badge */}
              <div className="flex items-center gap-4 p-6 glass-card rounded-2xl bg-[#C5A059]/5 border-[#C5A059]/10">
                <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
                </div>
                <div>
                  <p className="font-bold text-sm text-[#1A2B48]">Verified Property</p>
                  <p className="text-[11px] text-gray-500">Legal documents checked & verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
