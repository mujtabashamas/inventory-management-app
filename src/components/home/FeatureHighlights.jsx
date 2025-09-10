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
          <div className='absolute inset-0 bg-primary-blue/10 rounded-2xl transform rotate-2 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-light-gray backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-charcoal text-lg'>
                User Management
              </h4>
              <div className='flex space-x-1'>
                <div className='w-3 h-3 bg-success rounded-full shadow-sm'></div>
                <div className='w-3 h-3 bg-safety-yellow rounded-full shadow-sm'></div>
                <div className='w-3 h-3 bg-error rounded-full shadow-sm'></div>
              </div>
            </div>

            <div className='space-y-4'>
              <div className='flex items-center p-3 bg-info-light rounded-lg border border-primary-blue'>
                <div className='w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center text-white font-bold mr-3 shadow-md'>
                  A
                </div>
                <div>
                  <p className='text-sm font-medium text-charcoal'>
                    Admin User
                  </p>
                  <p className='text-xs text-secondary-gray'>Full system access</p>
                </div>
                <div className='ml-auto bg-success-light text-success-dark text-xs px-2 py-1 rounded-full border border-success'>
                  Active
                </div>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                <div className='bg-info-light p-3 rounded-lg border border-secondary-blue hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-primary-blue font-medium mb-1'>
                    Inventory Manager
                  </p>
                  <p className='text-xs text-secondary-gray'>
                    View, edit, manage inventory
                  </p>
                </div>
                <div className='bg-info-light p-3 rounded-lg border border-secondary-blue hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-primary-blue font-medium mb-1'>
                    View Only
                  </p>
                  <p className='text-xs text-secondary-gray'>
                    View but not modify data
                  </p>
                </div>
                <div className='bg-info-light p-3 rounded-lg border border-secondary-blue hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-primary-blue font-medium mb-1'>
                    Auditor
                  </p>
                  <p className='text-xs text-secondary-gray'>
                    Access to reports and logs
                  </p>
                </div>
                <div className='bg-info-light p-3 rounded-lg border border-secondary-blue hover:shadow-sm transition-shadow'>
                  <p className='text-xs text-primary-blue font-medium mb-1'>
                    Technician
                  </p>
                  <p className='text-xs text-secondary-gray'>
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
          <div className='absolute inset-0 bg-teal-accent/20 rounded-2xl transform -rotate-1 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-light-gray backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-charcoal text-lg'>
                Inventory Dashboard
              </h4>
              <div className='bg-success-light text-success-dark text-xs px-3 py-1 rounded-full border border-success'>
                Live
              </div>
            </div>

            <div className='grid grid-cols-2 gap-4 mb-6'>
              <div className='bg-info-light p-4 rounded-lg text-center border border-primary-blue hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-primary-blue'>4,281</p>
                <p className='text-xs text-secondary-gray mt-1'>Total Items</p>
              </div>
              <div className='bg-warning-light p-4 rounded-lg text-center border border-safety-yellow hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-warning-dark'>42</p>
                <p className='text-xs text-secondary-gray mt-1'>Low Stock</p>
              </div>
              <div className='bg-success-light p-4 rounded-lg text-center border border-success hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-success-dark'>17</p>
                <p className='text-xs text-secondary-gray mt-1'>
                  Today's Transactions
                </p>
              </div>
              <div className='bg-info-light p-4 rounded-lg text-center border border-teal-accent hover:shadow-md transition-shadow'>
                <p className='text-2xl font-bold text-teal-accent'>$248K</p>
                <p className='text-xs text-secondary-gray mt-1'>Total Value</p>
              </div>
            </div>

            <div className='bg-info-light rounded-lg p-4 flex items-center border border-primary-blue'>
              <div className='bg-white p-2 rounded-lg mr-3 shadow-sm border border-light-gray'>
                <svg
                  className='w-6 h-6 text-primary-blue'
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
                <p className='text-sm font-medium text-charcoal'>
                  Scan to check inventory
                </p>
                <p className='text-xs text-secondary-gray'>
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
          <div className='absolute inset-0 bg-secondary-blue/20 rounded-2xl transform rotate-2 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-light-gray backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-charcoal text-lg'>
                Inventory Analytics
              </h4>
              <div className='flex space-x-2'>
                <button className='text-xs bg-primary-blue text-white px-3 py-1 rounded shadow-sm'>
                  Monthly
                </button>
                <button className='text-xs bg-light-gray text-secondary-gray px-3 py-1 rounded hover:bg-container-secondary transition-colors'>
                  Quarterly
                </button>
                <button className='text-xs bg-light-gray text-secondary-gray px-3 py-1 rounded hover:bg-container-secondary transition-colors'>
                  Yearly
                </button>
              </div>
            </div>

            <div className='bg-info-light rounded-lg p-4 mb-4 border border-primary-blue'>
              <div className='flex justify-between items-center mb-2'>
                <span className='text-sm text-secondary-gray'>
                  Inventory Turnover
                </span>
                <span className='text-sm font-medium text-success'>
                  +12.4%
                </span>
              </div>
              <div className='w-full bg-light-gray rounded-full h-2'>
                <div
                  className='bg-primary-blue h-2 rounded-full'
                  style={{ width: '65%' }}
                ></div>
              </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4'>
              <div className='text-center p-3 bg-info-light rounded-lg border border-primary-blue hover:shadow-md transition-shadow'>
                <p className='text-xl font-bold text-primary-blue'>78%</p>
                <p className='text-xs text-secondary-gray mt-1'>Stock Accuracy</p>
              </div>
              <div className='text-center p-3 bg-info-light rounded-lg border border-secondary-blue hover:shadow-md transition-shadow'>
                <p className='text-xl font-bold text-secondary-blue'>24%</p>
                <p className='text-xs text-secondary-gray mt-1'>Cost Reduction</p>
              </div>
              <div className='text-center p-3 bg-success-light rounded-lg border border-success hover:shadow-md transition-shadow'>
                <p className='text-xl font-bold text-success-dark'>92%</p>
                <p className='text-xs text-secondary-gray mt-1'>Availability</p>
              </div>
            </div>

            <div className='flex justify-between items-center'>
              <button className='text-sm text-primary-blue font-medium flex items-center hover:text-secondary-blue transition-colors'>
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
              <button className='text-sm text-primary-blue font-medium hover:text-secondary-blue transition-colors'>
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
          <div className='absolute inset-0 bg-success/20 rounded-2xl transform -rotate-2 blur-sm'></div>
          <div className='absolute inset-0 bg-white rounded-2xl p-6 shadow-xl border border-light-gray backdrop-blur-sm'>
            <div className='flex justify-between items-center mb-6'>
              <h4 className='font-bold text-charcoal text-lg'>
                Current Plan
              </h4>
              <span className='bg-success-light text-success-dark text-xs px-3 py-1 rounded-full border border-success'>
                Active
              </span>
            </div>

            <div className='bg-info-light rounded-xl p-5 mb-6 border border-primary-blue'>
              <div className='flex justify-between items-start mb-3'>
                <div>
                  <h5 className='font-bold text-primary-blue'>
                    Professional Plan
                  </h5>
                  <p className='text-sm text-secondary-gray'>Billed annually</p>
                </div>
                <div className='text-right'>
                  <p className='text-2xl font-bold text-primary-blue'>
                    $399<span className='text-sm'>/mo</span>
                  </p>
                </div>
              </div>

              <div className='bg-white rounded-lg p-3 shadow-sm border border-light-gray'>
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-sm text-secondary-gray'>Users</span>
                  <span className='text-sm font-medium text-charcoal'>10/15</span>
                </div>
                <div className='w-full bg-light-gray rounded-full h-2'>
                  <div
                    className='bg-primary-blue h-2 rounded-full'
                    style={{ width: '67%' }}
                  ></div>
                </div>
              </div>
            </div>

            <div className='grid grid-cols-1 gap-4'>
              <button className='bg-primary-blue text-white py-3 px-4 rounded-lg text-sm font-medium hover:bg-secondary-blue transition-all shadow-md hover:shadow-lg'>
                Upgrade Plan
              </button>
              <button className='bg-white border border-light-gray text-charcoal py-3 px-4 rounded-lg text-sm font-medium hover:bg-container-secondary transition-colors hover:border-secondary-blue'>
                Billing Details
              </button>
            </div>

            <div className='mt-6 pt-4 border-t border-light-gray'>
              <p className='text-xs text-secondary-gray flex items-center'>
                <svg
                  className='w-4 h-4 text-success mr-1'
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
    <section className='-mt-4 pt-4 pb-20 bg-page'>
      <div className='container mx-auto px-4'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <div className='mb-4'>
            <span className='inline-block px-4 py-2 bg-info-light text-info-dark text-sm font-semibold rounded-full border border-primary-blue'>
              Platform Features
            </span>
          </div>
          <h2 className='text-4xl md:text-5xl font-bold text-charcoal mb-6'>
            Everything You Need to Run Smarter
          </h2>
          <p className='text-xl text-secondary-gray leading-relaxed'>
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
              <div className='w-full lg:w-1/2 h-[500px] sm:h-96 md:h-[500px]'>
                {feature.illustration}
              </div>

              {/* Feature Details */}
              <div className='lg:w-1/2'>
                <div className='flex items-center mb-6'>
                  <div className='p-3 bg-info-light text-primary-blue rounded-xl mr-4 shadow-sm border border-primary-blue'>
                    {feature.icon}
                  </div>
                  <h3 className='text-3xl md:text-4xl font-bold text-charcoal'>
                    {feature.title}
                  </h3>
                </div>

                <p className='text-lg text-secondary-gray mb-8 leading-relaxed'>
                  {feature.description}
                </p>

                <ul className='space-y-4 mb-10'>
                  {feature.features.map((item, itemIndex) => (
                    <li key={itemIndex} className='flex items-center group'>
                      <div className='w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200 shadow-sm'>
                        <svg
                          className='w-4 h-4 text-white'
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
                      <span className='text-charcoal text-lg'>{item}</span>
                    </li>
                  ))}
                </ul>

                <button 
                className='bg-safety-yellow text-charcoal px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300 shadow-md border border-safety-yellow hover:bg-warning-light'>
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
