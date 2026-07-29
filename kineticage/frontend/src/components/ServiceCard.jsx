import { Link } from 'react-router-dom';
import { Clock, IndianRupee, ArrowRight } from 'lucide-react';

const ServiceCard = ({ service }) => (
  <div className="group flex flex-col rounded-2xl border border-sage-200 dark:border-sage-700 bg-white dark:bg-sage-800 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
    <span className="inline-block w-fit mb-3 text-xs font-semibold uppercase tracking-wide text-sage-600 dark:text-sage-300 bg-sage-100 dark:bg-sage-700 px-2.5 py-1 rounded-full">
      {service.category || 'Wellness'}
    </span>
    <h3 className="font-display text-lg font-semibold text-sage-900 dark:text-cream mb-2">
      {service.serviceName}
    </h3>
    <p className="text-sm text-sage-600 dark:text-sage-300 leading-relaxed mb-4 flex-1 line-clamp-3">
      {service.description}
    </p>
    <div className="flex items-center gap-4 text-sm text-sage-700 dark:text-sage-200 mb-4">
      <span className="flex items-center gap-1"><Clock size={14} /> {service.duration} min</span>
      <span className="flex items-center gap-1"><IndianRupee size={14} /> {service.price}</span>
    </div>
    <Link
      to={`/book/${service._id}`}
      className="flex items-center justify-center gap-1.5 rounded-lg bg-sage-600 group-hover:bg-sage-700 text-white text-sm font-medium py-2.5 transition-colors"
    >
      Book this session <ArrowRight size={15} />
    </Link>
  </div>
);

export default ServiceCard;
