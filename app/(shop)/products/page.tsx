import Sidebar from '@/components/layout/Sidebar';
import ProductGrid from '@/components/features/products/ProductGrid';

export default function ProductsPage() {
  return (
    <div className='max-w-[1300px] mx-auto px-4 sm:px-8 xl:px-12 pt-[140px] pb-8 flex flex-col lg:flex-row gap-8 lg:gap-12'>
      <Sidebar />
      <ProductGrid />
    </div>
  );
}
