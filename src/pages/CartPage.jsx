<<<<<<< HEAD
import { useNavigate } from 'react-router'
=======
import { Link, useNavigate } from 'react-router'
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
import { useCart } from '../hooks/useCart.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

function CartPage() {
<<<<<<< HEAD
  const { cart, total, changeQty, removeFromCart, placeOrder } = useCart()
=======
  const { cart, total, placeOrder } = useCart()
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
  const navigate = useNavigate()

  function handlePlaceOrder(details) {
    placeOrder(details)
<<<<<<< HEAD
    navigate('/orders') // move to another page from code, not from a click on a link
=======
    navigate('/orders')
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
  }

  if (cart.length === 0) {
    return (
<<<<<<< HEAD
      <section>
        <h2 className="section-title">Your cart</h2>
        <p className="muted">Your cart is empty. Pick something from a menu first.</p>
      </section>
=======
      <p className="muted">
        Your cart is empty. <Link to="/">Pick something from a menu first.</Link>
      </p>
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
    )
  }

  return (
<<<<<<< HEAD
    <section>
=======
    <div>
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
      <h2 className="section-title">Your cart</h2>
      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
<<<<<<< HEAD
              <CartItem key={line.item.id} line={line} onChangeQty={changeQty} onRemove={removeFromCart} />
=======
              <CartItem key={line.item.id} line={line} />
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
            ))}
          </ul>
          <p className="cart-total">Total: RM {total.toFixed(2)}</p>
        </div>
        <CheckoutForm onPlaceOrder={handlePlaceOrder} />
      </div>
<<<<<<< HEAD
    </section>
  )
}

export default CartPage
=======
    </div>
  )
}

export default CartPage
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
