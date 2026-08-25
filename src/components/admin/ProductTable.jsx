import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Edit2, Trash2, Package } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { productApi } from '../../services/api'
import ConfirmModal from '../ConfirmModal'

export default function ProductTable({ products, onEdit, onRefresh }) {
  const { addToast } = useCart()
  const [deleteId, setDeleteId] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try {
      await productApi.delete(deleteId)
      addToast('Product deleted successfully')
      onRefresh?.()
    } catch (err) {
      addToast('Failed to delete product', 'error')
    } finally {
      setDeleting(false)
      setDeleteId(null)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Package className="w-5 h-5 text-gold" />
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-ivory">Manage Products</h2>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <Package className="w-16 h-16 text-gold/20 mx-auto mb-4" />
          <p className="text-ivory-muted text-lg">No products yet</p>
          <p className="text-ivory-muted/50 text-sm mt-1">Add your first product to get started</p>
        </div>
      ) : (
        <>
          {/* Mobile Card Layout */}
          <div className="block sm:hidden space-y-3">
            <AnimatePresence>
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-charcoal-light border border-gold/10 rounded-xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={product.image || `https://picsum.photos/seed/${product.id}/60/60`}
                      alt={product.name}
                      className="w-14 h-14 rounded-lg object-cover border border-gold/10 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-ivory font-medium text-sm truncate">{product.name}</p>
                      <span className="inline-block text-gold text-xs bg-gold/10 px-2 py-0.5 rounded-full mt-1">
                        {product.variety}
                      </span>
                      <p className="text-gold font-bold text-sm mt-2">{formatPrice(product.price)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gold/10">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onEdit(product)}
                      className="flex-1 py-2 text-gold text-sm font-medium bg-gold/10 hover:bg-gold/20 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setDeleteId(product.id)}
                      className="flex-1 py-2 text-red-400 text-sm font-medium bg-red-500/10 hover:bg-red-500/20 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Desktop Table Layout */}
          <div className="hidden sm:block overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[80px_1fr_120px_120px_100px] gap-4 px-4 py-3 text-ivory-muted text-xs font-medium uppercase tracking-wider border-b border-gold/10">
                <span>Image</span>
                <span>Product</span>
                <span>Variety</span>
                <span>Price</span>
                <span>Actions</span>
              </div>

              <AnimatePresence>
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="grid grid-cols-[80px_1fr_120px_120px_100px] gap-4 px-4 py-4 items-center border-b border-gold/5 hover:bg-charcoal-mid/30 transition-colors"
                  >
                    <img
                      src={product.image || `https://picsum.photos/seed/${product.id}/60/60`}
                      alt={product.name}
                      className="w-14 h-14 rounded-lg object-cover border border-gold/10"
                    />
                    <div>
                      <p className="text-ivory font-medium text-sm truncate">{product.name}</p>
                    </div>
                    <span className="text-gold text-xs bg-gold/10 px-2.5 py-1 rounded-full w-fit">
                      {product.variety}
                    </span>
                    <span className="text-ivory font-medium text-sm">{formatPrice(product.price)}</span>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onEdit(product)}
                        className="p-2 text-gold/60 hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setDeleteId(product.id)}
                        className="p-2 text-red-400/60 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
