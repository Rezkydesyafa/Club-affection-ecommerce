import { Metadata } from 'next';
import ProductDetail from '@/components/features/products/ProductDetail';
import ProductCard from '@/components/ui/ProductCard';
import { PRODUCTS } from '@/data/products';

interface ProductDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const title = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    title: `${title} | Club Affection`,
    description: `Shop ${title} from Club Affection.`,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailProps) {
  const { slug } = await params;

  return (
    <div className='container mx-auto px-4 lg:px-8 pt-[140px] pb-16 max-w-7xl'>
      <div className='flex flex-col lg:flex-row gap-8 lg:gap-16 justify-center'>
        <ProductDetail slug={slug} />
      </div>

      {/* Recent Viewed Section */}
      <section className='mt-24 mb-12 border-t border-gray-100 dark:border-gray-800 pt-16'>
        <h2 className='text-sm font-bold text-gray-900 dark:text-white mb-8 tracking-widest uppercase'>
          Recent Viewed
        </h2>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6'>
          {/* Reusing existing products for demonstration */}
          {PRODUCTS.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} variant='catalog' />
          ))}
        </div>
      </section>
    </div>
  );
}
