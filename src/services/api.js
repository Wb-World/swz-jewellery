const API_URL = 'http://localhost:3001'

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `HTTP error! status: ${response.status}`)
  }
  return response.json()
}

export const productApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/products`)
    return handleResponse(res)
  },

  getById: async (id) => {
    const res = await fetch(`${API_URL}/products/${id}`)
    return handleResponse(res)
  },

  create: async (product) => {
    const res = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    })
    return handleResponse(res)
  },

  update: async (id, product) => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    })
    return handleResponse(res)
  },

  delete: async (id) => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
    })
    return handleResponse(res)
  },
}

export const cartApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/cart`)
    return handleResponse(res)
  },

  addItem: async (item) => {
    const res = await fetch(`${API_URL}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    return handleResponse(res)
  },

  updateItem: async (id, item) => {
    const res = await fetch(`${API_URL}/cart/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    return handleResponse(res)
  },

  removeItem: async (id) => {
    const res = await fetch(`${API_URL}/cart/${id}`, {
      method: 'DELETE',
    })
    return handleResponse(res)
  },

  clearCart: async () => {
    const items = await cartApi.getAll()
    await Promise.all(items.map(item => cartApi.removeItem(item.id)))
  },
}
