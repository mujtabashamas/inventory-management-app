"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import useUserStore from "@/store/userStore";
import { redirect } from "next/dist/server/api-utils";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/lib/api-clients/auth";

export default function DashboardLayout({ children }) {
  const { user, isInitialized, isLoading, initializeAuth } = useUserStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Initialize auth on mount - always fetch fresh data
  useEffect(() => {
    console.log("🔄 Starting auth initialization...");
    // Always force refresh to get latest user data on page load/refresh
    initializeAuth(true);
  }, [initializeAuth]);

  // Show loading screen while auth is initializing
  if (!isInitialized || isLoading) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-secondary-gray">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const isActive = (href) => {
    if (!pathname) return false;
    // Consider exact match and also treat '/dashboard' as active for '/dashboard' and '/dashboard/'
    return pathname === href || pathname === href + "/";
  };

  const isSettingsActive = () => {
    return pathname?.startsWith("/dashboard/settings");
  };

  const isOnboardingPage = () => {
    return pathname === "/onboarding";
  };

  // Special handling for onboarding page
  if (isOnboardingPage()) {
    return <div className="min-h-screen w-full bg-page">{children}</div>;
  }

  // Regular dashboard layout
  return (
    <div className="min-h-screen bg-[#1E3A5F]">
      {/* Header */}
      <header className="fixed w-full z-50 bg-[#1E3A5F] text-white shadow-lg">
        <div className="border-b border-white/5">
          <div className="w-full px-4 lg:px-8">
            <div className="flex justify-between items-center py-4 w-full">
              {/* Logo Section */}
              <div className="flex items-center group">
                <Link href="/" className="flex items-center">
                  <div className="relative">
                    <div className="h-10 w-10 bg-safety-yellow rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Image
                        src="/images/simlogo.png"
                        alt="INVENTORY Logo"
                        width={24}
                        height={24}
                        className="h-8 w-8 object-contain"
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

              <div className="flex-1"></div>

              {/* Right side - Logout only */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={async () => {
                    try {
                      const response = await fetch("/api/logout", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                      });
                      if (!response.ok) throw new Error("Logout API failed");
                      router.push("/login");
                    } catch (error) {
                      console.error("Backend logout failed:", error);
                    }
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 cursor-pointer rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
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
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex pt-20">
        <aside
          className={`${
            sidebarCollapsed ? "w-16" : "w-64"
          } bg-gradient-to-b from-primary-blue via-primary-blue to-primary-blue/90 transition-all duration-300 ease-in-out flex flex-col h-screen sticky top-0 overflow-hidden flex-shrink-0 shadow-xl rounded-tr-2xl`}
        >
          {/* Sidebar Header - Enhanced */}
          <div className="p-4 border-b border-white/10 bg-gradient-to-r from-primary-blue/50 to-teal-accent/20 rounded-tr-2xl">
            <div className="flex items-center justify-between">
              {!sidebarCollapsed && (
                <div>
                  <h2 className="text-white font-bold text-lg">Dashboard</h2>
                </div>
              )}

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
              <Link
                href="/dashboard"
                className={`group flex items-center rounded-xl font-medium transition-all duration-200 relative overflow-hidden
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-4 py-3"}
    ${
      isActive("/dashboard")
        ? "text-white bg-gradient-to-r from-teal-accent/30 to-safety-yellow/20 shadow-lg border border-teal-accent/30"
        : "text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:border hover:border-white/20"
    }
  `}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                    isActive("/dashboard")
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
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7a2 2 0 012-2h14a2 2 0 012 2v2"
                    />
                  </svg>
                </div>
                {!sidebarCollapsed && (
                  <span className="truncate flex-1">Dashboard</span>
                )}
                {!sidebarCollapsed && isActive("/dashboard") && (
                  <div className="w-2 h-2 bg-teal-accent rounded-full"></div>
                )}
              </Link>
              <Link
                href="/dashboard/profile"
                className={`group flex items-center rounded-xl font-medium transition-all duration-200 relative overflow-hidden
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-4 py-3"}
    ${
      isActive("/dashboard/profile")
        ? "text-white bg-gradient-to-r from-teal-accent/30 to-safety-yellow/20 shadow-lg border border-teal-accent/30"
        : "text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:border hover:border-white/20"
    }
  `}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                    isActive("/dashboard/profile")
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
                      d="M5.121 17.804A9 9 0 1118.88 6.196 9 9 0 015.12 17.804zM12 11a3 3 0 100-6 3 3 0 000 6z"
                    />
                  </svg>
                </div>
                {!sidebarCollapsed && (
                  <span className="truncate flex-1">Profile</span>
                )}
                {!sidebarCollapsed && isActive("/dashboard/profile") && (
                  <div className="w-2 h-2 bg-teal-accent rounded-full"></div>
                )}
              </Link>

              <Link
                href="/dashboard/store"
                className={`group flex items-center rounded-xl font-medium transition-all duration-200 relative overflow-hidden
    ${sidebarCollapsed ? "justify-center p-3" : "space-x-3 px-4 py-3"}
    ${
      isActive("/dashboard/store")
        ? "text-white bg-gradient-to-r from-teal-accent/30 to-safety-yellow/20 shadow-lg border border-teal-accent/30"
        : "text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:border hover:border-white/20"
    }
  `}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                    isActive("/dashboard/store")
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
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                {!sidebarCollapsed && (
                  <span className="truncate flex-1">Store</span>
                )}
                {!sidebarCollapsed && isActive("/dashboard/store") && (
                  <div className="w-2 h-2 bg-teal-accent rounded-full"></div>
                )}
              </Link>

              {/* Settings Section with Dropdown */}
              {user &&
                (user.userType === "owner" || user.userType === "admin") && (
                  <div className="relative">
                    <button
                      onClick={() =>
                        setSettingsDropdownOpen(!settingsDropdownOpen)
                      }
                      className={`group w-full flex items-center rounded-xl font-medium transition-all duration-200 relative overflow-hidden
    ${sidebarCollapsed ? "justify-center p-3" : "justify-between px-4 py-3"}
    ${
      isSettingsActive()
        ? "text-white bg-gradient-to-r from-teal-accent/30 to-safety-yellow/20 shadow-lg border border-teal-accent/30"
        : "text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:border hover:border-white/20"
    }
  `}
                    >
                      <div
                        className={`flex items-center ${
                          sidebarCollapsed ? "" : "space-x-3"
                        }`}
                      >
                        <div
                          className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                            isSettingsActive()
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
                              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                        </div>
                        {!sidebarCollapsed && (
                          <span className="truncate flex-1">Settings</span>
                        )}
                      </div>
                      {!sidebarCollapsed && (
                        <div className="flex items-center space-x-2">
                          {isSettingsActive() && (
                            <div className="w-2 h-2 bg-teal-accent rounded-full"></div>
                          )}
                          <svg
                            className={`w-4 h-4 transition-transform ${
                              settingsDropdownOpen ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      )}
                    </button>

                    {/* Dropdown Menu */}
                    {settingsDropdownOpen && !sidebarCollapsed && (
                      <div className="mt-2 ml-8 space-y-1">
                        <Link
                          href="/dashboard/settings/company"
                          className={
                            `block px-3 py-2 rounded-lg text-sm transition-colors ` +
                            (isActive("/dashboard/settings/company")
                              ? "text-white bg-teal-accent/20 font-medium"
                              : "text-white/70 hover:text-white hover:bg-primary-blue/20")
                          }
                        >
                          Company
                        </Link>
                        <Link
                          href="/dashboard/settings/users"
                          className={
                            `block px-3 py-2 rounded-lg text-sm transition-colors ` +
                            (isActive("/dashboard/settings/users")
                              ? "text-white bg-teal-accent/20 font-medium"
                              : "text-white/70 hover:text-white hover:bg-primary-blue/20")
                          }
                        >
                          Users
                        </Link>
                      </div>
                    )}
                  </div>
                )}
            </div>

            {/* Divider */}
            <div className="my-6 border-t border-primary-blue/20"></div>

            {/* Settings Section */}
            {/* <div className="space-y-2">
            <Link href="#" className="flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {!sidebarCollapsed && <span>Settings</span>}
            </Link>

            <Link href="#" className="flex items-center space-x-3 text-white/80 hover:text-white hover:bg-primary-blue/20 px-3 py-2 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {!sidebarCollapsed && <span>Help & Support</span>}
            </Link>
          </div> */}
          </nav>

          {/* User Profile Section - Enhanced */}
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
                      User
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
          <div className="w-full bg-[#1E3A5F] p-1">
            <div className="bg-page rounded-tl-2xl min-h-screen">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
