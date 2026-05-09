import React from 'react';
import { Check, X } from 'lucide-react';

const ValueComparisonSection = () => {
  const rows = [
    {
      label: 'Delivery Speed',
      our: 'Same-day pickup + next-flight priority',
      competitor: '2-4 business days',
    },
    {
      label: 'Tracking',
      our: 'Live route tracking with alerts',
      competitor: 'Basic status updates',
    },
    {
      label: 'Support',
      our: '24/7 chat, email and phone support',
      competitor: 'Limited business hours',
    },
    {
      label: 'Pricing',
      our: 'Transparent, volume-based savings',
      competitor: 'Hidden fees and surcharges',
    },
    {
      label: 'Security',
      our: 'Fully insured delivery network',
      competitor: 'No premium coverage',
    },
  ];

  return (
    <section id="value" className="py-24 bg-gradient-to-br from-white via-slate-50 to-brand-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-500">Why choose DeliverHub</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 dark:text-white">A smarter alternative to the typical courier.</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            We designed every feature around speed, clarity, and reliability so you can rely on delivery without guesswork.
          </p>
        </div>

        <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-glow dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_minmax(0,_1fr)_280px] bg-slate-100 px-6 py-6 text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            <span className="font-semibold uppercase tracking-[0.25em]">Feature</span>
            <span className="font-semibold uppercase tracking-[0.25em]">DeliverHub</span>
            <span className="font-semibold uppercase tracking-[0.25em]">Standard Carrier</span>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((row, index) => (
              <div key={row.label} className={`grid grid-cols-1 gap-4 px-6 py-6 lg:grid-cols-[280px_minmax(0,_1fr)_280px] ${index % 2 === 0 ? 'bg-white dark:bg-slate-950' : 'bg-slate-50 dark:bg-slate-900'}`}>
                <div className="font-semibold text-slate-900 dark:text-white">{row.label}</div>
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <Check className="h-5 w-5 text-brand-500" />
                  <span>{row.our}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-500">
                  <X className="h-5 w-5 text-slate-300" />
                  <span>{row.competitor}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueComparisonSection;
