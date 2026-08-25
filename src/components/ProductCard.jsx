import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Check, Plus, Minus } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product, index }) {
  const [added, setAdded] = useState(false)
  const { cartItems, addToCart, updateQuantity } = useCart()

  const cartItem = cartItems.find(item => item.productId === product.id)
  const inCart = !!cartItem

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-charcoal-light rounded-2xl overflow-hidden border border-gold/10 hover:border-gold/30 transition-all duration-300 hover:shadow-xl hover:shadow-gold/10"
    >
      <div className="relative aspect-square overflow-hidden">
        <motion.img
          src={product.image || `https://picsum.photos/seed/${product.id}/400/400`}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-3 sm:p-4 lg:p-5">
        <h3 className="font-serif text-base sm:text-lg lg:text-xl font-bold text-ivory mb-1.5 sm:mb-2 truncate">
          {product.name}
        </h3>

        <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 bg-gold/10 text-gold text-[10px] sm:text-xs font-medium rounded-full border border-gold/20 mb-2 sm:mb-3">
          {product.variety}
        </span>

        <motion.p
          className="text-lg sm:text-xl lg:text-2xl font-bold text-gold mb-3 sm:mb-4"
          whileHover={{ textShadow: '0 0 20px rgba(212, 175, 55, 0.5)' }}
        >
          {formatPrice(product.price)}
        </motion.p>

        {inCart ? (
          <div className="flex items-center justify-between gap-1.5 sm:gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => updateQuantity(cartItem.id, cartItem.quantity - 1)}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-charcoal-mid border border-gold/20 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors"
            >
              <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
            </motion.button>
            <span className="flex-1 text-center text-ivory font-semibold text-sm sm:text-lg">
              {cartItem.quantity}
            </span>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gold text-charcoal flex items-center justify-center hover:bg-gold-light transition-colors"
            >
              <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
            </motion.button>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAdd}
            disabled={added}
            className={`w-full py-2.5 sm:py-3 rounded-xl font-medium text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300 ${
              added
                ? 'bg-emerald-accent text-white'
                : 'bg-gradient-to-r from-gold-dark via-gold to-gold-light text-charcoal hover:shadow-lg hover:shadow-gold/25'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Added!</span>
                <span className="sm:hidden">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Add to Cart</span>
                <span className="sm:hidden">Add</span>
              </>
            )}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
