import { X } from 'lucide-react';

const ConfirmModal = ({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  danger = false,
  loading = false,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-sage-900/40 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-sage-800 p-6 shadow-xl animate-[fadeIn_0.15s_ease-out]">
        <div className="flex items-start justify-between mb-3">
          <h3 id="modal-title" className="text-lg font-display font-semibold text-sage-900 dark:text-cream">
            {title}
          </h3>
          <button
            onClick={onCancel}
            aria-label="Close"
            className="p-1 rounded-full text-sage-500 hover:bg-sage-100 dark:hover:bg-sage-700"
          >
            <X size={18} />
          </button>
        </div>
        <p className="text-sm text-sage-700 dark:text-sage-200 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-sage-300 text-sage-700 hover:bg-sage-50 dark:border-sage-600 dark:text-sage-200 dark:hover:bg-sage-700"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-60 ${
              danger ? 'bg-clay-600 hover:bg-clay-700' : 'bg-sage-600 hover:bg-sage-700'
            }`}
          >
            {loading ? 'Please wait…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
