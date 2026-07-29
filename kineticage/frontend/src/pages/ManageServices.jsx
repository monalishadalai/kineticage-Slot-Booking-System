import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { fetchServices, createService, updateService, deleteService } from '../services/serviceService';
import Spinner from '../components/Spinner';
import ConfirmModal from '../components/ConfirmModal';

const emptyForm = { serviceName: '', description: '', duration: '', price: '', category: '' };

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);
    fetchServices({ all: true })
      .then((data) => setServices(data.services))
      .catch(() => toast.error('Could not load services'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEdit = (s) => {
    setEditingId(s._id);
    setForm({ serviceName: s.serviceName, description: s.description, duration: s.duration, price: s.price, category: s.category || '' });
    setFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, duration: Number(form.duration), price: Number(form.price) };
      if (editingId) {
        await updateService(editingId, payload);
        toast.success('Service updated');
      } else {
        await createService(payload);
        toast.success('Service created');
      }
      setFormOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save service');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteService(deleteTarget._id);
      toast.success('Service deleted');
      setDeleteTarget(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete service');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Manage Services</h1>
          <p className="text-sage-600 dark:text-sage-300">Add, edit, or remove wellness services.</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sage-600 hover:bg-sage-700 text-white font-medium">
          <Plus size={16} /> Add Service
        </button>
      </div>

      {loading ? (
        <Spinner full size="lg" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800">
          <table className="w-full text-sm">
            <thead className="bg-sage-50 dark:bg-sage-900 text-sage-500 dark:text-sage-400 text-left">
              <tr>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Duration</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100 dark:divide-sage-700">
              {services.map((s) => (
                <tr key={s._id}>
                  <td className="px-5 py-3">
                    <p className="font-medium text-sage-900 dark:text-cream">{s.serviceName}</p>
                    <p className="text-xs text-sage-500 dark:text-sage-400">{s.category}</p>
                  </td>
                  <td className="px-5 py-3 text-sage-700 dark:text-sage-200">{s.duration} min</td>
                  <td className="px-5 py-3 text-sage-700 dark:text-sage-200">₹{s.price}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${s.isActive ? 'bg-sage-100 text-sage-700 dark:bg-sage-700 dark:text-sage-100' : 'bg-sage-200 text-sage-500 dark:bg-sage-900 dark:text-sage-500'}`}>
                      {s.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right space-x-2">
                    <button onClick={() => openEdit(s)} className="p-2 rounded-lg hover:bg-sage-100 dark:hover:bg-sage-700 text-sage-600 dark:text-sage-300" aria-label={`Edit ${s.serviceName}`}>
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => setDeleteTarget(s)} className="p-2 rounded-lg hover:bg-clay-100 dark:hover:bg-clay-900/30 text-clay-600" aria-label={`Delete ${s.serviceName}`}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-sage-900/40 backdrop-blur-sm px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-sage-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-display font-semibold text-sage-900 dark:text-cream">
                {editingId ? 'Edit Service' : 'Add Service'}
              </h3>
              <button onClick={() => setFormOpen(false)} aria-label="Close" className="p-1 rounded-full text-sage-500 hover:bg-sage-100 dark:hover:bg-sage-700">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Service name</label>
                <input required value={form.serviceName} onChange={(e) => setForm({ ...form, serviceName: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Description</label>
                <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Duration (min)</label>
                  <input required type="number" min="5" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Price (₹)</label>
                  <input required type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Fitness" className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
              </div>
              <button type="submit" disabled={saving} className="w-full py-3 rounded-lg bg-sage-600 hover:bg-sage-700 text-white font-medium disabled:opacity-60">
                {saving ? 'Saving…' : editingId ? 'Update Service' : 'Create Service'}
              </button>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete service?"
        message={`This will permanently delete "${deleteTarget?.serviceName}". Existing bookings for this service will be unaffected.`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ManageServices;
