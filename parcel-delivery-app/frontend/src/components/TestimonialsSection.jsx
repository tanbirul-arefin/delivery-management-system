import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Maya Thompson',
    role: 'Operations Lead',
    company: 'Nova Retail',
    quote: 'DeliverHub transformed our shipping workflow. The tracking updates and pickup speed save us hours every week.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Carlos Rivera',
    role: 'E-commerce Founder',
    company: 'Luxe Cart',
    quote: 'The modern interface and responsive support made it easy to onboard our team quickly.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Priya Shah',
    role: 'Logistics Manager',
    company: 'Transit Works',
    quote: 'Our deliveries are more reliable now. Customers love the proactive alerts and transparent pricing.',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-4.0.3&auto=format&fit=crop&w=160&q=80',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="reviews" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-brand-500/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-brand-200">
              <span>Customer stories</span>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-white">Trusted by teams who need every package to arrive on time.</h2>
              <p className="max-w-xl text-lg text-slate-300">
                Authentic feedback from businesses that rely on our delivery platform every day. Our customers love the visibility, reliability, and speed.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[32px] border border-white/10 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/40 animate-fade-up">
                <h3 className="text-xl font-semibold text-white">DeliverHub in action</h3>
                <p className="mt-4 text-slate-400 leading-7">
                  One platform for tracking, scheduling, and customer updates that keeps teams aligned and customers happy.
                </p>
              </div>
              <div className="rounded-[32px] border border-white/10 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/40 animate-fade-up" style={{ animationDelay: '150ms' }}>
                <h3 className="text-xl font-semibold text-white">Built for modern logistics</h3>
                <p className="mt-4 text-slate-400 leading-7">
                  Fast onboarding, better insights, and a cleaner delivery experience than legacy courier solutions.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40 transition duration-500 hover:-translate-y-3 hover:border-brand-500/30 hover:bg-slate-800/95 animate-fade-up"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-brand-500"
                  />
                  <div>
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="text-sm text-slate-400">{item.role}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.3em] text-brand-300">{item.company}</p>
                  </div>
                </div>
                <div className="mt-6 text-slate-300 leading-8">“{item.quote}”</div>
                <div className="mt-6 flex gap-1 text-brand-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-5 w-5" />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
