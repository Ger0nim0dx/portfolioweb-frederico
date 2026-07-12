import Container from '../../common/Container'

const knowledgeAreas = [
  {
    number: '01',
    title: 'Ciência da Informação',
    text: 'Organização, preservação e acesso ao conhecimento.',
  },
  {
    number: '02',
    title: 'Bibliotecas',
    text: 'Mediação, literacia e relação com diferentes públicos.',
  },
  {
    number: '03',
    title: 'Escrita',
    text: 'Narrativa, criatividade e comunicação de ideias.',
  },
  {
    number: '04',
    title: 'Formação',
    text: 'Criação de conteúdos e adaptação da mensagem a cada contexto.',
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
              alt="Experiência em contexto de biblioteca"
              className="knowledge-image"
            />

            <div className="knowledge-image-overlay" />

            <p className="knowledge-image-caption">
              Biblioteca Manuel da Fonseca
            </p>
          </div>

          <div className="knowledge-content">
            <p className="heading-eyebrow">
              Capítulo I — O Conhecimento
            </p>

            <h2 className="knowledge-title">
              Antes do código,
              <span> houve livros.</span>
            </h2>

            <p className="knowledge-intro">
              Na Ciência da Informação e nas bibliotecas aprendi que organizar
              conhecimento é criar caminhos, facilitar o acesso e pensar a
              experiência de quem procura.
            </p>

            <p className="knowledge-quote">
              Organizar informação foi a minha primeira forma de construir
              experiências.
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