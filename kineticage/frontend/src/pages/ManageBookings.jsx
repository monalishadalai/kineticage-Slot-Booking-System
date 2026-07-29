import { useEffect, useState } from 'react';
import { format, parseISO } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchAllBookings, cancelBooking } from '../services/bookingService';
import Spinner from '../components/Spinner';
import ConfirmModal from '../components/ConfirmModal';

const statusColor = {
  confirmed: 'bg-sage-100 text-sage-700 dark:bg-sage-700 dark:text-sage-100',
  cancelled: 'bg-clay-100 text-clay-700 dark:bg-clay-900/40 dark:text-clay-300',
  completed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  rescheduled: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const load = () => {
    setLoading(true);
    fetchAllBookings()
      .then((data) => setBookings(data.bookings))
      .catch(() => toast.error('Could not load bookings'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCancel = async () => {
    setCancelling(true);
    try {
      await cancelBooking(cancelTarget._id);
      toast.success('Booking cancelled');
      setCancelTarget(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not cancel booking');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <Spinner full size="lg" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Manage Bookings</h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">All bookings across every customer.</p>

      <div className="overflow-x-auto rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800">
        <table className="w-full text-sm">
          <thead className="bg-sage-50 dark:bg-sage-900 text-sage-500 dark:text-sage-400 text-left">
            <tr>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">Service</th>
              <th className="px-5 py-3 font-medium">Date / Time</th>
              <th className="px-5 py-3 font-medium">Payment</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sage-100 dark:divide-sage-700">
            {bookings.map((b) => (
              <tr key={b._id}>
                <td className="px-5 py-3">
                  <p className="font-medium text-sage-900 dark:text-cream">{b.userId?.name}</p>
                  <p className="text-xs text-sage-500 dark:text-sage-400">{b.userId?.email}</p>
                </td>
                <td className="px-5 py-3 text-sage-700 dark:text-sage-200">{b.serviceId?.serviceName}</td>
                <td className="px-5 py-3 text-sage-700 dark:text-sage-200">
                  {b.slotId ? format(parseISO(b.slotId.date), 'MMM d') : '-'} {b.slotId?.time}
                </td>
                <td className="px-5 py-3 text-sage-700 dark:text-sage-200 capitalize">
                  {b.paymentMethod} &middot; {b.paymentStatus}
                </td>
                <td className="px-5 py-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[b.bookingStatus]}`}>{b.bookingStatus}</span>
                </td>
                <td className="px-5 py-3 text-right">
                  {b.bookingStatus === 'confirmed' && (
                    <button onClick={() => setCancelTarget(b)} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-clay-600 hover:bg-clay-700 text-white">
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && <p className="text-center text-sage-500 dark:text-sage-400 py-10">No bookings yet.</p>}
      </div>

      <ConfirmModal
        open={!!cancelTarget}
        title="Cancel this booking?"
        message={`Cancel ${cancelTarget?.userId?.name}'s booking for ${cancelTarget?.serviceId?.serviceName}?`}
        confirmLabel="Yes, cancel"
        danger
        loading={cancelling}
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </div>
  );
};

export default ManageBookings;
