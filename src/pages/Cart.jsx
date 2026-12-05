import { useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { useCart } from '../context/CartContext.jsx'
import { TrashIcon } from '../components/Icons.jsx'

export default function Cart() {
  const { items, total, updateQuantity, removeFromCart, clearCart } = useCart()
  const [coupon, setCoupon] = useState('')
  const [checkedOut, setCheckedOut] = useState(false)

  if (checkedOut) {
    return (
      <div className="container page">
        <Breadcrumb current="Cart" />
        <div className="empty-cart">
          <h2>Thank you for your order!</h2>
          <Link to="/" className="btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (!items.length) {
    return (
      <div className="container page">
        <Breadcrumb current="Cart" />
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <Link to="/" className="btn">
            Return To Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <Breadcrumb current="Cart" />

      <div className="cart-table">
        <div className="cart-row cart-head">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
        </div>
        {items.map((item) => (
          <div key={item.id} className="cart-row">
            <div className="cart-product">
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove item"
              >
                <TrashIcon width={18} height={18} />
              </button>
              <img src={item.image} alt={item.title} />
              <span title={item.title}>{item.title}</span>
            </div>
            <span data-label="Price">${item.price.toFixed(2)}</span>
            <div className="qty" data-label="Quantity">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <span>{String(item.quantity).padStart(2, '0')}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <span data-label="Subtotal">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="cart-buttons">
        <Link to="/" className="btn btn-outline">
          Return To Shop
        </Link>
        <button className="btn btn-outline" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

      <div className="cart-bottom">
        <form className="coupon" onSubmit={(e) => e.preventDefault()}>
          <input
            placeholder="Coupon Code"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
          />
          <button className="btn" type="submit">
            Apply Coupon
          </button>
        </form>

        <div className="cart-total">
          <h3>Cart Total</h3>
          <div className="total-line">
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="total-line">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="total-line">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            className="btn"
            onClick={() => {
              clearCart()
              setCheckedOut(true)
            }}
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  )
}
