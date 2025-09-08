import { useState } from 'react';

const FeatureHighlights = () => {
  const features = [
    {
      title: 'Authentication & User Roles',
      description:
        'Secure, role-based access control ensures the right people have the right permissions with multi-factor authentication and detailed access logs.',
      icon: (
        <svg
          className='w-10 h-10'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
          />
        </svg>
      ),
      features: [
        'Multi-factor authentication',
        'Customizable user roles & permissions',
        'Detailed access logs and audit trails',
        'Single sign-on (SSO) integration',
      ],
      illustration: (
        <div className='relative w-full h-full'>
          <div className='absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-blue-600/20 rounded-2xl transform rotate-2 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-gray-200/50 backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-slate-800 text-lg'>
                User Management
              </h4>
              <div className='flex space-x-1'>
                <div className='w-3 h-3 bg-green-400 rounded-full shadow-sm'></div>
                <div className='w-3 h-3 bg-yellow-400 rounded-full shadow-sm'></div>
                <div className='w-3 h-3 bg-red-400 rounded-full shadow-sm'></div>
              </div>
            </div>

            <div className='space-y-4'>
              <div className='flex items-center p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100/50'>
                <div className='w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold mr-3 shadow-md'>
                  A
                </div>
                <div>
                  <p className='text-sm font-medium text-slate-800'>
                    Admin User
                  </p>
                  <p className='text-xs text-slate-500'>Full system access</p>
                </div>
                <div className='ml-auto bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full'>
                  Active
                </div>
              </div>

              <div className='grid grid-cols-2 gap-3'>
                <div className='bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-3 rounded-lg border border-blue-100/50 hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-blue-700 font-medium mb-1'>
                    Inventory Manager
                  </p>
                  <p className='text-xs text-slate-600'>
                    View, edit, manage inventory
                  </p>
                </div>
                <div className='bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-3 rounded-lg border border-blue-100/50 hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-blue-700 font-medium mb-1'>
                    View Only
                  </p>
                  <p className='text-xs text-slate-600'>
                    View but not modify data
                  </p>
                </div>
                <div className='bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-3 rounded-lg border border-blue-100/50 hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-blue-700 font-medium mb-1'>
                    Auditor
                  </p>
                  <p className='text-xs text-slate-600'>
                    Access to reports and logs
                  </p>
                </div>
                <div className='bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-3 rounded-lg border border-blue-100/50 hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-blue-700 font-medium mb-1'>
                    Technician
                  </p>
                  <p className='text-xs text-slate-600'>
                    Check out items, update status
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Inventory & Transactions',
      description:
        'Complete control over your MRO inventory with real-time tracking, barcode/QR scanning, and seamless transaction management.',
      icon: (
        <svg
          className='w-10 h-10'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z'
          />
        </svg>
      ),
      features: [
        'Real-time inventory tracking',
        'Barcode & QR code scanning',
        'Automated low stock alerts',
        'Batch and serial number tracking',
      ],
      illustration: (
        <div className='relative w-full h-full'>
          <div className='absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-blue-500/15 to-cyan-600/20 rounded-2xl transform -rotate-1 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-gray-200/50 backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-slate-800 text-lg'>
                Inventory Dashboard
              </h4>
              <div className='bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 text-xs px-3 py-1 rounded-full border border-emerald-200'>
                Live
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4 mb-6'>
              <div className='bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center border border-blue-200/50 hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-blue-700'>4,281</p>
                <p className='text-xs text-slate-600 mt-1'>Total Items</p>
              </div>
              <div className='bg-gradient-to-br from-amber-50 to-orange-100 p-4 rounded-lg text-center border border-amber-200/50 hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-amber-700'>42</p>
                <p className='text-xs text-slate-600 mt-1'>Low Stock</p>
              </div>
              <div className='bg-gradient-to-br from-green-50 to-emerald-100 p-4 rounded-lg text-center border border-green-200/50 hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-green-700'>17</p>
                <p className='text-xs text-slate-600 mt-1'>
                  Today's Transactions
                </p>
              </div>
              <div className='bg-gradient-to-br from-cyan-50 to-blue-100 p-4 rounded-lg text-center border border-cyan-200/50 hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-cyan-700'>$248K</p>
                <p className='text-xs text-slate-600 mt-1'>Total Value</p>
              </div>
            </div>

            <div className='bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-lg p-4 flex items-center border border-blue-200/50'>
              <div className='bg-white p-2 rounded-lg mr-3 shadow-sm border border-gray-100'>
                <svg
                  className='w-6 h-6 text-blue-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z'
                  />
                </svg>
              </div>
              <div>
                <p className='text-sm font-medium text-slate-800'>
                  Scan to check inventory
                </p>
                <p className='text-xs text-slate-500'>
                  Use your mobile device to scan QR codes
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Analytics & Reports',
      description:
        'Make data-driven decisions with comprehensive analytics, customizable reports, and actionable insights into your inventory performance.',
      icon: (
        <svg
          className='w-10 h-10'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
          />
        </svg>
      ),
      features: [
        'Customizable dashboard views',
        'Trend analysis and forecasting',
        'Export to PDF, Excel, and CSV',
        'Scheduled and automated reporting',
      ],
      illustration: (
        <div className='relative w-full h-full'>
          <div className='absolute inset-0 bg-gradient-to-br from-violet-500/20 via-blue-500/15 to-indigo-600/20 rounded-2xl transform rotate-2 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-gray-200/50 backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-slate-800 text-lg'>
                Inventory Analytics
              </h4>
              <div className='flex space-x-2'>
                <button className='text-xs bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1 rounded shadow-sm'>
                  Monthly
                </button>
                <button className='text-xs bg-gray-100 text-slate-600 px-3 py-1 rounded hover:bg-gray-200 transition-colors'>
                  Quarterly
                </button>
                <button className='text-xs bg-gray-100 text-slate-600 px-3 py-1 rounded hover:bg-gray-200 transition-colors'>
                  Yearly
                </button>
              </div>
            </div>

            <div className='bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-lg p-4 mb-4 border border-blue-200/50'>
              <div className='flex justify-between items-center mb-2'>
                <span className='text-sm text-slate-600'>
                  Inventory Turnover
                </span>
                <span className='text-sm font-medium text-green-600'>
                  +12.4%
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2'>
                <div
                  className='bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full'
                  style={{ width: '65%' }}
                ></div>
              </div>
            </div>

            <div className='grid grid-cols-3 gap-4 mb-4'>
              <div className='text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200/50 hover:shadow-md transition-shadow'>
                <p className='text-xl font-bold text-blue-700'>78%</p>
                <p className='text-xs text-slate-600 mt-1'>Stock Accuracy</p>
              </div>
              <div className='text-center p-3 bg-gradient-to-br from-indigo-50 to-purple-100 rounded-lg border border-indigo-200/50 hover:shadow-md transition-shadow'>
                <p className='text-xl font-bold text-indigo-700'>24%</p>
                <p className='text-xs text-slate-600 mt-1'>Cost Reduction</p>
              </div>
              <div className='text-center p-3 bg-gradient-to-br from-green-50 to-emerald-100 rounded-lg border border-green-200/50 hover:shadow-md transition-shadow'>
                <p className='text-xl font-bold text-green-700'>92%</p>
                <p className='text-xs text-slate-600 mt-1'>Availability</p>
              </div>
            </div>

            <div className='flex justify-between items-center'>
              <button className='text-sm text-blue-600 font-medium flex items-center hover:text-blue-700 transition-colors'>
                <svg
                  className='w-4 h-4 mr-1'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4'
                  />
                </svg>
                Export Report
              </button>
              <button className='text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors'>
                View Full Report →
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Billing & Subscription',
      description:
        'Flexible pricing plans with transparent billing, easy upgrades, and enterprise-grade security for your payment information.',
      icon: (
        <svg
          className='w-10 h-10'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
          />
        </svg>
      ),
      features: [
        'Flexible monthly or annual billing',
        'Seamless plan upgrades and downgrades',
        'Multiple payment methods supported',
        'Detailed billing history and receipts',
      ],
      illustration: (
        <div className='relative w-full h-full'>
          <div className='absolute inset-0 bg-gradient-to-br from-green-500/20 via-blue-500/15 to-emerald-600/20 rounded-2xl transform -rotate-2 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-gray-200/50 backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-slate-800 text-lg'>
                Current Plan
              </h4>
              <span className='bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 text-xs px-3 py-1 rounded-full border border-green-200'>
                Active
              </span>
            </div>

            <div className='bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-5 mb-6 border border-blue-200/50'>
              <div className='flex justify-between items-start mb-3'>
                <div>
                  <h5 className='font-bold text-blue-700'>
                    Professional Plan
                  </h5>
                  <p className='text-sm text-slate-600'>Billed annually</p>
                </div>
                <div className='text-right'>
                  <p className='text-2xl font-bold text-blue-700'>
                    $399<span className='text-sm'>/mo</span>
                  </p>
                </div>
              </div>

              <div className='bg-white rounded-lg p-3 shadow-sm border border-gray-100'>
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-sm text-slate-600'>Users</span>
                  <span className='text-sm font-medium text-slate-700'>10/15</span>
                </div>
                <div className='w-full bg-gray-200 rounded-full h-2'>
                  <div
                    className='bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full'
                    style={{ width: '67%' }}
                  ></div>
                </div>
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <button className='bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg text-sm font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg'>
                Upgrade Plan
              </button>
              <button className='bg-white border border-gray-300 text-slate-700 py-3 px-4 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors hover:border-gray-400'>
                Billing Details
              </button>
            </div>

            <div className='mt-6 pt-4 border-t border-gray-200'>
              <p className='text-xs text-slate-500 flex items-center'>
                <svg
                  className='w-4 h-4 text-green-500 mr-1'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                  />
                </svg>
                Payment information secured with bank-level encryption
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className='py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50'>
      <div className='container mx-auto px-4'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <div className='mb-4'>
            <span className='inline-block px-4 py-2 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full'>
              Platform Features
            </span>
          </div>
          <h2 className='text-4xl md:text-5xl font-bold text-slate-900 mb-6'>
            Everything You Need to Run Smarter
          </h2>
          <p className='text-xl text-slate-600 leading-relaxed'>
            INVENTORY provides a comprehensive suite of tools designed specifically
            for MRO inventory management success.
          </p>
        </div>

        {/* Feature Grid with alternating layout */}
        <div className='space-y-32'>
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center gap-12`}
            >
              {/* Feature Illustration */}
              <div className='lg:w-1/2 h-96 md:h-[500px]'>
                {feature.illustration}
              </div>

              {/* Feature Details */}
              <div className='lg:w-1/2'>
                <div className='flex items-center mb-6'>
                  <div className='p-3 bg-gradient-to-br from-blue-100 to-blue-200 text-blue-700 rounded-xl mr-4 shadow-sm'>
                    {feature.icon}
                  </div>
                  <h3 className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent'>
                    {feature.title}
                  </h3>
                </div>

                <p className='text-lg text-slate-600 mb-8 leading-relaxed'>
                  {feature.description}
                </p>

                <ul className='space-y-4 mb-10'>
                  {feature.features.map((item, itemIndex) => (
                    <li key={itemIndex} className='flex items-center group'>
                      <div className='w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200'>
                        <svg
                          className='w-4 h-4 text-blue-600'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2.5}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                      </div>
                      <span className='text-slate-700 text-lg'>{item}</span>
                    </li>
                  ))}
                </ul>

                <button className='bg-gradient-to-r bg-brand-yellow  text-grey-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 shadow-md'>
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlights;
