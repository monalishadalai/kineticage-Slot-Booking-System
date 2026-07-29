import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CreditCard, Wallet, Clock, IndianRupee } from 'lucide-react';
import { fetchServices } from '../services/serviceService';
import { fetchSlots } from '../services/slotService';
import { createBooking } from '../services/bookingService';
import SlotPicker from '../components/SlotPicker';
import Spinner from '../components/Spinner';
import ConfirmModal from '../components/ConfirmModal';

const BookSlot = () => {
  const { serviceId: urlServiceId } = useParams();
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [days, setDays] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('prepaid');
  const [loadingServices, setLoadingServices] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    fetchServices()
      .then((data) => {
        setServices(data.services);
        if (urlServiceId) {
          const match = data.services.find((s) => s._id === urlServiceId);
          if (match) setSelectedService(match);
        }
      })
      .catch(() => toast.error('Could not load services'))
      .finally(() => setLoadingServices(false));
  }, [urlServiceId]);

  useEffect(() => {
    if (!selectedService) return;
    setLoadingSlots(true);
    setSelectedSlot(null);
    fetchSlots(selectedService._id)
      .then((data) => setDays(data.days))
      .catch(() => toast.error('Could not load slots'))
      .finally(() => setLoadingSlots(false));
  }, [selectedService]);

  const handleConfirmBooking = async () => {
    setSubmitting(true);
    try {
      await createBooking({
        serviceId: selectedService._id,
        slotId: selectedSlot._id,
        paymentMethod,
      });
      toast.success('Booking confirmed!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed. Please try again.');
      // Refresh slots in case of a conflict (slot taken by someone else)
      if (selectedService) {
        fetchSlots(selectedService._id).then((data) => setDays(data.days));
        setSelectedSlot(null);
      }
    } finally {
      setSubmitting(false);
      setConfirmOpen(false);
    }
  };

  if (loadingServices) return <Spinner full size="lg" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Book a Slot</h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">Slots are shown for the next 3 days only.</p>

      {/* Step 1: Service selection */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-sage-500 dark:text-sage-400 mb-3">1. Choose a service</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((s) => (
            <button
              key={s._id}
              onClick={() => setSelectedService(s)}
              className={`text-left p-4 rounded-xl border transition-colors ${
                selectedService?._id === s._id
                  ? 'border-sage-600 bg-sage-50 dark:bg-sage-800 ring-1 ring-sage-600'
                  : 'border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 hover:border-sage-400'
              }`}
            >
              <p className="font-medium text-sage-900 dark:text-cream">{s.serviceName}</p>
              <div className="flex items-center gap-3 text-xs text-sage-500 dark:text-sage-400 mt-1.5">
                <span className="flex items-center gap-1"><Clock size={12} /> {s.duration} min</span>
                <span className="flex items-center gap-1"><IndianRupee size={12} /> {s.price}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Slot selection */}
      {selectedService && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-sage-500 dark:text-sage-400 mb-3">2. Choose a time slot</h2>
          {loadingSlots ? <Spinner full /> : <SlotPicker days={days} selectedSlotId={selectedSlot?._id} onSelect={setSelectedSlot} />}
        </div>
      )}

      {/* Step 3: Payment */}
      {selectedService && selectedSlot && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-sage-500 dark:text-sage-400 mb-3">3. Payment method</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              onClick={() => setPaymentMethod('prepaid')}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${paymentMethod === 'prepaid' ? 'border-sage-600 bg-sage-50 dark:bg-sage-800 ring-1 ring-sage-600' : 'border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800'}`}
            >
              <CreditCard size={20} className="text-sage-600 dark:text-sage-300" />
              <div className="text-left">
                <p className="font-medium text-sage-900 dark:text-cream">Prepaid</p>
                <p className="text-xs text-sage-500 dark:text-sage-400">Simulated instant payment</p>
              </div>
            </button>
            <button
              onClick={() => setPaymentMethod('cod')}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${paymentMethod === 'cod' ? 'border-sage-600 bg-sage-50 dark:bg-sage-800 ring-1 ring-sage-600' : 'border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800'}`}
            >
              <Wallet size={20} className="text-sage-600 dark:text-sage-300" />
              <div className="text-left">
                <p className="font-medium text-sage-900 dark:text-cream">Cash on Delivery</p>
                <p className="text-xs text-sage-500 dark:text-sage-400">Pay at the time of service</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Summary + confirm */}
      {selectedService && selectedSlot && (
        <div className="rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-sage-900 dark:text-cream">{selectedService.serviceName}</p>
            <p className="text-sm text-sage-600 dark:text-sage-300">
              {selectedSlot.date} at {selectedSlot.time} &middot; ₹{selectedService.price} &middot; {paymentMethod === 'cod' ? 'COD' : 'Prepaid'}
            </p>
          </div>
          <button
            onClick={() => setConfirmOpen(true)}
            className="px-6 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-medium"
          >
            Confirm Booking
          </button>
        </div>
      )}

      <ConfirmModal
        open={confirmOpen}
        title="Confirm your booking"
        message={`Book ${selectedService?.serviceName} on ${selectedSlot?.date} at ${selectedSlot?.time} using ${paymentMethod === 'cod' ? 'Cash on Delivery' : 'Prepaid'}?`}
        confirmLabel="Yes, book it"
        loading={submitting}
        onConfirm={handleConfirmBooking}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default BookSlot;
