import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

const cultureItems = [
  {
    number: '01',
    title: 'Conto com a Poesia',
    label: 'Promoção da leitura',
    text: 'Dinamização cultural e incentivo ao gosto pelos livros em contexto de biblioteca pública.',
    image: '/images/cultura/cultura-4.jpg',
    className: 'culture-featured',
  },
  {
    number: '02',
    title: '27 Acrobacias',
    label: 'Projeto editorial',
    text: 'Participação num projeto dedicado à igualdade de género, cidadania e criatividade através da escrita.',
    image: '/images/escrita/acrobacias.jpg',
    className: 'culture-secondary',
  },
  {
    number: '03',
    title: 'Autor publicado',
    label: 'Escrita e intervenção',
    text: 'A palavra como instrumento de criatividade, comunicação e participação cultural.',
    image: '/images/escrita/publicacao.png',
    className: 'culture-publication',
  },
]

export default function Culture() {
  return (
    <section className="culture section" id="cultura">
      <div className="culture-background-number" aria-hidden="true">
        02
      </div>

      <Container>
        <ChapterDivider
          number="02"
          title="Capítulo II"
          subtitle="Cultura e Escrita"
        />

        <header className="culture-header">
          <h2 className="culture-title">
            As histórias existem
            <span> para aproximar pessoas.</span>
          </h2>

          <p className="culture-intro">
            A cultura ensinou-me que comunicar é criar ligações, despertar
            curiosidade, preservar memórias e transformar ideias em experiências
            partilhadas.
          </p>
        </header>

        <div className="culture-editorial-grid">
          {cultureItems.map((item) => (
            <article
              key={item.title}
              className={`culture-story ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="culture-story-image"
              />

              <div className="culture-story-overlay" aria-hidden="true" />

              <div className="culture-story-content">
                <div className="culture-story-meta">
                  <span>{item.number}</span>
                  <span>{item.label}</span>
                </div>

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