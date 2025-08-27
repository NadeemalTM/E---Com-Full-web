import { createContext, useContext, useReducer, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const AuthContext = createContext()

// Initial state
const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  loading: false,
  error: null,
}

// API base URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
      return {
        ...state,
        loading: true,
        error: null,
      }
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('user', JSON.stringify(action.payload.user))
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        error: null,
      }
    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      return {
        ...state,
        loading: false,
        user: null,
        token: null,
        isAuthenticated: false,
        error: action.payload,
      }
    case 'LOGOUT':
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      }
    case 'UPDATE_USER':
      localStorage.setItem('user', JSON.stringify(action.payload))
      return {
        ...state,
        user: action.payload,
      }
    case 'LOAD_USER':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false
      }
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Load user from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    
    if (token && user) {
      try {
        dispatch({
          type: 'LOAD_USER',
          payload: {
            token,
            user: JSON.parse(user)
          }
        })
      } catch (error) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
  }, [])

  // Set auth token header
  useEffect(() => {
    if (state.token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`
    } else {
      delete axios.defaults.headers.common['Authorization']
    }
  }, [state.token])

  // Login user
  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' })

    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password })
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: res.data
      })

      toast.success('Login successful!')
      // Return the response data so callers can perform additional checks
      return res.data
    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error.response?.data?.message || 'Login failed'
      })
      toast.error(error.response?.data?.message || 'Login failed')
      // Re-throw so caller can handle
      throw error
    }
  }

  // Register user
  const register = async (userData) => {
    dispatch({ type: 'REGISTER_START' })

    try {
      const res = await axios.post(`${API_URL}/auth/register`, userData)
      
      dispatch({
        type: 'REGISTER_SUCCESS',
        payload: res.data
      })

      toast.success('Registration successful!')
      return res.data // Return the response data
    } catch (error) {
      dispatch({
        type: 'REGISTER_FAILURE',
        payload: error.response?.data?.message || 'Registration failed'
      })
      toast.error(error.response?.data?.message || 'Registration failed')
      // Re-throw so caller can handle
      throw error
    }
  }

  // Logout user
  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    toast.success('Logged out successfully')
  }

  // Update user profile
  const updateProfile = async (userData) => {
    try {
      const res = await axios.put(`${API_URL}/users/profile`, userData)
      dispatch({
        type: 'UPDATE_USER',
        payload: res.data
      })
      toast.success('Profile updated successfully')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile')
    }
  }

  // Clear errors
  const clearErrors = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const value = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
    clearErrors,
    isAdmin: state.user?.role === 'admin'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
