import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

const technologies = [
  'React',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Tailwind CSS',
  'Node.js',
  'Python',
  'SQL',
  'Git & GitHub',
  'Vite',
  'Inteligência Artificial',
  'Vercel',
]

export default function Technology() {
  return (
    <section className="technology section" id="tecnologia">
      <div className="technology-background-number" aria-hidden="true">
        04
      </div>

      <Container>
        <ChapterDivider
          number="04"
          title="Capítulo IV"
          subtitle="Tecnologia"
        />

        <div className="technology-layout">
          <div className="technology-copy">
            <p className="technology-kicker">
              Da informação ao desenvolvimento
            </p>

            <h2 className="technology-title">
              Desenvolver software
              <span> é resolver problemas.</span>
            </h2>

            <p className="technology-intro">
              O desenvolvimento web representa a evolução natural do meu
              percurso. Depois de compreender como a informação é organizada,
              estruturada e utilizada pelas pessoas, surgiu a vontade de criar
              aplicações que transformassem esse conhecimento em soluções
              digitais funcionais, intuitivas e acessíveis.
            </p>

            <p className="technology-intro">
              Ao longo dos últimos anos aprofundei competências em React,
              JavaScript, Python, SQL, Git e desenvolvimento de aplicações web,
              consolidando uma base técnica que pretendo desenvolver através do
              Mestrado em Engenharia Informática e Tecnologia Web.
            </p>

            <blockquote className="technology-quote">
              Programar não é apenas escrever código. É compreender problemas,
              estruturar soluções e criar tecnologia capaz de gerar impacto.
            </blockquote>

            <div
              className="technology-stack"
              aria-label="Tecnologias e ferramentas"
            >
              {technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <article className="technology-github">
            <div className="technology-github-image-wrap">
              <img
                src="/images/tecnologia/github.png"
                alt="Perfil e projetos de Frederico Sampaio Pinto no GitHub"
                className="technology-github-image"
              />

              <div
                className="technology-github-glow"
                aria-hidden="true"
              />
            </div>

            <div className="technology-github-content">
              <div className="technology-github-meta">
                <span>Portefólio Técnico</span>
                <span>GitHub</span>
              </div>

              <h3>Projetos que demonstram evolução contínua.</h3>

              <p>
                Os repositórios publicados refletem um percurso de aprendizagem
                consistente em desenvolvimento web, aplicações React,
                programação, gestão da informação e utilização de tecnologias
                modernas para responder a problemas concretos.
              </p>

              <a
                href="https://github.com/Ger0nim0dx"
                target="_blank"
                rel="noopener noreferrer"
                className="technology-github-link"
              >
                Explorar GitHub
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}