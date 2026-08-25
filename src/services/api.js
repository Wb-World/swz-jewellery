const PRODUCTS_KEY = 'secure_worldz_products'
const CART_KEY = 'secure_worldz_cart'

const DEFAULT_PRODUCTS = [
  {
    id: '1',
    name: 'Royal Gold Necklace',
    variety: 'Gold',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    name: 'Diamond Eternity Ring',
    variety: 'Diamond',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop'
  },
  {
    id: '3',
    name: 'Rose Gold Bracelet',
    variety: 'Rose Gold',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop'
  },
  {
    id: '4',
    name: 'Platinum Chain',
    variety: 'Platinum',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&h=400&fit=crop'
  },
  {
    id: '5',
    name: 'Silver Kundan Set',
    variety: 'Silver',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop'
  },
  {
    id: '6',
    name: 'Gold Jhumka Earrings',
    variety: 'Gold',
    price: 58000,
    image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=400&h=400&fit=crop'
  },
  {
    id: '7',
    name: 'Diamond Tennis Bracelet',
    variety: 'Diamond',
    price: 175000,
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop'
  },
  {
    id: '8',
    name: 'Rose Gold Pendant',
    variety: 'Rose Gold',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=400&fit=crop'
  }
]

function getProducts() {
  const stored = localStorage.getItem(PRODUCTS_KEY)
  if (!stored) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS))
    return DEFAULT_PRODUCTS
  }
  return JSON.parse(stored)
}

function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
}

function getCart() {
  const stored = localStorage.getItem(CART_KEY)
  return stored ? JSON.parse(stored) : []
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

function generateId() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9)
}

export const productApi = {
  getAll: async () => {
    return getProducts()
  },

  getById: async (id) => {
    const products = getProducts()
    return products.find(p => p.id === id)
  },

  create: async (product) => {
    const products = getProducts()
    const newProduct = { ...product, id: generateId() }
    products.push(newProduct)
    saveProducts(products)
    return newProduct
  },

  update: async (id, product) => {
    const products = getProducts()
    const index = products.findIndex(p => p.id === id)
    if (index === -1) throw new Error('Product not found')
    products[index] = { ...product, id }
    saveProducts(products)
    return products[index]
  },

  delete: async (id) => {
    const products = getProducts()
    const filtered = products.filter(p => p.id !== id)
    saveProducts(filtered)
    return { success: true }
  },
}

export const cartApi = {
  getAll: async () => {
    return getCart()
  },

  addItem: async (item) => {
    const cart = getCart()
    const newItem = { ...item, id: generateId() }
    cart.push(newItem)
    saveCart(cart)
    return newItem
  },

  updateItem: async (id, item) => {
    const cart = getCart()
    const index = cart.findIndex(i => i.id === id)
    if (index === -1) throw new Error('Cart item not found')
    cart[index] = { ...item, id }
    saveCart(cart)
    return cart[index]
  },

  removeItem: async (id) => {
    const cart = getCart()
    const filtered = cart.filter(i => i.id !== id)
    saveCart(filtered)
    return { success: true }
  },

  clearCart: async () => {
    saveCart([])
  },
}
