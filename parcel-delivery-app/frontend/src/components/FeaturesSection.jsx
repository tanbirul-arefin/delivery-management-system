import React from 'react';
import { MapPin, Rocket, ShieldCheck, TrendingUp } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Rapid Pickup',
      description: 'Same-day parcel pickup available across urban and regional locations.',
    },
    {
      icon: <MapPin className="w-8 h-8 text-white" />,
      title: 'Live Tracking',
      description: 'Transparent shipment tracking from pickup to doorstep, updated instantly.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Secure Handling',
      description: 'Premium insurance and safe packaging protect every parcel in transit.',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Smart Savings',
      description: 'Optimized routes and dynamic pricing deliver best-value shipments.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-500">Our services</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 dark:text-white">Key highlights that set us apart.</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Every component is built to make parcel delivery faster, safer, and easier for your business.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-[32px] border border-slate-200/80 bg-white p-8 shadow-glow transition-transform duration-500 hover:-translate-y-2 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-500 text-white shadow-lg shadow-brand-500/20">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white mb-3">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-7">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
