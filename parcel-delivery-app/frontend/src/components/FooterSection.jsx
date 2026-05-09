import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone } from 'lucide-react';

const FooterSection = () => {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 rounded-3xl bg-brand-500/10 px-4 py-3 text-brand-200">
              <span className="text-lg font-bold">DeliverHub</span>
            </div>
            <p className="max-w-md text-slate-400">
              Build faster shipping experiences with smarter route planning, live updates, and seamless delivery for every customer.
            </p>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-white/5">
                <Mail className="w-5 h-5" />
              </div>
              <span>support@deliverhub.com</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-white/5">
                <Phone className="w-5 h-5" />
              </div>
              <span>+1 (800) 123-4567</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-slate-500">Product</h3>
              <ul className="mt-6 space-y-3 text-slate-400">
                <li>Pricing</li>
                <li>Features</li>
                <li>Customer Stories</li>
                <li>API Access</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-slate-500">Company</h3>
              <ul className="mt-6 space-y-3 text-slate-400">
                <li>About</li>
                <li>Careers</li>
                <li>Docs</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm uppercase tracking-[0.3em] text-slate-500">Follow us</h3>
            <div className="flex items-center gap-4 text-slate-300">
              <a href="#" className="rounded-3xl border border-white/10 p-3 hover:border-brand-500 hover:text-brand-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="rounded-3xl border border-white/10 p-3 hover:border-brand-500 hover:text-brand-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="rounded-3xl border border-white/10 p-3 hover:border-brand-500 hover:text-brand-400 transition">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="rounded-3xl border border-white/10 p-3 hover:border-brand-500 hover:text-brand-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} DeliverHub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
