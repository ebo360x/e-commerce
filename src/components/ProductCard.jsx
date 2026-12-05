import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import Stars from './Stars.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} loading="lazy" />
        <button className="add-to-cart" onClick={handleAdd}>
          {added ? 'Added ✓' : 'Add To Cart'}
        </button>
      </div>
      <h3 className="product-title" title={product.title}>
        {product.title}
      </h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <Stars rate={product.rating?.rate} count={product.rating?.count} />
    </article>
  )
}
