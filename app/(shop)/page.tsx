import HomeSidebar from '@/components/layout/HomeSidebar';
import HeroCarousel from '@/components/features/home/HeroCarousel';
import FeaturedProducts from '@/components/features/home/FeaturedProducts';
import QuickLinks from '@/components/features/home/QuickLinks';

export default function Home() {
  return (
    <>
      {/* Sidebar (Fixed) */}
      <HomeSidebar />

      {/* Main Content Area (Offset by Sidebar on Desktop) */}
      <main className='flex-1 flex flex-col lg:ml-64 transition-all duration-300'>
        <HeroCarousel />
        <FeaturedProducts />
        <QuickLinks />
      </main>
    </>
  );
}
