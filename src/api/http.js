// One Axios instance for every request to the backend.
import axios from 'axios'
import { auth, logout } from '../stores/auth'

export const http = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 10000 })

// Attach the login token to every request.
http.interceptors.request.use((config) => {
  if (auth.token) config.headers.Authorization = `Bearer ${auth.token}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    // An expired token sends the user back to the login page.
    if (error.response?.status === 401 && auth.token) {
      logout()
      window.location.assign('/login')
    }
    return Promise.reject(error)
  },
)

export const errorMessage = (error) =>
  error.response?.data?.message || 'Cannot reach the server. Check that the API is running, then try again.'
