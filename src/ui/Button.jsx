export default function Button({
    children,
    href,
    variant = "primary",
  }) {
    const className = `btn btn-${variant}`
  
    if (href) {
      return (
        <a href={href} className={className}>
          {children}
        </a>
      )
    }
  
    return (
      <button className={className}>
        {children}
      </button>
    )
  }