import { useState } from 'react';
import Link from 'next/link';

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState('annual'); // 'annual' or 'monthly'

  const plans = {
    starter: {
      name: 'Starter',
      description:
        'Perfect for small teams getting started with MRO management',
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        'Up to 500 inventory items',
        'Basic reporting & analytics',
        'Mobile barcode scanning',
        'Email support',
        '2 user accounts included',
      ],
      ctaText: 'Start Free Trial',
      popular: false,
      color: 'blue',
    },
    professional: {
      name: 'Professional',
      description: 'Advanced features for growing operations',
      monthlyPrice: 99,
      annualPrice: 79,
      features: [
        'Up to 2,000 inventory items',
        'Advanced reporting & analytics',
        'QR code generation',
        'Priority support',
        '5 user accounts included',
        'Customizable dashboards',
        'API access',
      ],
      ctaText: 'Start Free Trial',
      popular: true,
      color: 'teal',
    },
    enterprise: {
      name: 'Enterprise',
      description: 'For large organizations with complex needs',
      monthlyPrice: 249,
      annualPrice: 199,
      features: [
        'Unlimited inventory items',
        'Custom reporting & analytics',
        'Dedicated account manager',
        '24/7 phone support',
        'Unlimited user accounts',
        'Advanced customization',
        'Single sign-on (SSO)',
        'On-premise deployment options',
      ],
      ctaText: 'Contact Sales',
      popular: false,
      color: 'gray',
    },
  };

  const toggleBillingCycle = () => {
    setBillingCycle(billingCycle === 'annual' ? 'monthly' : 'annual');
  };

  return (
    <section className='py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden'>
      {/* Decorative elements */}
      <div className='absolute top-10 left-0 w-72 h-72 bg-brand-teal/5 rounded-full -translate-x-1/2 -translate-y-1/2'></div>
      <div className='absolute bottom-10 right-0 w-96 h-96 bg-brand-blue/5 rounded-full translate-x-1/2 translate-y-1/2'></div>

      <div className='container mx-auto px-4 relative z-10'>
        {/* Section Header */}
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-6'>
            Choose the Plan That Fits Your Team
          </h2>
          <p className='text-lg text-gray-600 mb-8'>
            Simple, transparent pricing with no hidden fees. Start with a free
            14-day trial.
          </p>

          {/* Billing Toggle */}
          <div className='inline-flex items-center justify-center bg-gray-100 p-1 rounded-lg mb-12'>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                billingCycle === 'annual'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Annual Billing
            </button>
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Monthly Billing
            </button>
          </div>

          {billingCycle === 'annual' && (
            <div className='bg-green-50 border border-green-200 text-green-700 text-sm font-medium px-4 py-2 rounded-lg inline-flex items-center'>
              <svg
                className='w-4 h-4 mr-1'
                fill='currentColor'
                viewBox='0 0 20 20'
              >
                <path
                  fillRule='evenodd'
                  d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                  clipRule='evenodd'
                />
              </svg>
              Save 20% with annual billing
            </div>
          )}
        </div>

        {/* Pricing Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          {Object.entries(plans).map(([key, plan]) => {
            const price =
              billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const colorClass =
              plan.color === 'teal'
                ? 'border-brand-teal'
                : plan.color === 'blue'
                ? 'border-brand-blue'
                : 'border-gray-300';

            return (
              <div
                key={key}
                className={`relative flex flex-col h-full bg-white rounded-xl shadow-lg overflow-hidden border-t-4 transition-all duration-300 hover:shadow-xl ${colorClass} ${
                  plan.popular ? 'scale-105 ring-2 ring-brand-teal/20' : ''
                }`}
              >
                {plan.popular && (
                  <div className='absolute top-4 right-4 bg-gradient-to-r from-brand-teal to-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md'>
                    MOST POPULAR
                  </div>
                )}

                <div className='p-8 flex-1'>
                  {/* Plan Name & Description */}
                  <div className='mb-8'>
                    <h3 className='text-2xl font-bold text-gray-900 mb-2'>
                      {plan.name}
                    </h3>
                    <p className='text-gray-600'>{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className='mb-8'>
                    <div className='flex items-baseline justify-start'>
                      <span className='text-5xl font-bold text-gray-900'>
                        ${price}
                      </span>
                      <span className='text-gray-500 ml-2'>/month</span>
                    </div>
                    {billingCycle === 'annual' && (
                      <p className='text-sm text-gray-500 mt-1'>
                        billed annually (${plan.annualPrice * 12})
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className='mb-10 space-y-4'>
                    {plan.features.map((feature, index) => (
                      <li key={index} className='flex items-start'>
                        <svg
                          className='w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M5 13l4 4L19 7'
                          />
                        </svg>
                        <span className='text-gray-600'>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className='px-8 pb-8 mt-auto'>
                  <Link
                    href={
                      plan.name === 'Enterprise'
                        ? '/contact-sales'
                        : '/free-trial'
                    }
                    className={`block w-full text-center py-4 px-6 rounded-lg font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-brand-teal to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-md hover:shadow-lg'
                        : 'bg-brand-yellow hover:bg-yellow-400 text-gray-900 shadow-sm hover:shadow-md'
                    }`}
                  >
                    {plan.ctaText}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ/Note */}
        <div className='mt-16 text-center'>
          <div className='inline-flex items-center text-gray-600 bg-gray-50 rounded-lg px-4 py-3'>
            <svg
              className='w-5 h-5 mr-2 text-brand-teal'
              fill='currentColor'
              viewBox='0 0 20 20'
            >
              <path
                fillRule='evenodd'
                d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                clipRule='evenodd'
              />
            </svg>
            <p className='text-sm'>
              All plans include a 14-day free trial. No credit card required.
              Need a custom solution?{' '}
              <Link
                href='/contact'
                className='text-brand-teal hover:underline font-medium'
              >
                Contact our sales team
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
