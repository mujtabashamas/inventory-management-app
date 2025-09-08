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

const VISIBLE = 3; // always 3 in a row
const GUTTER = 24; // px gap between cards
const TRANSITION_MS = 450;

export default function TestimonialsGridCarousel() {
  const items = TESTIMONIALS;
  const hasCarousel = items.length > VISIBLE;

  // Build head/tail clones for seamless loop
  const looped = useMemo(() => {
    if (!hasCarousel) return items;
    const head = items.slice(-VISIBLE);
    const tail = items.slice(0, VISIBLE);
    return [...head, ...items, ...tail];
  }, [items, hasCarousel]);

  // index in looped array; start at first real item
  const [index, setIndex] = useState(hasCarousel ? VISIBLE : 0);
  const [animating, setAnimating] = useState(false);
  const [cardW, setCardW] = useState(0);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const transitionRef = useRef(null);

  // measure viewport to compute exact card width = viewportWidth / 3
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const ro = new ResizeObserver(() => {
      const w = viewport.clientWidth;
      setCardW(Math.floor(w / VISIBLE));
    });
    ro.observe(viewport);
    return () => ro.disconnect();
  }, []);

  // Handle seamless edges after transition
  useEffect(() => {
    if (!hasCarousel) return;
    const handleEnd = () => {
      setAnimating(false);
      // jump (no animation) if we hit clones
      if (index >= items.length + VISIBLE) {
        setIndex((prev) => prev - items.length); // past tail -> jump back by 1 loop
      } else if (index < VISIBLE) {
        setIndex((prev) => prev + items.length); // before head -> jump forward
      }
    };
    const node = trackRef.current;
    node?.addEventListener('transitionend', handleEnd);
    return () => node?.removeEventListener('transitionend', handleEnd);
  }, [index, items.length, hasCarousel]);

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
  const translateX = -(index * (cardW + GUTTER));

  // If not enough items: simple static 3-col grid
  if (!hasCarousel) {
    return (
      <section className='py-20 bg-white'>
        <div className='container mx-auto px-4'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-6'>
              Trusted by Maintenance Teams Like Yours
            </h2>
            <p className='text-lg text-gray-600'>
              Join hundreds of companies that have transformed their MRO
              inventory management
            </p>
          </div>
          <div className='grid grid-cols-3 gap-8'>
            {items.map((t, i) => (
              <Card key={i} t={t} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Carousel (3 visible, slide by 1)
  return (
    <section className='py-20 bg-white'>
      <div className='container mx-auto px-4'>
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-6'>
            Trusted by Maintenance Teams Like Yours
          </h2>
          <p className='text-lg text-gray-600'>
            Join hundreds of companies that have transformed their MRO inventory
            management
          </p>
        </div>

        {/* viewport */}
        <div
          ref={viewportRef}
          className='relative overflow-hidden rounded-2xl'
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
              columnGap: `${GUTTER}px`,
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

          {/* arrows */}
          <button
            type='button'
            onClick={stepPrev}
            className='hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 shadow hover:border-brand-teal'
            aria-label='Previous'
          >
            <svg
              className='w-5 h-5 text-gray-700'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M15 19l-7-7 7-7'
              />
            </svg>
          </button>
          <button
            type='button'
            onClick={stepNext}
            className='hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 shadow hover:border-brand-teal'
            aria-label='Next'
          >
            <svg
              className='w-5 h-5 text-gray-700'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M9 5l7 7-7 7'
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function Card({ t }) {
  return (
    <div className='h-full bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-brand-teal transition-all duration-300 hover:shadow-lg'>
      {/* Quote icon */}
      <div className='text-brand-teal mb-4'>
        <svg
          className='w-8 h-8 opacity-50'
          fill='currentColor'
          viewBox='0 0 24 24'
        >
          <path d='M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z' />
        </svg>
      </div>

      {/* Quote */}
      <blockquote className='text-gray-700 mb-6 leading-relaxed'>
        "{t.quote}"
      </blockquote>

      {/* Author */}
      <div className='flex items-center'>
        <div className='w-12 h-12 bg-brand-teal rounded-full flex items-center justify-center text-white font-bold text-lg mr-4'>
          {t.avatar}
        </div>
        <div>
          <div className='font-semibold text-gray-900'>{t.author}</div>
          <div className='text-sm text-gray-600'>{t.position}</div>
          <div className='text-sm text-brand-blue'>{t.company}</div>
        </div>
      </div>
    </div>
  );
}
