import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, DollarSign, TrendingUp } from 'lucide-react'
import Sidebar from '../components/admin/Sidebar'
import ProductForm from '../components/admin/ProductForm'
import ProductTable from '../components/admin/ProductTable'
import { productApi } from '../services/api'

function StatCard({ icon: Icon, label, value, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-charcoal-light border border-gold/10 rounded-xl p-5"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-gold" />
        </div>
        <div>
          <p className="text-ivory-muted text-sm">{label}</p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
            className="text-2xl font-bold text-ivory"
          >
            {value}
          </motion.p>
        </div>
      </div>
    </motion.div>
  )
}

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [products, setProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const data = await productApi.getAll()
      setProducts(data)
    } catch (err) {
      console.error('Failed to fetch products:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleEdit = (product) => {
    setEditingProduct(product)
    setActiveSection('add')
  }

  const handleCancelEdit = () => {
    setEditingProduct(null)
  }

  const handleSuccess = () => {
    setEditingProduct(null)
    fetchProducts()
  }

  const totalValue = products.reduce((sum, p) => sum + Number(p.price || 0), 0)
  const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

  return (
    <div className="min-h-screen bg-charcoal flex">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {activeSection === 'dashboard' && (
          <div>
            <div className="mb-8">
              <h1 className="font-serif text-3xl font-bold text-ivory">Dashboard</h1>
              <p className="text-ivory-muted text-sm mt-1">Overview of your catalogue</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              <StatCard
                icon={Package}
                label="Total Products"
                value={products.length}
                delay={0}
              />
              <StatCard
                icon={DollarSign}
                label="Inventory Value"
                value={formatPrice(totalValue)}
                delay={0.1}
              />
              {/* <StatCard
                icon={TrendingUp}
                label="Latest Addition"
                value={products.length > 0 ? products[products.length - 1].name.slice(0, 15) + '...' : 'N/A'}
                delay={0.2}
              /> */}
            </div>

            <div className="bg-charcoal-light border border-gold/10 rounded-xl p-6">
              <h2 className="font-serif text-xl font-bold text-ivory mb-4">Recent Products</h2>
              {products.length === 0 ? (
                <p className="text-ivory-muted text-sm">No products added yet</p>
              ) : (
                <div className="space-y-3">
                  {products.slice(-5).reverse().map(product => (
                    <div key={product.id} className="flex items-center gap-4 p-3 bg-charcoal rounded-lg">
                      <img
                        src={product.image || `https://picsum.photos/seed/${product.id}/50/50`}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover border border-gold/10"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-ivory font-medium text-sm truncate">{product.name}</p>
                        <p className="text-gold text-xs">{product.variety}</p>
                      </div>
                      <span className="text-ivory font-medium text-sm">{formatPrice(product.price)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeSection === 'add' && (
          <ProductForm
            editingProduct={editingProduct}
            onCancelEdit={handleCancelEdit}
            onSuccess={handleSuccess}
          />
        )}

        {activeSection === 'manage' && (
          <ProductTable
            products={products}
            onEdit={handleEdit}
            onRefresh={fetchProducts}
          />
        )}
      </main>
    </div>
  )
}
