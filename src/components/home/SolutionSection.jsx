const SolutionSection = () => {
  return (
    <section className='py-20 bg-page relative overflow-hidden'>
      {/* Enhanced Background elements */}
      <div className='absolute top-10 left-0 w-72 h-72 bg-primary-blue/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2'></div>
      <div className='absolute bottom-10 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2'></div>
      
      <div className='container mx-auto px-4 relative z-10'>
        <div className='text-center max-w-4xl mx-auto mb-20'>
          <div className='mb-6'>
            <span className='inline-flex items-center px-4 py-2 bg-info-light text-info-dark text-sm font-semibold rounded-full border border-secondary-blue backdrop-blur-sm shadow-lg'>
              <svg className='w-4 h-4 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                <path fillRule='evenodd' d='M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z' clipRule='evenodd' />
              </svg>
              Our Solution
            </span>
          </div>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-8 leading-tight'>
            The INVENTORY Difference
          </h2>
          <p className='text-xl text-secondary-gray leading-relaxed'>
            Our modern approach transforms MRO inventory management with
            cutting-edge technology designed for industrial environments.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-16'>
          {/* Enhanced Card 1 - Automation */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-br from-success/20 via-success/10 to-transparent rounded-2xl transform rotate-1 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-tl from-primary-blue/5 via-transparent to-primary-blue/10 rounded-2xl transform -rotate-1'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-success/30 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Success particles effect */}
              <div className='absolute top-4 right-4 w-2 h-2 bg-success/30 rounded-full animate-pulse'></div>
              <div className='absolute top-8 right-8 w-1 h-1 bg-success/40 rounded-full animate-pulse delay-75'></div>
              <div className='absolute top-12 right-6 w-1.5 h-1.5 bg-success/20 rounded-full animate-pulse delay-150'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-success-light via-white to-success/30 border-2 border-success/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-success/30'>
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                  <svg
                    className='w-10 h-10 text-success relative z-10 transition-all duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M13 10V3L4 14h7v7l9-11h-7z'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-success-light to-success-light/80 text-success-dark border border-success/40 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z' clipRule='evenodd' />
                    </svg>
                    Efficiency Boost
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Smart Automation
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  Streamline operations with QR code scanning, AI-powered data
                  cleanup, and offline-first functionality that works
                  anywhere.
                </p>
                <ul className='space-y-3 mb-6'>
                  {[
                    'QR code scanning',
                    'AI-powered data cleanup',
                    'Offline-first functionality',
                  ].map((t) => (
                    <li key={t} className='flex items-center group/item'>
                      <div className='w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mr-3 group-hover/item:bg-success/30 transition-colors duration-200'>
                        <svg
                          className='w-3 h-3 text-success'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={3}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                      </div>
                      <span className='text-charcoal font-medium text-sm'>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className='bg-gradient-to-r from-success-light via-success-light/90 to-success-light border border-success/40 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-success-dark text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-success/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
                      </svg>
                    </div>
                    85% faster data entry
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 2 - Analytics */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-bl from-success/20 via-success/10 to-transparent rounded-2xl transform -rotate-1 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-tr from-primary-blue/5 via-transparent to-primary-blue/10 rounded-2xl transform rotate-2'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-success/30 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Success particles effect */}
              <div className='absolute top-6 left-4 w-2 h-2 bg-success/30 rounded-full animate-pulse delay-100'></div>
              <div className='absolute top-10 left-8 w-1 h-1 bg-success/40 rounded-full animate-pulse delay-200'></div>
              <div className='absolute top-14 left-6 w-1.5 h-1.5 bg-success/20 rounded-full animate-pulse'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-success-light via-white to-success/30 border-2 border-success/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-success/30'>
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                  <svg
                    className='w-10 h-10 text-success relative z-10 transition-all duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-success-light to-success-light/80 text-success-dark border border-success/40 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
                    </svg>
                    Smart Insights
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Advanced Analytics
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  Gain actionable insights with real-time dashboards,
                  intelligent recommendations, and easy export capabilities.
                </p>
                <ul className='space-y-3 mb-6'>
                  {[
                    'Real-time dashboards',
                    'Intelligent recommendations',
                    'Easy export capabilities',
                  ].map((t) => (
                    <li key={t} className='flex items-center group/item'>
                      <div className='w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mr-3 group-hover/item:bg-success/30 transition-colors duration-200'>
                        <svg
                          className='w-3 h-3 text-success'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={3}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                      </div>
                      <span className='text-charcoal font-medium text-sm'>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className='bg-gradient-to-r from-success-light via-success-light/90 to-success-light border border-success/40 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-success-dark text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-success/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z' clipRule='evenodd' />
                      </svg>
                    </div>
                    98% accuracy predictions
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 3 - Gamification */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-tr from-success/20 via-success/10 to-transparent rounded-2xl transform rotate-1 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-bl from-primary-blue/5 via-transparent to-primary-blue/10 rounded-2xl transform -rotate-2'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-success/30 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Success particles effect */}
              <div className='absolute top-4 right-6 w-2 h-2 bg-success/30 rounded-full animate-pulse delay-75'></div>
              <div className='absolute top-8 right-10 w-1 h-1 bg-success/40 rounded-full animate-pulse delay-150'></div>
              <div className='absolute top-12 right-4 w-1.5 h-1.5 bg-success/20 rounded-full animate-pulse delay-300'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-success-light via-white to-success/30 border-2 border-success/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-2 transition-all duration-500 shadow-lg group-hover:shadow-success/30'>
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                  <svg
                    className='w-10 h-10 text-success relative z-10 transition-all duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-success-light to-success-light/80 text-success-dark border border-success/40 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732L14.146 12.8l-1.179 4.456a1 1 0 01-1.934 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732L9.854 7.2l1.179-4.456A1 1 0 0112 2z' clipRule='evenodd' />
                    </svg>
                    User Engagement
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Smart Gamification
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  Drive user adoption with scoring systems, achievement
                  badges, and leaderboards that make inventory management
                  engaging.
                </p>
                <ul className='space-y-3 mb-6'>
                  {[
                    'Scoring systems',
                    'Achievement badges',
                    'Leaderboards',
                  ].map((t) => (
                    <li key={t} className='flex items-center group/item'>
                      <div className='w-6 h-6 rounded-full bg-success/20 flex items-center justify-center mr-3 group-hover/item:bg-success/30 transition-colors duration-200'>
                        <svg
                          className='w-3 h-3 text-success'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={3}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                      </div>
                      <span className='text-charcoal font-medium text-sm'>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className='bg-gradient-to-r from-success-light via-success-light/90 to-success-light border border-success/40 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-success-dark text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-success/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                      </svg>
                    </div>
                    73% higher user adoption
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 4 - Scalability */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-tl from-secondary-blue/20 via-secondary-blue/10 to-transparent rounded-2xl transform -rotate-1 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-br from-info/5 via-transparent to-info/10 rounded-2xl transform rotate-2'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-secondary-blue/30 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Info particles effect */}
              <div className='absolute top-6 left-6 w-2 h-2 bg-secondary-blue/30 rounded-full animate-pulse delay-200'></div>
              <div className='absolute top-10 left-4 w-1 h-1 bg-secondary-blue/40 rounded-full animate-pulse delay-100'></div>
              <div className='absolute top-14 left-8 w-1.5 h-1.5 bg-secondary-blue/20 rounded-full animate-pulse delay-75'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-info-light via-white to-secondary-blue/30 border-2 border-secondary-blue/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-2 transition-all duration-500 shadow-lg group-hover:shadow-secondary-blue/30'>
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-secondary-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                  <svg
                    className='w-10 h-10 text-secondary-blue relative z-10 transition-all duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-info-light to-info-light/80 text-info-dark border border-secondary-blue/50 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1V8z' clipRule='evenodd' />
                    </svg>
                    Enterprise Ready
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Infinite Scalability
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  Grow without limits with our cloud-native architecture
                  designed for multi-site operations and enterprise-grade
                  performance.
                </p>
                <ul className='space-y-3 mb-6'>
                  {[
                    'Cloud-native architecture',
                    'Multi-site operations',
                    'Enterprise-grade performance',
                  ].map((t) => (
                    <li key={t} className='flex items-center group/item'>
                      <div className='w-6 h-6 rounded-full bg-secondary-blue/20 flex items-center justify-center mr-3 group-hover/item:bg-secondary-blue/30 transition-colors duration-200'>
                        <svg
                          className='w-3 h-3 text-secondary-blue'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={3}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                      </div>
                      <span className='text-charcoal font-medium text-sm'>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className='bg-gradient-to-r from-info-light via-info-light/90 to-info-light border border-secondary-blue/50 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-info-dark text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-secondary-blue/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z' clipRule='evenodd' />
                      </svg>
                    </div>
                    99.9% uptime guarantee
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

     
      </div>
    </section>
  );
};

export default SolutionSection;
