import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fetchAllUsers, toggleUserStatus } from '../services/adminService';
import Spinner from '../components/Spinner';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const load = () => {
    setLoading(true);
    fetchAllUsers()
      .then((data) => setUsers(data.users))
      .catch(() => toast.error('Could not load users'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleToggle = async (user) => {
    setBusyId(user._id);
    try {
      await toggleUserStatus(user._id);
      toast.success(`User ${user.isActive ? 'deactivated' : 'activated'}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update user');
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <Spinner full size="lg" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Manage Users</h1>
      <p className="text-sage-600 dark:text-sage-300 mb-8">View and manage customer accounts.</p>

      <div className="overflow-x-auto rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800">
        <table className="w-full text-sm">
          <thead className="bg-sage-50 dark:bg-sage-900 text-sage-500 dark:text-sage-400 text-left">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sage-100 dark:divide-sage-700">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="px-5 py-3 font-medium text-sage-900 dark:text-cream">{u.name}</td>
                <td className="px-5 py-3 text-sage-700 dark:text-sage-200">{u.email}</td>
                <td className="px-5 py-3 text-sage-700 dark:text-sage-200">{u.phone}</td>
                <td className="px-5 py-3 capitalize text-sage-700 dark:text-sage-200">{u.role}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${u.isActive ? 'bg-sage-100 text-sage-700 dark:bg-sage-700 dark:text-sage-100' : 'bg-sage-200 text-sage-500 dark:bg-sage-900 dark:text-sage-500'}`}>
                    {u.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  {u.role !== 'admin' && (
                    <button
                      onClick={() => handleToggle(u)}
                      disabled={busyId === u._id}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border border-sage-300 dark:border-sage-600 text-sage-700 dark:text-sage-200 hover:bg-sage-50 dark:hover:bg-sage-700 disabled:opacity-60"
                    >
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="text-center text-sage-500 dark:text-sage-400 py-10">No users found.</p>}
      </div>
    </div>
  );
};

export default ManageUsers;
