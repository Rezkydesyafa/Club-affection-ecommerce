export default function ProductsLoading() {
  return (
    <div className='container mx-auto px-4 lg:px-8 py-8'>
      <div className='flex flex-col lg:flex-row gap-8'>
        {/* Sidebar skeleton */}
        <aside className='w-full lg:w-64 flex-shrink-0 space-y-6 hidden lg:block'>
          {[...Array(4)].map((_, i) => (
            <div key={i} className='space-y-3'>
              <div className='h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
              <div className='h-3 w-32 bg-gray-100 dark:bg-gray-800 rounded animate-pulse' />
              <div className='h-3 w-28 bg-gray-100 dark:bg-gray-800 rounded animate-pulse' />
            </div>
          ))}
        </aside>

        {/* Product grid skeleton */}
        <div className='flex-1'>
          <div className='flex items-center justify-between mb-6'>
            <div className='h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
            <div className='h-9 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {[...Array(6)].map((_, i) => (
              <div key={i} className='space-y-4'>
                <div className='aspect-[4/5] bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
                <div className='space-y-2 text-center'>
                  <div className='h-3 w-3/4 mx-auto bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
                  <div className='h-3 w-1/2 mx-auto bg-gray-100 dark:bg-gray-800 rounded animate-pulse' />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
