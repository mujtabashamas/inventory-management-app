/*
'use client';

import { useEffect, useState } from 'react';
import useUserStore from '@/store/userStore';
import { getMe } from '@/lib/api-clients/auth';

export default function AuthProvider({ children }) {
  const { user, setUser, setAuth, logout, isInitialized, setInitialized } = useUserStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // If already initialized, skip
        if (isInitialized) {
          setIsLoading(false);
          return;
        }

        console.log('🔍 Initializing auth...', { user: !!user, isInitialized });
        
        // Always try to fetch current user from server on app start
        const response = await getMe();
        
        console.log('✅ Auth validation successful:', response.data.user);
        
        // Update user store with fresh user data
        setUser(response.data.user);
        
      } catch (error) {
        console.warn('❌ Auth validation failed:', error.message);
        
        // Clear invalid user data
        logout();
      } finally {
        setInitialized(true);
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []); // Only run once on mount

  // Show loading spinner while initializing
  if (isLoading || !isInitialized) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-secondary-gray">Initializing...</p>
        </div>
      </div>
    );
  }

  return children;
}
*/

// AuthProvider is now commented out - authentication logic moved to userStore