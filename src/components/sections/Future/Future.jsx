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
              Todas estas experiências
              <span> convergem aqui.</span>
            </h2>

            <p className="future-text">
              A organização da informação, a comunicação, a criatividade e a
              tecnologia nunca foram áreas independentes no meu percurso.
              Representam diferentes formas de compreender problemas,
              estruturar conhecimento e desenvolver soluções com impacto.
            </p>

            <p className="future-text">
              O Mestrado em Engenharia Informática e Tecnologia Web representa
              o passo seguinte desta evolução. Pretendo consolidar competências
              em engenharia de software, desenvolvimento web, inteligência
              artificial e sistemas digitais, contribuindo para a criação de
              aplicações inovadoras, acessíveis e orientadas para as
              necessidades das pessoas e das organizações.
            </p>

            <blockquote className="future-quote">
              Nunca procurei apenas aprender tecnologia. Procurei compreender
              como a tecnologia pode melhorar a forma como as pessoas acedem,
              utilizam e transformam a informação.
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
              <span>Engenharia Informática e Tecnologia Web</span>
            </h3>

            <div className="future-card-divider" />

            <p>
              Um percurso construído entre conhecimento, inovação,
              desenvolvimento web e tecnologia, preparado para enfrentar os
              desafios da transformação digital.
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