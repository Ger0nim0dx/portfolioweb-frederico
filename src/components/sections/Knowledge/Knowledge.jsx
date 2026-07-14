import Container from '../../common/Container'

const knowledgeAreas = [
  {
    number: '01',
    title: 'Ciências da Informação',
    text: 'Organização, estruturação e gestão do conhecimento como base para a transformação digital.',
  },
  {
    number: '02',
    title: 'Literacia Digital',
    text: 'Experiência na mediação da informação, pensamento crítico e utilização das tecnologias em diferentes contextos.',
  },
  {
    number: '03',
    title: 'Comunicação',
    text: 'Capacidade de comunicar ideias complexas de forma clara, acessível e orientada para diferentes públicos.',
  },
  {
    number: '04',
    title: 'Pensamento Analítico',
    text: 'A organização da informação desenvolveu competências de análise, resolução de problemas e desenho de soluções.',
  },
]

export default function Knowledge() {
  return (
    <section className="knowledge section" id="conhecimento">
      <Container>
        <div className="knowledge-grid">
          <div className="knowledge-image-wrap">
            <img
              src="/images/biblioteca/biblioteca.jpg"
              alt="Percurso em Ciências da Informação"
              className="knowledge-image"
            />

            <div className="knowledge-image-overlay" />

            <p className="knowledge-image-caption">
              O início de um percurso ligado ao conhecimento e à informação.
            </p>
          </div>

          <div className="knowledge-content">
            <p className="heading-eyebrow">
              Capítulo I — O Conhecimento
            </p>

            <h2 className="knowledge-title">
              Antes do código,
              <span> aprendi a organizar conhecimento.</span>
            </h2>

            <p className="knowledge-intro">
              A Licenciatura em Ciências da Informação e da Documentação deu-me
              uma base sólida na organização, estruturação e gestão da
              informação. Aprendi que a tecnologia só cria verdadeiro valor
              quando torna o conhecimento mais acessível, compreensível e útil
              para as pessoas.
            </p>

            <p className="knowledge-quote">
              Foi na organização da informação que desenvolvi a capacidade de
              estruturar problemas. Hoje aplico esse mesmo princípio ao
              desenvolvimento de soluções digitais.
            </p>

            <div className="knowledge-areas">
              {knowledgeAreas.map((area) => (
                <article className="knowledge-card" key={area.title}>
                  <span className="knowledge-card-number">
                    {area.number}
                  </span>

                  <h3>{area.title}</h3>

                  <p>{area.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}