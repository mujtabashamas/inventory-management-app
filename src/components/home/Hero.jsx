import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className='relative -mt-20 pt-20 bg-gradient-to-br from-primary-blue via-secondary-blue to-primary-blue text-white overflow-hidden'>
      {/* Subtle background pattern */}
      <div
        className='absolute inset-0 opacity-5'
        style={{
          backgroundImage:
            'radial-gradient(circle at 2px 2px, rgba(0, 140, 140, 0.15) 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className='container mx-auto px-4 py-20 md:py-24 lg:py-32 relative z-10'>
        <div className='flex flex-col lg:flex-row items-center'>
          {/* Text Content */}
          <div className='lg:w-1/2 mb-12 lg:mb-0 lg:pr-12'>
            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8 text-white'>
              Simpless, Smart, and Scalable MRO Inventory Management.
            </h1>
            <p className='text-xl md:text-2xl text-white/80 mb-12 leading-relaxed max-w-2xl'>
              Reduce downtime, cut costs, and gain control of your spare parts —
              all in one platform.
            </p>

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6'>
              <Link
                href='/free-trial'
                className='bg-safety-yellow text-charcoal hover:bg-warning-dark hover:text-white font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 text-center shadow-lg hover:shadow-xl transform hover:scale-105'
              >
                Start Free Trial
              </Link>
              <Link
                href='/watch-demo'
                className='border-2 border-white/30 hover:border-white/60 text-white hover:bg-white/10 font-semibold py-4 px-8 rounded-xl text-lg transition-all duration-200 text-center backdrop-blur-sm'
              >
                Watch Demo
              </Link>
            </div>

            {/* Trust indicators */}
            <div className='mt-16 flex items-center space-x-2 text-white/60'>
              <div className='flex items-center'>
                <svg
                  className='w-5 h-5 mr-2 text-safety-yellow'
                  fill='currentColor'
                  viewBox='0 0 20 20'
                >
                  <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                </svg>
                <span className='text-sm font-medium'>Rated 4.8/5 by industry experts</span>
              </div>
            </div>
          </div>

          {/* Dashboard Visual */}
          <div className='lg:w-1/2 relative'>
            <div className='relative bg-container-primary rounded-2xl shadow-2xl p-6 transform rotate-1 hover:rotate-0 transition-transform duration-300'>
              <div className='bg-container-secondary rounded-xl overflow-hidden border border-light-gray'>
                {/* Dashboard Header */}
                <div className='bg-primary-blue text-white p-4 flex justify-between items-center'>
                  <h3 className='font-bold'>Inventory Dashboard</h3>
                  <div className='flex space-x-2'>
                    <div className='w-3 h-3 bg-success rounded-full' />
                    <div className='w-3 h-3 bg-safety-yellow rounded-full' />
                    <div className='w-3 h-3 bg-error rounded-full' />
                  </div>
                </div>

                {/* KPI Cards */}
                <div className='grid grid-cols-2 gap-4 p-4'>
                  <div className='bg-container-primary p-3 rounded-lg shadow-sm border border-light-gray'>
                    <p className='text-xs text-secondary-gray'>Total Items</p>
                    <p className='text-xl font-bold text-primary-blue'>4,281</p>
                  </div>
                  <div className='bg-container-primary p-3 rounded-lg shadow-sm border border-light-gray'>
                    <p className='text-xs text-secondary-gray'>Low Stock</p>
                    <p className='text-xl font-bold text-safety-yellow'>42</p>
                  </div>
                  <div className='bg-container-primary p-3 rounded-lg shadow-sm border border-light-gray'>
                    <p className='text-xs text-secondary-gray'>Orders Today</p>
                    <p className='text-xl font-bold text-teal-accent'>17</p>
                  </div>
                  <div className='bg-container-primary p-3 rounded-lg shadow-sm border border-light-gray'>
                    <p className='text-xs text-secondary-gray'>Value</p>
                    <p className='text-xl font-bold text-success'>$248K</p>
                  </div>
                </div>

                {/* QR Scanning Section */}
                <div className='p-4 bg-container-secondary flex items-center'>
                  <div className='bg-container-primary p-2 rounded-lg shadow-sm mr-3'>
                    <div className='w-12 h-12 border-2 border-dashed border-light-gray flex items-center justify-center'>
                      <svg
                        className='w-6 h-6 text-secondary-gray'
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

                {/* Inventory Table */}
                <div className='p-4'>
                  <table className='w-full text-sm'>
                    <thead>
                      <tr className='text-left text-secondary-gray border-b border-light-gray'>
                        <th className='pb-2'>Item ID</th>
                        <th className='pb-2'>Description</th>
                        <th className='pb-2'>Stock</th>
                        <th className='pb-2'>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className='border-b border-light-gray text-charcoal'>
                        <td className='py-2 font-mono'>M-4821</td>
                        <td className='py-2'>Bearing Assembly</td>
                        <td className='py-2'>42</td>
                        <td className='py-2'>
                          <span className='bg-success-light text-success-dark text-xs px-2 py-1 rounded'>
                            In Stock
                          </span>
                        </td>
                      </tr>
                      <tr className='border-b border-light-gray text-charcoal'>
                        <td className='py-2 font-mono'>V-9923</td>
                        <td className='py-2'>Control Valve</td>
                        <td className='py-2'>3</td>
                        <td className='py-2'>
                          <span className='bg-warning-light text-warning-dark text-xs px-2 py-1 rounded'>
                            Low Stock
                          </span>
                        </td>
                      </tr>
                      <tr className='border-b border-light-gray text-charcoal'>
                        <td className='py-2 font-mono'>P-3387</td>
                        <td className='py-2'>Hydraulic Pump</td>
                        <td className='py-2'>12</td>
                        <td className='py-2'>
                          <span className='bg-success-light text-success-dark text-xs px-2 py-1 rounded'>
                            In Stock
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Decorative elements */}
              <div className='absolute -top-4 -right-4 w-24 h-24 bg-safety-yellow rounded-full opacity-20' />
              <div className='absolute -bottom-4 -left-4 w-16 h-16 bg-teal-accent rounded-full opacity-20' />
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider at bottom (flowing from left to right) */}
      {/* <div className='absolute bottom-0 left-0 w-full overflow-hidden leading-[0]'>
        <svg
          viewBox='0 0 1200 120'
          preserveAspectRatio='none'
          className='block w-[calc(100%+1.3px)] h-16 text-white'
        >
          <path
            d='M0,64 C120,96 240,32 360,32 C480,32 600,96 720,96 C840,96 960,32 1080,32 C1140,32 1200,48 1200,48 L1200,120 L0,120 Z'
            fill='currentColor'
          />
        </svg>
      </div> */}
      

       <div className='absolute bottom-0 left-0 w-full overflow-hidden'>
         <svg
           viewBox='0 0 1200 120'
           preserveAspectRatio='none'
           className='w-full h-16'
           style={{ color: '#F9FAFB' }}
         >
           <path
             d='M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V56.44Z'
             fill='currentColor'
           ></path>
         </svg>
       </div>






    </section>
  );
};

export default HeroSection;
// import { useState, useEffect } from 'react';
// import Link from 'next/link';

// const HeroSection = () => {
//   return (
//     <section className='relative -mt-20 pt-20 bg-gradient-to-br from-brand-blue via-blue-800 to-blue-900 text-white overflow-hidden'>
//       {/* Background pattern */}
//       <div
//         className='absolute inset-0 bg-opacity-10 bg-brand-teal'
//         style={{
//           backgroundImage:
//             'radial-gradient(circle at 1px 1px, rgba(0, 140, 140, 0.25) 1px, transparent 0)',
//           backgroundSize: '40px 40px',
//         }}
//       ></div>

//       <div className='container mx-auto px-4 py-20 md:py-24 lg:py-32 relative z-10'>
//         <div className='flex flex-col lg:flex-row items-center'>
//           {/* Text Content */}
//           <div className='lg:w-1/2 mb-12 lg:mb-0 lg:pr-12'>
//             <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6'>
//               Simple, Smart, and Scalable MRO Inventory Management.
//             </h1>
//             <p className='text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed'>
//               Reduce downtime, cut costs, and gain control of your spare parts —
//               all in one platform.
//             </p>

//             {/* CTA Buttons */}
//             <div className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4'>
//               {/* Primary CTA */}
//               <Link
//                 href='/free-trial'
//                 className='bg-brand-yellow hover:bg-yellow-400 text-gray-600 hover:text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-300 text-center shadow-lg'
//               >
//                 Start Free Trial
//               </Link>

//               {/* Secondary CTA */}
//               <Link
//                 href='/watch-demo'
//                 className='bg-transparent hover:bg-teal-800 border-2 border-[--color-brand-teal] text-[--color-brand-teal] font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-300 text-center'
//               >
//                 Watch Demo
//               </Link>
//             </div>

//             {/* Trust indicators */}
//             <div className='mt-12 flex items-center space-x-2 text-blue-200'>
//               <div className='flex items-center'>
//                 <svg
//                   className='w-5 h-5 mr-1'
//                   fill='currentColor'
//                   viewBox='0 0 20 20'
//                 >
//                   <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
//                 </svg>
//                 <span>Rated 4.8/5 by industry experts</span>
//               </div>
//             </div>
//           </div>

//           {/* Dashboard Visual */}
//           <div className='lg:w-1/2 relative'>
//             <div className='relative bg-white rounded-xl shadow-2xl p-4 transform rotate-2'>
//               {/* Mock Dashboard */}
//               <div className='bg-gray-100 rounded-lg overflow-hidden'>
//                 {/* Dashboard Header */}
//                 <div className='bg-brand-blue text-white p-4 flex justify-between items-center'>
//                   <h3 className='font-bold'>Inventory Dashboard</h3>
//                   <div className='flex space-x-2'>
//                     <div className='w-3 h-3 bg-green-400 rounded-full'></div>
//                     <div className='w-3 h-3 bg-yellow-400 rounded-full'></div>
//                     <div className='w-3 h-3 bg-red-400 rounded-full'></div>
//                   </div>
//                 </div>

//                 {/* KPI Cards */}
//                 <div className='grid grid-cols-2 gap-4 p-4'>
//                   <div className='bg-white p-3 rounded-lg shadow-sm border border-gray-200'>
//                     <p className='text-xs text-gray-500'>Total Items</p>
//                     <p className='text-xl font-bold text-brand-blue'>4,281</p>
//                   </div>
//                   <div className='bg-white p-3 rounded-lg shadow-sm border border-gray-200'>
//                     <p className='text-xs text-gray-500'>Low Stock</p>
//                     <p className='text-xl font-bold text-brand-yellow'>42</p>
//                   </div>
//                   <div className='bg-white p-3 rounded-lg shadow-sm border border-gray-200'>
//                     <p className='text-xs text-gray-500'>Orders Today</p>
//                     <p className='text-xl font-bold text-brand-teal'>17</p>
//                   </div>
//                   <div className='bg-white p-3 rounded-lg shadow-sm border border-gray-200'>
//                     <p className='text-xs text-gray-500'>Value</p>
//                     <p className='text-xl font-bold text-green-600'>$248K</p>
//                   </div>
//                 </div>

//                 {/* QR Scanning Section */}
//                 <div className='p-4 bg-brand-lightgray flex items-center'>
//                   <div className='bg-white p-2 rounded-lg shadow-sm mr-3'>
//                     <div className='w-12 h-12 border-2 border-dashed border-gray-300 flex items-center justify-center'>
//                       <svg
//                         className='w-6 h-6 text-gray-400'
//                         fill='none'
//                         stroke='currentColor'
//                         viewBox='0 0 24 24'
//                       >
//                         <path
//                           strokeLinecap='round'
//                           strokeLinejoin='round'
//                           strokeWidth={2}
//                           d='M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z'
//                         />
//                       </svg>
//                     </div>
//                   </div>
//                   <div>
//                     <p className='text-sm font-medium text-gray-700'>
//                       Scan to check inventory
//                     </p>
//                     <p className='text-xs text-gray-500'>
//                       Use your mobile device to scan QR codes
//                     </p>
//                   </div>
//                 </div>

//                 {/* Inventory Table */}
//                 <div className='p-4'>
//                   <table className='w-full text-sm'>
//                     <thead>
//                       <tr className='text-left text-gray-500 border-b'>
//                         <th className='pb-2'>Item ID</th>
//                         <th className='pb-2'>Description</th>
//                         <th className='pb-2'>Stock</th>
//                         <th className='pb-2'>Status</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       <tr className='border-b text-gray-800'>
//                         <td className='py-2 font-mono'>M-4821</td>
//                         <td className='py-2'>Bearing Assembly</td>
//                         <td className='py-2'>42</td>
//                         <td className='py-2'>
//                           <span className='bg-green-100 text-green-800 text-xs px-2 py-1 rounded'>
//                             In Stock
//                           </span>
//                         </td>
//                       </tr>
//                       <tr className='border-b text-gray-800'>
//                         <td className='py-2 font-mono'>V-9923</td>
//                         <td className='py-2'>Control Valve</td>
//                         <td className='py-2'>3</td>
//                         <td className='py-2'>
//                           <span className='bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded'>
//                             Low Stock
//                           </span>
//                         </td>
//                       </tr>
//                       <tr className='border-b text-gray-800'>
//                         <td className='py-2 font-mono'>P-3387</td>
//                         <td className='py-2'>Hydraulic Pump</td>
//                         <td className='py-2'>12</td>
//                         <td className='py-2'>
//                           <span className='bg-green-100 text-green-800 text-xs px-2 py-1 rounded'>
//                             In Stock
//                           </span>
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </div>
//               </div>

//               {/* Decorative elements */}
//               <div className='absolute -top-4 -right-4 w-24 h-24 bg-brand-yellow rounded-full opacity-20'></div>
//               <div className='absolute -bottom-4 -left-4 w-16 h-16 bg-brand-teal rounded-full opacity-20'></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Wave divider at bottom */}
//       <div className='absolute bottom-0 left-0 w-full overflow-hidden'>
//         <svg
//           viewBox='0 0 1200 120'
//           preserveAspectRatio='none'
//           className='w-full h-16 text-white'
//         >
//           <path
//             d='M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V56.44Z'
//             fill='currentColor'
//           ></path>
//         </svg>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;