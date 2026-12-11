import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useAppData();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            className="pointer-events-auto bg-plum-card border border-crimson/50 rounded-xl px-4 py-3 shadow-2xl flex items-center gap-3"
          >
            {toast.type === 'info' ? (
              <Info className="w-4 h-4 text-ink-secondary shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-crimson-bright shrink-0" />
            )}
            <p className="text-sm text-white flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-ink-secondary hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
