"use client";

import { useState, useEffect } from "react";
import useUserStore from "@/store/userStore";

export default function AnalyticsPage() {
  const { user, isInitialized, initializeAuth } = useUserStore();
  const [analyticsData, setAnalyticsData] = useState({
    inventory: [],
    sales: [],
    categories: [],
    trends: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState("week");

  useEffect(() => {
    // Initialize auth if not already done
    if (!isInitialized) {
      initializeAuth();
    }
  }, [isInitialized, initializeAuth]);

  useEffect(() => {
    let mounted = true;
    
    // Simulate loading analytics data
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500)); // Reduced delay
        
        if (mounted) {
          // Set some mock data here if needed
          setAnalyticsData({
            inventory: [],
            sales: [],
            categories: [],
            trends: [],
          });
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || "Failed to load analytics");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    if (isInitialized) {
      fetchAnalyticsData();
    }
    
    return () => {
      mounted = false;
    };
  }, [timeRange, isInitialized]);

  if (loading) {
    return (
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8 rounded-tl-lg bg-page">
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-primary-blue border-t-transparent rounded-full animate-spin"></div>
            <p className="text-secondary-gray">Loading analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full px-6 sm:px-8 lg:px-12 py-8 rounded-tl-lg bg-page">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-error-light rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-charcoal mb-2">Failed to Load Analytics</h3>
            <p className="text-error mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-secondary-blue transition-colors duration-200"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full px-6 sm:px-8 lg:px-12 py-8 rounded-tl-lg bg-page">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-primary-blue">
              Analytics Dashboard
            </h1>
            <p className="text-secondary-gray mt-2">
              Track your inventory performance and business metrics
            </p>
          </div>
          <div className="flex space-x-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-gray text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-charcoal">$127,000</p>
              <p className="text-success text-sm">+12% from last month</p>
            </div>
            <div className="bg-teal-accent/10 rounded-lg p-3">
              <svg
                className="w-6 h-6 text-teal-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-gray text-sm">Total Orders</p>
              <p className="text-2xl font-bold text-charcoal">1,234</p>
              <p className="text-success text-sm">+8% from last month</p>
            </div>
            <div className="bg-primary-blue/10 rounded-lg p-3">
              <svg
                className="w-6 h-6 text-primary-blue"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-gray text-sm">Avg Order Value</p>
              <p className="text-2xl font-bold text-charcoal">$103</p>
              <p className="text-error text-sm">-2% from last month</p>
            </div>
            <div className="bg-safety-yellow/10 rounded-lg p-3">
              <svg
                className="w-6 h-6 text-safety-yellow"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary-gray text-sm">Conversion Rate</p>
              <p className="text-2xl font-bold text-charcoal">3.2%</p>
              <p className="text-success text-sm">+0.5% from last month</p>
            </div>
            <div className="bg-secondary-blue/10 rounded-lg p-3">
              <svg
                className="w-6 h-6 text-secondary-blue"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Inventory Chart */}
        <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
          <h3 className="text-lg font-semibold text-charcoal mb-4">
            Inventory Levels
          </h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-secondary-gray">Chart will be displayed here</p>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
          <h3 className="text-lg font-semibold text-charcoal mb-4">
            Category Distribution
          </h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-secondary-gray">
              Pie chart will be displayed here
            </p>
          </div>
        </div>
      </div>

      {/* Sales Trend */}
      <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray mb-8">
        <h3 className="text-lg font-semibold text-charcoal mb-4">
          Sales Trend
        </h3>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <p className="text-secondary-gray">
            Line chart will be displayed here
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-container-primary rounded-xl shadow-lg p-6 border border-light-gray">
        <h3 className="text-lg font-semibold text-charcoal mb-4">
          Recent Activity
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-charcoal">New order #1234 received</span>
            </div>
            <span className="text-secondary-gray text-sm">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-safety-yellow rounded-full"></div>
              <span className="text-charcoal">
                Low stock alert: iPhone cases
              </span>
            </div>
            <span className="text-secondary-gray text-sm">4 hours ago</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary-blue rounded-full"></div>
              <span className="text-charcoal">
                Inventory updated: 50 new items added
              </span>
            </div>
            <span className="text-secondary-gray text-sm">6 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}
