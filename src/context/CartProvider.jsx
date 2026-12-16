import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

<<<<<<< HEAD
// CartProvider owns the cart and the orders, and shares them with every component below it.
// No more passing cart props through Header, pages and lists (prop drilling).
export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)
      if (existing) {
        return prev.map((line) => (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
=======
function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])

  // derived, never stored
  const count = cart.reduce((sum, l) => sum + l.qty, 0)
  const total = cart.reduce((sum, l) => sum + l.item.price * l.qty, 0)

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((l) => l.item.id === item.id)
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l
        )
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
      }
      return [...prev, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
<<<<<<< HEAD
        .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0),
=======
        .map((l) => (l.item.id === itemId ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
    )
  }

  function removeFromCart(itemId) {
<<<<<<< HEAD
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
=======
    setCart((prev) => prev.filter((l) => l.item.id !== itemId))
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
  }

  function placeOrder(details) {
    const order = {
<<<<<<< HEAD
      id: `ord-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...details,
      lines: cart,
      total: cart.reduce((sum, line) => sum + line.item.price * line.qty, 0),
    }
    setOrders((prev) => [order, ...prev])
    setCart([])
    return order
  }

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  const value = { cart, orders, count, total, addToCart, changeQty, removeFromCart, placeOrder }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
=======
      id: Date.now(),
      ...details,                 // name, mahallah, pickupTime
      lines: cart,
      total,
      placedAt: new Date().toISOString(),
    }
    setOrders((prev) => [order, ...prev])
    setCart([])
  }

  const value = {
    cart, orders, count, total,
    addToCart, changeQty, removeFromCart, placeOrder,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
