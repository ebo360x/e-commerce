import { MonitorIcon, GemIcon, ShirtIcon, DressIcon, BagIcon } from '../Icons.jsx'

const meta = {
  electronics: { label: 'Electronics', icon: MonitorIcon },
  jewelery: { label: 'Jewelery', icon: GemIcon },
  "men's clothing": { label: "Men's Fashion", icon: ShirtIcon },
  "women's clothing": { label: "Woman's Fashion", icon: DressIcon },
}

export const getCategoryMeta = (cat) =>
  meta[cat] || { label: cat.replace(/\b\w/g, (c) => c.toUpperCase()), icon: BagIcon }
