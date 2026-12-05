import Breadcrumb from '../components/Breadcrumb.jsx'
import Services from '../components/Services.jsx'
import { ShopIcon, DollarIcon, BagIcon } from '../components/Icons.jsx'
import useProducts from '../hooks/useProducts.js'

const stats = [
  { icon: ShopIcon, value: '10.5k', text: 'Sellers active our site' },
  { icon: DollarIcon, value: '33k', text: 'Monthly Product Sale' },
  { icon: BagIcon, value: '45.5k', text: 'Customer active in our site' },
  { icon: DollarIcon, value: '25k', text: 'Anual gross sale in our site' },
]

const team = [
  { name: 'Sara Adel', role: 'Founder & Chairman' },
  { name: 'Omar Hassan', role: 'Managing Director' },
  { name: 'Mona Khaled', role: 'Product Designer' },
]

export default function About() {
  const { products } = useProducts()
  const collage = products.slice(0, 4)

  return (
    <div className="container page">
      <Breadcrumb current="About" />

      <section className="story">
        <div className="story-text">
          <h1>Our Story</h1>
          <p>
            Launched in 2015, Exclusive is South Asia's premier online shopping marketplace with an
            active presence in Bangladesh. Supported by wide range of tailored marketing, data and
            service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 millions
            customers across the region.
          </p>
          <p>
            Exclusive has more than 1 Million products to offer, growing at a very fast rate.
            Exclusive offers a diverse assortment in categories ranging from consumer electronics
            to fashion.
          </p>
        </div>
        <div className="story-image">
          {collage.map((p) => (
            <img key={p.id} src={p.image} alt={p.title} />
          ))}
        </div>
      </section>

      <section className="stats">
        {stats.map(({ icon: Icon, value, text }) => (
          <div key={text} className="stat-card">
            <div className="service-icon">
              <span>
                <Icon />
              </span>
            </div>
            <h3>{value}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="team">
        {team.map((member) => (
          <div key={member.name} className="team-member">
            <div className="team-avatar">
              {member.name
                .split(' ')
                .map((w) => w[0])
                .join('')}
            </div>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </section>

      <Services />
    </div>
  )
}
