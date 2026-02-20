import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans'>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
