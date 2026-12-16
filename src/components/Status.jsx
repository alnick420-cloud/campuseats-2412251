<<<<<<< HEAD
// Small components for the three states of fetched data.
export function Loading() {
  return <p className="muted" role="status">Loading…</p>
=======
export function Loading() {
  return <p className="muted" role="status">Loading menus…</p>
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="card error" role="alert">
      <p>Could not load menus: {message}</p>
      <button className="btn" onClick={onRetry}>Try again</button>
    </div>
  )
<<<<<<< HEAD
}
=======
}
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
