<<<<<<< HEAD
// MenuItemCard gets one item through props and reports clicks upward through onAdd.
function MenuItemCard({ item, onAdd }) {
  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
=======
function MenuItemCard( { item, onAdd }) {
 
  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button className="btn" onClick={() => onAdd(item)}>
        Add to cart
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
      </button>
    </article>
  )
}
<<<<<<< HEAD

export default MenuItemCard
=======
 
export default MenuItemCard
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
