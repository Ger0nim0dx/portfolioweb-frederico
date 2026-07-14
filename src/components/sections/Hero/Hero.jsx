import Button from '../../../ui/Button'
import Container from '../../common/Container'

const disciplines = [
  'Informação',
  'Cultura',
  'Gastronomia',
  'Tecnologia',
]

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-glow hero-glow-primary" aria-hidden="true" />
      <div className="hero-glow hero-glow-secondary" aria-hidden="true" />

      <Container className="hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-eyebrow">
              Candidatura ao Mestrado em Tecnologia Multimédia
            </p>

            <p className="hero-name">
              Frederico Sampaio Pinto
            </p>

            <h1 className="hero-title" id="hero-title">
              <span>Da Palavra</span>
              <span className="hero-title-accent">ao Código</span>
            </h1>

            <p className="hero-intro">
              Um percurso que cruza conhecimento, narrativa, imagem e tecnologia
              para criar experiências digitais com significado.
            </p>

            <ul className="hero-disciplines" aria-label="Áreas do percurso">
              {disciplines.map((discipline) => (
                <li key={discipline}>{discipline}</li>
              ))}
            </ul>

            <div className="hero-actions">
              <Button href="#conhecimento">
                Descobrir o percurso
              </Button>

              <Button href="/cv" variant="secondary">
                Ver CV
              </Button>

              <Button href="/carta" variant="secondary">
                Carta de Motivação
              </Button>

              <Button
                href="https://github.com/Ger0nim0dx"
                variant="secondary"
              >
                GitHub
              </Button>
            </div>
          </div>

          <div className="hero-portrait" aria-label="Retrato de Frederico Sampaio Pinto">
            <div className="hero-portrait-frame">
              <img
                src="/images/perfil/retrato2.png"
                alt="Frederico Sampaio Pinto"
                className="hero-portrait-image"
              />

              <div className="hero-portrait-overlay" aria-hidden="true" />

              <div className="hero-portrait-caption">
                <span>Ciência da Informação</span>
                <strong>→ Tecnologia Multimédia</strong>
              </div>
            </div>

            <div className="hero-portrait-mark" aria-hidden="true">
              01
            </div>
          </div>
        </div>
      </Container>

      <a className="hero-scroll" href="#conhecimento">
        <span>Percorrer</span>
      </a>
    </section>
  )
}
