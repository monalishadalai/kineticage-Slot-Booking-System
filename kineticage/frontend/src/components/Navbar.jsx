import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun, Activity, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useDarkMode } from '../hooks/useDarkMode';

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
    isActive
      ? 'text-sage-700 dark:text-sage-200 bg-sage-100 dark:bg-sage-800'
      : 'text-sage-600 dark:text-sage-300 hover:bg-sage-50 dark:hover:bg-sage-800/60'
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const [isDark, toggleDark] = useDarkMode();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/90 dark:bg-sage-900/90 backdrop-blur border-b border-sage-200/70 dark:border-sage-700/70">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-xl text-sage-800 dark:text-cream">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-sage-600 text-white">
            <Activity size={18} />
          </span>
          KineticAge
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/services" className={navLinkClass}>Services</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-sage-600 hover:bg-sage-100 dark:text-sage-300 dark:hover:bg-sage-800"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <>
              <Link
                to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg text-sage-700 hover:bg-sage-100 dark:text-sage-200 dark:hover:bg-sage-800"
              >
                <LayoutDashboard size={16} /> Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-clay-600 text-white hover:bg-clay-700"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm font-medium rounded-lg text-sage-700 hover:bg-sage-100 dark:text-sage-200 dark:hover:bg-sage-800">
                Log in
              </Link>
              <Link to="/register" className="px-4 py-2 text-sm font-medium rounded-lg bg-sage-600 text-white hover:bg-sage-700">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2 text-sage-700 dark:text-sage-200" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-sage-200 dark:border-sage-700 bg-cream dark:bg-sage-900 px-4 py-3 space-y-1">
          <NavLink to="/" end className={navLinkClass} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/services" className={navLinkClass} onClick={() => setOpen(false)}>Services</NavLink>
          <NavLink to="/about" className={navLinkClass} onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={() => setOpen(false)}>Contact</NavLink>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={toggleDark}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg text-sage-700 dark:text-sage-200"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />} Toggle theme
            </button>
            {user ? (
              <>
                <Link to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} onClick={() => setOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg text-sage-700 dark:text-sage-200">
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-clay-600 text-white">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 text-sm font-medium rounded-lg text-sage-700 dark:text-sage-200 flex items-center gap-2">
                  <User size={16} /> Log in
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="px-3 py-2 text-sm font-medium rounded-lg bg-sage-600 text-white text-center">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
