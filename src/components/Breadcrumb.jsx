import { Link } from 'react-router-dom'

export default function Breadcrumb({ current }) {
  return (
    <nav className="breadcrumb">
      <Link to="/">Home</Link>
      <span>/</span>
      <span className="breadcrumb-current">{current}</span>
    </nav>
  )
}
