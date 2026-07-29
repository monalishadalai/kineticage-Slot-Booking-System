import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';
import { fetchServices } from '../services/serviceService';
import { fetchAllSlots, createSlot, deleteSlot } from '../services/slotService';
import Spinner from '../components/Spinner';
import ConfirmModal from '../components/ConfirmModal';

const ManageSlots = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ date: '', time: '' });
  const [creating, setCreating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchServices({ all: true }).then((data) => {
      setServices(data.services);
      if (data.services.length) setSelectedService(data.services[0]._id);
    });
  }, []);

  const load = (serviceId) => {
    if (!serviceId) return;
    setLoading(true);
    fetchAllSlots({ serviceId })
      .then((data) => setSlots(data.slots))
      .catch(() => toast.error('Could not load slots'))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(selectedService), [selectedService]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.date || !form.time) return;
    setCreating(true);
    try {
      await createSlot({ serviceId: selectedService, date: form.date, time: form.time });
      toast.success('Slot added');
      setForm({ date: '', time: '' });
      load(selectedService);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create slot');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteSlot(deleteTarget._id);
      toast.success('Slot deleted');
      setDeleteTarget(null);
      load(selectedService);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete slot');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Manage Slots</h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">
        The next 3 days of slots are auto-generated for every service. Add extra slots here if needed.
      </p>

      <div className="mb-6 max-w-xs">
        <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Service</label>
        <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-white dark:bg-sage-800 text-sage-900 dark:text-sage-100">
          {services.map((s) => (
            <option key={s._id} value={s._id}>{s.serviceName}</option>
          ))}
        </select>
      </div>

      <form onSubmit={handleCreate} className="flex flex-wrap items-end gap-3 mb-8 p-4 rounded-xl border border-dashed border-sage-300 dark:border-sage-700">
        <div>
          <label className="block text-xs font-medium text-sage-600 dark:text-sage-300 mb-1">Date</label>
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-lg border border-sage-300 dark:border-sage-600 bg-white dark:bg-sage-800 text-sage-900 dark:text-sage-100" />
        </div>
        <div>
          <label className="block text-xs font-medium text-sage-600 dark:text-sage-300 mb-1">Time</label>
          <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="px-3 py-2 rounded-lg border border-sage-300 dark:border-sage-600 bg-white dark:bg-sage-800 text-sage-900 dark:text-sage-100" />
        </div>
        <button type="submit" disabled={creating} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sage-600 hover:bg-sage-700 text-white font-medium disabled:opacity-60">
          <Plus size={16} /> Add Slot
        </button>
      </form>

      {loading ? (
        <Spinner full size="lg" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {slots.map((s) => (
            <div key={s._id} className="flex items-center justify-between p-4 rounded-xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800">
              <div>
                <p className="font-medium text-sage-900 dark:text-cream">{s.date}</p>
                <p className="text-sm text-sage-500 dark:text-sage-400">{s.time}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${s.isBooked ? 'bg-clay-100 text-clay-700 dark:bg-clay-900/40 dark:text-clay-300' : 'bg-sage-100 text-sage-700 dark:bg-sage-700 dark:text-sage-100'}`}>
                  {s.isBooked ? 'Booked' : 'Open'}
                </span>
                {!s.isBooked && (
                  <button onClick={() => setDeleteTarget(s)} className="p-1.5 rounded-lg hover:bg-clay-100 dark:hover:bg-clay-900/30 text-clay-600" aria-label="Delete slot">
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          ))}
          {slots.length === 0 && <p className="text-sage-500 dark:text-sage-400 col-span-full text-center py-10">No slots found for this service.</p>}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete slot?"
        message="This slot will be permanently removed."
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ManageSlots;
