import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { CalendarClock, CalendarPlus, History } from 'lucide-react';
import { fetchMyBookings } from '../services/bookingService';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/Spinner';

const statusColor = {
  confirmed: 'bg-sage-100 text-sage-700 dark:bg-sage-700 dark:text-sage-100',
  cancelled: 'bg-clay-100 text-clay-700 dark:bg-clay-900/40 dark:text-clay-300',
  completed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  rescheduled: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBookings()
      .then((data) => setUpcoming(data.upcoming))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">
        Welcome, {user?.name?.split(' ')[0]} 👋
      </h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">Here&rsquo;s what&rsquo;s coming up for you.</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <Link to="/dashboard/book" className="flex items-center gap-4 rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-5 hover:shadow-md transition-shadow">
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-sage-600 text-white"><CalendarPlus size={20} /></span>
          <div>
            <p className="font-semibold text-sage-900 dark:text-cream">Book a new slot</p>
            <p className="text-sm text-sage-500 dark:text-sage-400">Choose a service and time</p>
          </div>
        </Link>
        <Link to="/dashboard/history" className="flex items-center gap-4 rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-5 hover:shadow-md transition-shadow">
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-clay-600 text-white"><History size={20} /></span>
          <div>
            <p className="font-semibold text-sage-900 dark:text-cream">Booking history</p>
            <p className="text-sm text-sage-500 dark:text-sage-400">View past & cancelled bookings</p>
          </div>
        </Link>
      </div>

      <h2 className="font-display text-xl font-semibold text-sage-900 dark:text-cream mb-4 flex items-center gap-2">
        <CalendarClock size={20} /> Upcoming Bookings
      </h2>

      {loading ? (
        <Spinner full />
      ) : upcoming.length === 0 ? (
        <div className="text-center py-14 rounded-2xl border border-dashed border-sage-300 dark:border-sage-700">
          <p className="text-sage-500 dark:text-sage-400 mb-4">You have no upcoming bookings yet.</p>
          <Link to="/dashboard/book" className="inline-block px-5 py-2.5 rounded-lg bg-sage-600 hover:bg-sage-700 text-white font-medium">
            Book your first session
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {upcoming.map((b) => (
            <div key={b._id} className="rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-5">
              <div className="flex items-start justify-between mb-2">
                <p className="font-semibold text-sage-900 dark:text-cream">{b.serviceId?.serviceName}</p>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[b.bookingStatus]}`}>{b.bookingStatus}</span>
              </div>
              <p className="text-sm text-sage-600 dark:text-sage-300">
                {b.slotId ? format(parseISO(b.slotId.date), 'EEE, MMM d') : ''} at {b.slotId?.time}
              </p>
              <p className="text-sm text-sage-500 dark:text-sage-400 mt-1">
                {b.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Prepaid'} &middot; ₹{b.amount}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
