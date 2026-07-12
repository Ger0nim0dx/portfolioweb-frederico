import Container from './Container'

export default function Section({
  children,
  id,
  className = '',
  containerClassName = '',
}) {
  return (
    <section id={id} className={`section ${className}`}>
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  )
}