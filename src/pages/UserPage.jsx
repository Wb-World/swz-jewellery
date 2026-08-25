import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'
import CartDrawer from '../components/CartDrawer'
import Toast from '../components/Toast'
import { useCart } from '../context/CartContext'

function SkeletonCard() {
  return (
    <div className="bg-charcoal-light rounded-2xl overflow-hidden border border-gold/10">
      <div className="aspect-square bg-charcoal-mid animate-pulse" />
      <div className="p-4 sm:p-5 space-y-3">
        <div className="h-5 bg-charcoal-mid rounded-lg animate-pulse w-3/4" />
        <div className="h-4 bg-charcoal-mid rounded-full animate-pulse w-1/3" />
        <div className="h-7 bg-charcoal-mid rounded-lg animate-pulse w-1/2" />
        <div className="h-11 bg-charcoal-mid rounded-xl animate-pulse" />
      </div>
    </div>
  )
}

export default function UserPage() {
  const [cartOpen, setCartOpen] = useState(false)
  const { products, loading } = useCart()

  return (
    <div className="min-h-screen bg-charcoal">
      <Navbar onCartClick={() => setCartOpen(true)} />
      <Toast />

      <main className="pt-20 sm:pt-28 pb-12 sm:pb-16">
        <section className="relative py-10 sm:py-16 lg:py-24 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-gold/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-gold mx-auto mb-3 sm:mb-4" />
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-6xl font-bold text-ivory mb-3 sm:mb-4">
                Timeless Elegance,
                <span className="text-gold block mt-1">Secured for You</span>
              </h1>
              <p className="text-ivory-muted text-sm sm:text-lg max-w-2xl mx-auto px-2">
                Discover our exquisite collection of handcrafted jewellery, where every piece tells a story of luxury and craftsmanship.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-ivory">Our Collection</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {[...Array(8)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 sm:py-20"
            >
              <p className="text-ivory-muted text-base sm:text-lg">No products available yet</p>
              <p className="text-ivory-muted/50 text-sm mt-2">Check back soon for our latest collection</p>
            </motion.div>
          ) : (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 },
                },
              }}
              className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6"
            >
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>
          )}
        </section>
      </main>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
