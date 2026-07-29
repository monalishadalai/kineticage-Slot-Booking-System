import { useEffect, useState } from 'react';
import { Users, CalendarCheck, CalendarDays, IndianRupee, Wallet } from 'lucide-react';
import { fetchDashboardStats } from '../services/adminService';
import Spinner from '../components/Spinner';

const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-5">
    <div className={`w-10 h-10 rounded-xl grid place-items-center mb-3 ${accent}`}>
      <Icon size={18} className="text-white" />
    </div>
    <p className="text-2xl font-display font-semibold text-sage-900 dark:text-cream">{value}</p>
    <p className="text-sm text-sage-500 dark:text-sage-400">{label}</p>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats()
      .then((data) => setStats(data.stats))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full size="lg" />;
  if (!stats) return <p className="text-sage-500">Could not load dashboard stats.</p>;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Admin Overview</h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">A snapshot of KineticAge activity.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard icon={Users} label="Total Users" value={stats.totalUsers} accent="bg-sage-600" />
        <StatCard icon={CalendarCheck} label="Total Bookings" value={stats.totalBookings} accent="bg-clay-600" />
        <StatCard icon={CalendarDays} label="Today's Bookings" value={stats.todaysBookings} accent="bg-blue-600" />
        <StatCard icon={IndianRupee} label="Revenue (Paid)" value={`₹${stats.revenue}`} accent="bg-emerald-600" />
        <StatCard icon={Wallet} label="Pending COD" value={`₹${stats.pendingCOD}`} accent="bg-amber-600" />
        <StatCard icon={CalendarCheck} label="Active Services" value={stats.totalServices} accent="bg-purple-600" />
      </div>

      <div className="rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-6">
        <h2 className="font-display text-lg font-semibold text-sage-900 dark:text-cream mb-4">Booking Status Breakdown</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(stats.statusBreakdown || {}).map(([status, count]) => (
            <div key={status} className="text-center p-3 rounded-xl bg-sage-50 dark:bg-sage-900">
              <p className="text-xl font-semibold text-sage-900 dark:text-cream">{count}</p>
              <p className="text-xs text-sage-500 dark:text-sage-400 capitalize">{status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
