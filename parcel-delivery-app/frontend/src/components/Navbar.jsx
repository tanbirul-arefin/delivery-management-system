import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Moon, Sun } from 'lucide-react';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Value', href: '#value' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-base-200/80 bg-base-100/90 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-3xl bg-gradient-to-br from-brand-500 to-secondary shadow-glow flex items-center justify-center text-white">
              <span className="font-bold">D</span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-base-content/50">DeliverHub</p>
              <p className="text-lg font-semibold text-base-content">Modern Parcel Logistics</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-base-content hover:text-brand-500 transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="rounded-full border border-base-300 p-3 text-base-content transition hover:border-brand-500 hover:text-brand-500"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {user ? (
              <>
                <Link to="/create-parcel" className="hidden md:inline-flex btn btn-primary btn-sm btn-smooth">
                  Create Parcel
                </Link>
                <Link to="/account" className="hidden md:inline-flex btn btn-outline btn-sm btn-smooth">
                  Account
                </Link>
                <button onClick={logout} className="hidden md:inline-flex btn btn-outline btn-sm btn-smooth">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden md:inline-flex btn btn-outline btn-sm btn-smooth">
                  Login
                </Link>
                <Link to="/register" className="hidden md:inline-flex btn btn-primary btn-sm btn-smooth">
                  Register
                </Link>
              </>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg border border-base-300 text-base-content"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-6 border-t border-base-200">
            <div className="flex flex-col gap-3 px-4 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block rounded-2xl px-4 py-3 text-base-content hover:bg-base-200 transition"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              {user ? (
                <>
                  <Link to="/create-parcel" className="btn btn-primary w-full" onClick={() => setIsOpen(false)}>
                    Create Parcel
                  </Link>
                  <Link to="/account" className="btn btn-outline w-full" onClick={() => setIsOpen(false)}>
                    Account
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="btn btn-primary w-full"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline w-full" onClick={() => setIsOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-primary w-full" onClick={() => setIsOpen(false)}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
