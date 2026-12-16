<<<<<<< HEAD
import { Link } from 'react-router'
=======
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
<<<<<<< HEAD
    return (
      <section>
        <h2 className="section-title">My orders</h2>
        <p className="muted">No orders yet. <Link to="/">Browse vendors</Link></p>
      </section>
    )
=======
    return <p className="muted">No orders yet.</p>
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
  }

  return (
    <section>
<<<<<<< HEAD
      <h2 className="section-title">My orders</h2>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              Pickup {order.pickupTime} · Mahallah {order.mahallah}
            </p>
            <p className="muted">
              {order.lines.map((l) => `${l.qty}× ${l.item.name}`).join(', ')}
            </p>
            <p className="price">RM {order.total.toFixed(2)}</p>
          </li>
        ))}
      </ul>
=======
      <h2 className="section-title">My Orders</h2>
      {orders.map((order) => (
        <div className="card order" key={order.id}>
          <p><strong>Pickup at {order.pickupTime}</strong> · Mahallah {order.mahallah}</p>
          <p className="muted">
            For {order.name} · placed {new Date(order.placedAt).toLocaleString()}
          </p>
          <ul>
            {order.lines.map((l) => (
              <li key={l.item.id}>{l.qty} × {l.item.name}</li>
            ))}
          </ul>
          <p className="cart-total">Total: RM {order.total.toFixed(2)}</p>
        </div>
      ))}
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
    </section>
  )
}

<<<<<<< HEAD
export default OrdersPage
=======
export default OrdersPage
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
