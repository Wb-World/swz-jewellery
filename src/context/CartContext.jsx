import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { cartApi, productApi } from '../services/api'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [toasts, setToasts] = useState([])

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      const data = await productApi.getAll()
      setProducts(data)
    } catch (err) {
      console.error('Failed to fetch products:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchCart = useCallback(async () => {
    try {
      const data = await cartApi.getAll()
      setCartItems(data)
    } catch (err) {
      console.error('Failed to fetch cart:', err)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
    fetchCart()
  }, [fetchProducts, fetchCart])

  const addToast = (message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  const addToCart = async (product) => {
    try {
      const existing = cartItems.find(item => item.productId === product.id)
      if (existing) {
        const updated = { ...existing, quantity: existing.quantity + 1 }
        await cartApi.updateItem(existing.id, updated)
        setCartItems(prev =>
          prev.map(item => item.id === existing.id ? updated : item)
        )
      } else {
        const newItem = {
          productId: product.id,
          name: product.name,
          variety: product.variety,
          price: product.price,
          image: product.image,
          quantity: 1,
        }
        const saved = await cartApi.addItem(newItem)
        setCartItems(prev => [...prev, saved])
      }
      addToast(`${product.name} added to cart`)
    } catch (err) {
      addToast('Failed to add item', 'error')
    }
  }

  const updateQuantity = async (id, quantity) => {
    try {
      if (quantity <= 0) {
        await cartApi.removeItem(id)
        setCartItems(prev => prev.filter(item => item.id !== id))
      } else {
        const item = cartItems.find(i => i.id === id)
        const updated = { ...item, quantity }
        await cartApi.updateItem(id, updated)
        setCartItems(prev => prev.map(i => i.id === id ? updated : i))
      }
    } catch (err) {
      addToast('Failed to update quantity', 'error')
    }
  }

  const removeFromCart = async (id) => {
    try {
      await cartApi.removeItem(id)
      setCartItems(prev => prev.filter(item => item.id !== id))
      addToast('Item removed from cart')
    } catch (err) {
      addToast('Failed to remove item', 'error')
    }
  }

  const clearCart = async () => {
    try {
      await cartApi.clearCart()
      setCartItems([])
      addToast('Cart cleared')
    } catch (err) {
      addToast('Failed to clear cart', 'error')
    }
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cartItems,
        products,
        loading,
        toasts,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        subtotal,
        addToast,
        removeToast,
        fetchProducts,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
