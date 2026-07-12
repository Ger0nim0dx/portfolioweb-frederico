import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

const projectDetails = [
  {
    label: 'Problema',
    text: 'Processos dispersos e manuais na gestão de refeições, custos e informação operacional.',
  },
  {
    label: 'Solução',
    text: 'Aplicação web que centraliza dados e simplifica tarefas através de uma interface clara e acessível.',
  },
  {
    label: 'Tecnologias',
    text: 'React, Vite, Supabase, JavaScript, CSS e Vercel.',
  },
  {
    label: 'Resultado',
    text: 'Um produto funcional que liga desenvolvimento web, experiência do utilizador e impacto social.',
  },
]

export default function Projects() {
  return (
    <section className="projects section" id="projetos">
      <div className="projects-background-number" aria-hidden="true">
        05
      </div>

      <Container>
        <ChapterDivider
          number="05"
          title="Capítulo V"
          subtitle="Projetos Digitais"
        />

        <header className="projects-header">
          <p className="projects-kicker">
            Da ideia à implementação
          </p>

          <h2 className="projects-title">
            Resolver problemas
            <span> através do código.</span>
          </h2>

          <p className="projects-intro">
            Os projetos digitais permitiram-me aplicar competências técnicas,
            pensamento visual e organização da informação na construção de
            soluções concretas.
          </p>
        </header>

        <article className="project-feature">
          <div className="project-feature-visual">
            <div className="project-screen project-screen-primary">
              <img
                src="/images/ipss/dashboard.png"
                alt="Dashboard da aplicação IPSS Gestão"
              />
            </div>

            <div className="project-screen project-screen-secondary">
              <img
                src="/images/ipss/relatorios.png"
                alt="Área de relatórios da aplicação IPSS Gestão"
              />
            </div>

            <div className="project-visual-glow" aria-hidden="true" />
          </div>

          <div className="project-feature-content">
            <div className="project-meta">
              <span>Projeto em destaque</span>
              <span>Aplicação web</span>
            </div>

            <h3>IPSS Gestão</h3>

            <p className="project-description">
              Aplicação concebida para apoiar a gestão de refeições,
              utilizadores, custos e relatórios em instituições sociais.
            </p>

            <div className="project-details">
              {projectDetails.map((detail) => (
                <div className="project-detail" key={detail.label}>
                  <p>{detail.label}</p>
                  <span>{detail.text}</span>
                </div>
              ))}
            </div>

            <div className="project-actions">
              <a
                href="https://ipss-refeicoes.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Abrir aplicação
              </a>

              <a
                href="https://github.com/Ger0nim0dx"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Ver GitHub
              </a>
            </div>
          </div>
        </article>
      </Container>
    </section>
  )
}