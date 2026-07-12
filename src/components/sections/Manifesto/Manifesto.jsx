import Container from '../../common/Container'

export default function Manifesto() {
  return (
    <section className="manifesto">
      <Container>
        <div className="manifesto-content">

          <p className="manifesto-eyebrow">
            UMA IDEIA
          </p>

          <h2 className="manifesto-title">
            Toda a tecnologia começa com uma ideia.
            <span> Toda a ideia começa com conhecimento.</span>
          </h2>

          <p className="manifesto-text">
            O meu percurso não representa uma mudança de direção,
            mas uma evolução natural. Da organização da informação
            à criação de experiências digitais, existe um mesmo
            objetivo: transformar conhecimento em valor para as pessoas.
          </p>

        </div>
      </Container>
    </section>
  )
}