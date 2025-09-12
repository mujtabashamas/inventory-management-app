'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useUserStore from '@/store/userStore';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isOnboarded, logout, bonusPoints } = useUserStore();

  useEffect(() => {
    if (!user) {
      router.push('/login'); // not logged in
    } else if (!isOnboarded) {
      router.push('/onboarding'); // logged in but not onboarded
    }
  }, [user, isOnboarded, router]);

  // Show loading while checking authentication
  if (!user || !isOnboarded) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-secondary-gray">Loading...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-container-primary rounded-xl shadow-lg p-8 border border-light-gray">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-primary-blue">
                  Welcome back, {user?.firstName}!
                </h1>
                <p className="text-secondary-gray mt-2">
                  You're successfully logged in to your INVENTORY dashboard.
                </p>
                {bonusPoints > 0 && (
                  <p className="text-success font-medium mt-2">
                    🎉 You earned {bonusPoints} bonus points for completing setup!
                  </p>
                )}
              </div>
              <button
                onClick={logout}
                className="btn-primary px-6 py-3 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
        {/* User Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
              <h3 className="text-lg font-semibold text-charcoal mb-4">Profile Information</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-secondary-gray">Full Name</label>
                  <p className="text-charcoal">{user?.firstName} {user?.lastName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-gray">Email</label>
                  <p className="text-charcoal">{user?.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-gray">Role</label>
                  <p className="text-charcoal capitalize">{user?.role}</p>
                </div>
              </div>
            </div>

            <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
              <h3 className="text-lg font-semibold text-charcoal mb-4">Account Status</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-secondary-gray">Email Verified</label>
                  <p className={`font-semibold ${user?.isEmailVerified ? 'text-success' : 'text-error'}`}>
                    {user?.isEmailVerified ? '✓ Verified' : '✗ Not Verified'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-gray">Account Created</label>
                  <p className="text-charcoal">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-gray">User ID</label>
                  <p className="text-charcoal font-mono text-sm">{user?._id}</p>
                </div>
              </div>
            </div>

            <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
              <h3 className="text-lg font-semibold text-charcoal mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full text-left px-4 py-2 text-teal-accent hover:bg-info-light rounded-lg transition-colors">
                  Update Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-teal-accent hover:bg-info-light rounded-lg transition-colors">
                  Change Password
                </button>
                <button className="w-full text-left px-4 py-2 text-teal-accent hover:bg-info-light rounded-lg transition-colors">
                  Privacy Settings
                </button>
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="bg-container-primary rounded-xl shadow-lg p-8 border border-light-gray">
            <h2 className="text-2xl font-bold text-charcoal mb-6">Dashboard Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-primary-blue rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Total Items</p>
                    <p className="text-2xl font-bold">1,234</p>
                  </div>
                  <div className="bg-primary-blue/20 rounded-lg p-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-teal-accent rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Categories</p>
                    <p className="text-2xl font-bold">56</p>
                  </div>
                  <div className="bg-teal-accent/20 rounded-lg p-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-safety-yellow rounded-xl p-6 text-charcoal">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-charcoal/80 text-sm">Low Stock</p>
                    <p className="text-2xl font-bold">23</p>
                  </div>
                  <div className="bg-safety-yellow/20 rounded-lg p-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-secondary-blue rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Orders</p>
                    <p className="text-2xl font-bold">89</p>
                  </div>
                  <div className="bg-secondary-blue/20 rounded-lg p-3">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center py-12">
              <svg className="mx-auto h-24 w-24 text-light-gray mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h3 className="text-lg font-medium text-charcoal mb-2">Inventory Management System</h3>
              <p className="text-secondary-gray">
                Your complete solution for managing inventory, tracking stock, and optimizing operations.
              </p>
            </div>
          </div>
                </div>
      </div>
    
  );
}
