export default function Loader({ error }) {
  if (error) return <p className="status-message error">Could not load products: {error}</p>
  return (
    <div className="status-message">
      <span className="spinner" /> Loading products...
    </div>
  )
}
