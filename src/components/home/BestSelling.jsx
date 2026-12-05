import SectionHeader from '../SectionHeader.jsx'
import ProductCard from '../ProductCard.jsx'

export default function BestSelling({ products, onViewAll }) {
  const best = [...products].sort((a, b) => b.rating.count - a.rating.count).slice(0, 4)

  return (
    <section className="container section">
      <SectionHeader
        label="This Month"
        title="Best Selling Products"
        action={
          <button className="btn" onClick={onViewAll}>
            View All
          </button>
        }
      />
      <div className="product-grid">
        {best.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
