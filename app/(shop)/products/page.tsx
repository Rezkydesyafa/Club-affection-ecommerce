import Sidebar from '@/components/layout/Sidebar';
import ProductGrid from '@/components/features/products/ProductGrid';

export default function ProductsPage() {
  return (
    <div className='container mx-auto px-4 lg:px-8 pt-[140px] pb-8 flex flex-col lg:flex-row gap-8'>
      <Sidebar />
      <ProductGrid />
    </div>
  );
}
