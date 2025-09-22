import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getMe } from "@/lib/api-clients/auth";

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
      isLoading: false,

      // Actions
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setAuth: (user, token) => set({ user, token }),
      setInitialized: (isInitialized) => set({ isInitialized }),
      setLoading: (isLoading) => set({ isLoading }),

      // Initialize authentication
      initializeAuth: async (forceRefresh = false) => {
        const state = get();

        try {
          // Skip if already initialized and not forcing refresh
          if (state.isInitialized && !forceRefresh) {
            return;
          }

          console.log("🔍 Initializing auth...", {
            user: !!state.user,
            isInitialized: state.isInitialized,
            forceRefresh: forceRefresh,
          });

          set({ isLoading: true });

          // Always fetch current user from server to get fresh data
          const response = await getMe();
          console.log("🔍 Response:", response);

          // Handle different response structures
          const user = response.data?.user || response.user || response.data;
          console.log("✅ Auth validation successful:", user);

          // Update user store with fresh user data
          set({
            user: user,
            isInitialized: true,
            isLoading: false,
          });
        } catch (error) {
          console.warn("❌ Auth validation failed:", error.message);
          console.error("Full error:", error);

          // Clear invalid user data
          set({
            user: null,
            token: null,
            isInitialized: true,
            isLoading: false,
          });

          // Clear HTTP-only cookie
          try {
            await fetch("/api/logout", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
            });
          } catch (logoutError) {
            console.warn("Failed to clear server-side token:", logoutError);
          }
        }
      },
      logout: async () => {
        // Clear Zustand state
        set({
          user: null,
          token: null,
          isInitialized: true, // Keep initialized state
        });

        // Clear HTTP-only cookie
        try {
          await fetch("/api/logout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
          });
        } catch (error) {
          console.warn("Failed to clear server-side token:", error);
        }
      },

      // Refresh user data
      refreshUser: async () => {
        const state = get();
        try {
          console.log("🔄 Refreshing user data...");
          set({ isLoading: true });

          const response = await getMe();
          const user = response.data?.user || response.user || response.data;
          console.log("✅ User data refreshed:", user);

          set({
            user: user,
            isLoading: false,
          });

          return user;
        } catch (error) {
          console.warn("❌ Failed to refresh user data:", error.message);
          set({ isLoading: false });
          throw error;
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
      name: "user-storage", // saves to localStorage
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        onboardingData: state.onboardingData,
        onboarded: state.onboarded,
        bonusPoints: state.bonusPoints,
        isInitialized: state.isInitialized,
        isLoading: state.isLoading,
      }),
    }
  )
);

export default useUserStore;
