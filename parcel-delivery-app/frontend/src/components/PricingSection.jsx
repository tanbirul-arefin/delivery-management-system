import React from 'react';
import { Check } from 'lucide-react';

const PricingSection = () => {
  const plans = [
    {
      name: 'Standard',
      description: 'Perfect for occasional shipments',
      price: '$5.99',
      features: [
        'Delivery in 2-3 business days',
        'Up to 5kg weight',
        'Basic tracking',
        'Email support',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Express',
      description: 'For urgent deliveries',
      price: '$12.99',
      features: [
        'Delivery in 24 hours',
        'Up to 10kg weight',
        'Real-time GPS tracking',
        'Priority support',
        'Parcel insurance included',
      ],
      cta: 'Choose Express',
      popular: true,
    },
    {
      name: 'Business',
      description: 'For bulk shipments',
      price: 'Custom',
      features: [
        'Unlimited shipments',
        'Up to 25kg per parcel',
        'API integration',
        'Dedicated account manager',
        'Custom pricing',
        'Priority handling',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section className="py-20 bg-base-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-base-content">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-xl text-base-content/60 max-w-2xl mx-auto">
            Choose the plan that works best for you. No hidden fees, ever.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl overflow-hidden transition-all ${
                plan.popular
                  ? 'ring-2 ring-primary shadow-xl scale-105'
                  : 'bg-base-200'
              }`}
            >
              {/* Card Header */}
              <div className={`p-8 ${plan.popular ? 'bg-primary text-white' : 'bg-base-300'}`}>
                {plan.popular && (
                  <div className="inline-block bg-white/20 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : ''}`}>
                  {plan.name}
                </h3>
                <p className={plan.popular ? 'text-white/80' : 'text-base-content/60'}>
                  {plan.description}
                </p>
              </div>

              {/* Card Content */}
              <div className="p-8 space-y-8">
                <div>
                  <span className="text-5xl font-bold text-base-content">{plan.price}</span>
                  {plan.price !== 'Custom' && (
                    <span className="text-base-content/60">/shipment</span>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-base-content">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? 'btn btn-primary'
                      : 'btn btn-outline'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
