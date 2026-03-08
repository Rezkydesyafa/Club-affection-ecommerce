'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { usePathname } from 'next/navigation';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className='flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans'>
      <Navbar />
      {children}
      {pathname !== '/cart' && <Footer />}
    </div>
  );
}
