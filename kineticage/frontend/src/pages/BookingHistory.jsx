import { useEffect, useState } from 'react';
import { format, parseISO } from 'date-fns';
import toast from 'react-hot-toast';
import { fetchMyBookings, cancelBooking, rescheduleBooking } from '../services/bookingService';
import { fetchSlots } from '../services/slotService';
import Spinner from '../components/Spinner';
import ConfirmModal from '../components/ConfirmModal';
import SlotPicker from '../components/SlotPicker';

const statusColor = {
  confirmed: 'bg-sage-100 text-sage-700 dark:bg-sage-700 dark:text-sage-100',
  cancelled: 'bg-clay-100 text-clay-700 dark:bg-clay-900/40 dark:text-clay-300',
  completed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  rescheduled: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [rescheduleDays, setRescheduleDays] = useState([]);
  const [newSlot, setNewSlot] = useState(null);
  const [rescheduling, setRescheduling] = useState(false);

  const load = () => {
    setLoading(true);
    fetchMyBookings()
      .then((data) => setBookings(data.all))
      .catch(() => toast.error('Could not load bookings'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openReschedule = async (booking) => {
    setRescheduleTarget(booking);
    setNewSlot(null);
    try {
      const data = await fetchSlots(booking.serviceId._id);
      setRescheduleDays(data.days);
    } catch {
      toast.error('Could not load slots for rescheduling');
    }
  };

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

  const handleReschedule = async () => {
    if (!newSlot) return;
    setRescheduling(true);
    try {
      await rescheduleBooking(rescheduleTarget._id, newSlot._id);
      toast.success('Booking rescheduled');
      setRescheduleTarget(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not reschedule booking');
    } finally {
      setRescheduling(false);
    }
  };

  if (loading) return <Spinner full size="lg" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Booking History</h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">All your bookings, past and upcoming.</p>

      {bookings.length === 0 ? (
        <p className="text-center text-sage-500 dark:text-sage-400 py-16">You haven&rsquo;t made any bookings yet.</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b._id} className="rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-sage-900 dark:text-cream">{b.serviceId?.serviceName}</p>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[b.bookingStatus]}`}>{b.bookingStatus}</span>
                </div>
                <p className="text-sm text-sage-600 dark:text-sage-300">
                  {b.slotId ? format(parseISO(b.slotId.date), 'EEE, MMM d') : ''} at {b.slotId?.time} &middot; ₹{b.amount}
                </p>
                <p className="text-xs text-sage-500 dark:text-sage-400 mt-1">
                  {b.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Prepaid'} &middot; Payment: {b.paymentStatus}
                </p>
              </div>
              {b.bookingStatus === 'confirmed' && (
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => openReschedule(b)} className="px-4 py-2 rounded-lg text-sm font-medium border border-sage-300 dark:border-sage-600 text-sage-700 dark:text-sage-200 hover:bg-sage-50 dark:hover:bg-sage-700">
                    Reschedule
                  </button>
                  <button onClick={() => setCancelTarget(b)} className="px-4 py-2 rounded-lg text-sm font-medium bg-clay-600 hover:bg-clay-700 text-white">
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!cancelTarget}
        title="Cancel booking?"
        message={`Are you sure you want to cancel your ${cancelTarget?.serviceId?.serviceName} booking? This cannot be undone.`}
        confirmLabel="Yes, cancel"
        danger
        loading={cancelling}
        onConfirm={handleCancel}
        onCancel={() => setCancelTarget(null)}
      />

      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-sage-900/40 backdrop-blur-sm px-4">
          <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-sage-800 p-6 shadow-xl">
            <h3 className="text-lg font-display font-semibold text-sage-900 dark:text-cream mb-4">
              Reschedule {rescheduleTarget.serviceId?.serviceName}
            </h3>
            <SlotPicker days={rescheduleDays} selectedSlotId={newSlot?._id} onSelect={setNewSlot} />
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setRescheduleTarget(null)} className="px-4 py-2 rounded-lg text-sm font-medium border border-sage-300 dark:border-sage-600 text-sage-700 dark:text-sage-200">
                Cancel
              </button>
              <button
                onClick={handleReschedule}
                disabled={!newSlot || rescheduling}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-sage-600 hover:bg-sage-700 text-white disabled:opacity-60"
              >
                {rescheduling ? 'Saving…' : 'Confirm New Slot'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
