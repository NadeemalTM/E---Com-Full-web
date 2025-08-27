import { createContext, useContext, useReducer, useEffect } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext()

// Cart reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload.items || [],
        total: action.payload.total || 0,
        itemCount: action.payload.itemCount || 0,
      }
    
    case 'ADD_TO_CART': {
      const existingItem = state.items.find(
        item => item.product._id === action.payload.product._id &&
                item.size === action.payload.size &&
                item.color === action.payload.color
      )

      let newItems
      if (existingItem) {
        newItems = state.items.map(item =>
          item.product._id === action.payload.product._id &&
          item.size === action.payload.size &&
          item.color === action.payload.color
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        )
      } else {
        newItems = [...state.items, action.payload]
      }

      const newTotal = newItems.reduce((total, item) => total + (item.price * item.quantity), 0)
      const newItemCount = newItems.reduce((count, item) => count + item.quantity, 0)

      return {
        ...state,
        items: newItems,
        total: newTotal,
        itemCount: newItemCount,
      }
    }

    case 'REMOVE_FROM_CART': {
      const newItems = state.items.filter(item => item.id !== action.payload)
      const newTotal = newItems.reduce((total, item) => total + (item.price * item.quantity), 0)
      const newItemCount = newItems.reduce((count, item) => count + item.quantity, 0)

      return {
        ...state,
        items: newItems,
        total: newTotal,
        itemCount: newItemCount,
      }
    }

    case 'UPDATE_QUANTITY': {
      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      )
      const newTotal = newItems.reduce((total, item) => total + (item.price * item.quantity), 0)
      const newItemCount = newItems.reduce((count, item) => count + item.quantity, 0)

      return {
        ...state,
        items: newItems,
        total: newTotal,
        itemCount: newItemCount,
      }
    }

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        total: 0,
        itemCount: 0,
      }

    default:
      return state
  }
}

// Initial state
const initialState = {
  items: [],
  total: 0,
  itemCount: 0,
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart)
        dispatch({ type: 'LOAD_CART', payload: cartData })
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state))
  }, [state])

  // Add item to cart
  const addToCart = (product, quantity = 1, size = '', color = '') => {
    const price = product.discountPrice || product.price
    const cartItem = {
      id: `${product._id}-${size}-${color}`,
      product,
      quantity,
      size,
      color,
      price,
    }

    dispatch({ type: 'ADD_TO_CART', payload: cartItem })
    toast.success('Item added to cart!')
  }

  // Remove item from cart
  const removeFromCart = (itemId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: itemId })
    toast.success('Item removed from cart')
  }

  // Update item quantity
  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }

    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id: itemId, quantity }
    })
  }

  // Clear entire cart
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
    toast.success('Cart cleared')
  }

  // Get item count for a specific product
  const getItemQuantity = (productId, size, color) => {
    const item = state.items.find(
      item => item.product._id === productId &&
              item.size === size &&
              item.color === color
    )
    return item ? item.quantity : 0
  }

  // Check if item is in cart
  const isInCart = (productId, size = '', color = '') => {
    return state.items.some(
      item => item.product._id === productId &&
              item.size === size &&
              item.color === color
    )
  }

  // Calculate totals
  const getCartTotals = () => {
    const subtotal = state.total
    const tax = subtotal * 0.08 // 8% tax
    const shipping = subtotal > 75 ? 0 : 10 // Free shipping over $75
    const total = subtotal + tax + shipping

    return {
      subtotal: Number(subtotal.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      shipping: Number(shipping.toFixed(2)),
      total: Number(total.toFixed(2)),
    }
  }

  const value = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemQuantity,
    isInCart,
    getCartTotals,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export default CartContext
