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
      {/* Background elements */}
      <div className='absolute inset-0 bg-gradient-to-br from-blue-600 to-teal-600 opacity-5'></div>
      <div className='absolute -top-24 -right-24 w-64 h-64 bg-brand-teal rounded-full opacity-10'></div>
      <div className='absolute -bottom-24 -left-24 w-64 h-64 bg-brand-blue rounded-full opacity-10'></div>

      <div className='container mx-auto px-4 relative'>
        <div className='bg-gradient-to-r from-brand-blue to-teal-600 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl overflow-hidden'>
          {/* Animated background elements */}
          <div className='absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full'></div>
          <div className='absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 rounded-full'></div>

          <div className='relative z-10'>
            <h3 className='text-2xl md:text-4xl font-bold mb-4 animate-fade-in'>
              Ready to Transform Your MRO Management?
            </h3>

            {/* Dynamic statistic */}
            <div className='h-16 mb-6 flex items-center justify-center'>
              <div key={currentStat} className='animate-fade-in-up'>
                <p className='text-3xl font-bold text-white mb-1'>
                  {stats[currentStat].value}
                </p>
                <p className='text-blue-100 text-sm'>
                  {stats[currentStat].label}
                </p>
              </div>
            </div>

            <p className='text-blue-100 mb-8 max-w-2xl mx-auto'>
              Join hundreds of industrial companies that have streamlined their
              operations with INVENTORY.
            </p>

            <div className='flex flex-col sm:flex-row justify-center gap-4'>
              <button className='bg-white text-brand-blue hover:bg-blue-50 font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl'>
                Start Free Trial
              </button>
              <button className='bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:-translate-y-1'>
                Schedule a Demo
              </button>
            </div>

            <div className='mt-8 flex flex-wrap justify-center gap-6 text-blue-100 text-sm'>
              <div className='flex items-center'>
                <svg
                  className='w-5 h-5 mr-2 text-teal-300'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M5 13l4 4L19 7'
                  ></path>
                </svg>
                No credit card required
              </div>
              <div className='flex items-center'>
                <svg
                  className='w-5 h-5 mr-2 text-teal-300'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M5 13l4 4L19 7'
                  ></path>
                </svg>
                14-day free trial
              </div>
              <div className='flex items-center'>
                <svg
                  className='w-5 h-5 mr-2 text-teal-300'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M5 13l4 4L19 7'
                  ></path>
                </svg>
                Setup in minutes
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
