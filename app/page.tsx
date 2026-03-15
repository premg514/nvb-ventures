import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomeHero from '@/components/home/HomeHero';
import TrustBanner from '@/components/home/TrustBanner';
import FeaturedPlots from '@/components/home/FeaturedPlots';
import { getFeaturedPlots } from '@/lib/actions/plot.actions';

export default async function HomePage() {
  const { data: featuredPlots } = await getFeaturedPlots();

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <HomeHero />
      <TrustBanner />
      <FeaturedPlots plots={featuredPlots || []} />
      <Footer />
    </main>
  );
}
