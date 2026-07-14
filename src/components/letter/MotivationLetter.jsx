const letterSections = [
  {
    number: '01',
    keyword: 'Organizar.',
    title: 'A informação ensinou-me a organizar conhecimento.',
    paragraphs: [
      <>
        Licenciei-me em <strong>Ciências da Informação e da Documentação</strong>{' '}
        pela Universidade Aberta, concluindo a licenciatura com a classificação
        final de <strong>15 valores</strong>.
      </>,
      <>
        Mais do que adquirir conhecimentos técnicos sobre organização, gestão e
        disseminação da informação, aprendi que a informação só cumpre
        verdadeiramente o seu propósito quando é acessível, compreensível e útil
        para quem a utiliza. Esta perspetiva tornou-se a base da minha identidade
        profissional e continua presente nos projetos que desenvolvo.
      </>,
    ],
  },
  {
    number: '02',
    keyword: 'Comunicar.',
    title: 'A comunicação ensinou-me a criar significado.',
    paragraphs: [
      <>
        Enquanto <strong>Técnico Superior de Biblioteca e Documentação</strong>,
        compreendi a importância de aproximar pessoas, informação e cultura.
        Mais tarde, como <strong>formador profissional</strong>, desenvolvi
        recursos pedagógicos, planeei percursos de aprendizagem e adaptei
        conteúdos a públicos muito diversificados.
      </>,
      <>
        Estas experiências mostraram-me que comunicar eficazmente não significa
        apenas transmitir informação. Exige compreender quem está do outro lado,
        estruturar conteúdos com clareza e criar experiências capazes de gerar
        envolvimento, aprendizagem e sentido.
      </>,
    ],
  },
  {
    number: '03',
    keyword: 'Criar.',
    title: 'A gastronomia ensinou-me a pensar a experiência.',
    paragraphs: [
      <>
        À primeira vista, a gastronomia poderá parecer distante da Tecnologia
        Multimédia. Para mim, tornou-se uma das experiências mais importantes na
        forma como compreendo a relação entre estética, funcionalidade e
        experiência do utilizador.
      </>,
      <>
        Aprendi que uma experiência começa muito antes da utilização. A
        composição visual, a cor, a organização dos elementos, a fotografia e a
        narrativa que acompanha um produto influenciam profundamente a sua
        perceção. Hoje reconheço esses mesmos princípios no design de interfaces,
        na comunicação visual e na criação de produtos digitais.
      </>,
    ],
  },
  {
    number: '04',
    keyword: 'Construir.',
    title: 'O código tornou possível transformar ideias em soluções.',
    paragraphs: [
      <>
        Paralelamente ao meu percurso profissional, iniciei um processo autónomo
        de aprendizagem em programação, desenvolvimento web e inteligência
        artificial. Estudei <strong>HTML, CSS, JavaScript, Python e SQL</strong>,
        complementando estes conhecimentos através de formação certificada na{' '}
        <strong>Santander Open Academy</strong>.
      </>,
      <>
        Mais importante do que aprender novas tecnologias foi descobrir que o
        código constitui também uma linguagem de comunicação: uma forma de
        transformar ideias em soluções concretas, funcionais e centradas nas
        pessoas.
      </>,
      <>
        Dessa vontade nasceu o desenvolvimento de uma{' '}
        <strong>plataforma digital de gestão para IPSS</strong>, concebida para
        apoiar instituições sociais na gestão de refeições, ementas, stocks,
        custos e relatórios, integrando funcionalidades de automatização com
        recurso à inteligência artificial.
      </>,
    ],
  },
  {
    number: '05',
    keyword: 'Narrar.',
    title: 'A escrita deu sentido ao percurso.',
    paragraphs: [
      <>
        A dimensão tecnológica do meu percurso sempre coexistiu com uma forte
        ligação à escrita, à narrativa e à criação de conteúdos. Sou autor do
        conto <strong>“A Anita Manda nos Homens”</strong>, publicado na obra{' '}
        <em>27 Acrobacias sobre (quase) a mesma coisa</em>, integrada num projeto
        editorial dedicado à igualdade de género, cidadania e criatividade.
      </>,
      <>
        Desenvolvi igualmente o blogue{' '}
        <strong>Histórias do Tempo em que a Água Era um Bem Público</strong>,
        onde explorei narrativas ficcionais e reflexão crítica através da
        publicação digital.
      </>,
      <>
        Foi precisamente da convergência destas vivências que nasceu o
        portefólio digital <strong>Da Palavra ao Código</strong>, desenvolvido
        especificamente para acompanhar esta candidatura. Mais do que um
        repositório de projetos, procura demonstrar que informação, narrativa,
        cultura, gastronomia, design e tecnologia podem integrar-se numa
        identidade coerente.
      </>,
    ],
  },
  {
    number: '06',
    keyword: 'Convergir.',
    title: 'Porque a UTAD.',
    paragraphs: [
      <>
        Ao analisar o Mestrado em Tecnologia Multimédia reconheci o tipo de
        formação que procuro: uma abordagem interdisciplinar capaz de articular
        desenvolvimento tecnológico, comunicação multimédia, imagem,
        criatividade, projeto e experiência do utilizador.
      </>,
      <>
        Não procuro apenas adquirir novas competências técnicas. Pretendo
        integrar um contexto académico que desafie a minha forma de pensar,
        estimule a experimentação, a investigação e a criação de soluções
        inovadoras, acessíveis e socialmente relevantes.
      </>,
      <>
        A escolha da <strong>Universidade de Trás-os-Montes e Alto Douro</strong>{' '}
        possui igualmente um significado pessoal. Enquanto transmontano,
        reconheço o papel que a instituição desempenha no desenvolvimento
        científico, tecnológico e social da região.
      </>,
    ],
  },
]

function LetterSection({ number, keyword, title, paragraphs }) {
  return (
    <section className="letter-section">
      <div className="letter-section-heading">
        <span>{number}</span>
        <p className="letter-section-keyword">{keyword}</p>
        <h2>{title}</h2>
      </div>

      <div className="letter-section-content">
        {paragraphs.map((paragraph, index) => (
          <p key={`${number}-${index}`}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}

export default function MotivationLetter() {
  return (
    <main className="letter-page">
      <button
        type="button"
        className="letter-toolbar-button letter-print-button"
        onClick={() => window.print()}
      >
        Exportar PDF
      </button>

      <article className="letter-document">
        <section className="letter-cover">
          <div className="letter-cover-number" aria-hidden="true">
            01
          </div>

          <header className="letter-cover-header">
            <div className="letter-brand">
              <span>FSP</span>
              <p>Da Palavra ao Código</p>
            </div>

            <div className="letter-cover-meta">
              <strong>Carta de Motivação</strong>
              <span>Mestrado em Tecnologia Multimédia</span>
              <span>UTAD · 2026</span>
            </div>
          </header>

          <div className="letter-cover-grid">
            <div className="letter-cover-copy">
              <p className="letter-kicker">
                Candidatura ao Mestrado em Tecnologia Multimédia
              </p>

              <h1>
                Da Informação
                <span>à Experiência Digital.</span>
              </h1>

              <blockquote className="letter-cover-quote">
                <p>
                  Há percursos que parecem feitos de mudanças. O meu nunca
                  mudou.
                </p>

                <strong>Apenas mudaram as ferramentas.</strong>
              </blockquote>
            </div>

            <figure className="letter-cover-portrait">
              <img
                src="/images/perfil/retrato2.png"
                alt="Frederico Sampaio Pinto"
              />

              <figcaption>
                <strong>Frederico Marinheira Dias Sampaio Pinto</strong>
                <span>Da Palavra ao Código</span>
              </figcaption>
            </figure>
          </div>

          <footer className="letter-cover-footer">
            <span>Carta de Motivação</span>
            <span>Universidade de Trás-os-Montes e Alto Douro</span>
          </footer>
        </section>

        <section className="letter-content">
          <header className="letter-content-header">
            <div>
              <p>Da Palavra ao Código</p>
              <span>Carta de Motivação</span>
            </div>

            <span>02</span>
          </header>

          <div className="letter-salutation">
            <p>Exmo. Júri do Mestrado em Tecnologia Multimédia,</p>
          </div>

          <div className="letter-introduction-block">
            <p>
              Ao longo dos últimos anos fui mudando as ferramentas com que
              procuro responder à mesma questão:
            </p>

            <strong>
              Como transformar conhecimento em experiências capazes de criar
              valor para as pessoas?
            </strong>
          </div>

          <div className="letter-body">
            {letterSections.map((section) => (
              <LetterSection key={section.number} {...section} />
            ))}
          </div>

          <section className="letter-conclusion">
            <span className="letter-conclusion-number" aria-hidden="true">
              07
            </span>

            <p>
              Não considero este mestrado um ponto de chegada. Considero-o a
              etapa que permitirá transformar um percurso multidisciplinar numa
              especialização sólida, capaz de unir conhecimento, criatividade e
              inovação na construção de experiências digitais com verdadeiro
              impacto.
            </p>

            <p>
              Transformar conhecimento em experiências digitais deixou de ser
              apenas um interesse. Tornou-se a forma como escolhi construir o
              meu percurso.
            </p>
          </section>

          <section className="letter-portfolio-callout">
            <div>
              <p className="letter-callout-label">Portefólio digital</p>

              <h2>Da Palavra ao Código</h2>

              <p>
                Uma experiência interativa que apresenta o percurso, os projetos
                e a visão que sustentam esta candidatura.
              </p>
            </div>

            <a
              href="https://fredericospinto.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              fredericospinto.vercel.app
            </a>
          </section>

          <footer className="letter-signature">
            <div>
              <p>Com os melhores cumprimentos,</p>

              <strong>Frederico Marinheira Dias Sampaio Pinto</strong>

              <span>
                Licenciado em Ciências da Informação e da Documentação
              </span>
            </div>

            <div className="letter-signature-mark">
              <span>FSP</span>
              <p>Da Informação à Experiência Digital.</p>
            </div>
          </footer>
        </section>
      </article>
    </main>
  )
}