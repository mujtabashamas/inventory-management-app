import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Global user state
const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      onboardingData: null,
      onboarded: false,
      bonusPoints: 0,
      isInitialized: false,

      // Actions
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setAuth: (user, token) => set({ user, token }),
      setInitialized: (isInitialized) => set({ isInitialized }),
      logout: async () => {
        // Clear Zustand state
        set({
          user: null,
          token: null,
          isInitialized: true, // Keep initialized state
        });
        
        // Clear HTTP-only cookie
        try {
          await fetch('/api/logout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
          });
        } catch (error) {
          console.warn('Failed to clear server-side token:', error);
        }
      },

      // New Onboarding Actions
      setOnboardingData: (data) => set({ onboardingData: data }),
      setOnboarded: () => set({ onboarded: true }),
      setBonusPoints: (points) => set({ bonusPoints: points }),

      // Computed getters
      isLoggedIn: () => !!get().user && !!get().token,
      isVerified: () => get().user?.isVerified || false,
      isActive: () => get().user?.isActive || false,
    }),
    {
      name: 'user-storage', // saves to localStorage
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        onboardingData: state.onboardingData,
        onboarded: state.onboarded,
        bonusPoints: state.bonusPoints,
        isInitialized: state.isInitialized,
      })
    }
  )
)

export default useUserStore
