import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

const gastronomyItems = [
  {
    title: 'Fotografia gastronómica',
    text: 'Composição, luz e apresentação como parte essencial da experiência.',
    image: '/images/gastronomia/burger.png',
  },
  {
    title: 'Técnica e detalhe',
    text: 'A cozinha ensinou-me método, planeamento, precisão e criatividade.',
    image: '/images/gastronomia/tempura.png',
  },
  {
    title: 'FredFood',
    text: 'Gestão de conteúdos, identidade visual, redes sociais e comunicação de produto.',
    image: '/images/fredfood/fredfood.png',
  },
]

export default function Gastronomy() {
  return (
    <section className="gastronomy section" id="gastronomia">
      <div className="gastronomy-background-number" aria-hidden="true">
        03
      </div>

      <Container>
        <ChapterDivider
          number="03"
          title="Capítulo III"
          subtitle="Gastronomia e Experiência"
        />

        <div className="gastronomy-layout">
          <header className="gastronomy-header">
            <p className="gastronomy-kicker">
              Criatividade aplicada ao quotidiano
            </p>

            <h2 className="gastronomy-title">
              O design também
              <span> se saboreia.</span>
            </h2>

            <p className="gastronomy-intro">
              A gastronomia aproximou-me da imagem, da composição e da
              experiência do utilizador. Cada prato, fotografia e publicação
              exigiu método, intenção visual e capacidade de comunicar.
            </p>

            <blockquote className="gastronomy-quote">
              Antes de ser provada, uma experiência é vista, interpretada e
              antecipada.
            </blockquote>
          </header>

          <div className="gastronomy-gallery">
            {gastronomyItems.map((item, index) => (
              <article
                className={`gastronomy-item gastronomy-item-${index + 1}`}
                key={item.title}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="gastronomy-image"
                />

                <div className="gastronomy-overlay" aria-hidden="true" />

                <div className="gastronomy-content">
                  <span className="gastronomy-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}