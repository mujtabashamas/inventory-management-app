'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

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
      <div className='grid grid-cols-2 gap-8 p-6'>
        {item.cols.map((col, i) => (
          <div key={i}>
            <h3 className='font-bold text-primary-blue mb-3'>{col.heading}</h3>
            <ul className='space-y-2'>
              {col.links.map(([href, label]) => (
                <li key={label}>
                  <a
                    href={href}
                    className='text-charcoal hover:text-teal-accent'
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  if (item.pricing) {
    return (
      <div className='p-6 max-w-md'>
        <h3 className='font-bold text-primary-blue mb-3'>Choose Your Plan</h3>
        <div className='grid grid-cols-2 gap-4'>
          {item.pricing.plans.map((p) => (
            <div key={p.name} className='bg-container-secondary p-4 rounded-lg'>
              <h4 className='font-semibold'>{p.name}</h4>
              <p className='text-2xl font-bold text-teal-accent mt-2'>
                {p.price}
                <span className='text-sm'>{p.cycle}</span>
              </p>
              <button className='btn-accent mt-3 py-1 px-3 rounded text-sm w-full'>
                Get Started
              </button>
            </div>
          ))}
        </div>
        <div className='mt-4 text-center'>
          <a
            href={item.pricing.cta[0]}
            className='text-teal-accent text-sm font-medium'
          >
            {item.pricing.cta[1]}
          </a>
        </div>
      </div>
    );
  }
  if (item.about) {
    return (
      <div className='p-6 max-w-md'>
        <h3 className='font-bold text-primary-blue mb-3'>Our Company</h3>
        <p className='text-charcoal mb-4'>{item.about.blurb}</p>
        <div className='space-y-2'>
          {item.about.links.map(([href, label]) => (
            <a
              key={label}
              href={href}
              className='text-charcoal hover:text-teal-accent block py-1'
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-nav text-white shadow-md py-2'
          : 'bg-nav text-white shadow-sm py-4'
      }`}
    >
      <div className='container mx-auto px-4 flex justify-between items-center'>
        {/* Logo */}
        <Link href='/' className='flex items-center'>
          <div className='flex items-center'>
            <div className='h-10 w-10 mr-2 flex items-center justify-center bg-safety-yellow rounded-md'>
              <Image
// <<<<<<< HEAD
//                 src='/images/simLogo.png'
//                 alt='INVENTORY Logo'
//                 width={32}
//                 height={32}
//                 className='h-8 w-8 object-contain'
//
                src='images/logo.png'
                alt=''
                width={40}
                height={40}
                className='h-10 w-10 object-contain'
//>>>>>>> 2c71b1dbc970a44269911a9cd81f2e888cf94918
              />
            </div>
            <span className={`font-bold text-xl text-white`}>INVENTORY</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className='hidden md:flex items-center space-x-1'>
          {MENU.map((item, i) => (
            <div
              key={item.title}
              className='relative'
              onMouseEnter={() => setActiveMenu(i)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                className={`font-medium px-4 py-2 transition-colors text-white hover:text-safety-yellow`}
              >
                {item.title}
              </button>
              <svg
                className={`inline-block ml-1 h-4 w-4 transition-transform text-white ${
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

              {activeMenu === i && (
                <div className='absolute left-0 mt-2 w-[600px] bg-container-primary rounded-lg shadow-xl border border-light-gray overflow-hidden'>
                  <MegaPanel item={item} />
                  <div className='bg-container-secondary px-6 py-3 flex justify-end'>
                    <a
                      href='#'
                      className='text-teal-accent font-medium flex items-center'
                    >
                      View all {item.title} <span className='ml-1'>→</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Auth */}
        <div className='hidden md:flex items-center space-x-4'>
          <Link
            href='/login'
            className={`font-medium transition-colors text-white hover:text-safety-yellow`}
          >
            Log in
          </Link>
          <Link
            href='/demo'
            className='bg-safety-yellow font-semibold text-charcoal hover:bg-warning-dark hover:text-white px-4 py-2 rounded-md transition-colors'
          >
            Request a Demo
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className='md:hidden focus:outline-none'
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-label='Toggle menu'
        >
          <div className='w-6 h-6 flex flex-col justify-center space-y-1'>
            {['', '', ''].map((_, idx) => (
              <span
                key={idx}
                className={[
                  'block h-0.5 w-6 transition-all bg-white',
                  isMenuOpen && idx === 0 ? 'rotate-45 translate-y-1.5' : '',
                  isMenuOpen && idx === 1 ? 'opacity-0' : '',
                  isMenuOpen && idx === 2 ? '-rotate-45 -translate-y-1.5' : '',
                ].join(' ')}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className='md:hidden bg-container-primary shadow-lg absolute top-full left-0 right-0'>
          <div className='container mx-auto px-4 py-4 flex flex-col space-y-4'>
            {MENU.map((item, i) => {
              const mobileLinks =
                item.cols?.flatMap((c) => c.links) ||
                item.about?.links ||
                item.pricing?.plans?.map((p) => ['#', `${p.name} Plan`]) ||
                [];
              return (
                <div key={item.title}>
                  <button
                    className='font-medium text-charcoal w-full text-left py-2 flex justify-between items-center'
                    onClick={() => setActiveMenu(activeMenu === i ? null : i)}
                  >
                    {item.title}
                    <svg
                      className={`h-4 w-4 transition-transform ${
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
                    <div className='pl-4 mt-2 border-l-2 border-container-secondary'>
                      <div className='py-2 space-y-3'>
                        {mobileLinks.map(([href, label]) => (
                          <a
                            key={`${item.title}-${label}`}
                            href={href}
                            className='block text-secondary-gray hover:text-teal-accent'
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
            <div className='pt-4 border-t border-light-gray flex flex-col space-y-3'>
              <Link
                href='/login'
                className='font-medium text-charcoal hover:text-teal-accent py-2'
              >
                Log in
              </Link>
              <Link
                href='/demo'
                className='btn-warning px-4 py-2 rounded-md font-medium text-center'
              >
                Request a Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
