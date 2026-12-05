import { useState } from 'react'
import SectionHeader from '../SectionHeader.jsx'
import ProductCard from '../ProductCard.jsx'
import { getCategoryMeta } from './categoryMeta.js'

const INITIAL_COUNT = 8

export default function ExploreProducts({
  products,
  categories,
  category,
  setCategory,
  search,
  clearSearch,
}) {
  const [showAll, setShowAll] = useState(false)

  const filtered = products.filter((p) => {
    const matchCategory = category === 'all' || p.category === category
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT)

  return (
    <section className="container section" id="explore">
      <SectionHeader label="Our Products" title="Explore Our Products" />

      <div className="filters">
        {['all', ...categories].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'all' ? 'All' : getCategoryMeta(cat).label}
          </button>
        ))}
      </div>

      {search && (
        <p className="search-info">
          Results for "<strong>{search}</strong>" ({filtered.length}){' '}
          <button onClick={clearSearch}>Clear</button>
        </p>
      )}

      {visible.length ? (
        <div className="product-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="status-message">No products found.</p>
      )}

      {filtered.length > INITIAL_COUNT && (
        <div className="center">
          <button className="btn" onClick={() => setShowAll((s) => !s)}>
            {showAll ? 'Show Less' : 'View All Products'}
          </button>
        </div>
      )}
    </section>
  )
}
