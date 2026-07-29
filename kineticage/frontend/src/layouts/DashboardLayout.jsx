import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, CalendarPlus, History, UserCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const links = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/book', label: 'Book a Slot', icon: CalendarPlus },
  { to: '/dashboard/history', label: 'Booking History', icon: History },
  { to: '/dashboard/profile', label: 'Profile', icon: UserCircle },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
    isActive
      ? 'bg-sage-600 text-white'
      : 'text-sage-700 dark:text-sage-200 hover:bg-sage-100 dark:hover:bg-sage-800'
  }`;

const DashboardLayout = () => (
  <div className="min-h-screen flex flex-col bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100">
    <Navbar />
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8">
      <aside className="md:sticky md:top-24 self-start">
        <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              <Icon size={18} /> <span className="whitespace-nowrap">{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
    <Footer />
  </div>
);

export default DashboardLayout;
