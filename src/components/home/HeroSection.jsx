import { useEffect, useState } from 'react'
import { ArrowRight, ChevronRight } from '../Icons.jsx'
import { getCategoryMeta } from './categoryMeta.js'

export default function HeroSection({ products, categories, onSelectCategory }) {
  const slides = [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 5)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4000)
    return () => clearInterval(id)
  }, [slides.length])

  const slide = slides[current]

  return (
    <section className="hero container">
      <aside className="hero-categories">
        {categories.map((cat) => (
          <button key={cat} onClick={() => onSelectCategory(cat)}>
            {getCategoryMeta(cat).label}
            <ChevronRight width={18} height={18} />
          </button>
        ))}
      </aside>

      <div className="hero-banner">
        <div className="hero-text">
          <span className="hero-tag">{getCategoryMeta(slide.category).label}</span>
          <h1>Up to 10% off Voucher</h1>
          <p className="hero-product-name">{slide.title}</p>
          <button className="hero-link" onClick={() => onSelectCategory(slide.category)}>
            Shop Now <ArrowRight width={20} height={20} />
          </button>
        </div>
        <div className="hero-image">
          <img key={slide.id} src={slide.image} alt={slide.title} />
        </div>
        <div className="hero-dots">
          {slides.map((s, i) => (
            <button
              key={s.id}
              className={i === current ? 'active' : ''}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
