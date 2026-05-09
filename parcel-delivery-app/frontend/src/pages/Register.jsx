import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await register(form);
      navigate('/account');
    } catch (err) {
      setError(err.message || 'Unable to register.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[40px] border border-white/10 bg-slate-900/95 p-12 shadow-2xl shadow-slate-950/40"
          >
            <span className="inline-flex rounded-full bg-brand-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-200">
              Create account
            </span>
            <h2 className="mt-8 text-4xl font-bold text-white">Get started with DeliverHub</h2>
            <p className="mt-4 max-w-xl text-slate-400 leading-7">
              Create your login and begin managing deliveries and tracking parcels instantly.
            </p>

            <div className="mt-10 space-y-6">
              <label className="block">
                <span className="text-sm font-medium text-slate-300">Full Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-300">Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-300">Password</span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </label>

              {error && <p className="text-sm text-rose-400">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center rounded-3xl bg-brand-500 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Creating account...' : 'Sign up'}
              </button>
            </div>

            <p className="mt-8 text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-brand-200 hover:text-brand-100">
                Log in.
              </Link>
            </p>
          </form>

          <div className="rounded-[40px] border border-white/10 bg-slate-900/95 p-12 shadow-2xl shadow-slate-950/40">
            <div className="space-y-6">
              <div className="rounded-3xl bg-brand-500/10 p-6 text-brand-200">
                <p className="font-semibold">Faster onboarding.</p>
                <p className="mt-3 text-slate-300">A single account gives you access to shipment tracking, saved addresses, and personalized delivery settings.</p>
              </div>
              <div className="rounded-3xl bg-slate-800/90 p-6 text-slate-300">
                <p className="font-semibold text-white">Designed for teams</p>
                <p className="mt-3 text-sm text-slate-400">Invite colleagues later and keep everyone aligned with consistent package status updates.</p>
              </div>
              <div className="rounded-3xl bg-slate-800/90 p-6 text-slate-300">
                <p className="font-semibold text-white">Secure credentials</p>
                <p className="mt-3 text-sm text-slate-400">Passwords are hashed securely and your session is stored safely in your browser.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
