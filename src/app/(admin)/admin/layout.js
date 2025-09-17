'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import useUserStore from '@/store/userStore';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isInitialized, isLoading, initializeAuth } = useUserStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    // Initialize authentication when component mounts
    if (!isInitialized && !isLoading) {
      console.log("🚀 Starting auth initialization from admin layout");
      initializeAuth();
      return;
    }

    // Wait for auth initialization first
    if (!isInitialized) {
      console.log("⏳ Auth not initialized yet, waiting...");
      return;
    }

    // Now we can safely check user state
    if (user === null) {
      console.log("❌ No user found after initialization, redirecting to login");
      router.push('/login');
      return;
    }
    
    if (user && user.role !== 'admin') {
      console.log("❌ User is not admin, redirecting to dashboard");
      router.push('/dashboard'); // non-admin should use regular dashboard
      return;
    }

    console.log("✅ User authenticated:", { user: !!user, role: user?.role });
  }, [user, router, isInitialized, isLoading, initializeAuth]);

  // Helper function to determine if a route is active
  const isActiveRoute = (route) => {
    return pathname === route;
  };

  // Show loading while auth is being initialized
  if (!isInitialized || isLoading || user === null) {
    return (
      <div className='min-h-screen bg-page flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4'></div>
          <p className='text-secondary-gray'>
            {!isInitialized ? 'Initializing...' : isLoading ? 'Loading...' : 'Authenticating...'}
          </p>
        </div>
      </div>
    );
  }

  // If user exists but is not admin, let the useEffect handle the redirect
  // but show loading while it processes
  if (user && user.role !== 'admin') {
    return (
      <div className='min-h-screen bg-page flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4'></div>
          <p className='text-secondary-gray'>Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-page'>
      <div className='flex'>
      {/* Sidebar */}
      <aside
        className={`${
          sidebarCollapsed ? 'w-16' : 'w-64'
        } bg-primary-blue transition-all duration-300 ease-in-out flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className='p-4 border-b border-primary-blue/20'>
          <div className='flex items-center justify-between'>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className='text-white hover:bg-primary-blue/20 p-1 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d={sidebarCollapsed ? 'M9 5l7 7-7 7' : 'M15 19l-7-7 7-7'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className='flex-1 p-4'>
          <div className='space-y-2'>
            {/* Dashboard */}
            <Link
              href='/admin/dashboard'
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                isActiveRoute('/admin/dashboard')
                  ? 'text-white bg-teal-accent/20'
                  : 'text-white/80 hover:text-white hover:bg-primary-blue/20'
              }`}
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7a2 2 0 012-2h14a2 2 0 012 2v2'
                />
              </svg>
              {!sidebarCollapsed && <span>Dashboard</span>}
            </Link>

            {/* Analytics */}
            <Link
              href='/admin/analytics'
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                isActiveRoute('/admin/analytics')
                  ? 'text-white bg-teal-accent/20'
                  : 'text-white/80 hover:text-white hover:bg-primary-blue/20'
              }`}
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
                />
              </svg>
              {!sidebarCollapsed && <span>Analytics</span>}
            </Link>

            {/* Users */}
            <Link
              href='/admin/users'
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                isActiveRoute('/admin/users')
                  ? 'text-white bg-teal-accent/20'
                  : 'text-white/80 hover:text-white hover:bg-primary-blue/20'
              }`}
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z'
                />
              </svg>
              {!sidebarCollapsed && <span>Users</span>}
            </Link>

            {/* Inventory */}
            <a
              href='#'
              className='flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
                />
              </svg>
              {!sidebarCollapsed && <span>Inventory</span>}
            </a>

            {/* Orders */}
            <a
              href='#'
              className='flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
                />
              </svg>
              {!sidebarCollapsed && <span>Orders</span>}
            </a>

            {/* Categories */}
            <a
              href='#'
              className='flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                />
              </svg>
              {!sidebarCollapsed && <span>Categories</span>}
            </a>

            {/* Suppliers */}
            <a
              href='#'
              className='flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                />
              </svg>
              {!sidebarCollapsed && <span>Suppliers</span>}
            </a>

            {/* Reports */}
            <a
              href='#'
              className='flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2 2z'
                />
              </svg>
              {!sidebarCollapsed && <span>Reports</span>}
            </a>
          </div>

          {/* Divider */}
          <div className='my-6 border-t border-primary-blue/20'></div>

          {/* Settings Section */}
          <div className='space-y-2'>
            <a
              href='#'
              className='flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
                />
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                />
              </svg>
              {!sidebarCollapsed && <span>Settings</span>}
            </a>

            <a
              href='#'
              className='flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors'
            >
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                />
              </svg>
              {!sidebarCollapsed && <span>Help & Support</span>}
            </a>
          </div>
        </nav>

        {/* User Info in Sidebar */}
        {!sidebarCollapsed && (
          <div className='p-4 border-t mb-120 border-primary-blue/20'>
            <div className='flex items-center space-x-3'>
              <div className='w-10 h-10 bg-teal-accent rounded-full flex items-center justify-center'>
                <span className='text-white font-semibold text-sm'>
                  {user?.firstName?.charAt(0)}
                  {user?.lastName?.charAt(0)}
                </span>
              </div>
              <div className='flex-1 min-w-0'>
                <p className='text-white font-medium text-sm truncate'>
                  {user?.firstName} {user?.lastName}
                </p>
                <p className='text-white/60 text-xs truncate'>{user?.email}</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className='flex-1 overflow-auto min-w-0'>
        <div className='w-full'>{children}</div>
      </main>
      </div>
    </div>
  );
}