const ProblemSection = () => {
  return (
    <section className='py-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-6'>
            Why Traditional MRO Inventory Fails
          </h2>
          <p className='text-lg text-gray-600'>
            Legacy approaches to maintenance, repair, and operations inventory
            create unnecessary costs, inefficiencies, and risks for industrial
            operations.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Card 1 */}
          <div className='bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'>
            <div className='w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6'>
              <svg
                className='w-8 h-8 text-brand-blue'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                />
              </svg>
            </div>
            <h3 className='text-xl font-semibold text-gray-900 mb-3'>
              Manual tracking is error-prone
            </h3>
            <p className='text-gray-600'>
              Spreadsheets and paper-based systems lead to inaccurate counts,
              misplaced items, and costly reconciliation efforts.
            </p>
          </div>

          {/* Card 2 */}
          <div className='bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'>
            <div className='w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-6'>
              <svg
                className='w-8 h-8 text-red-500'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
                />
              </svg>
            </div>
            <h3 className='text-xl font-semibold text-gray-900 mb-3'>
              Stockouts cause costly downtime
            </h3>
            <p className='text-gray-600'>
              Missing critical parts when needed leads to production halts,
              delayed maintenance, and lost revenue.
            </p>
          </div>

          {/* Card 3 */}
          <div className='bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'>
            <div className='w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center mb-6'>
              <svg
                className='w-8 h-8 text-amber-500'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z'
                />
              </svg>
            </div>
            <h3 className='text-xl font-semibold text-gray-900 mb-3'>
              Overstock ties up capital
            </h3>
            <p className='text-gray-600'>
              Excess inventory consumes valuable working capital and storage
              space while increasing carrying costs.
            </p>
          </div>

          {/* Card 4 */}
          <div className='bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1'>
            <div className='w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center mb-6'>
              <svg
                className='w-8 h-8 text-purple-500'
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
            <h3 className='text-xl font-semibold text-gray-900 mb-3'>
              Poor data quality blocks decisions
            </h3>
            <p className='text-gray-600'>
              Incomplete or inaccurate information prevents effective
              forecasting, planning, and optimization.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className='mt-16 bg-gradient-to-r from-brand-blue to-blue-800 rounded-2xl shadow-lg p-8 text-white'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold mb-2'>42%</div>
              <p className='text-blue-100'>
                of maintenance delays are due to inventory issues
              </p>
            </div>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold mb-2'>27%</div>
              <p className='text-blue-100'>
                average overstock in traditional MRO systems
              </p>
            </div>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold mb-2'>15%</div>
              <p className='text-blue-100'>
                of items in MRO inventory are obsolete
              </p>
            </div>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold mb-2'>$220B</div>
              <p className='text-blue-100'>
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
