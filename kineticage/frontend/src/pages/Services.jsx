import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { fetchServices } from '../services/serviceService';
import ServiceCard from '../components/ServiceCard';
import Spinner from '../components/Spinner';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const load = async (params = {}) => {
    setLoading(true);
    try {
      const data = await fetchServices(params);
      setServices(data.services);
    } catch {
      // errors are non-critical here; show empty state
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load({ search: search || undefined, category: category === 'All' ? undefined : category });
  };

  const categories = ['All', ...new Set(services.map((s) => s.category))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-sage-900 dark:text-cream mb-3">
          Our Services
        </h1>
        <p className="text-sage-600 dark:text-sage-300 leading-relaxed">
          Six ways we support healthy, confident aging — from hands-on physiotherapy to gentle mental wellness check-ins.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services (e.g. yoga, nutrition)…"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-sage-300 dark:border-sage-600 bg-white dark:bg-sage-800 text-sage-900 dark:text-sage-100 focus:outline-none"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-3 rounded-xl border border-sage-300 dark:border-sage-600 bg-white dark:bg-sage-800 text-sage-900 dark:text-sage-100"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button type="submit" className="px-6 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-medium">
          Search
        </button>
      </form>

      {loading ? (
        <Spinner full size="lg" />
      ) : services.length === 0 ? (
        <p className="text-center text-sage-500 dark:text-sage-400 py-16">No services match your search.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s._id} service={s} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;
