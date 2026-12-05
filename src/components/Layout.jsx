import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <div className="top-header">
        <p>
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
          <Link to="/#explore">ShopNow</Link>
        </p>
      </div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
