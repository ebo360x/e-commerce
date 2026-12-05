export default function SectionHeader({ label, title, action }) {
  return (
    <div className="section-header">
      <div>
        <span className="section-label">{label}</span>
        <h2 className="section-title">{title}</h2>
      </div>
      {action}
    </div>
  )
}
