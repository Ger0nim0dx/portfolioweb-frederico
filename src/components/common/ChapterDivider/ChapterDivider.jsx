import './ChapterDivider.css'

export default function ChapterDivider({
  number,
  title,
  subtitle,
}) {
  return (
    <div className="chapter-divider">

      <div className="chapter-divider-line" />

      <span className="chapter-divider-number">
        {number}
      </span>

      <p className="chapter-divider-title">
        {title}
      </p>

      <h2 className="chapter-divider-subtitle">
        {subtitle}
      </h2>

    </div>
  )
}