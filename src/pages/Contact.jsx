import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb.jsx'
import { PhoneIcon, MailIcon } from '../components/Icons.jsx'

const empty = { name: '', email: '', phone: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Name, email and phone are required')
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email')
      return
    }
    setError('')
    setSent(true)
    setForm(empty)
  }

  return (
    <div className="container page">
      <Breadcrumb current="Contact" />

      <section className="contact">
        <div className="contact-info">
          <div className="contact-block">
            <div className="contact-title">
              <span className="contact-icon">
                <PhoneIcon width={20} height={20} />
              </span>
              <h3>Call To Us</h3>
            </div>
            <p>We are available 24/7, 7 days a week.</p>
            <p>Phone: +8801611112222</p>
          </div>
          <hr />
          <div className="contact-block">
            <div className="contact-title">
              <span className="contact-icon">
                <MailIcon width={20} height={20} />
              </span>
              <h3>Write To US</h3>
            </div>
            <p>Fill out our form and we will contact you within 24 hours.</p>
            <p>Emails: customer@exclusive.com</p>
            <p>Emails: support@exclusive.com</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-row">
            <input name="name" placeholder="Your Name *" value={form.name} onChange={handleChange} />
            <input
              name="email"
              type="email"
              placeholder="Your Email *"
              value={form.email}
              onChange={handleChange}
            />
            <input
              name="phone"
              type="tel"
              placeholder="Your Phone *"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <textarea
            name="message"
            placeholder="Your Message"
            rows={8}
            value={form.message}
            onChange={handleChange}
          />
          {error && <p className="form-error">{error}</p>}
          {sent && <p className="form-success">Thanks! Your message has been sent.</p>}
          <button className="btn" type="submit">
            Send Message
          </button>
        </form>
      </section>
    </div>
  )
}
