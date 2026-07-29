import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, ListChecks, CalendarClock, Users, ClipboardList } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const links = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/services', label: 'Manage Services', icon: ListChecks },
  { to: '/admin/slots', label: 'Manage Slots', icon: CalendarClock },
  { to: '/admin/bookings', label: 'Manage Bookings', icon: ClipboardList },
  { to: '/admin/users', label: 'Manage Users', icon: Users },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
    isActive
      ? 'bg-clay-600 text-white'
      : 'text-sage-700 dark:text-sage-200 hover:bg-sage-100 dark:hover:bg-sage-800'
  }`;

const AdminLayout = () => (
  <div className="min-h-screen flex flex-col bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100">
    <Navbar />
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
      <aside className="md:sticky md:top-24 self-start">
        <p className="text-xs font-semibold uppercase tracking-wide text-sage-500 dark:text-sage-400 mb-2 px-1">
          Admin Panel
        </p>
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

export default AdminLayout;
