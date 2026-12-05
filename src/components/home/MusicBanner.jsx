import { useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext.jsx'

const TARGET = Date.now() + 5 * 24 * 60 * 60 * 1000

function getTimeLeft() {
  const diff = Math.max(0, TARGET - Date.now())
  return {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor((diff / 3600000) % 24),
    Minutes: Math.floor((diff / 60000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function MusicBanner({ product }) {
  const { addToCart } = useCart()
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="container section">
      <div className="music-banner">
        <div className="music-text">
          <span className="music-tag">Categories</span>
          <h2>Enhance Your Music Experience</h2>
          <div className="countdown">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="countdown-item">
                <strong>{String(value).padStart(2, '0')}</strong>
                <span>{unit}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-green" onClick={() => addToCart(product)}>
            Buy Now!
          </button>
        </div>
        <div className="music-image">
          <img src={product.image} alt={product.title} />
        </div>
      </div>
    </section>
  )
}
