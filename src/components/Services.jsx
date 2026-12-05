import { TruckIcon, HeadsetIcon, ShieldIcon } from './Icons.jsx'

const services = [
  { icon: TruckIcon, title: 'FREE AND FAST DELIVERY', text: 'Free delivery for all orders over $140' },
  { icon: HeadsetIcon, title: '24/7 CUSTOMER SERVICE', text: 'Friendly 24/7 customer support' },
  { icon: ShieldIcon, title: 'MONEY BACK GUARANTEE', text: 'We return money within 30 days' },
]

export default function Services() {
  return (
    <section className="services container">
      {services.map(({ icon: Icon, title, text }) => (
        <div className="service" key={title}>
          <div className="service-icon">
            <span>
              <Icon />
            </span>
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </section>
  )
}
