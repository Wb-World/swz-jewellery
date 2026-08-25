import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toasts, removeToast } = useCart()

  return (
    <div className="fixed top-20 right-4 z-[70] space-y-2">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg backdrop-blur-md border ${
              toast.type === 'error'
                ? 'bg-red-900/80 border-red-500/30 text-red-100'
                : 'bg-charcoal-light/95 border-gold/30 text-ivory'
            }`}
          >
            {toast.type === 'error' ? (
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            ) : (
              <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-2 p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
