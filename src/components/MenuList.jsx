import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'

<<<<<<< HEAD
// MenuList gets addToCart from context instead of an onAdd prop.
=======
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
function MenuList({ items }) {
  const { addToCart } = useCart()

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
      ))}
    </div>
  )
}

<<<<<<< HEAD
export default MenuList
=======
export default MenuList
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
