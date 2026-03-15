import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PlotCard from '@/components/plots/PlotCard';
import { auth } from '@/auth';
import { getUserWishlist } from '@/lib/actions/wishlist.actions';
import { Heart, Search } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function WishlistPage() {
  const session = await auth();
  
  if (!session || !session.user) {
    redirect('/auth/signin?callbackUrl=/wishlist');
  }

  const { data: wishlistPlots } = await getUserWishlist((session.user as any).id);

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <Navbar />
      
      <section className="pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 shadow-sm border border-red-100">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-[#1A2B48]">My Saved Plots</h1>
              <p className="text-gray-500 font-medium">Manage your favorite properties in one place.</p>
            </div>
          </div>

          {wishlistPlots && wishlistPlots.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {wishlistPlots.map((plot: any) => (
                <PlotCard key={plot._id} plot={plot} isWishlisted={true} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 glass-card rounded-[2rem] border-dashed border-2">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-50 mb-6 text-red-300">
                <Heart className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#1A2B48] mb-2">Your wishlist is empty</h3>
              <p className="text-gray-500 max-w-sm mx-auto mb-8">
                Start exploring our premium plots and save the ones that catch your eye!
              </p>
              <Link 
                href="/plots" 
                className="px-8 py-4 rounded-2xl bg-[#1A2B48] text-white font-bold shadow-lg shadow-[#1A2B48]/15 hover:bg-[#2a4572] hover:-translate-y-1 transition-all"
              >
                Explore Plots
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
