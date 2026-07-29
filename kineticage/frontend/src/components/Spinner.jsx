const Spinner = ({ size = 'md', full = false }) => {
  const sizes = { sm: 'h-4 w-4 border-2', md: 'h-8 w-8 border-2', lg: 'h-12 w-12 border-[3px]' };

  const spinner = (
    <div
      role="status"
      aria-label="Loading"
      className={`${sizes[size]} rounded-full border-sage-200 border-t-sage-600 animate-spin dark:border-sage-700 dark:border-t-sage-300`}
    />
  );

  if (full) {
    return (
      <div className="flex items-center justify-center w-full py-16">
        {spinner}
      </div>
    );
  }
  return spinner;
};

export default Spinner;
