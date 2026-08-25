import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toasts, removeToast } = useCart()

  return (
    <div className="fixed top-16 sm:top-20 left-4 right-4 sm:left-auto sm:right-4 z-[70] space-y-2 max-w-sm sm:max-w-none sm:w-auto">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className={`flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl shadow-lg backdrop-blur-md border ${
              toast.type === 'error'
                ? 'bg-red-900/80 border-red-500/30 text-red-100'
                : 'bg-charcoal-light/95 border-gold/30 text-ivory'
            }`}
          >
            {toast.type === 'error' ? (
              <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 flex-shrink-0" />
            ) : (
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gold flex-shrink-0" />
            )}
            <span className="text-xs sm:text-sm font-medium flex-1">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors flex-shrink-0"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
