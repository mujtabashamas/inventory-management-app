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

      // Actions
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({
        user: null,
        token: null,
      }),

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
      })
    }
  )
)

export default useUserStore
