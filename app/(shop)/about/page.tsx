import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className='container mx-auto px-4 lg:px-8 pt-[172px] pb-16 max-w-3xl'>
      <h1 className='text-3xl font-bold tracking-tight mb-6'>
        About Club Affection
      </h1>
      <div className='space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed'>
        <p>
          Club Affection is a contemporary streetwear brand based in Jakarta,
          Indonesia. We combine modern aesthetics with urban culture to create
          clothing that speaks to the bold and expressive.
        </p>
        <p>
          Founded in 2020, we are committed to quality craftsmanship,
          sustainable materials, and designs that push boundaries.
        </p>
      </div>
      <div className='mt-12'>
        <Link
          href='/products'
          className='text-sm font-medium underline hover:opacity-70 transition-opacity'
        >
          ← Explore our collection
        </Link>
      </div>
    </div>
  );
}
