import React, { useEffect, useState } from 'react';
import { ArrowRight, Package, MapPin, Clock3 } from 'lucide-react';

const slides = [
  {
    title: 'Ship smarter with real-time visibility',
    subtitle: 'DeliverHub gives you a modern shipping experience with instant tracking and flexible delivery windows.',
    highlight: 'Trusted by thousands of businesses and growing fast.',
    icon: <MapPin className="w-6 h-6 text-white" />,
  },
  {
    title: 'Book fast pickup & same-day processing',
    subtitle: 'Schedule a pickup in seconds and watch your parcel move through our optimized delivery network.',
    highlight: 'Same-day processing available on all standard shipments.',
    icon: <Package className="w-6 h-6 text-white" />,
  },
  {
    title: 'Stay in control with proactive alerts',
    subtitle: 'Get automated updates for every milestone, from dispatch to doorstep arrival.',
    highlight: 'Never miss a delivery window again.',
    icon: <Clock3 className="w-6 h-6 text-white" />,
  },
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const activeSlide = slides[activeIndex];

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-base-100 to-secondary/10 py-24">
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl"></div>
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-8">
            <p className="inline-flex items-center gap-3 rounded-full border border-brand-200 bg-white/90 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm">
              <span className="inline-flex h-3 w-3 rounded-full bg-brand-500 animate-pulse"></span>
              Next-gen parcel delivery designed for speed.
            </p>
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
              Modern delivery that keeps your business moving.
            </h1>
            <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              DeliverHub powers fast, transparent, and secure shipping with built-in tracking, flexible routes, and intelligent delivery insights.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row items-start sm:items-center">
              <a href="#services" className="btn btn-primary btn-lg btn-smooth">Start shipping</a>
              <a href="#reviews" className="text-base font-semibold text-slate-700 underline-offset-4 hover:text-brand-500">
                Read customer stories
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="rounded-3xl bg-white/90 p-6 shadow-lg shadow-slate-200/60 border border-base-200 animate-entrance">
                <p className="text-3xl font-bold text-brand-600">98%</p>
                <p className="mt-2 text-sm text-slate-500">On-time delivery rate</p>
              </div>
              <div className="rounded-3xl bg-white/90 p-6 shadow-lg shadow-slate-200/60 border border-base-200 animate-entrance" style={{ animationDelay: '150ms' }}>
                <p className="text-3xl font-bold text-secondary">24/7</p>
                <p className="mt-2 text-sm text-slate-500">Support available worldwide</p>
              </div>
              <div className="rounded-3xl bg-white/90 p-6 shadow-lg shadow-slate-200/60 border border-base-200 animate-entrance" style={{ animationDelay: '300ms' }}>
                <p className="text-3xl font-bold text-brand-700">100k+</p>
                <p className="mt-2 text-sm text-slate-500">Shipments tracked monthly</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[40px] border border-base-200 bg-white/95 p-8 shadow-glow backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Feature spotlight</p>
                  <h2 className="text-3xl font-bold text-slate-950">{activeSlide.title}</h2>
                </div>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-500 text-white shadow-lg shadow-brand-500/20">
                  {activeSlide.icon}
                </div>
              </div>
              <p className="mt-6 text-slate-600 leading-7">{activeSlide.subtitle}</p>
              <p className="mt-6 rounded-3xl border border-brand-100 bg-brand-50 px-6 py-4 text-sm text-brand-700 shadow-sm">
                {activeSlide.highlight}
              </p>
              <div className="mt-8 flex justify-between gap-3">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 w-full rounded-full ${index === activeIndex ? 'bg-brand-600' : 'bg-base-300'} transition-all`}
                    aria-label={`Slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="absolute -bottom-10 left-6 hidden md:block">
              <div className="w-44 h-44 rounded-full bg-brand-500/10 blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
