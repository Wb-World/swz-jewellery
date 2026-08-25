import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag, Receipt } from 'lucide-react'
import { useCart } from '../context/CartContext'
import ConfirmModal from './ConfirmModal'

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

  const gst = Math.round(subtotal * 0.18)
  const total = subtotal + gst

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-charcoal-light border-l border-gold/10 z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-gold/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-gold" />
                <h2 className="font-serif text-xl font-bold text-ivory">Your Cart</h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 text-ivory-muted hover:text-gold transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <AnimatePresence mode="popLayout">
                {cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center"
                  >
                    <ShoppingBag className="w-16 h-16 text-gold/30 mb-4" />
                    <p className="text-ivory-muted text-lg mb-2">Your cart is empty</p>
                    <p className="text-ivory-muted/60 text-sm">Add some beautiful pieces to get started</p>
                  </motion.div>
                ) : (
                  cartItems.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      className="flex gap-4 p-3 bg-charcoal rounded-xl border border-gold/5"
                    >
                      <img
                        src={item.image || `https://picsum.photos/seed/${item.productId}/100/100`}
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-ivory font-medium text-sm truncate">{item.name}</h4>
                        <p className="text-gold text-xs mt-0.5">{item.variety}</p>
                        <p className="text-gold font-bold mt-1">{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-md bg-charcoal-mid border border-gold/20 flex items-center justify-center text-gold hover:bg-gold/10"
                          >
                            <Minus className="w-3 h-3" />
                          </motion.button>
                          <span className="text-ivory text-sm font-medium w-6 text-center">
                            {item.quantity}
                          </span>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-md bg-gold/20 flex items-center justify-center text-gold hover:bg-gold/30"
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeFromCart(item.id)}
                        className="self-start p-1.5 text-red-400/60 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {cartItems.length > 0 && (
              <div className="p-5 border-t border-gold/10 space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-ivory-muted">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ivory-muted">
                    <span>GST (18%)</span>
                    <span>{formatPrice(gst)}</span>
                  </div>
                  <div className="flex justify-between text-ivory font-bold text-lg pt-2 border-t border-gold/10">
                    <span>Total</span>
                    <span className="text-gold">{formatPrice(total)}</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowCheckout(true)}
                  className="w-full py-3.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-charcoal font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gold/25 transition-shadow"
                >
                  <Receipt className="w-5 h-5" />
                  Generate Bill
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowClearConfirm(true)}
                  className="w-full py-2 text-red-400/70 hover:text-red-400 text-sm transition-colors"
                >
                  Clear Cart
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={showClearConfirm}
        title="Clear Cart"
        message="Are you sure you want to remove all items from your cart?"
        onConfirm={() => {
          clearCart()
          setShowClearConfirm(false)
        }}
        onCancel={() => setShowClearConfirm(false)}
      />

      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
            onClick={() => setShowCheckout(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-charcoal-light border border-gold/20 rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden"
            >
              <div className="p-6 border-b border-gold/10 text-center">
                <Receipt className="w-8 h-8 text-gold mx-auto mb-2" />
                <h3 className="font-serif text-xl font-bold text-ivory">Invoice</h3>
                <p className="text-ivory-muted text-sm">Secure Worldz</p>
              </div>
              <div className="p-6 overflow-y-auto max-h-[50vh] space-y-3">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-ivory-muted">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="text-ivory font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-gold/10 pt-3 mt-3 space-y-2">
                  <div className="flex justify-between text-sm text-ivory-muted">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-ivory-muted">
                    <span>GST (18%)</span>
                    <span>{formatPrice(gst)}</span>
                  </div>
                  <div className="flex justify-between text-ivory font-bold pt-2 border-t border-gold/10">
                    <span>Grand Total</span>
                    <span className="text-gold">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-gold/10">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    clearCart()
                    setShowCheckout(false)
                  }}
                  className="w-full py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-charcoal font-semibold rounded-xl"
                >
                  Complete Purchase
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
