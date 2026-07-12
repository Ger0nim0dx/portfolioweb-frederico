export default function Heading({
    eyebrow,
    title,
    text,
    align = 'left',
  }) {
    return (
      <header className={`heading heading-${align}`}>
        {eyebrow && (
          <p className="heading-eyebrow">
            {eyebrow}
          </p>
        )}
  
        <h2 className="heading-title">
          {title}
        </h2>
  
        {text && (
          <p className="heading-text">
            {text}
          </p>
        )}
      </header>
    )
  }