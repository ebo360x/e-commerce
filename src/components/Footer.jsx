import { Link } from 'react-router-dom'
import { SendIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="footer-logo">Exclusive</h3>
          <h4>Subscribe</h4>
          <p>Get 10% off your first order</p>
          <form className="subscribe" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" />
            <button type="submit" aria-label="Subscribe">
              <SendIcon />
            </button>
          </form>
        </div>

        <div>
          <h4>Support</h4>
          <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>

        <div>
          <h4>Account</h4>
          <Link to="/login">Login / Register</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/">Shop</Link>
        </div>

        <div>
          <h4>Quick Link</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms Of Use</a>
          <a href="#">FAQ</a>
        </div>
      </div>
      <p className="copyright">&copy; Copyright Exclusive {new Date().getFullYear()}. All right reserved</p>
    </footer>
  )
}
