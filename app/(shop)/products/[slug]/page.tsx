import { Metadata } from 'next';
import Link from 'next/link';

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
  const title = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return (
    <div className='container mx-auto px-4 lg:px-8 pt-[172px] pb-16 text-center'>
      <h1 className='text-2xl font-bold mb-4'>{title}</h1>
      <p className='text-gray-500 mb-8'>Product detail page coming soon.</p>
      <Link
        href='/products'
        className='text-sm font-medium underline hover:opacity-70 transition-opacity'
      >
        ← Back to Products
      </Link>
    </div>
  );
}
