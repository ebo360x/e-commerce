import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb.jsx'

export default function NotFound() {
  return (
    <div className="container page">
      <Breadcrumb current="404 Error" />
      <div className="not-found">
        <h1>404 Not Found</h1>
        <p>Your visited page not found. You may go home page.</p>
        <Link to="/" className="btn">
          Back to home page
        </Link>
      </div>
    </div>
  )
}
