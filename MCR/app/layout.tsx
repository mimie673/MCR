import { Inter } from 'next/font/google';
import { metadata } from './metadata';
import Nav from './Nav';
import Footer from './Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export { metadata };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-gray-100 flex flex-col`}>
        <Nav />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}