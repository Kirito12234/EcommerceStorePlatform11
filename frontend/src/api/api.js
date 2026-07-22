import axios from 'axios'
import toast from 'react-hot-toast'

// Reuses the same token key as src/utils/api.js so auth stays compatible.
const TOKEN_STORAGE_KEY = 'redcart_auth_token'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach the JWT from localStorage to every request.
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = window.localStorage.getItem(TOKEN_STORAGE_KEY)
      if (token) {
        config.headers = config.headers || {}
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Surface API errors as toasts, then reject so callers can still handle them.
// Pass `skipErrorToast: true` in a request config to suppress the toast (e.g. optional reads).
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error?.config?.skipErrorToast) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Something went wrong. Please try again.'
      toast.error(message)
    }
    return Promise.reject(error)
  },
)

// ---------- Auth ----------
export const loginUser = (credentials) =>
  api.post('/auth/login', credentials).then((res) => res.data)

export const registerUser = (data) =>
  api.post('/auth/register', data).then((res) => res.data)

// ---------- Products ----------
// params supports: search, keyword, category, minPrice, maxPrice, sort, etc.
export const getProducts = (params = {}) =>
  api.get('/products', { params }).then((res) => res.data)

export const getProductById = (id) =>
  api.get(`/products/${id}`).then((res) => res.data)

export const createProduct = (data) =>
  api.post('/products', data).then((res) => res.data)

export const updateProduct = (id, data) =>
  api.put(`/products/${id}`, data).then((res) => res.data)

export const deleteProduct = (id) =>
  api.delete(`/products/${id}`).then((res) => res.data)

// ---------- Orders ----------
export const createOrder = (data) =>
  api.post('/orders', data).then((res) => res.data)

export const getMyOrders = () =>
  api.get('/orders/my-orders').then((res) => res.data)

export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}/status`, { status }).then((res) => res.data)

// Seller's own products: GET /api/products?seller={id}
export const getSellerProducts = (sellerId) =>
  api.get('/products', { params: { seller: sellerId }, skipErrorToast: true }).then((res) => res.data)

// ---------- Reviews & Ratings ----------
export const getProductReviews = (productId) =>
  api.get(`/reviews/${productId}`, { skipErrorToast: true }).then((res) => res.data)

export const createReview = (productId, { rating, comment }) =>
  api.post(`/reviews/${productId}`, { rating, comment }).then((res) => res.data)

// ---------- Contact Support ----------
export const submitContactMessage = (data) =>
  api.post('/contact', data).then((res) => res.data)

// ---------- User Profile ----------
export const getProfile = () => api.get('/auth/profile').then((res) => res.data)

export const updateProfile = (data) =>
  api.put('/auth/profile', data).then((res) => res.data)

// ---------- Admin ----------
export const getAdminStats = () => api.get('/admin/stats').then((res) => res.data)

export const getAdminUsers = () => api.get('/admin/users').then((res) => res.data)

export const deleteAdminUser = (id) => api.delete(`/admin/users/${id}`).then((res) => res.data)

export const getAdminProducts = () => api.get('/admin/products').then((res) => res.data)

export const deleteAdminProduct = (id) =>
  api.delete(`/admin/products/${id}`).then((res) => res.data)

export default api
