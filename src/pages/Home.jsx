import { useEffect, useMemo, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import useProducts from '../hooks/useProducts.js'
import Loader from '../components/Loader.jsx'
import HeroSection from '../components/home/HeroSection.jsx'
import CategoriesSection from '../components/home/CategoriesSection.jsx'
import BestSelling from '../components/home/BestSelling.jsx'
import MusicBanner from '../components/home/MusicBanner.jsx'
import ExploreProducts from '../components/home/ExploreProducts.jsx'
import NewArrival from '../components/home/NewArrival.jsx'
import Services from '../components/Services.jsx'

export default function Home() {
  const { products, loading, error } = useProducts()
  const [category, setCategory] = useState('all')
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') || ''
  const { hash } = useLocation()

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products])

  useEffect(() => {
    if (hash === '#explore' && !loading) {
      document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash, loading, search])

  const selectCategory = (cat) => {
    setCategory(cat)
    if (search) setSearchParams({})
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })
  }

  if (loading || error) {
    return (
      <div className="container">
        <Loader error={error} />
      </div>
    )
  }

  return (
    <div className="home">
      <HeroSection products={products} categories={categories} onSelectCategory={selectCategory} />
      <CategoriesSection
        categories={categories}
        active={category}
        onSelectCategory={selectCategory}
      />
      <BestSelling products={products} onViewAll={() => selectCategory('all')} />
      <MusicBanner product={products.find((p) => p.category === 'electronics') || products[0]} />
      <ExploreProducts
        products={products}
        categories={categories}
        category={category}
        setCategory={setCategory}
        search={search}
        clearSearch={() => setSearchParams({})}
      />
      <NewArrival products={products} onSelectCategory={selectCategory} />
      <Services />
    </div>
  )
}
