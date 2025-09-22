'use client';
import { usePathname } from 'next/navigation';
import Header from '@/components/header/Header';
import Footer from '@/components/footer/Footer';

export default function ConditionalLayout({ children }) {
  const pathname = usePathname();
  
  // Check if we're on dashboard or admin routes
  const isDashboardRoute = pathname?.startsWith('/dashboard') || pathname?.startsWith('/admin');
  
  if (isDashboardRoute) {
    // For dashboard/admin routes, render children without header/footer and full height
    return (
      <main className="h-screen">
        {children}
      </main>
    );
  }
  
  // For other routes, render with header and footer
  return (
    <>
      <Header />
      <main className="pt-20 min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}