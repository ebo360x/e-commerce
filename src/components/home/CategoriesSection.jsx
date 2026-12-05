import SectionHeader from '../SectionHeader.jsx'
import { getCategoryMeta } from './categoryMeta.js'

export default function CategoriesSection({ categories, active, onSelectCategory }) {
  return (
    <section className="container section">
      <SectionHeader label="Categories" title="Browse By Category" />
      <div className="category-grid">
        {categories.map((cat) => {
          const { label, icon: Icon } = getCategoryMeta(cat)
          return (
            <button
              key={cat}
              className={`category-card ${active === cat ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              <Icon width={56} height={56} strokeWidth={1.2} />
              <span>{label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
