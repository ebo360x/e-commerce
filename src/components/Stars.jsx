import { StarIcon } from './Icons.jsx'

export default function Stars({ rate = 0, count }) {
  const rounded = Math.round(rate)
  return (
    <div className="stars" title={`${rate} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} filled={n <= rounded} />
      ))}
      {count !== undefined && <span className="stars-count">({count})</span>}
    </div>
  )
}
