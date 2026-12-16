import { useContext } from 'react'
import { CartContext } from '../context/cart-context.js'

<<<<<<< HEAD
// Custom hook for reading the cart. It also gives a clear error if the provider is missing.
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return context
}
=======
export function useCart() {
  const ctx = useContext(CartContext)
  if (ctx === null) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return ctx
}
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
