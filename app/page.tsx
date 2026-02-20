import HomeSidebar from '@/components/home/HomeSidebar';
import Navbar from '@/components/Navbar';
import HomeHero from '@/components/home/HomeHero';
import HomeProductGrid from '@/components/home/HomeProductGrid';
import HomeSearchSection from '@/components/home/HomeSearchSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className='flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans'>
      <Navbar variant='transparent' />

      {/* Sidebar (Fixed) */}
      <HomeSidebar />

      {/* Main Content Area (Offset by Sidebar on Desktop) */}
      <main className='flex-1 flex flex-col lg:ml-64 transition-all duration-300'>
        <HomeHero />
        <HomeProductGrid />
        <HomeSearchSection />
        <Footer />
      </main>
    </div>
  );
}
