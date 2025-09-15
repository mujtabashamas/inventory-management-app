'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useUserStore from '@/store/userStore';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isOnboarded, bonusPoints } = useUserStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login'); // not logged in
    } else if (user.role !== 'admin') {
      router.push('/dashboard'); // non-admin should use regular dashboard
    } else if (!isOnboarded) {
      router.push('/onboarding'); // logged in but not onboarded
    }
  }, [user, isOnboarded, router]);

  // Show loading while checking authentication
  if (!user || user.role !== 'admin' || !isOnboarded) {
    return (
      <div className='min-h-screen bg-page flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4'></div>
          <p className='text-secondary-gray'>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-page flex'>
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
            <a
              href='#'
              className='flex items-center space-x-3 text-white bg-teal-accent/20 px-3 py-2 rounded-lg font-medium'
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
            </a>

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

            {/* Analytics */}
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
                  d='M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
                />
              </svg>
              {!sidebarCollapsed && <span>Analytics</span>}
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
          <div className='p-4 border-t border-primary-blue/20'>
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
      <main className='flex-1 overflow-auto'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          {/* Header */}
          <div className='mb-8'>
            <div className='bg-container-primary rounded-xl shadow-lg p-8 border border-light-gray'>
              <div className='flex items-center justify-between'>
                <div>
                  <h1 className='text-3xl font-bold text-primary-blue'>
                    Welcome back, {user?.firstName}!
                  </h1>
                  <p className='text-secondary-gray mt-2'>
                    You're successfully logged in to your INVENTORY dashboard.
                  </p>
                  {bonusPoints > 0 && (
                    <p className='text-success font-medium mt-2'>
                      🎉 You earned {bonusPoints} bonus points for completing
                      setup!
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* User Info Cards */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8'>
            <div className='bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray'>
              <h3 className='text-lg font-semibold text-charcoal mb-4'>
                Profile Information
              </h3>
              <div className='space-y-3'>
                <div>
                  <label className='text-sm font-medium text-secondary-gray'>
                    Full Name
                  </label>
                  <p className='text-charcoal'>
                    {user?.firstName} {user?.lastName}
                  </p>
                </div>
                <div>
                  <label className='text-sm font-medium text-secondary-gray'>
                    Email
                  </label>
                  <p className='text-charcoal'>{user?.email}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-secondary-gray'>
                    Role
                  </label>
                  <p className='text-charcoal capitalize'>{user?.role}</p>
                </div>
              </div>
            </div>

            <div className='bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray'>
              <h3 className='text-lg font-semibold text-charcoal mb-4'>
                Account Status
              </h3>
              <div className='space-y-3'>
                <div>
                  <label className='text-sm font-medium text-secondary-gray'>
                    Email Verified
                  </label>
                  <p
                    className={`font-semibold ${
                      user?.isEmailVerified ? 'text-success' : 'text-error'
                    }`}
                  >
                    {user?.isEmailVerified ? '✓ Verified' : '✗ Not Verified'}
                  </p>
                </div>
                <div>
                  <label className='text-sm font-medium text-secondary-gray'>
                    Account Created
                  </label>
                  <p className='text-charcoal'>
                    {user?.createdAt
                      ? new Date(user.createdAt).toLocaleDateString()
                      : 'N/A'}
                  </p>
                </div>
                <div>
                  <label className='text-sm font-medium text-secondary-gray'>
                    User ID
                  </label>
                  <p className='text-charcoal font-mono text-sm'>{user?._id}</p>
                </div>
              </div>
            </div>

            <div className='bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray'>
              <h3 className='text-lg font-semibold text-charcoal mb-4'>
                Quick Actions
              </h3>
              <div className='space-y-3'>
                <button className='w-full text-left px-4 py-2 text-teal-accent hover:bg-info-light rounded-lg transition-colors'>
                  Update Profile
                </button>
                <button className='w-full text-left px-4 py-2 text-teal-accent hover:bg-info-light rounded-lg transition-colors'>
                  Change Password
                </button>
                <button className='w-full text-left px-4 py-2 text-teal-accent hover:bg-info-light rounded-lg transition-colors'>
                  Privacy Settings
                </button>
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className='bg-container-primary rounded-xl shadow-lg p-8 border border-light-gray'>
            <h2 className='text-2xl font-bold text-charcoal mb-6'>
              Dashboard Overview
            </h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
              <div className='bg-primary-blue rounded-xl p-6 text-white'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-white/80 text-sm'>Total Items</p>
                    <p className='text-2xl font-bold'>1,234</p>
                  </div>
                  <div className='bg-primary-blue/20 rounded-lg p-3'>
                    <svg
                      className='w-6 h-6'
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
                  </div>
                </div>
              </div>

              <div className='bg-teal-accent rounded-xl p-6 text-white'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-white/80 text-sm'>Categories</p>
                    <p className='text-2xl font-bold'>56</p>
                  </div>
                  <div className='bg-teal-accent/20 rounded-lg p-3'>
                    <svg
                      className='w-6 h-6'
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
                  </div>
                </div>
              </div>

              <div className='bg-safety-yellow rounded-xl p-6 text-charcoal'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-charcoal/80 text-sm'>Low Stock</p>
                    <p className='text-2xl font-bold'>23</p>
                  </div>
                  <div className='bg-safety-yellow/20 rounded-lg p-3'>
                    <svg
                      className='w-6 h-6'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z'
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className='bg-secondary-blue rounded-xl p-6 text-white'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-white/80 text-sm'>Orders</p>
                    <p className='text-2xl font-bold'>89</p>
                  </div>
                  <div className='bg-secondary-blue/20 rounded-lg p-3'>
                    <svg
                      className='w-6 h-6'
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
                  </div>
                </div>
              </div>
            </div>

            <div className='text-center py-12'>
              <svg
                className='mx-auto h-24 w-24 text-light-gray mb-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                />
              </svg>
              <h3 className='text-lg font-medium text-charcoal mb-2'>
                Inventory Management System
              </h3>
              <p className='text-secondary-gray'>
                Your complete solution for managing inventory, tracking stock,
                and optimizing operations.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
