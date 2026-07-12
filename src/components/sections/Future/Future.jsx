import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

export default function Future() {
  return (
    <section className="future section" id="futuro">
      <div className="future-background-number" aria-hidden="true">
        07
      </div>

      <Container>
        <ChapterDivider
          number="07"
          title="Epílogo"
          subtitle="O Futuro"
        />

        <div className="future-layout">
          <div className="future-content">
            <p className="future-kicker">
              Da Palavra ao Código
            </p>

            <h2 className="future-title">
              Todas estas linguagens
              <span> convergem aqui.</span>
            </h2>

            <p className="future-text">
              Informação, cultura, escrita, gastronomia, comunicação e
              tecnologia nunca foram áreas isoladas. Foram diferentes formas
              de criar, organizar, comunicar e resolver problemas.
            </p>

            <p className="future-text">
              O Mestrado em Tecnologia Multimédia representa a oportunidade de
              aprofundar esta convergência e transformá-la num percurso
              profissional mais sólido, criativo e orientado para o impacto.
            </p>

            <blockquote className="future-quote">
              Nunca procurei apenas uma profissão. Procurei sempre novas formas
              de comunicar.
            </blockquote>

            <div className="future-actions">
              <a
                href="https://github.com/Ger0nim0dx"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Ver GitHub
              </a>

              <a href="/cv" className="btn btn-secondary">
                Ver Curriculum Vitae
              </a>

              <a
                href="mailto:fredericosampaiopinto@gmail.com"
                className="btn btn-secondary"
              >
                Contactar
              </a>
            </div>
          </div>

          <aside className="future-card">
            <p className="future-card-label">
              Candidatura
            </p>

            <h3>
              Mestrado em
              <span>Tecnologia Multimédia</span>
            </h3>

            <div className="future-card-divider" />

            <p>
              Um percurso construído entre conhecimento, criatividade,
              experiência e tecnologia.
            </p>

            <footer className="future-card-footer">
              <strong>Frederico Sampaio Pinto</strong>
              <span>Alijó · Vila Real · Portugal</span>
            </footer>
          </aside>
        </div>
      </Container>
    </section>
  )
}