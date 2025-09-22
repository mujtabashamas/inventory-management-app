"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import useUserStore from "@/store/userStore";
import { logoutUser } from "@/lib/api-clients/auth";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isInitialized, isLoading, initializeAuth } = useUserStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // useEffect(() => {
  //   // Initialize authentication when component mounts
  //   if (!isInitialized && !isLoading) {
  //     console.log("🚀 Starting auth initialization from admin layout");
  //     initializeAuth();
  //     return;
  //   }

  //   // Wait for auth initialization first
  //   if (!isInitialized) {
  //     console.log("⏳ Auth not initialized yet, waiting...");
  //     return;
  //   }

  //   // Now we can safely check user state
  //   if (user === null) {
  //     console.log(
  //       "❌ No user found after initialization, redirecting to login"
  //     );
  //     router.push("/login");
  //     return;
  //   }

  //   if (user && user.role !== "admin") {
  //     console.log("❌ User is not admin, redirecting to dashboard");
  //     router.push("/dashboard"); // non-admin should use regular dashboard
  //     return;
  //   }

  //   console.log("✅ User authenticated:", { user: !!user, role: user?.role });
  // }, [user, router, isInitialized, isLoading, initializeAuth]);

  // Helper function to determine if a route is active
  const isActiveRoute = (route) => {
    return pathname === route;
  };

  // Show loading while auth is being initialized
  if (!isInitialized || isLoading || user === null) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-secondary-gray">
            {!isInitialized
              ? "Initializing..."
              : isLoading
              ? "Loading..."
              : "Authenticating..."}
          </p>
        </div>
      </div>
    );
  }

  // If user exists but is not admin, let the useEffect handle the redirect
  // but show loading while it processes
  if (user && user.role !== "admin") {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-secondary-gray">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page">
      {/* Admin Header - Fixed at the very top */}
      <header className="fixed w-full z-50 bg-[#1E3A5F] text-white shadow-lg">
        <div className="border-b border-white/5">
          <div className="w-full px-4 lg:px-8">
            <div className="flex justify-between items-center py-4 w-full">
              {/* Logo Section - Same as public header */}
              <div className="flex items-center group">
                <Link href="/" className="flex items-center">
                  <div className="relative">
                    <div className="h-10 w-10 bg-safety-yellow rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Image
                        src="/images/logo.png"
                        alt="INVENTORY Logo"
                        width={24}
                        height={24}
                        className="h-6 w-6 object-contain"
                      />
                    </div>
                  </div>
                  <div className="ml-3">
                    <span className="font-bold text-xl text-white">INVENTORY</span>
                    <div className="text-xs text-safety-yellow font-medium">
                      Inventory Simplified
                    </div>
                  </div>
                </Link>
              </div>

              {/* No middle navigation for admin */}
              <div className="flex-1"></div>

              {/* Right side - Logout only */}
              <div className="flex items-center space-x-3">
                {/* Logout Button */}
                <button
                  onClick={async () => {
                    try {
                      // Call the logout API to clear HTTP-only cookies
                      const response = await fetch("/api/logout", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json",
                        },
                      });

                      if (!response.ok) {
                        throw new Error("Logout API failed");
                      }

                      console.log("Logout API successful");
                    } catch (error) {
                      console.error("Backend logout failed:", error);
                      // Continue with frontend logout even if backend fails
                    }

                    // Clear frontend state
                    const { logout } = useUserStore.getState();
                    logout();

                    // Clear localStorage and sessionStorage completely
                    if (typeof window !== "undefined") {
                      // Clear all localStorage
                      localStorage.clear();

                      // Clear sessionStorage as well
                      sessionStorage.clear();

                      // Clear all possible auth-related cookies on client side
                      const cookiesToClear = [
                        "token",
                        "authtoken",
                        "auth-token",
                        "jwt",
                      ];
                      cookiesToClear.forEach((cookieName) => {
                        // Clear for current domain
                        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
                        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
                        // Clear for parent domain (in case of subdomain)
                        const domain = window.location.hostname
                          .split(".")
                          .slice(-2)
                          .join(".");
                        if (domain !== window.location.hostname) {
                          document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain}`;
                        }
                      });

                      // Force redirect to login page with a slight delay to ensure cleanup
                      setTimeout(() => {
                        window.location.href = "/login";
                      }, 100);
                    }
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  <span>Logout</span>
                </button>

                {/* User Icon
                <div className="flex items-center space-x-2 bg-white/10 px-2 py-2 rounded-lg">
                  <div className="w-8 h-8 bg-safety-yellow rounded-full flex items-center justify-center">
                    <span className="text-charcoal font-semibold text-xs">
                      {user?.firstName?.charAt(0)}
                      {user?.lastName?.charAt(0)}
                    </span>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content below header */}
      <div className="flex">
        {/* Sidebar - starts directly below header */}
        <aside
          className={`${
            sidebarCollapsed ? "w-16" : "w-64"
          } bg-gradient-to-b from-primary-blue via-primary-blue to-primary-blue/90 transition-all duration-300 ease-in-out flex flex-col h-screen sticky top-0 overflow-hidden flex-shrink-0 shadow-xl border-r border-primary-blue/30`}
        >
          {/* Sidebar Header - Admin Panel Title */}
          <div className="p-4 border-b border-white/10 bg-gradient-to-r from-primary-blue/50 to-teal-accent/20 mt-20">
            <div className="flex items-center justify-between">
              {!sidebarCollapsed && (
                <div>
                  <h2 className="text-white font-bold text-lg">Admin Panel</h2>
                </div>
              )}

              {/* Collapse Button */}
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="text-white hover:bg-white/10 p-2 rounded-xl transition-all hover:scale-105 bg-white/5"
                aria-label={
                  sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
                }
              >
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${
                    sidebarCollapsed ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={sidebarCollapsed ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"}
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav
            className={`flex-1 overflow-y-auto ${
              sidebarCollapsed ? "p-2" : "p-4"
            }`}
          >
            {!sidebarCollapsed && (
              <div className="mb-4">
                <p className="text-white/60 text-xs font-medium uppercase tracking-wider px-3">
                  Navigation
                </p>
              </div>
            )}

            <div className="space-y-1">
              {/* Dashboard */}
              <Link
                href="/admin/dashboard"
                className={`group flex items-center rounded-xl font-medium transition-all duration-200 relative overflow-hidden
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-4 py-3"}
    ${
      isActiveRoute("/admin/dashboard")
        ? "text-white bg-gradient-to-r from-teal-accent/30 to-safety-yellow/20 shadow-lg border border-teal-accent/30"
        : "text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:border hover:border-white/20"
    }
  `}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                    isActiveRoute("/admin/dashboard")
                      ? "bg-teal-accent/20"
                      : "group-hover:bg-white/10"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                {!sidebarCollapsed && (
                  <span className="truncate flex-1">Dashboard</span>
                )}
                {!sidebarCollapsed && isActiveRoute("/admin/dashboard") && (
                  <div className="w-2 h-2 bg-teal-accent rounded-full"></div>
                )}
              </Link>

              {/* Users */}
              <Link
                href="/admin/users"
                className={`group flex items-center rounded-xl font-medium transition-all duration-200 relative overflow-hidden
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-4 py-3"}
    ${
      isActiveRoute("/admin/users")
        ? "text-white bg-gradient-to-r from-teal-accent/30 to-safety-yellow/20 shadow-lg border border-teal-accent/30"
        : "text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:border hover:border-white/20"
    }`}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                    isActiveRoute("/admin/users")
                      ? "bg-teal-accent/20"
                      : "group-hover:bg-white/10"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                </div>
                {!sidebarCollapsed && (
                  <span className="truncate flex-1">Users</span>
                )}
                {!sidebarCollapsed && isActiveRoute("/admin/users") && (
                  <div className="w-2 h-2 bg-teal-accent rounded-full"></div>
                )}
              </Link>

              {/* Waitlist */}
              <Link
                href="/admin/waitlist"
                className={`group flex items-center rounded-xl font-medium transition-all duration-200 relative overflow-hidden
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-4 py-3"}
    ${
      isActiveRoute("/admin/waitlist")
        ? "text-white bg-gradient-to-r from-teal-accent/30 to-safety-yellow/20 shadow-lg border border-teal-accent/30"
        : "text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:border hover:border-white/20"
    }`}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                    isActiveRoute("/admin/waitlist")
                      ? "bg-teal-accent/20"
                      : "group-hover:bg-white/10"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </div>
                {!sidebarCollapsed && (
                  <span className="truncate flex-1">Waitlist</span>
                )}
                {!sidebarCollapsed && isActiveRoute("/admin/waitlist") && (
                  <div className="w-2 h-2 bg-teal-accent rounded-full"></div>
                )}
              </Link>
            </div>
          </nav>

          {/* Admin User Profile Section */}
          {!sidebarCollapsed && (
            <div className="p-4 border-t border-white/10 bg-gradient-to-r from-primary-blue/30 to-teal-accent/10">
              <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-accent to-safety-yellow rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-charcoal font-bold text-lg">
                    {user?.firstName?.charAt(0)}
                    {user?.lastName?.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="text-white font-semibold text-sm truncate">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <div className="bg-teal-accent/30 text-teal-accent px-2 py-0.5 rounded-full text-xs font-medium">
                      Admin
                    </div>
                  </div>
                  <p className="text-white/60 text-xs truncate">
                    {user?.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          {sidebarCollapsed && (
            <div className="p-2 border-t border-white/10">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-accent to-safety-yellow rounded-xl flex items-center justify-center shadow-lg mx-auto">
                <span className="text-charcoal font-bold text-sm">
                  {user?.firstName?.charAt(0)}
                  {user?.lastName?.charAt(0)}
                </span>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto min-w-0">
          <div className="w-full bg-[#1E3A5F] pt-20">{children}</div>
        </main>
      </div>
    </div>
  );
}
