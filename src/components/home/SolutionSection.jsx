const SolutionSection = () => {
  return (
    <section className='py-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-6'>
            The INVENTORY Difference
          </h2>
          <p className='text-lg text-gray-600'>
            Our modern approach transforms MRO inventory management with
            cutting-edge technology designed for industrial environments.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* Card 1 - Automation */}
          <div className='group relative'>
            {/* gradient border */}
            <div className='rounded-2xl p-[1px] bg-gradient-to-br from-brand-teal/50 via-brand-blue/40 to-brand-yellow/40 shadow-xl transition-transform duration-300 group-hover:-translate-y-1'>
              {/* inner */}
              <div className='rounded-2xl bg-gradient-to-b from-white to-gray-50'>
                {/* gradient top stripe */}
                <div className='h-1.5 w-full bg-gradient-to-r from-brand-teal to-brand-blue' />
                <div className='p-8'>
                  <div className='flex items-start mb-6'>
                    <div className='bg-gradient-to-br from-brand-blue to-brand-teal p-3 rounded-lg mr-4'>
                      <svg
                        className='w-8 h-8 text-white'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                        aria-hidden='true'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M13 10V3L4 14h7v7l9-11h-7z'
                        />
                      </svg>
                    </div>
                    <h3 className='text-2xl font-bold text-brand-blue'>
                      Automation
                    </h3>
                  </div>
                  <p className='text-gray-700 mb-4'>
                    Streamline operations with QR code scanning, AI-powered data
                    cleanup, and offline-first functionality that works
                    anywhere.
                  </p>
                  <ul className='space-y-2'>
                    {[
                      'QR code scanning',
                      'AI-powered data cleanup',
                      'Offline-first functionality',
                    ].map((t) => (
                      <li key={t} className='flex items-center'>
                        <svg
                          className='w-5 h-5 text-brand-teal mr-2'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 - Analytics */}
          <div className='group relative'>
            <div className='rounded-2xl p-[1px] bg-gradient-to-br from-brand-blue/45 via-brand-teal/40 to-brand-yellow/30 shadow-xl transition-transform duration-300 group-hover:-translate-y-1'>
              <div className='rounded-2xl bg-gradient-to-b from-white to-gray-50'>
                <div className='h-1.5 w-full bg-gradient-to-r from-brand-blue to-brand-teal' />
                <div className='p-8'>
                  <div className='flex items-start mb-6'>
                    <div className='bg-gradient-to-br from-brand-teal to-brand-blue p-3 rounded-lg mr-4'>
                      <svg
                        className='w-8 h-8 text-white'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                        aria-hidden='true'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
                        />
                      </svg>
                    </div>
                    <h3 className='text-2xl font-bold text-brand-blue'>
                      Analytics
                    </h3>
                  </div>
                  <p className='text-gray-700 mb-4'>
                    Gain actionable insights with real-time dashboards,
                    intelligent recommendations, and easy export capabilities.
                  </p>
                  <ul className='space-y-2'>
                    {[
                      'Real-time dashboards',
                      'Intelligent recommendations',
                      'Easy export capabilities',
                    ].map((t) => (
                      <li key={t} className='flex items-center'>
                        <svg
                          className='w-5 h-5 text-brand-teal mr-2'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 - Gamification */}
          <div className='group relative'>
            <div className='rounded-2xl p-[1px] bg-gradient-to-br from-brand-yellow/40 via-brand-teal/35 to-brand-blue/35 shadow-xl transition-transform duration-300 group-hover:-translate-y-1'>
              <div className='rounded-2xl bg-gradient-to-b from-white to-gray-50'>
                <div className='h-1.5 w-full bg-gradient-to-r from-brand-yellow to-brand-teal' />
                <div className='p-8'>
                  <div className='flex items-start mb-6'>
                    <div className='bg-gradient-to-br from-brand-yellow to-brand-blue p-3 rounded-lg mr-4'>
                      <svg
                        className='w-8 h-8 text-white'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                        aria-hidden='true'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                        />
                      </svg>
                    </div>
                    <h3 className='text-2xl font-bold text-brand-blue'>
                      Gamification
                    </h3>
                  </div>
                  <p className='text-gray-700 mb-4'>
                    Drive user adoption with scoring systems, achievement
                    badges, and leaderboards that make inventory management
                    engaging.
                  </p>
                  <ul className='space-y-2'>
                    {[
                      'Scoring systems',
                      'Achievement badges',
                      'Leaderboards',
                    ].map((t) => (
                      <li key={t} className='flex items-center'>
                        <svg
                          className='w-5 h-5 text-brand-teal mr-2'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 - Scalability */}
          <div className='group relative'>
            <div className='rounded-2xl p-[1px] bg-gradient-to-br from-brand-blue/50 via-brand-teal/35 to-brand-yellow/30 shadow-xl transition-transform duration-300 group-hover:-translate-y-1'>
              <div className='rounded-2xl bg-gradient-to-b from-white to-gray-50'>
                <div className='h-1.5 w-full bg-gradient-to-r from-brand-blue to-brand-teal' />
                <div className='p-8'>
                  <div className='flex items-start mb-6'>
                    <div className='bg-gradient-to-br from-brand-teal to-brand-blue p-3 rounded-lg mr-4'>
                      <svg
                        className='w-8 h-8 text-white'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                        aria-hidden='true'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z'
                        />
                      </svg>
                    </div>
                    <h3 className='text-2xl font-bold text-brand-blue'>
                      Scalability
                    </h3>
                  </div>
                  <p className='text-gray-700 mb-4'>
                    Grow without limits with our cloud-native architecture
                    designed for multi-site operations and enterprise-grade
                    performance.
                  </p>
                  <ul className='space-y-2'>
                    {[
                      'Cloud-native architecture',
                      'Multi-site operations',
                      'Enterprise-grade performance',
                    ].map((t) => (
                      <li key={t} className='flex items-center'>
                        <svg
                          className='w-5 h-5 text-brand-teal mr-2'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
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
