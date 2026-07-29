import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Activity, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { confirmPassword, ...payload } = form;
      const user = await register(payload);
      toast.success(`Welcome to KineticAge, ${user.name.split(' ')[0]}!`);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-sage-800 rounded-2xl border border-sage-200 dark:border-sage-700 shadow-sm p-8">
        <div className="flex items-center gap-2 justify-center mb-6">
          <span className="grid place-items-center w-10 h-10 rounded-full bg-sage-600 text-white">
            <Activity size={20} />
          </span>
          <span className="font-display text-xl font-semibold text-sage-900 dark:text-cream">KineticAge</span>
        </div>
        <h1 className="text-center font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-1">Create your account</h1>
        <p className="text-center text-sm text-sage-600 dark:text-sage-300 mb-6">Book wellness sessions in minutes</p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Full name</label>
            <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" placeholder="Jane Doe" />
            {errors.name && <p className="text-xs text-clay-600 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Email</label>
            <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" placeholder="you@example.com" />
            {errors.email && <p className="text-xs text-clay-600 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Phone number</label>
            <input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" placeholder="9876543210" />
            {errors.phone && <p className="text-xs text-clay-600 mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Password</label>
            <div className="relative">
              <input id="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-4 py-2.5 pr-10 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" placeholder="At least 6 characters" />
              <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-sage-400" aria-label="Toggle password visibility">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-clay-600 mt-1">{errors.password}</p>}
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5">Confirm password</label>
            <input id="confirmPassword" type={showPassword ? 'text' : 'password'} value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" placeholder="Re-enter password" />
            {errors.confirmPassword && <p className="text-xs text-clay-600 mt-1">{errors.confirmPassword}</p>}
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-sage-600 hover:bg-sage-700 text-white font-medium disabled:opacity-60">
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-sm text-sage-600 dark:text-sage-300 mt-6">
          Already have an account? <Link to="/login" className="text-sage-700 dark:text-sage-200 font-medium hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
