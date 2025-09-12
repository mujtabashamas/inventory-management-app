import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Global user & onboarding state
const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      isOnboarded: false,
      onboardingData: null,
      bonusPoints: 0,

      // Actions
      setUser: (user) => set({ user }),
      setOnboarded: () => set({ isOnboarded: true }),
      setOnboardingData: (data) => set({ onboardingData: data }),
      setBonusPoints: (points) => set({ bonusPoints: points }),
      logout: () => set({
        user: null,
        isOnboarded: false,
        onboardingData: null,
        bonusPoints: 0
      }),

      // Computed getters
      isLoggedIn: () => !!get().user,
      needsOnboarding: () => get().user && !get().isOnboarded,
    }),
    {
      name: 'user-storage', // saves to localStorage
      partialize: (state) => ({
        user: state.user,
        isOnboarded: state.isOnboarded,
        onboardingData: state.onboardingData,
        bonusPoints: state.bonusPoints,
      })
    }
  )
)

export default useUserStore
