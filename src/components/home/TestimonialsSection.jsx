// components/TestimonialsGridCarousel.jsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const TESTIMONIALS = [
  {
    quote:
      'We reduced our downtime by 37% in the first quarter after implementing this MRO system. The QR scanning feature alone has saved us countless hours in inventory checks.',
    author: 'Michael Rodriguez',
    position: 'Maintenance Manager',
    company: 'Precision Manufacturing Co.',
    avatar: 'M',
  },
  {
    quote:
      'As a hospital, having critical medical equipment parts available when needed is literally a matter of life and death. This system gives us complete visibility and control over our spare parts inventory.',
    author: 'Dr. Sarah Johnson',
    position: 'Director of Clinical Engineering',
    company: 'Metro Health Services',
    avatar: 'S',
  },
  {
    quote:
      'Managing maintenance across 15 different facilities used to be a nightmare. Now we have real-time visibility into inventory levels and can transfer parts between sites seamlessly.',
    author: 'James Wilson',
    position: 'Facilities Operations Director',
    company: 'National Property Group',
    avatar: 'J',
  },
  {
    quote:
      'Cycle counts that used to take a week now finish in two days. The audit trail and role controls also made our compliance review a breeze.',
    author: 'Priya Nair',
    position: 'Supply Chain Lead',
    company: 'Atlas Components',
    avatar: 'P',
  },
  {
    quote:
      'Stockouts in our utility teams dropped dramatically. Mobile checkouts in the field are a game changer.',
    author: 'Ethan Clark',
    position: 'Operations Supervisor',
    company: 'GridWorks Utility',
    avatar: 'E',
  },
  {
    quote:
      'The forecasting module helped us right-size safety stock across sites. We freed up working capital without risking availability.',
    author: 'Linda Martínez',
    position: 'Procurement Director',
    company: 'DeltaChem',
    avatar: 'L',
  },
  {
    quote:
      'We finally have one source of truth. Technicians love the app and adoption hit 95% in the first month.',
    author: 'Omar Khalid',
    position: 'Maintenance Excellence Lead',
    company: 'Eagle Foods',
    avatar: 'O',
  },
  {
    quote:
      'Great support and quick onboarding. Our team was transacting within days and we could track ROI within weeks.',
    author: 'Emily Chen',
    position: 'Head of Operations',
    company: 'Northport Logistics',
    avatar: 'E',
  },
];

const VISIBLE = 3; // 3 on desktop, 1 on mobile
const VISIBLE_MOBILE = 1; // 1 card on mobile
const GUTTER = 24; // px gap between cards
const TRANSITION_MS = 450;

export default function TestimonialsGridCarousel() {
  const items = TESTIMONIALS;
  const [isMobile, setIsMobile] = useState(false);
  
  // Check if screen is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const visibleCards = isMobile ? VISIBLE_MOBILE : VISIBLE;
  const hasCarousel = items.length > visibleCards;

  // Build head/tail clones for seamless loop
  const looped = useMemo(() => {
    if (!hasCarousel) return items;
    const head = items.slice(-visibleCards);
    const tail = items.slice(0, visibleCards);
    return [...head, ...items, ...tail];
  }, [items, hasCarousel, visibleCards]);

  // index in looped array; start at first real item
  const [index, setIndex] = useState(hasCarousel ? visibleCards : 0);
  const [animating, setAnimating] = useState(false);
  const [cardW, setCardW] = useState(0);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const transitionRef = useRef(null);

  // measure viewport to compute exact card width
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const ro = new ResizeObserver(() => {
      const w = viewport.clientWidth;
      if (isMobile) {
        // On mobile, use full viewport width to ensure only one card is visible
        const cardWidth = Math.floor(w);
        setCardW(cardWidth);
      } else {
        // Desktop: divide by visible cards
        const cardWidth = Math.floor(w / visibleCards);
        setCardW(cardWidth);
      }
    });
    ro.observe(viewport);
    return () => ro.disconnect();
  }, [visibleCards, isMobile]);

  // Handle seamless edges after transition
  useEffect(() => {
    if (!hasCarousel) return;
    const handleEnd = () => {
      setAnimating(false);
      // jump (no animation) if we hit clones
      if (index >= items.length + visibleCards) {
        setIndex((prev) => prev - items.length); // past tail -> jump back by 1 loop
      } else if (index < visibleCards) {
        setIndex((prev) => prev + items.length); // before head -> jump forward
      }
    };
    const node = trackRef.current;
    node?.addEventListener('transitionend', handleEnd);
    return () => node?.removeEventListener('transitionend', handleEnd);
  }, [index, items.length, hasCarousel, visibleCards]);

  // movement helpers
  const stepNext = () => {
    if (!hasCarousel || animating) return;
    setAnimating(true);
    setIndex((i) => i + 1); // move by one card
  };

  const stepPrev = () => {
    if (!hasCarousel || animating) return;
    setAnimating(true);
    setIndex((i) => i - 1);
  };

  // swipe
  const touchX = useRef(0);
  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) dx < 0 ? stepNext() : stepPrev();
  };

  // keyboard
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') stepNext();
    if (e.key === 'ArrowLeft') stepPrev();
  };

  // Compute transform (card width + gutter)
  const translateX = isMobile 
    ? -(index * cardW) // No gutter on mobile
    : -(index * (cardW + GUTTER)); // With gutter on desktop

  // If not enough items: simple static grid
  if (!hasCarousel) {
    return (
      <section className='-mt-4 pt-4 pb-20 bg-page relative overflow-hidden'>
        {/* Enhanced background elements */}
        <div className='absolute top-10 left-0 w-72 h-72 bg-primary-blue/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2'></div>
        <div className='absolute bottom-10 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2'></div>
        
        <div className='container mx-auto px-4 relative z-10'>
          <div className='text-center max-w-4xl mx-auto mb-20'>
            <div className='mb-6'>
              <span className='inline-flex items-center px-4 py-2 bg-success-light text-success-dark text-sm font-semibold rounded-full border border-success backdrop-blur-sm shadow-lg'>
                <svg className='w-4 h-4 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                  <path fillRule='evenodd' d='M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z' clipRule='evenodd' />
                </svg>
                Customer Success Stories
              </span>
            </div>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-8 leading-tight'>
              Trusted by Maintenance Teams Like Yours
            </h2>
            <p className='text-xl text-secondary-gray leading-relaxed'>
              Join hundreds of companies that have transformed their MRO
              inventory management and achieved remarkable results
            </p>
          </div>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16'>
            {items.map((t, i) => (
              <Card key={i} t={t} />
            ))}
          </div>
          
        {/* Enhanced Success Metrics Section */}
          <div className='bg-primary-blue rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12 text-white border border-primary-blue backdrop-blur-sm relative overflow-hidden'>
            {/* Decorative elements */}
            <div className='absolute -top-10 -right-10 w-32 h-32 bg-success/20 rounded-full blur-2xl'></div>
            <div className='absolute -bottom-8 -left-8 w-24 h-24 bg-success/20 rounded-full blur-xl'></div>
            
            <div className='text-center mb-8 sm:mb-12 relative z-10'>
              <h3 className='text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-white'>Customer Success Metrics</h3>
              <div className='w-24 h-1 bg-success mx-auto rounded-full shadow-lg'></div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10'>
              <div className='text-center group'>
                <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>98%</div>
                <p className='text-white/80 text-sm leading-relaxed font-medium'>
                  customer satisfaction rate
                </p>
              </div>
              <div className='text-center group'>
                <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>4.8</div>
                <p className='text-white/80 text-sm leading-relaxed font-medium'>
                  average rating from users
                </p>
              </div>
              <div className='text-center group'>
                <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>500+</div>
                <p className='text-white/80 text-sm leading-relaxed font-medium'>
                  companies trust our platform
                </p>
              </div>
              <div className='text-center group'>
                <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>6M+</div>
                <p className='text-white/80 text-sm leading-relaxed font-medium'>
                  inventory transactions processed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Carousel (3 visible, slide by 1)
  return (
    <section className='-mt-4 pt-4 pb-20 bg-page relative overflow-hidden'>
      {/* Enhanced background elements */}
      <div className='absolute top-10 left-0 w-72 h-72 bg-primary-blue/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2'></div>
      <div className='absolute bottom-10 right-0 w-96 h-96 bg-primary-blue/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2'></div>
      
      <div className='container mx-auto px-4 relative z-10'>
        <div className='text-center max-w-4xl mx-auto mb-20'>
          <div className='mb-6'>
            <span className='inline-flex items-center px-4 py-2 bg-success-light text-success-dark text-sm font-semibold rounded-full border border-success backdrop-blur-sm shadow-lg'>
              <svg className='w-4 h-4 mr-2' fill='currentColor' viewBox='0 0 20 20'>
                <path fillRule='evenodd' d='M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z' clipRule='evenodd' />
              </svg>
              Customer Success Stories
            </span>
          </div>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-8 leading-tight'>
            Trusted by Maintenance Teams Like Yours
          </h2>
          <p className='text-xl text-secondary-gray leading-relaxed'>
            Join hundreds of companies that have transformed their MRO
            inventory management and achieved remarkable results
          </p>
        </div>

        {/* Testimonial Carousel with External Navigation */}
        <div className='relative'>
          {/* Navigation Buttons - Outside the cards - Desktop */}
          <button
            type='button'
            onClick={stepPrev}
            className='hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 items-center justify-center w-14 h-14 rounded-full bg-white backdrop-blur-sm border border-light-gray shadow-lg hover:shadow-xl hover:bg-container-secondary transition-all duration-300 hover:scale-110 z-10'
            aria-label='Previous'
          >
            <svg
              className='w-6 h-6 text-secondary-gray'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              strokeWidth='2'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M15 19l-7-7 7-7'
              />
            </svg>
          </button>
          
          <button
            type='button'
            onClick={stepNext}
            className='hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 items-center justify-center w-14 h-14 rounded-full bg-white backdrop-blur-sm border border-light-gray shadow-lg hover:shadow-xl hover:bg-container-secondary transition-all duration-300 hover:scale-110 z-10'
            aria-label='Next'
          >
            <svg
              className='w-6 h-6 text-secondary-gray'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              strokeWidth='2'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M9 5l7 7-7 7'
              />
            </svg>
          </button>

          {/* Mobile Navigation Buttons - Outside the cards */}
          <button
            type='button'
            onClick={stepPrev}
            className='lg:hidden absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm border border-light-gray shadow-lg hover:shadow-xl hover:bg-white transition-all duration-300 z-20'
            aria-label='Previous'
          >
            <svg
              className='w-5 h-5 text-secondary-gray'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              strokeWidth='2'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M15 19l-7-7 7-7'
              />
            </svg>
          </button>
          
          <button
            type='button'
            onClick={stepNext}
            className='lg:hidden absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm border border-light-gray shadow-lg hover:shadow-xl hover:bg-white transition-all duration-300 z-20'
            aria-label='Next'
          >
            <svg
              className='w-5 h-5 text-secondary-gray'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              strokeWidth='2'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M9 5l7 7-7 7'
              />
            </svg>
          </button>

          {/* Enhanced viewport */}
          <div
            ref={viewportRef}
            className='overflow-hidden rounded-3xl shadow-lg mx-auto'
            style={{ 
              maxWidth: isMobile ? '85%' : '100%'
            }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onKeyDown={onKeyDown}
            tabIndex={0}
            aria-roledescription='carousel'
            aria-label='Customer testimonials'
          >
            {/* track */}
            <div
              ref={trackRef}
              className='flex items-stretch'
              style={{
                transform: `translateX(${translateX}px)`,
                transition: animating
                  ? `transform ${TRANSITION_MS}ms ease`
                  : 'none',
                columnGap: isMobile ? '0px' : `${GUTTER}px`,
                padding: 0,
              }}
            >
              {looped.map((t, i) => (
                <div
                  key={`${i}-${t.author}`}
                  className='shrink-0'
                  style={{ width: cardW ? `${cardW}px` : undefined }}
                >
                  <Card t={t} />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Enhanced Success Metrics Section */}
        {/* <div className='bg-primary-blue rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12 text-white border border-primary-blue backdrop-blur-sm relative overflow-hidden mt-16'>
          <div className='absolute -top-10 -right-10 w-32 h-32 bg-success/20 rounded-full blur-2xl'></div>
          <div className='absolute -bottom-8 -left-8 w-24 h-24 bg-success/20 rounded-full blur-xl'></div>
          
          <div className='text-center mb-8 sm:mb-12 relative z-10'>
            <h3 className='text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-white'>Customer Success Metrics</h3>
            <div className='w-24 h-1 bg-success mx-auto rounded-full shadow-lg'></div>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10'>
            <div className='text-center group'>
              <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>98%</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                customer satisfaction rate
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>4.8</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                average rating from users
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>500+</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                companies trust our platform
              </p>
            </div>
            <div className='text-center group'>
              <div className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-success group-hover:scale-110 transition-transform duration-300'>6M+</div>
              <p className='text-white/80 text-sm leading-relaxed font-medium'>
                inventory transactions processed
              </p>
            </div>
          </div>
        </div> */}
       
      </div>
    </section>
  );
}

function Card({ t }) {
  return (
    <div className='h-full bg-white backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-light-gray hover:border-primary-blue/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group'>
      {/* Enhanced Quote icon */}
      <div className='mb-6'>
        <div className='w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-primary-blue flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300'>
          <svg
            className='w-6 sm:w-7 h-6 sm:h-7 text-white'
            fill='currentColor'
            viewBox='0 0 24 24'
          >
            <path d='M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z' />
          </svg>
        </div>
      </div>

      {/* Enhanced Quote */}
      <blockquote className='text-charcoal mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg font-medium relative'>
        <div className='absolute -left-2 top-0 w-1 h-12 sm:h-16 bg-primary-blue rounded-full'></div>
        <div className='pl-4'>
          "{t.quote}"
        </div>
      </blockquote>

      {/* Enhanced Author Section */}
      <div className='flex items-center pt-4 sm:pt-6 border-t border-light-gray'>
        <div className='relative mr-3 sm:mr-4'>
          <div className='w-12 sm:w-14 h-12 sm:h-14 bg-primary-blue rounded-full flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg group-hover:scale-105 transition-transform duration-300'>
            {t.avatar}
          </div>
          {/* Status indicator */}
          <div className='absolute -top-1 -right-1 w-3 sm:w-4 h-3 sm:h-4 bg-success rounded-full border-2 border-white shadow-sm'></div>
        </div>
        <div className='flex-1 min-w-0'>
          <div className='font-bold text-charcoal text-base sm:text-lg mb-1 truncate'>{t.author}</div>
          <div className='text-sm text-secondary-gray mb-1 font-medium truncate'>{t.position}</div>
          <div className='text-xs sm:text-sm font-semibold text-primary-blue bg-info-light px-2 py-1 rounded-lg inline-block border border-primary-blue truncate max-w-full'>{t.company}</div>
        </div>
      </div>

      {/* Rating stars */}
      <div className='flex items-center justify-center mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-container-secondary'>
        <div className='flex space-x-1'>
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className='w-4 h-4 text-safety-yellow fill-current'
              viewBox='0 0 20 20'
            >
              <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
            </svg>
          ))}
        </div>
        <span className='ml-2 text-sm text-secondary-gray font-medium'>5.0</span>
      </div>
    </div>
  );
}
