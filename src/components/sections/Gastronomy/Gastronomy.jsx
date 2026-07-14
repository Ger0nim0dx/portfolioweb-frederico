import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

const gastronomyItems = [
  {
    title: 'Gestão de stocks',
    text: 'Responsabilidade pelo controlo de existências, inventários, consumos, reposições e encomendas, com recurso a software de gestão de restauração.',
    image: '/images/gastronomia/burger.png',
  },
  {
    title: 'Processos e eficiência',
    text: 'Planeamento da produção, controlo de custos, redução de desperdícios e otimização de recursos através de procedimentos rigorosos.',
    image: '/images/gastronomia/tempura.png',
  },
  {
    title: 'Da cozinha ao software',
    text: 'A experiência na restauração inspirou o desenvolvimento de uma plataforma web para IPSS, integrando refeições, ementas, stocks, custos e automatização com inteligência artificial.',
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
          subtitle="Gestão, Processos e Tecnologia"
        />

        <div className="gastronomy-layout">
          <header className="gastronomy-header">
            <p className="gastronomy-kicker">
              Tecnologia aplicada a problemas reais
            </p>

            <h2 className="gastronomy-title">
              A eficiência também
              <span> se constrói.</span>
            </h2>

            <p className="gastronomy-intro">
              A experiência profissional na restauração permitiu-me compreender
              a importância da organização de processos, da gestão eficiente de
              recursos e da utilização de sistemas de informação no apoio à
              tomada de decisão. Para além da componente técnica da cozinha, fui
              responsável pela gestão de stocks, pelo controlo de consumos e
              encomendas e pela utilização de software de gestão de restauração.
              Foi neste contexto que se reforçou o meu interesse pela forma como
              a tecnologia pode simplificar operações, reduzir desperdícios e
              apoiar organizações.
            </p>

            <blockquote className="gastronomy-quote">
              A tecnologia cria valor quando torna os processos mais simples,
              eficientes e fiáveis.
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
