import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { X, Plus, Minus, Trash2, ShoppingBag, Receipt, QrCode, Download, CheckCircle } from 'lucide-react'
import { useCart } from '../context/CartContext'
import ConfirmModal from './ConfirmModal'

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)
  const [showQR, setShowQR] = useState(false)
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [invoiceData, setInvoiceData] = useState(null)

  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

  const gst = Math.round(subtotal * 0.18)
  const total = subtotal + gst

  const generateQRData = (items, subtotalAmt, gstAmt, totalAmt) => {
    const date = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
    let data = `SECURE WORLDZ - INVOICE\n`
    data += `===================\n`
    data += `Date: ${date}\n\n`
    data += `ITEMS:\n`
    items.forEach((item, idx) => {
      data += `${idx + 1}. ${item.name}\n`
      data += `   Variety: ${item.variety}\n`
      data += `   Qty: ${item.quantity} x ${formatPrice(item.price)}\n`
      data += `   Amount: ${formatPrice(item.price * item.quantity)}\n\n`
    })
    data += `-------------------\n`
    data += `Subtotal: ${formatPrice(subtotalAmt)}\n`
    data += `GST (18%): ${formatPrice(gstAmt)}\n`
    data += `GRAND TOTAL: ${formatPrice(totalAmt)}\n`
    data += `===================\n`
    data += `Thank you for shopping with Secure Worldz!`
    return data
  }

  // BUG FIX: Restructured purchase flow into two steps:
  // Step 1: Show QR modal (openQRModal) - does NOT clear cart
  // Step 2: Only when user clicks "Confirm Payment", clear cart and close modal
  // This prevents the QR modal from disappearing when cart state changes.

  const openQRModal = (e) => {
    // Stop event propagation to prevent click from bubbling to backdrop
    if (e) e.stopPropagation()
    const qrData = generateQRData(cartItems, subtotal, gst, total)
    setInvoiceData(qrData)
    setShowCheckout(false)
    setShowQR(true)
  }

  const confirmPayment = async () => {
    // Step 2: User explicitly confirmed payment - now clear cart and close modal
    await clearCart()
    setShowQR(false)
    setInvoiceData(null)
  }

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
             <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gold/10">
               <div className="flex items-center gap-3">
                 <ShoppingBag className="w-5 h-5 text-gold" />
                 <h2 className="font-serif text-lg sm:text-xl font-bold text-ivory">Your Cart</h2>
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

             <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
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
                       className="flex gap-3 sm:gap-4 p-3 bg-charcoal rounded-xl border border-gold/5"
                     >
                       <img
                         src={item.image || `https://picsum.photos/seed/${item.productId}/100/100`}
                         alt={item.name}
                         className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover flex-shrink-0"
                       />
                       <div className="flex-1 min-w-0">
                         <h4 className="text-ivory font-medium text-sm truncate">{item.name}</h4>
                         <p className="text-gold text-xs mt-0.5">{item.variety}</p>
                         <p className="text-gold font-bold mt-1">{formatPrice(item.price)}</p>
                         <div className="flex items-center gap-2 mt-2">
                           <motion.button
                             whileTap={{ scale: 0.9 }}
                             onClick={() => updateQuantity(item.id, item.quantity - 1)}
                             className="w-8 h-8 sm:w-7 sm:h-7 rounded-md bg-charcoal-mid border border-gold/20 flex items-center justify-center text-gold hover:bg-gold/10"
                           >
                             <Minus className="w-3 h-3" />
                           </motion.button>
                           <span className="text-ivory text-sm font-medium w-6 text-center">
                             {item.quantity}
                           </span>
                           <motion.button
                             whileTap={{ scale: 0.9 }}
                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                             className="w-8 h-8 sm:w-7 sm:h-7 rounded-md bg-gold/20 flex items-center justify-center text-gold hover:bg-gold/30"
                           >
                             <Plus className="w-3 h-3" />
                           </motion.button>
                         </div>
                       </div>
                       <motion.button
                         whileHover={{ scale: 1.1 }}
                         whileTap={{ scale: 0.9 }}
                         onClick={() => removeFromCart(item.id)}
                         className="self-start p-2 sm:p-1.5 text-red-400/60 hover:text-red-400 transition-colors"
                       >
                         <Trash2 className="w-4 h-4" />
                       </motion.button>
                     </motion.div>
                   ))
                )}
              </AnimatePresence>
            </div>

             {cartItems.length > 0 && (
               <div className="p-4 sm:p-5 border-t border-gold/10 space-y-3">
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
                   className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-charcoal font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-gold/25 transition-shadow"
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
              className="bg-charcoal-light border border-gold/20 rounded-2xl w-full max-w-md max-h-[85vh] sm:max-h-[80vh] overflow-hidden"
            >
              <div className="p-4 sm:p-6 border-b border-gold/10 text-center">
                <Receipt className="w-8 h-8 text-gold mx-auto mb-2" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-ivory">Invoice</h3>
                <p className="text-ivory-muted text-sm">Secure Worldz</p>
              </div>
              <div className="p-4 sm:p-6 overflow-y-auto max-h-[50vh] space-y-3">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-ivory-muted mr-2">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="text-ivory font-medium flex-shrink-0">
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
              <div className="p-4 sm:p-6 border-t border-gold/10">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={openQRModal}
                  className="w-full py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-charcoal font-semibold rounded-xl"
                >
                  Complete Purchase
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showQR && invoiceData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[70] flex items-center justify-center p-4"
            onClick={() => setShowQR(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-charcoal-light border border-gold/20 rounded-2xl w-full max-w-sm max-h-[90vh] overflow-y-auto"
            >
              <div className="p-4 sm:p-6 border-b border-gold/10 text-center">
                <QrCode className="w-8 h-8 text-gold mx-auto mb-2" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-ivory">Payment QR Code</h3>
                <p className="text-ivory-muted text-sm">Scan to view invoice details</p>
              </div>
              <div className="p-4 sm:p-6 flex flex-col items-center">
                <div id="invoice-qr" className="bg-white p-3 sm:p-4 rounded-xl mb-4">
                  <QRCodeSVG
                    value={invoiceData}
                    size={180}
                    level="H"
                    includeMargin={true}
                    bgColor="#ffffff"
                    fgColor="#0F0F0F"
                  />
                </div>
                <p className="text-ivory-muted text-xs text-center mb-4">
                  Scan this QR code with any QR scanner to view the complete billing details
                </p>
                <div className="flex gap-2 sm:gap-3 w-full mb-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      const svg = document.querySelector('#invoice-qr svg');
                      if (svg) {
                        const svgData = new XMLSerializer().serializeToString(svg);
                        const canvas = document.createElement('canvas');
                        const ctx = canvas.getContext('2d');
                        const img = new Image();
                        img.onload = () => {
                          canvas.width = img.width;
                          canvas.height = img.height;
                          ctx.drawImage(img, 0, 0);
                          const pngFile = canvas.toDataURL('image/png');
                          const downloadLink = document.createElement('a');
                          downloadLink.download = 'secure-worldz-invoice-qr.png';
                          downloadLink.href = pngFile;
                          downloadLink.click();
                        };
                        img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
                      }
                    }}
                    className="flex-1 py-2.5 border border-gold/20 text-ivory-muted hover:text-ivory hover:border-gold/40 rounded-xl flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Save QR</span>
                    <span className="sm:hidden">Save</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowQR(false)}
                    className="flex-1 py-2.5 border border-gold/20 text-ivory-muted hover:text-ivory hover:border-gold/40 rounded-xl flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Close
                  </motion.button>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={confirmPayment}
                  className="w-full py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-charcoal font-semibold rounded-xl flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Confirm Payment
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
