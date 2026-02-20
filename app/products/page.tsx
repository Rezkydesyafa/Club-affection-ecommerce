import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';

export default function ProductsPage() {
  return (
    <div className='flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans'>
      <Navbar variant='solid' />
      <div className='container mx-auto px-4 lg:px-8 py-8 flex flex-col lg:flex-row gap-8'>
        <Sidebar />
        <ProductGrid />
      </div>
      <Footer />
    </div>
  );
}
