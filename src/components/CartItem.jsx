<<<<<<< HEAD
// One row in the cart. It shows data and reports button clicks upward; it owns no state.
function CartItem({ line, onChangeQty, onRemove }) {
  const { item, qty } = line
=======
import { useCart } from '../hooks/useCart.js'

function CartItem({ line }) {
  const { item, qty } = line
  const { changeQty, removeFromCart } = useCart()

>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">RM {item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
<<<<<<< HEAD
        <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => onChangeQty(item.id, -1)}>−</button>
        <span>{qty}</span>
        <button type="button" aria-label={`Add one ${item.name}`} onClick={() => onChangeQty(item.id, 1)}>+</button>
      </div>
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
      <button type="button" className="link danger" onClick={() => onRemove(item.id)}>Remove</button>
=======
        <button type="button" onClick={() => changeQty(item.id, -1)}>−</button>
        <span>{qty}</span>
        <button type="button" onClick={() => changeQty(item.id, 1)}>+</button>
      </div>
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
      <button
        type="button"
        className="link danger"
        onClick={() => removeFromCart(item.id)}
      >
        Remove
      </button>
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
    </li>
  )
}

<<<<<<< HEAD
export default CartItem
=======
export default CartItem
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
