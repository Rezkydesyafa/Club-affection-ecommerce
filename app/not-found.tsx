import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center text-center px-4'>
      <h1 className='text-6xl font-bold tracking-tight mb-4'>404</h1>
      <p className='text-lg text-gray-500 mb-8'>
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href='/'
        className='text-sm font-medium uppercase tracking-widest border border-black dark:border-white px-8 py-3 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors'
      >
        Back to Home
      </Link>
    </div>
  );
}
