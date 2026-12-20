import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ROLE_DASHBOARD_MAP } from '../../utils/constants';
import Button from '../common/Button';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Explore Projects', to: '/projects' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-navy-900 flex items-center justify-center text-teal-400 font-bold text-lg">
            HB
          </div>
          <span className="font-bold text-navy-900 tracking-tight text-lg">Hunar Bridge</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-teal-600' : 'text-slate-600 hover:text-navy-900'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to={ROLE_DASHBOARD_MAP[user?.role] || '/student'}>
                <Button variant="teal" size="sm">Dashboard</Button>
              </Link>
              <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
            </>
          ) : (
            <>
              <Link to="/login"><Button variant="ghost" size="sm">Log in</Button></Link>
              <Link to="/register"><Button variant="primary" size="sm">Get Started</Button></Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2 text-navy-900" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="block py-1.5 text-sm font-medium text-slate-700">
              {item.label}
            </Link>
          ))}
          <div className="pt-2 flex gap-2">
            <Link to="/login" className="flex-1"><Button variant="outline" size="sm" className="w-full">Log in</Button></Link>
            <Link to="/register" className="flex-1"><Button variant="teal" size="sm" className="w-full">Register</Button></Link>
          </div>
        </div>
      )}
    </header>
  );
}
