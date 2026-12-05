import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { SearchIcon, CartIcon, LogoutIcon } from './Icons.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/contact', label: 'Contact' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const { count } = useCart()
  const { isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    const term = search.trim()
    navigate(term ? `/?search=${encodeURIComponent(term)}#explore` : '/#explore')
    setOpen(false)
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Exclusive
        </Link>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          {!isLoggedIn && (
            <NavLink to="/login" onClick={() => setOpen(false)}>
              Login
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="What are you looking for?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" aria-label="Search">
              <SearchIcon />
            </button>
          </form>

          <Link to="/cart" className="icon-btn cart-link" aria-label="Cart">
            <CartIcon />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>

          {isLoggedIn && (
            <button className="icon-btn" onClick={logout} aria-label="Logout" title="Logout">
              <LogoutIcon />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
