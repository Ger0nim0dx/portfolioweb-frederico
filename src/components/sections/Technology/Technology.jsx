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
  'Figma',
  'Canva',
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
              Da informação à interação
            </p>

            <h2 className="technology-title">
              Construir também
              <span> é comunicar.</span>
            </h2>

            <p className="technology-intro">
              A programação tornou-se uma extensão natural do meu percurso.
              Depois de organizar informação, criar conteúdos e desenvolver
              experiências para diferentes públicos, surgiu a vontade de
              transformar ideias em soluções digitais funcionais, acessíveis e
              centradas nas pessoas.
            </p>

            <blockquote className="technology-quote">
              O código é uma linguagem. O seu valor está naquilo que permite
              compreender, criar e resolver.
            </blockquote>

            <div className="technology-stack" aria-label="Tecnologias e ferramentas">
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

              <div className="technology-github-glow" aria-hidden="true" />
            </div>

            <div className="technology-github-content">
              <div className="technology-github-meta">
                <span>Portefólio técnico</span>
                <span>GitHub</span>
              </div>

              <h3>Ideias transformadas em projetos.</h3>

              <p>
                Repositórios, experiências e aplicações que documentam a
                evolução do meu percurso em desenvolvimento web, dados e
                inteligência artificial.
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