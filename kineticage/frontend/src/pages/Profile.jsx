import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { updateProfile as updateProfileApi } from '../services/authService';

const Profile = () => {
  const { user, updateUserInStorage } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = await updateProfileApi(form);
      updateUserInStorage(data.user);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Profile Information</h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">Update your personal details.</p>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-sage-800 rounded-2xl border border-sage-200 dark:border-sage-700 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Email (cannot be changed)</label>
          <input value={user?.email || ''} disabled className="w-full px-4 py-2.5 rounded-lg border border-sage-200 dark:border-sage-700 bg-sage-50 dark:bg-sage-900 text-sage-500 dark:text-sage-400" />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Full name</label>
          <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Phone number</label>
          <input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Account type</label>
          <p className="text-sm text-sage-500 dark:text-sage-400 capitalize">{user?.role}</p>
        </div>
        <button type="submit" disabled={saving} className="w-full py-3 rounded-lg bg-sage-600 hover:bg-sage-700 text-white font-medium disabled:opacity-60">
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
