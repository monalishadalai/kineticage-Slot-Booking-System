import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
    <p className="font-display text-6xl font-semibold text-sage-300 dark:text-sage-700 mb-2">404</p>
    <h1 className="font-display text-2xl font-semibold text-sage-900 dark:text-cream mb-3">Page not found</h1>
    <p className="text-sage-600 dark:text-sage-300 mb-6 max-w-sm">
      The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
    </p>
    <Link to="/" className="px-6 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-medium">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
