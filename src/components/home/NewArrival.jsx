import SectionHeader from '../SectionHeader.jsx'
import { getCategoryMeta } from './categoryMeta.js'

export default function NewArrival({ products, onSelectCategory }) {
  const byCategory = new Map()
  ;[...products]
    .sort((a, b) => b.id - a.id)
    .forEach((p) => !byCategory.has(p.category) && byCategory.set(p.category, p))
  const items = [...byCategory.values()].slice(0, 4)

  return (
    <section className="container section">
      <SectionHeader label="Featured" title="New Arrival" />
      <div className="arrival-grid">
        {items.map((p, i) => (
          <div key={p.id} className={`arrival-card arrival-${i + 1}`}>
            <img src={p.image} alt={p.title} />
            <div className="arrival-info">
              <h3>{getCategoryMeta(p.category).label}</h3>
              <p>{p.title}</p>
              <button onClick={() => onSelectCategory(p.category)}>Shop Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
