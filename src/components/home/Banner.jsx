import { useState, useEffect } from 'react';

const Banner = () => {
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { value: '42%', label: 'average reduction in inventory costs' },
    { value: '67%', label: 'faster inventory audits' },
    { value: '89%', label: 'increase in operational efficiency' },
  ];

  // Rotate through stats every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [stats.length]);

  return (
    <section className='py-16 relative overflow-hidden'>
      {/* Enhanced Background elements */}
      <div className='absolute inset-0 bg-gradient-to-br from-slate-100/30 via-blue-50/50 to-slate-50/30'></div>
      <div className='absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-slate-400/15 rounded-full blur-3xl'></div>
      <div className='absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-br from-slate-400/15 to-blue-400/10 rounded-full blur-3xl'></div>
      <div className='absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-blue-300/5 to-slate-300/10 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2'></div>

      <div className='container mx-auto px-4 relative'>
        <div className='bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl overflow-hidden backdrop-blur-sm border border-blue-600/20'>
          {/* Enhanced animated background elements */}
          <div className='absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-white/10 to-blue-100/5 rounded-full blur-xl'></div>
          <div className='absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-blue-100/5 to-white/10 rounded-full blur-lg'></div>
          <div className='absolute top-4 left-4 w-16 h-16 bg-gradient-to-r from-slate-400/10 to-blue-300/10 rounded-full blur-xl'></div>

          <div className='relative z-10'>
            <h3 className='text-2xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent animate-fade-in'>
              Ready to Transform Your MRO Management?
            </h3>

            {/* Enhanced Dynamic statistic */}
            <div className='h-20 mb-8 flex items-center justify-center'>
              <div key={currentStat} className='animate-fade-in-up bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20'>
                <p className='text-4xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent mb-2'>
                  {stats[currentStat].value}
                </p>
                <p className='text-blue-100/90 text-sm font-medium'>
                  {stats[currentStat].label}
                </p>
              </div>
            </div>

            <p className='text-blue-100/90 mb-10 max-w-2xl mx-auto text-lg leading-relaxed'>
              Join hundreds of industrial companies that have streamlined their
              operations with INVENTORY.
            </p>

            <div className='flex flex-col sm:flex-row justify-center gap-6'>
              <button className='bg-gradient-to-r bg-brand-yellow text-slate-700 hover:bg-brand-yellow hover:bg-brand-yellow font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl border border-white/20'>
                Start Free Trial
              </button>
              <button className='bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:-translate-y-1 hover:border-white/50'>
                Schedule a Demo
              </button>
            </div>

            <div className='mt-10 flex flex-wrap justify-center gap-8 text-blue-100/80 text-sm'>
              <div className='flex items-center bg-white/5 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10'>
                <div className='w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center mr-3'>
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
              <div className='flex items-center bg-white/5 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10'>
                <div className='w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center mr-3'>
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
              <div className='flex items-center bg-white/5 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10'>
                <div className='w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center mr-3'>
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
