import React from 'react';
import { Mail } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-base-content mb-6">
          Ready to Ship Your Parcel?
        </h2>
        <p className="text-xl text-base-content/60 mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied customers. Start shipping today and get 10% off your first delivery!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn btn-primary btn-lg gap-2">
            Send Your First Parcel
          </button>
          <button className="btn btn-outline btn-lg">
            Learn More
          </button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 p-8 bg-base-100 rounded-xl max-w-md mx-auto">
          <h3 className="text-xl font-bold text-base-content mb-4">Stay Updated</h3>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered flex-1"
            />
            <button className="btn btn-primary gap-2">
              <Mail size={18} />
            </button>
          </div>
          <p className="text-sm text-base-content/60 mt-3">
            Get updates on delivery status and special offers.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
