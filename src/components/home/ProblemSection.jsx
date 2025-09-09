const ProblemSection = () => {
  return (
    <section className='py-20 bg-page relative overflow-hidden'>
      {/* Enhanced Background elements */}
      <div className='absolute top-10 left-0 w-72 h-72 bg-primary-blue/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2'></div>
      <div className='absolute bottom-10 right-0 w-96 h-96 bg-primary-blue/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2'></div>
      
      <div className='container mx-auto px-4 relative z-10'>
        <div className='text-center max-w-4xl mx-auto mb-20'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-8 leading-tight'>
            Why Traditional MRO Inventory Fails
          </h2>
          <p className='text-xl text-secondary-gray leading-relaxed'>
            Legacy approaches to maintenance, repair, and operations inventory
            create unnecessary costs, inefficiencies, and risks for industrial
            operations.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16'>
          {/* Enhanced Card 1 - Manual Tracking */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-br from-primary-blue/20 via-primary-blue/10 to-transparent rounded-2xl transform rotate-2 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-tr from-error/5 via-transparent to-error/10 rounded-2xl transform -rotate-1'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-error/20 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Floating particles effect */}
              <div className='absolute top-4 right-4 w-2 h-2 bg-error/20 rounded-full animate-pulse'></div>
              <div className='absolute top-8 right-8 w-1 h-1 bg-error/30 rounded-full animate-pulse delay-75'></div>
              <div className='absolute top-12 right-6 w-1.5 h-1.5 bg-error/10 rounded-full animate-pulse delay-150'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-error-light via-white to-error-light/50 border-2 border-error/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-error/20'>
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-error/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                  <svg
                    className='w-10 h-10 text-error relative z-10 transition-all duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-error-light to-error-light/80 text-error-dark border border-error/30 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                    </svg>
                    High Risk
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Manual Tracking Creates Chaos
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  Spreadsheets and clipboards lead to human error, data inconsistencies, and time-consuming reconciliation processes that drain productivity.
                </p>
                <div className='bg-gradient-to-r from-error-light via-error-light/90 to-error-light border border-error/30 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-error-dark text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-error/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
                      </svg>
                    </div>
                    35% data accuracy loss
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 2 - Stockouts */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-bl from-primary-blue/20 via-primary-blue/10 to-transparent rounded-2xl transform -rotate-1 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-tl from-warning/5 via-transparent to-warning/10 rounded-2xl transform rotate-1'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-warning/20 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Floating particles effect */}
              <div className='absolute top-6 left-4 w-2 h-2 bg-warning/20 rounded-full animate-pulse delay-100'></div>
              <div className='absolute top-10 left-8 w-1 h-1 bg-warning/30 rounded-full animate-pulse delay-200'></div>
              <div className='absolute top-14 left-6 w-1.5 h-1.5 bg-warning/10 rounded-full animate-pulse'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-warning-light via-white to-safety-yellow/30 border-2 border-warning/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-warning/20'>
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-warning/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                  <svg
                    className='w-10 h-10 text-warning relative z-10 transition-all duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-error-light to-error-light/80 text-error-dark border border-error/30 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
                    </svg>
                    Critical Impact
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Stockouts Stop Production Dead
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  When critical parts aren't available, entire production lines halt, maintenance schedules collapse, and revenue bleeds away by the hour.
                </p>
                <div className='bg-gradient-to-r from-warning-light via-warning-light/90 to-warning-light border border-safety-yellow/50 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-warning-dark text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                      </svg>
                    </div>
                    $50K+ per hour downtime cost
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 3 - Overstock */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-tr from-primary-blue/20 via-primary-blue/10 to-transparent rounded-2xl transform rotate-2 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-bl from-info/5 via-transparent to-info/10 rounded-2xl transform -rotate-2'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-info/20 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Floating particles effect */}
              <div className='absolute top-4 right-6 w-2 h-2 bg-info/20 rounded-full animate-pulse delay-75'></div>
              <div className='absolute top-8 right-10 w-1 h-1 bg-info/30 rounded-full animate-pulse delay-150'></div>
              <div className='absolute top-12 right-4 w-1.5 h-1.5 bg-info/10 rounded-full animate-pulse delay-300'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-info-light via-white to-secondary-blue/30 border-2 border-info/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-2 transition-all duration-500 shadow-lg group-hover:shadow-info/20'>
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-info/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                  <svg
                    className='w-10 h-10 text-info relative z-10 transition-all duration-300'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-warning-light to-warning-light/80 text-warning-dark border border-safety-yellow/50 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path d='M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z' />
                      <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z' clipRule='evenodd' />
                    </svg>
                    Cash Flow Impact
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Excess Inventory Drains Capital
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  Overstocking ties up precious working capital in dusty shelves while warehouse costs compound and parts become obsolete properly.
                </p>
                <div className='bg-gradient-to-r from-info-light via-info-light/90 to-info-light border border-secondary-blue/50 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-info-dark text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-info/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z' clipRule='evenodd' />
                      </svg>
                    </div>
                    25% carrying cost annually
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 4 - Poor Data Quality */}
          <div className='relative group'>
            <div className='absolute inset-0 bg-gradient-to-tl from-primary-blue/20 via-primary-blue/10 to-transparent rounded-2xl transform -rotate-2 blur-sm group-hover:blur-md transition-all duration-300'></div>
            <div className='absolute inset-0 bg-gradient-to-br from-secondary-blue/5 via-transparent to-secondary-blue/10 rounded-2xl transform rotate-1'></div>
            <div className='relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl hover:border-secondary-blue/20 transition-all duration-500 group hover:-translate-y-2 overflow-hidden'>
              {/* Floating particles effect */}
              <div className='absolute top-6 left-6 w-2 h-2 bg-secondary-blue/20 rounded-full animate-pulse delay-200'></div>
              <div className='absolute top-10 left-4 w-1 h-1 bg-secondary-blue/30 rounded-full animate-pulse delay-100'></div>
              <div className='absolute top-14 left-8 w-1.5 h-1.5 bg-secondary-blue/10 rounded-full animate-pulse delay-75'></div>
              
              <div className='relative z-10'>
                <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-light-gray via-white to-secondary-blue/20 border-2 border-secondary-blue/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-2 transition-all duration-500 shadow-lg group-hover:shadow-secondary-blue/20'>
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
                      d='M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
                    />
                  </svg>
                </div>
                <div className='mb-6'>
                  <span className='inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-info-light to-info-light/80 text-info-dark border border-secondary-blue/50 mb-4 shadow-md backdrop-blur-sm'>
                    <svg className='w-3 h-3 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z' clipRule='evenodd' />
                    </svg>
                    Decision Blindness
                  </span>
                </div>
                <h3 className='text-xl font-bold text-charcoal mb-6 leading-tight'>
                  Bad Data Kills Smart Decisions
                </h3>
                <p className='text-secondary-gray leading-relaxed mb-6 text-sm'>
                  Incomplete, outdated, or inaccurate information makes forecasting impossible and turns strategic planning into expensive guesswork.
                </p>
                <div className='bg-gradient-to-r from-light-gray via-white to-light-gray border border-secondary-blue/40 rounded-xl p-4 shadow-inner backdrop-blur-sm'>
                  <div className='flex items-center text-charcoal text-sm font-semibold'>
                    <div className='w-8 h-8 rounded-full bg-secondary-blue/20 flex items-center justify-center mr-3 shadow-sm'>
                      <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                        <path fillRule='evenodd' d='M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
                      </svg>
                    </div>
                    60% forecast inaccuracy
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <div className='bg-primary-blue rounded-3xl shadow-2xl p-12 text-white border border-secondary-blue backdrop-blur-sm relative overflow-hidden'>
          {/* Decorative elements */}
          <div className='absolute -top-10 -right-10 w-32 h-32 bg-safety-yellow/20 rounded-full blur-2xl'></div>
          <div className='absolute -bottom-8 -left-8 w-24 h-24 bg-safety-yellow/10 rounded-full blur-xl'></div>
          
          <div className='text-center mb-12 relative z-10'>
            <h3 className='text-2xl md:text-3xl font-bold mb-4 text-white'>The Cost of Inefficiency</h3>
            <div className='w-24 h-1 bg-safety-yellow mx-auto rounded-full shadow-lg'></div>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10'>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 text-white group-hover:scale-110 transition-transform duration-300'>42%</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                of maintenance delays are due to inventory issues
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 text-white group-hover:scale-110 transition-transform duration-300'>27%</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                average overstock in traditional MRO systems
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 text-white group-hover:scale-110 transition-transform duration-300'>15%</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                of items in MRO inventory are obsolete
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 text-white group-hover:scale-110 transition-transform duration-300'>$220B</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                wasted annually on inefficient MRO management
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
