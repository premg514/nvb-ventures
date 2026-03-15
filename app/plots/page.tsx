export const dynamic = 'force-dynamic';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PlotCard from '@/components/plots/PlotCard';
import { getPlots } from '@/lib/actions/plot.actions';
import { Search, Filter } from 'lucide-react';

export default async function PlotsPage() {
  const { data: plots } = await getPlots();

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-32 pb-16 hero-gradient relative overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-extrabold mb-4 text-[#1A2B48]">Explore Our Plots</h1>
            <p className="text-[#1A2B48]/70 text-lg font-medium">
              Browse through our curated selection of premium residential plots with clear titles and guaranteed appreciation.
            </p>
          </div>
        </div>
        
        {/* Decor */}
        <div className="absolute top-0 right-0 w-1/3 h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="w-[800px] h-[800px] rounded-full bg-white blur-3xl -mr-96 -mt-96" />
        </div>
      </section>

      {/* Filter & Listing */}
      <section className="py-16 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row gap-6 mb-12">
            {/* Search Bar - Visual Only for now */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search by location or project name..." 
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30 transition-all font-medium"
              />
            </div>
            
            {/* Filters - Visual Only for now */}
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm font-semibold text-[#1A2B48] hover:bg-gray-50 transition-all">
                <Filter className="w-4 h-4 text-[#C5A059]" />
                Approval Status
              </button>
              <button className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm font-semibold text-[#1A2B48] hover:bg-gray-50 transition-all">
                Sort by Price
              </button>
            </div>
          </div>

          {plots && plots.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {plots.map((plot: any) => (
                <PlotCard key={plot._id} plot={plot} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 glass-card rounded-3xl">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#1A2B48]/5 mb-6 text-[#C5A059]">
                <Search className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#1A2B48] mb-2">No plots found</h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                We couldn't find any plots matching your criteria. Try adjusting your search or check back later!
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
