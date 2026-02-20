import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Club Affection Catalog',
  description: 'Gothic streetwear from Indonesia.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='light'>
      <head>
        <link
          href='https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap'
          rel='stylesheet'
        />
        <link
          href='https://fonts.googleapis.com/icon?family=Material+Icons+Outlined'
          rel='stylesheet'
        />
        <link
          href='https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0'
          rel='stylesheet'
        />
        <link
          href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
          rel='stylesheet'
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark flex flex-col min-h-screen transition-colors duration-200`}
      >
        {children}
      </body>
    </html>
  );
}
