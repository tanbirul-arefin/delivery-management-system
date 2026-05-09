import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Account = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-100 py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[40px] bg-white p-12 shadow-2xl shadow-slate-200 dark:bg-slate-900 dark:shadow-none">
          <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-500">Your account</p>
              <h1 className="mt-4 text-4xl font-bold text-slate-950 dark:text-white">Welcome back, {user?.name}</h1>
              <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
                You are logged in and ready to manage shipments, view your profile, and track deliveries with ease.
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center rounded-3xl bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:bg-rose-400"
            >
              Logout
            </button>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-[30px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">Name</p>
              <p className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{user?.name}</p>
            </div>
            <div className="rounded-[30px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
              <p className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{user?.email}</p>
            </div>
            <div className="rounded-[30px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-sm text-slate-500 dark:text-slate-400">Session</p>
              <p className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">Active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
