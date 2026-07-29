import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields');
      return;
    }
    setSubmitting(true);
    // Simulated submission (no backend endpoint required for this demo)
    setTimeout(() => {
      toast.success('Message sent! Our team will get back to you soon.');
      setForm({ name: '', email: '', message: '' });
      setSubmitting(false);
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-sage-900 dark:text-cream mb-4">
          Get in touch
        </h1>
        <p className="text-sage-600 dark:text-sage-300 leading-relaxed mb-8">
          Questions about a service, a booking, or just want to say hello? We&rsquo;re happy to help.
        </p>
        <ul className="space-y-4 text-sage-700 dark:text-sage-200">
          <li className="flex items-center gap-3"><Phone size={18} className="text-sage-500" /> +91 90000 00000</li>
          <li className="flex items-center gap-3"><Mail size={18} className="text-sage-500" /> care@kineticage.com</li>
          <li className="flex items-center gap-3"><MapPin size={18} className="text-sage-500" /> Kolkata, West Bengal, India</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-sage-800 rounded-2xl border border-sage-200 dark:border-sage-700 p-6 sm:p-8 space-y-4">
        <div>
          <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5" htmlFor="name">Full name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5" htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-sage-700 dark:text-sage-200 mb-1.5" htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-sage-300 dark:border-sage-600 bg-cream dark:bg-sage-900 text-sage-900 dark:text-sage-100" />
        </div>
        <button type="submit" disabled={submitting} className="w-full py-3 rounded-lg bg-sage-600 hover:bg-sage-700 text-white font-medium disabled:opacity-60">
          {submitting ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </div>
  );
};

export default Contact;
