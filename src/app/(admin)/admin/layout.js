"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Link from "next/link";
import useUserStore from "@/store/userStore";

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
      console.log(
        "❌ No user found after initialization, redirecting to login"
      );
      router.push("/login");
      return;
    }

    if (user && user.role !== "admin") {
      console.log("❌ User is not admin, redirecting to dashboard");
      router.push("/dashboard"); // non-admin should use regular dashboard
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
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarCollapsed ? "w-16" : "w-64"
          } bg-primary-blue transition-all duration-300 ease-in-out flex flex-col h-screen sticky top-0 overflow-hidden flex-shrink-0`}
        >
          {/* Sidebar Header */}
          <div className="p-4 border-b border-primary-blue/20 flex items-center justify-between">
            {/* Logo / Title */}
            {!sidebarCollapsed && (
              <div className="p-4 border-t border-primary-blue/20">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-teal-accent rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user?.firstName?.charAt(0)}
                      {user?.lastName?.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate ">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="text-white/60 text-xs truncate">
                      {user?.email}
                    </p>
                  </div>
                </div>
              </div>
            )}
            {/* Collapse Button */}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-white hover:bg-primary-blue/30 p-2 rounded-lg transition-all"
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

          {/* Navigation Menu */}
          <nav className={`flex-1 overflow-y-auto ${sidebarCollapsed ? "p-1" : "p-4"}`}>
            <div className="space-y-2">
              {/* Dashboard */}
              <Link
                href="/admin/dashboard"
                className={`flex items-center rounded-lg font-medium transition-colors
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-3 py-2"}
    ${
      isActiveRoute("/admin/dashboard")
        ? "text-white bg-teal-accent/20"
        : "text-white/80 hover:text-white hover:bg-primary-blue/20"
    }
  `}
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
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7a2 2 0 012-2h14a2 2 0 012 2v2"
                  />  
                </svg>
                {!sidebarCollapsed && <span className="truncate">Dashboard</span>}
              </Link>              {/* Analytics */}
              <Link
                href="/admin/analytics"
                className={`flex items-center rounded-lg font-medium transition-colors
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-3 py-2"}
    ${
      isActiveRoute("/admin/analytics")
        ? "text-white bg-teal-accent/20"
        : "text-white/80 hover:text-white hover:bg-primary-blue/20"
    }
  `}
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
                {!sidebarCollapsed && <span className="truncate">Analytics</span>}
              </Link>

              {/* Users */}
              <Link
                href="/admin/users"
                className={`flex items-center rounded-lg font-medium transition-colors
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-3 py-2"}
    ${
      isActiveRoute("/admin/users")
        ? "text-white bg-teal-accent/20"
        : "text-white/80 hover:text-white hover:bg-primary-blue/20"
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
                {!sidebarCollapsed && <span className="truncate">Users</span>}
              </Link>

              {/* Waitlist */}
              <Link
                href="/admin/waitlist"
                className={`flex items-center rounded-lg font-medium transition-colors
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-3 py-2"}
    ${
      isActiveRoute("/admin/waitlist")
        ? "text-white bg-teal-accent/20"
        : "text-white/80 hover:text-white hover:bg-primary-blue/20"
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
                {!sidebarCollapsed && <span className="truncate">Waitlist</span>}
              </Link>
            </div>

            {/* Divider */}
            {/* <div className='my-6 border-t border-primary-blue/20'></div> */}
          </nav>

          {/* User Info in Sidebar */}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto min-w-0">
          <div className="w-full bg-[#1E3A5F]">{children}</div>
        </main>
      </div>
    </div>
  );
}
