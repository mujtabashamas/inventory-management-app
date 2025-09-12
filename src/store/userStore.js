import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Global user state
const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,

      // Actions
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({
        user: null,
        token: null,
      }),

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
      })
    }
  )
)

export default useUserStore
