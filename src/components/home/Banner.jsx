import React from 'react';

const Banner = () => {
  const stats = [
    { value: '42%', label: 'Average reduction in inventory costs' },
    { value: '67%', label: 'Faster inventory audits' },
    { value: '89%', label: 'Increase in operational efficiency' },
  ];

  return (
    <section className='py-16 relative overflow-hidden'>
      {/* Enhanced Background elements */}
      <div className='absolute inset-0 bg-page'></div>
      <div className='absolute -top-24 -right-24 w-64 h-64 bg-primary-blue/10 rounded-full blur-3xl'></div>
      <div className='absolute -bottom-24 -left-24 w-64 h-64 bg-primary-blue/10 rounded-full blur-3xl'></div>
      <div className='absolute top-1/2 left-1/2 w-32 h-32 bg-primary-blue/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2'></div>

      <div className='container mx-auto px-4 relative'>
        <div className='bg-primary-blue rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl overflow-hidden border border-secondary-blue'>
          {/* Enhanced animated background elements */}
          <div className='absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl'></div>
          <div className='absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 rounded-full blur-lg'></div>
          <div className='absolute top-4 left-4 w-16 h-16 bg-secondary-blue/20 rounded-full blur-xl'></div>

          <div className='relative z-10'>
            <h3 className='text-2xl md:text-4xl font-bold mb-6 text-white animate-fade-in'>
              Ready to Transform Your MRO Management?
            </h3>

            {/* Enhanced Statistics Row */}
            <div className='mb-8 grid grid-cols-1 md:grid-cols-3 gap-6'>
              {stats.map((stat, index) => (
                <div key={index} className='bg-secondary-blue/30 backdrop-blur-sm rounded-2xl px-6 py-4 border border-secondary-blue'>
                  <p className='text-3xl md:text-4xl font-bold text-white mb-2'>
                    {stat.value}
                  </p>
                  <p className='text-white/90 text-sm font-medium'>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className='text-white/90 mb-10 max-w-4xl mx-auto text-lg leading-relaxed'>
              Join hundreds of industrial companies that have streamlined their operations with INVENTORY.
            </p>

            <div className='flex flex-col sm:flex-row justify-center gap-6'>
              <button className='bg-safety-yellow text-charcoal hover:bg-warning-yellow font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl'>
                Start Free Trial
              </button>
              <button className='bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:-translate-y-1 hover:border-white/50'>
                Schedule a Demo
              </button>
            </div>

            <div className='mt-10 flex flex-wrap justify-center gap-8 text-white/80 text-sm'>
              <div className='flex items-center bg-secondary-blue/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-secondary-blue/30'>
                <div className='w-5 h-5 rounded-full bg-success flex items-center justify-center mr-3'>
                  <svg
                    className='w-3 h-3 text-white'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    strokeWidth='3'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M5 13l4 4L19 7'
                    ></path>
                  </svg>
                </div>
                <span className='font-medium'>No credit card required</span>
              </div>
              <div className='flex items-center bg-secondary-blue/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-secondary-blue/30'>
                <div className='w-5 h-5 rounded-full bg-success flex items-center justify-center mr-3'>
                  <svg
                    className='w-3 h-3 text-white'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    strokeWidth='3'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M5 13l4 4L19 7'
                    ></path>
                  </svg>
                </div>
                <span className='font-medium'>14-day free trial</span>
              </div>
              <div className='flex items-center bg-secondary-blue/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-secondary-blue/30'>
                <div className='w-5 h-5 rounded-full bg-success flex items-center justify-center mr-3'>
                  <svg
                    className='w-3 h-3 text-white'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    strokeWidth='3'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M5 13l4 4L19 7'
                    ></path>
                  </svg>
                </div>
                <span className='font-medium'>Setup in minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Banner;
