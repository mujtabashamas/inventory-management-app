const ProblemSection = () => {
  return (
    <section className='py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden'>
      {/* Enhanced Background elements */}
      <div className='absolute top-10 left-0 w-72 h-72 bg-gradient-to-br from-blue-100/20 to-slate-100/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2'></div>
      <div className='absolute bottom-10 right-0 w-96 h-96 bg-gradient-to-br from-slate-100/30 to-blue-100/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2'></div>
      
      <div className='container mx-auto px-4 relative z-10'>
        <div className='text-center max-w-4xl mx-auto mb-20'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-8 leading-tight'>
            Why Traditional MRO Inventory Fails
          </h2>
          <p className='text-xl text-slate-600 leading-relaxed'>
            Legacy approaches to maintenance, repair, and operations inventory
            create unnecessary costs, inefficiencies, and risks for industrial
            operations.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16'>
          {/* Enhanced Card 1 - Manual Tracking */}
          <div className='relative'>
            <div className='absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-blue-600/20 rounded-2xl transform rotate-2 blur-sm'></div>
            <div className='relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-slate-200/50 hover:shadow-xl hover:shadow-slate-200/50 hover:border-blue-300/60 transition-all duration-300 group hover:-translate-y-1'>
              <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-100/80 to-blue-200/60 border border-blue-200/30 flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-300 shadow-lg'>
                <svg
                  className='w-10 h-10 text-blue-600'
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
              <div className='mb-4'>
                <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100/70 text-blue-700 border border-blue-200/50 mb-3'>
                  <svg className='w-3 h-3 mr-1' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                  </svg>
                  High Risk
                </span>
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-4'>
                Manual Tracking Creates Chaos
              </h3>
              <p className='text-slate-600 leading-relaxed mb-4'>
                Spreadsheets and clipboards lead to human error, data inconsistencies, and time-consuming reconciliation processes that drain productivity.
              </p>
              <div className='bg-red-50/80 border border-red-200/50 rounded-lg p-3'>
                <div className='flex items-center text-red-700 text-sm font-medium'>
                  <svg className='w-4 h-4 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
                  </svg>
                  35% data accuracy loss
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 2 - Stockouts */}
          <div className='relative'>
            <div className='absolute inset-0 bg-gradient-to-br from-red-500/20 via-purple-500/10 to-red-600/20 rounded-2xl transform -rotate-1 blur-sm'></div>
            <div className='relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-slate-200/50 hover:shadow-xl hover:shadow-slate-200/50 hover:border-red-300/60 transition-all duration-300 group hover:-translate-y-1'>
              <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-red-100/80 to-red-200/60 border border-red-200/30 flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-300 shadow-lg'>
                <svg
                  className='w-10 h-10 text-red-600'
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
              <div className='mb-4'>
                <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100/70 text-red-700 border border-red-200/50 mb-3'>
                  <svg className='w-3 h-3 mr-1' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
                  </svg>
                  Critical Impact
                </span>
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-4'>
                Stockouts Stop Production Dead
              </h3>
              <p className='text-slate-600 leading-relaxed mb-4'>
                When critical parts aren't available, entire production lines halt, maintenance schedules collapse, and revenue bleeds away by the hour.
              </p>
              <div className='bg-amber-50/80 border border-amber-200/50 rounded-lg p-3'>
                <div className='flex items-center text-amber-700 text-sm font-medium'>
                  <svg className='w-4 h-4 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                  </svg>
                  $50K+ per hour downtime cost
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 3 - Overstock */}
          <div className='relative'>
            <div className='absolute inset-0 bg-gradient-to-br from-amber-500/20 via-yellow-500/10 to-amber-600/20 rounded-2xl transform rotate-2 blur-sm'></div>
            <div className='relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-slate-200/50 hover:shadow-xl hover:shadow-slate-200/50 hover:border-amber-300/60 transition-all duration-300 group hover:-translate-y-1'>
              <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-100/80 to-amber-200/60 border border-amber-200/30 flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-300 shadow-lg'>
                <svg
                  className='w-10 h-10 text-amber-600'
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
              <div className='mb-4'>
                <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100/70 text-amber-700 border border-amber-200/50 mb-3'>
                  <svg className='w-3 h-3 mr-1' fill='currentColor' viewBox='0 0 20 20'>
                    <path d='M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z' />
                    <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z' clipRule='evenodd' />
                  </svg>
                  Cash Flow Impact
                </span>
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-4'>
                Excess Inventory Drains Capital
              </h3>
              <p className='text-slate-600 leading-relaxed mb-4'>
                Overstocking ties up precious working capital in dusty shelves while warehouse costs compound and parts become obsolete.
              </p>
              <div className='bg-blue-50/80 border border-blue-200/50 rounded-lg p-3'>
                <div className='flex items-center text-blue-700 text-sm font-medium'>
                  <svg className='w-4 h-4 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z' clipRule='evenodd' />
                  </svg>
                  25% carrying cost annually
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Card 4 - Poor Data Quality */}
          <div className='relative'>
            <div className='absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/15 to-indigo-600/20 rounded-2xl transform -rotate-2 blur-sm'></div>
            <div className='relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-slate-200/50 hover:shadow-xl hover:shadow-slate-200/50 hover:border-purple-300/60 transition-all duration-300 group hover:-translate-y-1'>
              <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-100/80 to-purple-200/60 border border-purple-200/30 flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-300 shadow-lg'>
                <svg
                  className='w-10 h-10 text-purple-600'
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
              <div className='mb-4'>
                <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100/70 text-purple-700 border border-purple-200/50 mb-3'>
                  <svg className='w-3 h-3 mr-1' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z' clipRule='evenodd' />
                  </svg>
                  Decision Blindness
                </span>
              </div>
              <h3 className='text-xl font-bold text-slate-800 mb-4'>
                Bad Data Kills Smart Decisions
              </h3>
              <p className='text-slate-600 leading-relaxed mb-4'>
                Incomplete, outdated, or inaccurate information makes forecasting impossible and turns strategic planning into expensive guesswork.
              </p>
              <div className='bg-slate-50/80 border border-slate-200/50 rounded-lg p-3'>
                <div className='flex items-center text-slate-700 text-sm font-medium'>
                  <svg className='w-4 h-4 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                    <path fillRule='evenodd' d='M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z' clipRule='evenodd' />
                  </svg>
                  60% forecast inaccuracy
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <div className='bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-3xl shadow-2xl p-12 text-white border border-blue-600/20 backdrop-blur-sm relative overflow-hidden'>
          {/* Decorative elements */}
          <div className='absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-yellow-300/10 rounded-full blur-2xl'></div>
          <div className='absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-yellow-300/10 to-yellow-400/20 rounded-full blur-xl'></div>
          
          <div className='text-center mb-12 relative z-10'>
            <h3 className='text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent'>The Cost of Inefficiency</h3>
            <div className='w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-300 mx-auto rounded-full shadow-lg'></div>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10'>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300'>42%</div>
              <p className='text-yellow-100/80 text-sm leading-relaxed font-medium'>
                of maintenance delays are due to inventory issues
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300'>27%</div>
              <p className='text-yellow-100/80 text-sm leading-relaxed font-medium'>
                average overstock in traditional MRO systems
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300'>15%</div>
              <p className='text-yellow-100/80 text-sm leading-relaxed font-medium'>
                of items in MRO inventory are obsolete
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300'>$220B</div>
              <p className='text-yellow-100/80 text-sm leading-relaxed font-medium'>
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
