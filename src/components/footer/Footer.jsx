"use client";
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const Footer = () => {
  const pathname = usePathname();

  // Hide footer on any admin routes
  // Hide footer on any admin routes or dashboard pages
  if (pathname && (pathname.startsWith('/admin') || pathname.startsWith('/dashboard'))) {
    return null;
  }

  return (
    <footer className='bg-nav text-white'>
      <div className='container mx-auto px-6 py-16'>
        <div className='grid grid-cols-1 lg:grid-cols-5 gap-12'>
          {/* Company Brand - Takes more space like VendorCo */}
          <div className='lg:col-span-2 space-y-6'>
            <Link href='/' className='inline-flex items-center space-x-3'>
              <div className='h-12 w-12 flex items-center justify-center bg-safety-yellow rounded-lg'>
                <Image
                  src='/images/logo.png'
                  alt='INVENTORY Logo'
                  width={32}
                  height={32}
                  className='h-8 w-8 object-contain'
                />
              </div>
              <span className='font-bold text-2xl text-white'>INVENTORY</span>
            </Link>
            
            <p className='text-white/80 text-lg leading-relaxed max-w-md'>
              Simple inventory management software for small businesses to manage their physical inventory, supplies, materials, tools, and equipment.
            </p>
            
            {/* Newsletter signup like Sortly */}
            <div className='space-y-3'>
              <h4 className='font-semibold text-white'>Stay Updated</h4>
              <div className='flex max-w-sm'>
                <input 
                  type='email' 
                  placeholder='Enter your email'
                  className='flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-l-md text-white placeholder-white/60 focus:outline-none focus:border-safety-yellow'
                />
                <button className='bg-safety-yellow hover:bg-warning-dark text-charcoal px-6 py-2 rounded-r-md font-medium transition-colors'>
                  Subscribe
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div className='flex space-x-4 pt-2'>
              <a href='#' className='text-white/70 hover:text-safety-yellow transition-colors p-2'>
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84' />
                </svg>
              </a>
              <a href='#' className='text-white/70 hover:text-safety-yellow transition-colors p-2'>
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path d='M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' />
                </svg>
              </a>
              <a href='#' className='text-white/70 hover:text-safety-yellow transition-colors p-2'>
                <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                  <path fillRule='evenodd' d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' clipRule='evenodd' />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links - Organized like Sortly with clear sections */}
          <div className='lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8'>
            {/* Solutions */}
            <div className='space-y-4'>
              <h3 className='font-bold text-white text-lg'>Solutions</h3>
              <ul className='space-y-3'>
                <li>
                  <Link href='/features' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Inventory Management
                  </Link>
                </li>
                <li>
                  <Link href='/pricing' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Asset Tracking
                  </Link>
                </li>
                <li>
                  <Link href='/industries' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Parts Tracking
                  </Link>
                </li>
                <li>
                  <Link href='/case-studies' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Tool Tracking
                  </Link>
                </li>
                <li>
                  <Link href='/integrations' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Barcode Scanning
                  </Link>
                </li>
                <li>
                  <Link href='/mobile-app' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Mobile App
                  </Link>
                </li>
              </ul>
            </div>

            {/* Industries */}
            <div className='space-y-4'>
              <h3 className='font-bold text-white text-lg'>Industries</h3>
              <ul className='space-y-3'>
                <li>
                  <Link href='/industries/construction' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Construction
                  </Link>
                </li>
                <li>
                  <Link href='/industries/medical' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Medical
                  </Link>
                </li>
                <li>
                  <Link href='/industries/warehouse' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Warehouse
                  </Link>
                </li>
                <li>
                  <Link href='/industries/manufacturing' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Manufacturing
                  </Link>
                </li>
                <li>
                  <Link href='/industries/retail' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Retail
                  </Link>
                </li>
                <li>
                  <Link href='/industries' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    View All
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources & Support */}
            <div className='space-y-4'>
              <h3 className='font-bold text-white text-lg'>Support</h3>
              <ul className='space-y-3'>
                <li>
                  <Link href='/pricing' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href='/help' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href='/contact' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href='/blog' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href='/reviews' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link href='/about' className='text-white/80 hover:text-safety-yellow transition-colors text-sm'>
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action Section - Like VendorCo's prominent demo CTA */}
        {/* <div className='border-t border-white/10 mt-12 pt-12'>
          <div className='bg-gradient-to-r from-primary-blue/10 to-teal-accent/10 rounded-2xl p-8 text-center'>
            <h3 className='text-2xl font-bold text-white mb-3'>Try INVENTORY inventory software free for 14 days</h3>
            <p className='text-white/80 text-lg mb-6 max-w-2xl mx-auto'>
              Track your inventory, supplies, materials, and tools with INVENTORY and run a more efficient business.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
              <Link 
                href='/request-demo' 
                className='bg-safety-yellow hover:bg-warning-dark text-charcoal font-semibold px-8 py-3 rounded-lg transition-colors inline-flex items-center'
              >
                Start Free Trial
              </Link>
              <Link 
                href='/pricing' 
                className='border border-white/30 hover:border-safety-yellow text-white hover:text-safety-yellow font-medium px-8 py-3 rounded-lg transition-colors'
              >
                See All Plans
              </Link>
            </div>
          </div>
        </div> */}

        {/* Bottom Footer */}
        <div className='border-t border-white/10 mt-12 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
            {/* Contact Info */}
            <div className='flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm'>
              <a href='mailto:support@example.com' className='text-white/80 hover:text-safety-yellow transition-colors'>
                support@example.com
              </a>
              <span className='hidden sm:inline text-white/40'>|</span>
              <a href='/help' className='text-white/80 hover:text-safety-yellow transition-colors'>
                Help Center
              </a>
              <span className='hidden sm:inline text-white/40'>|</span>
              <a href='tel:+18001234567' className='text-white/80 hover:text-safety-yellow transition-colors'>
                +1 (800) 123-4567
              </a>
            </div>
        </div>

          {/* Copyright and Legal */}
          <div className='flex flex-col md:flex-row justify-between items-center mt-8 pt-8 border-t border-white/10'>
            <p className='text-white/60 text-sm text-center md:text-left'>
              © {new Date().getFullYear()} INVENTORY Inc. All rights reserved.
            </p>
            <div className='flex flex-wrap items-center space-x-6 mt-4 md:mt-0 text-sm'>
              <Link href='/privacy' className='text-white/60 hover:text-safety-yellow transition-colors'>
                Privacy Policy
              </Link>
              <Link href='/terms' className='text-white/60 hover:text-safety-yellow transition-colors'>
                Terms of Service
              </Link>
              <Link href='/cookies' className='text-white/60 hover:text-safety-yellow transition-colors'>
                Cookie Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
