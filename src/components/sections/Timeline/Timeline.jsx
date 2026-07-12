import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

const timelineItems = [
  {
    year: '2001–2002',
    title: 'Associação de Estudantes',
    text: 'Vice-presidente da Associação de Estudantes da Escola Secundária de Alijó, numa primeira experiência de participação cívica, representação e liderança.',
  },
  {
    year: '2012',
    title: 'Ciências da Informação',
    text: 'Conclusão da licenciatura em Ciências da Informação e da Documentação, com foco em bibliotecas, documentação, educação e leitura.',
  },
  {
    year: '2013–2015',
    title: 'Biblioteca e Cultura',
    text: 'Promoção da leitura, dinamização cultural e contacto direto com públicos e comunidades em contexto de biblioteca.',
  },
  {
    year: '2014–2015',
    title: 'Escrita e Projetos Editoriais',
    text: 'Participação em projetos de escrita, publicação e intervenção cultural, ligando palavra, criatividade e cidadania.',
  },
  {
    year: '2016–2017',
    title: 'Curso Intensivo de Cozinha',
    text: 'Formação na ACPP, articulando técnica, planeamento, produção, estética e experiência gastronómica.',
  },
  {
    year: '2019–Presente',
    title: 'Formação Profissional',
    text: 'Conceção de conteúdos, recursos pedagógicos e formação de adultos em áreas digitais, alimentação, gestão e documentação.',
  },
  {
    year: '2022–2026',
    title: 'FredFood',
    text: 'Gestão operacional, fotografia gastronómica, branding, redes sociais e produção de conteúdos digitais.',
  },
  {
    year: '2026',
    title: 'Web, IA e Multimédia',
    text: 'Desenvolvimento de aplicações em React, exploração de inteligência artificial e candidatura ao Mestrado em Tecnologia Multimédia.',
  },
]

export default function Timeline() {
  return (
    <section className="timeline section" id="percurso">
      <div className="timeline-background-number" aria-hidden="true">
        06
      </div>

      <Container>
        <ChapterDivider
          number="06"
          title="Capítulo VI"
          subtitle="Percurso"
        />

        <header className="timeline-header">
          <p className="timeline-kicker">
            Uma evolução construída por etapas
          </p>

          <h2 className="timeline-title">
            O percurso não foi linear.
            <span> Foi acumulativo.</span>
          </h2>

          <p className="timeline-intro">
            Cada experiência acrescentou uma nova linguagem: informação,
            cultura, escrita, gastronomia, formação, imagem e tecnologia.
          </p>
        </header>

        <div className="timeline-list">
          {timelineItems.map((item, index) => (
            <article className="timeline-item" key={`${item.year}-${item.title}`}>
              <div className="timeline-marker" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="timeline-year">
                {item.year}
              </div>

              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}