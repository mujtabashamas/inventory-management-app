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
    <section className='py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden'>
      {/* Enhanced Decorative elements */}
      <div className='absolute top-10 left-0 w-72 h-72 bg-gradient-to-br from-blue-100/20 to-slate-100/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2'></div>
      <div className='absolute bottom-10 right-0 w-96 h-96 bg-gradient-to-br from-slate-100/30 to-blue-100/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2'></div>
      <div className='absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-blue-50/30 to-slate-50/30 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2'></div>

      <div className='container mx-auto px-4 relative z-10'>
        {/* Section Header */}
        <div className='text-center max-w-3xl mx-auto mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6'>
            Choose the Plan That Fits Your Team
          </h2>
          <p className='text-lg text-slate-600 mb-8 leading-relaxed'>
            Simple, transparent pricing with no hidden fees. Start with a free
            14-day trial.
          </p>

          {/* Enhanced Billing Toggle */}
          <div className='inline-flex items-center justify-center bg-white/60 backdrop-blur-sm border border-slate-200/50 p-1.5 rounded-xl mb-12 shadow-sm'>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-slate-700 to-slate-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
              }`}
            >
              Annual Billing
            </button>
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-slate-700 to-slate-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
              }`}
            >
              Monthly Billing
            </button>
          </div>

          {billingCycle === 'annual' && (
            <div className='bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200/60 text-emerald-700 text-sm font-medium px-5 py-3 rounded-xl inline-flex items-center shadow-sm backdrop-blur-sm'>
              <svg
                className='w-4 h-4 mr-2'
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

        {/* Enhanced Pricing Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch'>
          {Object.entries(plans).map(([key, plan]) => {
            const price =
              billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const colorClass =
              plan.color === 'teal'
                ? 'border-t-slate-600'
                : plan.color === 'blue'
                ? 'border-t-blue-600'
                : 'border-t-slate-500';

            return (
              <div
                key={key}
                className={`relative flex flex-col h-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden border-t-4 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 ${colorClass} ${
                  plan.popular ? 'scale-105 ring-2 ring-slate-300/30 shadow-xl' : ''
                }`}
              >
                {plan.popular && (
                  <div className='absolute top-5 right-5 bg-gradient-to-r from-slate-700 to-slate-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg'>
                    MOST POPULAR
                  </div>
                )}

                <div className='p-8 flex-1'>
                  {/* Plan Name & Description */}
                  <div className='mb-8'>
                    <h3 className='text-2xl font-bold text-slate-800 mb-3'>
                      {plan.name}
                    </h3>
                    <p className='text-slate-600 leading-relaxed'>{plan.description}</p>
                  </div>

                  {/* Enhanced Price */}
                  <div className='mb-8'>
                    <div className='flex items-baseline justify-start'>
                      <span className='text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent'>
                        ${price}
                      </span>
                      <span className='text-slate-500 ml-2 text-lg'>/month</span>
                    </div>
                    {billingCycle === 'annual' && (
                      <p className='text-sm text-slate-500 mt-2 bg-slate-50 px-3 py-1 rounded-lg inline-block'>
                        billed annually (${plan.annualPrice * 12})
                      </p>
                    )}
                  </div>

                  {/* Enhanced Features List */}
                  <ul className='mb-10 space-y-4'>
                    {plan.features.map((feature, index) => (
                      <li key={index} className='flex items-start'>
                        <div className='w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0'>
                          <svg
                            className='w-3 h-3 text-white'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                            strokeWidth={3}
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              d='M5 13l4 4L19 7'
                            />
                          </svg>
                        </div>
                        <span className='text-slate-600 leading-relaxed'>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Enhanced CTA Button */}
                <div className='px-8 pb-8 mt-auto'>
                  <Link
                    href={
                      plan.name === 'Enterprise'
                        ? '/contact-sales'
                        : '/free-trial'
                    }
                    className={`block w-full text-center py-4 px-6 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg ${
                      plan.popular
                        ? 'bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-800 hover:to-slate-700 text-white transform hover:scale-105'
                        : 'bg-gradient-to-r bg-brand-yellow hover:bg-brand-yellow text-grey-600 transform hover:scale-105'
                    }`}
                  >
                    {plan.ctaText}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced FAQ/Note */}
        <div className='mt-16 text-center'>
          <div className='inline-flex items-center text-slate-700 bg-gradient-to-r from-slate-50/80 to-blue-50/80 backdrop-blur-sm border border-slate-200/50 rounded-xl px-6 py-4 shadow-sm'>
            <div className='w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-slate-600 flex items-center justify-center mr-3'>
              <svg
                className='w-3 h-3 text-white'
                fill='currentColor'
                viewBox='0 0 20 20'
              >
                <path
                  fillRule='evenodd'
                  d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z'
                  clipRule='evenodd'
                />
              </svg>
            </div>
            <p className='text-sm leading-relaxed'>
              All plans include a 14-day free trial. No credit card required.
              Need a custom solution?{' '}
              <Link
                href='/contact'
                className='text-blue-600 hover:text-blue-700 hover:underline font-medium transition-colors duration-200'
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
