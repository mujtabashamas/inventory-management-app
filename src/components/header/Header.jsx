'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import useUserStore from '@/store/userStore';
import { logoutUser } from '@/lib/api-clients/auth';

const MENU = [
  {
    title: 'Solutions',
    cols: [
      {
        heading: 'Inventory Management',
        links: [
          ['#', 'Multi-channel Inventory'],
          ['#', 'Warehouse Management'],
          ['#', 'Inventory Optimization'],
          ['#', 'Demand Forecasting'],
        ],
      },
      {
        heading: 'Order Management',
        links: [
          ['#', 'Order Processing'],
          ['#', 'Shipping Integration'],
          ['#', 'Customer Management'],
          ['#', 'Returns Management'],
        ],
      },
    ],
  },
  {
    title: 'Industries',
    cols: [
      {
        heading: 'Retail',
        links: [
          ['#', 'Fashion & Apparel'],
          ['#', 'Home & Garden'],
          ['#', 'Electronics'],
          ['#', 'Health & Beauty'],
        ],
      },
      {
        heading: 'Wholesale & Distribution',
        links: [
          ['#', 'Food & Beverage'],
          ['#', 'Industrial Supplies'],
          ['#', 'Building Materials'],
          ['#', 'Automotive Parts'],
        ],
      },
    ],
  },
  {
    title: 'Pricing',
    pricing: {
      plans: [
        { name: 'Essential', price: '$199', cycle: '/mo' },
        { name: 'Professional', price: '$399', cycle: '/mo' },
      ],
      cta: ['#', 'Compare all plans →'],
    },
  },
  {
    title: 'Resources',
    cols: [
      {
        heading: 'Learning',
        links: [
          ['#', 'Blog'],
          ['#', 'Webinars'],
          ['#', 'Guides'],
          ['#', 'Video Tutorials'],
        ],
      },
      {
        heading: 'Support',
        links: [
          ['#', 'Help Center'],
          ['#', 'Community Forum'],
          ['#', 'Contact Support'],
          ['#', 'API Documentation'],
        ],
      },
    ],
  },
  {
    title: 'About',
    about: {
      blurb:
        'INVENTORY is a leading inventory management solution that helps businesses streamline their operations and grow.',
      links: [
        ['#', 'Our Story'],
        ['#', 'Leadership Team'],
        ['#', 'Careers'],
        ['#', 'Press & Media'],
        ['#', 'Contact Us'],
      ],
    },
  },
];

const MegaPanel = ({ item }) => {
  if (item.cols) {
    return (
      <div className='grid grid-cols-4 gap-8'>
        {item.cols.map((col, i) => (
          <div key={i} className='space-y-4'>
            <div className='flex items-center space-x-2 pb-3 border-b border-gray-100'>
              <div className='w-2 h-2 bg-teal-accent rounded-full'></div>
              <h3 className='font-bold text-charcoal text-base'>
                {col.heading}
              </h3>
            </div>
            <ul className='space-y-2'>
              {col.links.map(([href, label]) => (
                <li key={label}>
                  <a
                    href={href}
                    className='text-gray-600 hover:text-teal-accent text-sm py-1 block hover:translate-x-1 transition-all'
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {/* Feature highlight section */}
        <div className='col-span-2 bg-gradient-to-br from-teal-accent/10 to-safety-yellow/10 rounded-xl p-6'>
          <h3 className='font-bold text-charcoal text-lg mb-2'>
            Featured Solution
          </h3>
          <p className='text-gray-600 text-sm mb-4'>
            Streamline your inventory management with our AI-powered forecasting
            and real-time tracking.
          </p>
          <button className='bg-teal-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-accent/90'>
            Learn More →
          </button>
        </div>
      </div>
    );
  }
  if (item.pricing) {
    return (
      <div className='grid grid-cols-3 gap-8'>
        <div className='col-span-2 grid grid-cols-2 gap-6'>
          {item.pricing.plans.map((p) => (
            <div
              key={p.name}
              className='bg-white border border-gray-200 rounded-xl p-6 hover:border-teal-accent/50 hover:shadow-lg transition-all'
            >
              <div className='flex items-center justify-between mb-4'>
                <h4 className='font-bold text-charcoal'>{p.name}</h4>
                <div className='w-3 h-3 bg-safety-yellow rounded-full'></div>
              </div>
              <p className='text-3xl font-bold text-teal-accent'>
                {p.price}
                <span className='text-sm text-gray-500'>{p.cycle}</span>
              </p>
              <button className='w-full bg-charcoal hover:bg-charcoal/90 text-white mt-4 py-2 px-4 rounded-lg text-sm font-medium transition-colors'>
                Get Started
              </button>
            </div>
          ))}
        </div>
        <div className='bg-gradient-to-br from-charcoal to-primary-blue rounded-xl p-6 text-white'>
          <h3 className='font-bold text-lg mb-2'>Need Help Choosing?</h3>
          <p className='text-white/80 text-sm mb-4'>
            Let our experts help you find the perfect plan for your business
            needs.
          </p>
          <a
            href={item.pricing.cta[0]}
            className='inline-flex items-center text-safety-yellow font-medium text-sm hover:text-safety-yellow/80'
          >
            {item.pricing.cta[1]}
          </a>
        </div>
      </div>
    );
  }
  if (item.about) {
    return (
      <div className='grid grid-cols-5 gap-8'>
        <div className='col-span-2'>
          <h3 className='font-bold text-charcoal text-lg mb-4'>Our Story</h3>
          <p className='text-gray-600 text-sm leading-relaxed mb-4'>
            {item.about.blurb}
          </p>
        </div>
        <div className='col-span-2 space-y-3'>
          <h4 className='font-semibold text-charcoal mb-3'>Quick Links</h4>
          {item.about.links.map(([href, label]) => (
            <a
              key={label}
              href={href}
              className='text-gray-600 hover:text-teal-accent block text-sm py-1 hover:translate-x-1 transition-all'
            >
              {label}
            </a>
          ))}
        </div>
        <div className='bg-gradient-to-br from-safety-yellow/20 to-teal-accent/20 rounded-xl p-6'>
          <h4 className='font-bold text-charcoal mb-2'>Join Our Team</h4>
          <p className='text-gray-600 text-sm mb-3'>
            We're hiring! Join us in revolutionizing inventory management.
          </p>
          <button className='bg-charcoal text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-charcoal/90'>
            View Careers
          </button>
        </div>
      </div>
    );
  }
  return null;
};

export default function Header() {
  const pathname = usePathname();
  const { logout, user } = useUserStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Check if we're on dashboard page (kept for legacy checks)
  const isDashboard = pathname === '/dashboard';

  const handleLogout = async () => {
    try {
      // Call backend logout to clear HTTP-only cookies
      await logoutUser();
    } catch (error) {
      console.error('Backend logout failed:', error);
      // Continue with frontend logout even if backend fails
    }

    // Clear frontend state
    logout();

    // Clear localStorage and sessionStorage completely
    if (typeof window !== 'undefined') {
      // Clear all localStorage
      localStorage.clear();

      // Clear sessionStorage as well
      sessionStorage.clear();

      // Clear all possible auth-related cookies
      const cookiesToClear = ['token', 'authtoken', 'auth-token', 'jwt'];
      cookiesToClear.forEach((cookieName) => {
        // Clear for current domain
        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        // Clear for parent domain (in case of subdomain)
        const domain = window.location.hostname.split('.').slice(-2).join('.');
        if (domain !== window.location.hostname) {
          document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain}`;
        }
      });

      // Force redirect to login page with a slight delay to ensure cleanup
      setTimeout(() => {
        window.location.href = '/login';
      }, 100);
    }
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isUserMenuOpen && !event.target.closest('.user-menu-container')) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserMenuOpen]);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1E3A5F] text-white shadow-lg'
          : 'bg-nav text-white shadow-lg'
      }`}
    >
      {/* Main Header */}
      <div className='border-b border-white/5'>
        <div className='w-full px-4 lg:px-8'>
          <div className='flex justify-between items-center py-4 w-full'>
            {/* Logo Section - Always visible */}
            <div className='flex items-center group'>
              <Link href='/' className='flex items-center'>
              <div className='relative'>
                <div className='h-10 w-10 bg-safety-yellow rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform'>
                  <Image
                    src='/images/logo.png'
                    alt='INVENTORY Logo'
                    width={24}
                    height={24}
                    className='h-6 w-6 object-contain'
                  />
                </div>
              </div>
              <div className='ml-3'>
                <span className='font-bold text-xl text-white'>INVENTORY</span>
                <div className='text-xs text-safety-yellow font-medium'>
                  Inventory Simplified
                </div>
              </div>
              </Link>
            </div>

            <div className='flex-1 relative'>
              <div className='absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 lg:block hidden w-max pointer-events-none'>
                {!user && (
                  <nav className='pointer-events-auto'>
                    <ul className='flex items-center bg-white/5 rounded-full px-2 py-1 backdrop-blur-sm'>
                      {MENU.map((item, i) => (
                        <li key={item.title} className='relative'>
                          <button
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                              activeMenu === i
                                ? 'bg-safety-yellow text-charcoal'
                                : 'text-white hover:bg-white/10 hover:text-safety-yellow'
                            }`}
                            onMouseEnter={() => setActiveMenu(i)}
                            onMouseLeave={() => setActiveMenu(null)}
                          >
                            {item.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            </div>

            {/* Signed-in Header - Sign out + user dropdown (logo stays left) */}
            {user ? (
              <div className='flex items-center space-x-3'>
                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className='bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2'
                  >
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'
                    />
                  </svg>
                  <span>Logout</span>
                </button>

                {/* User Icon Dropdown */}
                <div className='relative user-menu-container'>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className='flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-2 py-2 rounded-lg transition-colors'
                  >
                    <div className='w-8 h-8 bg-safety-yellow rounded-full flex items-center justify-center'>
                      <svg
                        className='w-4 h-4 text-charcoal'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                        />
                      </svg>
                    </div>
                    <svg
                      className={`w-4 h-4 text-white transition-transform ${
                        isUserMenuOpen ? 'rotate-180' : ''
                      }`}
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M19 9l-7 7-7-7'
                      />
                    </svg>
                  </button>

                  {/* User Dropdown Menu - No logout, just other options */}
                  {isUserMenuOpen && (
                    <div className='absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50'>
                      <button className='w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2'>
                        <svg
                          className='w-4 h-4'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                          />
                        </svg>
                        <span>Profile</span>
                      </button>
                      <button className='w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2'>
                        <svg
                          className='w-4 h-4'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
                          />
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                          />
                        </svg>
                        <span>Settings</span>
                      </button>
                      <button className='w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2'>
                        <svg
                          className='w-4 h-4'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                          />
                        </svg>
                        <span>Help</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                {/* Public Header - Centered navigation (rendered in absolute container above) */}

                {/* Right Actions - Sortly style */}
                <div className='flex items-center space-x-3'>
                  <Link
                    href='/login'
                    className='hidden md:block text-sm text-white/80 hover:text-white transition-colors border border-white/20 px-10 py-2 rounded-full hover:bg-white/10 hover:shadow-lg '
                  >
                    Log in
                  </Link>
                  <Link
                    href='/demo'
                    className='bg-safety-yellow text-charcoal hover:text-white font-semibold px-6 py-2 rounded-full text-sm hover:shadow-lg transition-all hover:scale-105'
                  >
                    Start Free Trial
                  </Link>

                  {/* Mobile Menu Button */}
                  <button
                    className='lg:hidden p-2 rounded-lg hover:bg-white/10'
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                  >
                    <div className='w-5 h-5 flex flex-col justify-center space-y-1'>
                      {Array(3)
                        .fill(0)
                        .map((_, idx) => (
                          <span
                            key={idx}
                            className={`block h-0.5 w-5 bg-white rounded transition-all ${
                              isMenuOpen
                                ? idx === 0
                                  ? 'rotate-45 translate-y-1.5'
                                  : idx === 1
                                  ? 'opacity-0'
                                  : '-rotate-45 -translate-y-1.5'
                                : ''
                            }`}
                          />
                        ))}
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

  {/* Mega Menu Dropdown - Only show for public pages */}
  {activeMenu !== null && !user && (
        <div
          className='absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100'
          onMouseEnter={() => setActiveMenu(activeMenu)}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className='w-full p-8'>
            <div className='max-w-6xl mx-auto'>
              <MegaPanel item={MENU[activeMenu]} />
            </div>
          </div>
        </div>
      )}

  {/* Mobile menu - Only show for public pages */}
  {isMenuOpen && !user && (
        <div className='lg:hidden fixed inset-0 top-[73px] bg-white z-40 overflow-y-auto'>
          <div className='w-full px-4 py-6'>
            {/* Quick Actions */}
            <div className='grid grid-cols-2 gap-3 mb-8'>
              <Link
                href='/demo'
                className='bg-gradient-to-r from-safety-yellow to-warning-dark text-charcoal font-semibold px-4 py-3 rounded-xl text-center text-sm'
              >
                Start Free Trial
              </Link>
              <Link
                href='/login'
                className='border-2 border-gray-200 text-charcoal font-medium px-4 py-3 rounded-xl text-center text-sm hover:border-teal-accent'
              >
                Log in
              </Link>
            </div>

            {/* Navigation Menu */}
            <div className='space-y-1'>
              {MENU.map((item, i) => {
                const mobileLinks =
                  item.cols?.flatMap((c) => c.links) ||
                  item.about?.links ||
                  item.pricing?.plans?.map((p) => ['#', `${p.name} Plan`]) ||
                  [];
                return (
                  <div
                    key={item.title}
                    className='border border-gray-100 rounded-xl overflow-hidden'
                  >
                    <button
                      className='w-full flex justify-between items-center p-4 bg-white hover:bg-gray-50 text-left'
                      onClick={() => setActiveMenu(activeMenu === i ? null : i)}
                    >
                      <div className='flex items-center space-x-3'>
                        <div className='w-2 h-2 bg-teal-accent rounded-full'></div>
                        <span className='font-semibold text-charcoal'>
                          {item.title}
                        </span>
                      </div>
                      <svg
                        className={`h-5 w-5 text-gray-400 transition-transform ${
                          activeMenu === i ? 'rotate-180' : ''
                        }`}
                        fill='none'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M19 9l-7 7-7-7'
                        />
                      </svg>
                    </button>
                    {activeMenu === i && (
                      <div className='bg-gray-50 border-t border-gray-100'>
                        <div className='p-4 grid grid-cols-1 gap-2'>
                          {mobileLinks.map(([href, label]) => (
                            <a
                              key={`${item.title}-${label}`}
                              href={href}
                              className='text-gray-600 hover:text-teal-accent py-2 px-3 rounded-lg hover:bg-white text-sm transition-all'
                            >
                              {label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Contact Info */}
            <div className='mt-8 p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl'>
              <h3 className='font-bold text-charcoal mb-3'>Need Help?</h3>
              <div className='space-y-2 text-sm'>
                <a
                  href='mailto:support@example.com'
                  className='text-gray-600 hover:text-teal-accent block'
                >
                  📧 support@example.com
                </a>
                <a
                  href='tel:+18001234567'
                  className='text-gray-600 hover:text-teal-accent block'
                >
                  📞 +1 (800) 123-4567
                </a>
                <a
                  href='/help'
                  className='text-gray-600 hover:text-teal-accent block'
                >
                  💬 Live Chat Support
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      
    </header>
  );
}
