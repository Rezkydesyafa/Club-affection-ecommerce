export default function ProductDetailLoading() {
  return (
    <div className='container mx-auto px-4 lg:px-8 py-16'>
      <div className='max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12'>
        {/* Image skeleton */}
        <div className='aspect-[4/5] bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />

        {/* Info skeleton */}
        <div className='space-y-6 py-8'>
          <div className='h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
          <div className='h-5 w-1/3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
          <div className='space-y-2'>
            <div className='h-3 w-full bg-gray-100 dark:bg-gray-800 rounded animate-pulse' />
            <div className='h-3 w-5/6 bg-gray-100 dark:bg-gray-800 rounded animate-pulse' />
            <div className='h-3 w-2/3 bg-gray-100 dark:bg-gray-800 rounded animate-pulse' />
          </div>
          <div className='h-12 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
        </div>
      </div>
    </div>
  );
}
