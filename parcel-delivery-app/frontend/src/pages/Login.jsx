import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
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
      await login(form);
      navigate('/account');
    } catch (err) {
      setError(err.message || 'Unable to login.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[40px] border border-white/10 bg-slate-900/95 p-12 shadow-2xl shadow-slate-950/40">
            <span className="inline-flex rounded-full bg-brand-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-200">
              Welcome back
            </span>
            <h1 className="mt-8 text-4xl font-bold text-white">Login to your account</h1>
            <p className="mt-4 max-w-xl text-slate-400 leading-7">
              Access your shipment dashboard, track parcels, and manage deliveries in one place.
            </p>
            <div className="mt-10 space-y-8">
              <div className="rounded-3xl bg-slate-800/90 p-6 text-slate-300 shadow-inner shadow-slate-950/20">
                <p className="font-semibold text-white">Why login?</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  <li>• View your shipping history</li>
                  <li>• Save parcel details for faster checkout</li>
                  <li>• Receive personalized delivery notifications</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-brand-500/10 p-6 text-brand-200">
                <p className="font-semibold">Need access for your team?</p>
                <p className="mt-2 text-sm text-brand-100 opacity-80">If you do not have an account yet, create one now and start shipping instantly.</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[40px] border border-white/10 bg-slate-900/95 p-12 shadow-2xl shadow-slate-950/40"
          >
            <h2 className="text-3xl font-bold text-white">Sign in</h2>
            <p className="mt-3 text-slate-400">Enter your credentials to continue.</p>

            <div className="mt-10 space-y-6">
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
                {submitting ? 'Signing in...' : 'Login'}
              </button>
            </div>

            <p className="mt-8 text-sm text-slate-400">
              Don’t have an account?{' '}
              <Link to="/register" className="font-semibold text-brand-200 hover:text-brand-100">
                Create one.
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
