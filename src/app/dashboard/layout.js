"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import useUserStore from '@/store/userStore';

export default function DashboardLayout({ children }) {
  const { user } = useUserStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (!pathname) return false;
    // Consider exact match and also treat '/dashboard' as active for '/dashboard' and '/dashboard/'
    return pathname === href || pathname === href + '/';
  };

  const isSettingsActive = () => {
    return pathname?.startsWith('/dashboard/settings');
  };

  return (
    <div className="min-h-screen bg-page flex">
      {/* Sidebar */}
      <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-primary-blue transition-all duration-300 ease-in-out flex flex-col fixed h-screen top-0 left-0 z-10`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-primary-blue/20">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-white hover:bg-primary-blue/20 p-1 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarCollapsed ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <Link
              href="/dashboard"
              className={
                `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ` +
                (isActive('/dashboard')
                  ? 'text-white bg-teal-accent/20 font-medium'
                  : 'text-white/80 hover:text-white hover:bg-primary-blue/20')
              }
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7a2 2 0 012-2h14a2 2 0 012 2v2" />
              </svg>
              {!sidebarCollapsed && <span>Dashboard</span>}
            </Link>
            <Link
              href="/dashboard/profile"
              className={
                `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ` +
                (isActive('/dashboard/profile')
                  ? 'text-white bg-teal-accent/20 font-medium'
                  : 'text-white/80 hover:text-white hover:bg-primary-blue/20')
              }
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A9 9 0 1118.88 6.196 9 9 0 015.12 17.804zM12 11a3 3 0 100-6 3 3 0 000 6z" />
              </svg>
              {!sidebarCollapsed && <span>Profile</span>}
            </Link>

            {/* Settings Section with Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSettingsDropdownOpen(!settingsDropdownOpen)}
                className={
                  `w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ` +
                  (isSettingsActive()
                    ? 'text-white bg-teal-accent/20 font-medium'
                    : 'text-white/80 hover:text-white hover:bg-primary-blue/20')
                }
              >
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {!sidebarCollapsed && <span>Settings</span>}
                </div>
                {!sidebarCollapsed && (
                  <svg 
                    className={`w-4 h-4 transition-transform ${settingsDropdownOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>

              {/* Dropdown Menu */}
              {settingsDropdownOpen && !sidebarCollapsed && (
                <div className="mt-2 ml-8 space-y-1">
                  <Link
                    href="/dashboard/settings/workspace"
                    className={
                      `block px-3 py-2 rounded-lg text-sm transition-colors ` +
                      (isActive('/dashboard/settings/workspace')
                        ? 'text-white bg-teal-accent/20 font-medium'
                        : 'text-white/70 hover:text-white hover:bg-primary-blue/20')
                    }
                  >
                    Workspace
                  </Link>
                  <Link
                    href="/dashboard/settings/users"
                    className={
                      `block px-3 py-2 rounded-lg text-sm transition-colors ` +
                      (isActive('/dashboard/settings/users')
                        ? 'text-white bg-teal-accent/20 font-medium'
                        : 'text-white/70 hover:text-white hover:bg-primary-blue/20')
                    }
                  >
                    User Management
                  </Link>
                </div>
              )}
            </div>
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

        {/* User Info in Sidebar */}
        {!sidebarCollapsed && (
          <div className="p-4 border-t border-primary-blue/20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-teal-accent rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-white/60 text-xs truncate">{user?.email}</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className={`flex-1 overflow-auto ${sidebarCollapsed ? 'ml-16' : 'ml-64'} transition-all duration-300`}>
        {children}
      </main>
    </div>
  );
}
