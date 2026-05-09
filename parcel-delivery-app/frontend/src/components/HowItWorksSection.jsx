import React from 'react';
import { CheckCircle } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      number: '1',
      title: 'Create Account',
      description: 'Sign up in seconds with your email and address. Setup takes less than 2 minutes.',
      icon: '📝',
    },
    {
      number: '2',
      title: 'Enter Details',
      description: 'Provide parcel details, weight, destination, and choose your preferred delivery time.',
      icon: '📦',
    },
    {
      number: '3',
      title: 'Schedule Pickup',
      description: 'Choose a convenient time for our driver to pick up your parcel from your location.',
      icon: '🚗',
    },
    {
      number: '4',
      title: 'Track & Receive',
      description: 'Track your parcel in real-time and receive notifications at every milestone.',
      icon: '📍',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-base-200 to-base-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-base-content">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-xl text-base-content/60 max-w-2xl mx-auto">
            Simple, straightforward steps to ship your parcel with ease.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[180%] h-1 bg-gradient-to-r from-primary/50 to-transparent"></div>
              )}

              {/* Step Card */}
              <div className="bg-base-100 p-8 rounded-xl shadow-sm text-center">
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-base-content mb-2">{step.title}</h3>
                <p className="text-base-content/60 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
