import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Check, Image as ImageIcon, Sparkles } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { productApi } from '../../services/api'

const varieties = ['Gold', 'Silver', 'Diamond', 'Platinum', 'Rose Gold', 'Custom']

export default function ProductForm({ editingProduct, onCancelEdit, onSuccess }) {
  const { addToast } = useCart()
  const fileInputRef = useRef(null)
  const [form, setForm] = useState({
    name: '',
    variety: 'Gold',
    price: '',
    image: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name || '',
        variety: editingProduct.variety || 'Gold',
        price: editingProduct.price?.toString() || '',
        image: editingProduct.image || '',
      })
    }
  }, [editingProduct])

  const handleImageUpload = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      addToast('Please upload an image file', 'error')
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      setForm(prev => ({ ...prev, image: e.target.result }))
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    handleImageUpload(file)
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Product name is required'
    if (!form.variety) newErrors.variety = 'Variety is required'
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0) {
      newErrors.price = 'Valid price is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      const productData = {
        name: form.name.trim(),
        variety: form.variety,
        price: Number(form.price),
        image: form.image,
      }

      if (editingProduct) {
        await productApi.update(editingProduct.id, productData)
        addToast('Product updated successfully')
      } else {
        await productApi.create(productData)
        addToast('Product added successfully')
      }

      setSuccess(true)
      setTimeout(() => setSuccess(false), 2000)

      setForm({ name: '', variety: 'Gold', price: '', image: '' })
      if (fileInputRef.current) fileInputRef.current.value = ''
      onSuccess?.()
    } catch (err) {
      addToast('Failed to save product', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const shakeAnimation = {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.4 },
  }

  return (
    <div className="max-w-2xl mx-auto px-1">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-5 h-5 text-gold flex-shrink-0" />
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-ivory">
          {editingProduct ? 'Edit Product' : 'Add New Product'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
        <div>
          <label className="block text-ivory-muted text-sm mb-2">Product Image</label>
          <motion.div
            animate={dragOver ? { scale: 1.02 } : { scale: 1 }}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-xl p-6 sm:p-8 text-center cursor-pointer transition-all ${
              dragOver
                ? 'border-gold bg-gold/5'
                : 'border-gold/20 hover:border-gold/40 hover:bg-charcoal-mid/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files[0])}
            />
            {form.image ? (
              <div className="flex flex-col items-center">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl object-cover border border-gold/20"
                />
                <p className="text-ivory-muted text-xs mt-3">Click or drop to change</p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gold/10 flex items-center justify-center mb-3">
                  {dragOver ? (
                    <ImageIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gold" />
                  ) : (
                    <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gold/60" />
                  )}
                </div>
                <p className="text-ivory-muted text-xs sm:text-sm">
                  Drag & drop or click to upload
                </p>
                <p className="text-ivory-muted/50 text-xs mt-1">PNG, JPG up to 5MB</p>
              </div>
            )}
          </motion.div>
        </div>

        <div>
          <label className="block text-ivory-muted text-sm mb-2">Product Name</label>
          <motion.input
            animate={errors.name ? shakeAnimation : {}}
            type="text"
            value={form.name}
            onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., Royal Gold Necklace"
            className={`w-full px-4 py-3 bg-charcoal border rounded-xl text-ivory placeholder-ivory-muted/40 focus:outline-none focus:border-gold/60 transition-colors ${
              errors.name ? 'border-red-500' : 'border-gold/20'
            }`}
          />
          <AnimatePresence>
            {errors.name && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-red-400 text-xs mt-1"
              >
                {errors.name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label className="block text-ivory-muted text-sm mb-2">Variety</label>
          <select
            value={form.variety}
            onChange={(e) => setForm(prev => ({ ...prev, variety: e.target.value }))}
            className="w-full px-4 py-3 bg-charcoal border border-gold/20 rounded-xl text-ivory focus:outline-none focus:border-gold/60 transition-colors appearance-none cursor-pointer"
          >
            {varieties.map(v => (
              <option key={v} value={v} className="bg-charcoal-light">
                {v}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-ivory-muted text-sm mb-2">Price (₹)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold font-medium">₹</span>
            <motion.input
              animate={errors.price ? shakeAnimation : {}}
              type="number"
              value={form.price}
              onChange={(e) => setForm(prev => ({ ...prev, price: e.target.value }))}
              placeholder="85000"
              min="0"
              className={`w-full pl-10 pr-4 py-3 bg-charcoal border rounded-xl text-ivory placeholder-ivory-muted/40 focus:outline-none focus:border-gold/60 transition-colors ${
                errors.price ? 'border-red-500' : 'border-gold/20'
              }`}
            />
          </div>
          <AnimatePresence>
            {errors.price && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-red-400 text-xs mt-1"
              >
                {errors.price}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-3">
          {editingProduct && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCancelEdit}
              className="flex-1 py-3 rounded-xl border border-gold/20 text-ivory-muted hover:text-ivory hover:border-gold/40 transition-colors"
            >
              Cancel
            </motion.button>
          )}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={submitting}
            className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
              success
                ? 'bg-emerald-accent text-white'
                : 'bg-gradient-to-r from-gold-dark via-gold to-gold-light text-charcoal hover:shadow-lg hover:shadow-gold/25'
            }`}
          >
            {submitting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-charcoal/30 border-t-charcoal rounded-full"
              />
            ) : success ? (
              <>
                <Check className="w-5 h-5" />
                Saved!
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                {editingProduct ? 'Update Product' : 'Add Product'}
              </>
            )}
          </motion.button>
        </div>
      </form>
    </div>
  )
}
