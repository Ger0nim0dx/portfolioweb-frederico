import Container from '../../common/Container'
import ChapterDivider from '../../common/ChapterDivider/ChapterDivider'

const timelineItems = [
  {
    year: '2001–2002',
    title: 'Associação de Estudantes',
    text: 'Vice-presidente da Associação de Estudantes da Escola Secundária de Alijó, desenvolvendo competências de liderança, organização e trabalho em equipa.',
  },
  {
    year: '2012',
    title: 'Universidade Aberta',
    text: 'Conclusão da Licenciatura em Ciências da Informação e da Documentação (15 valores), desenvolvendo competências em sistemas de informação, organização do conhecimento e aprendizagem em e-learning através da plataforma Moodle.',
  },
  {
    year: '2013–2015',
    title: 'Bibliotecas e Informação',
    text: 'Promoção da leitura, gestão documental e mediação da informação, reforçando competências de análise, organização e comunicação.',
  },
  {
    year: '2016–2017',
    title: 'ACPP – Cozinha Profissional',
    text: 'Formação intensiva em cozinha profissional, adquirindo experiência em planeamento, gestão operacional, controlo de qualidade e otimização de processos.',
  },
  {
    year: '2019–Presente',
    title: 'Formação Profissional',
    text: 'Desenvolvimento de conteúdos, recursos pedagógicos e formação de adultos em áreas técnicas, digitais e organizacionais.',
  },
  {
    year: '2022–2026',
    title: 'Gestão Operacional',
    text: 'Responsabilidade pela gestão de stocks, software de restauração, controlo de custos, produção e melhoria contínua de processos.',
  },
  {
    year: '2025–2026',
    title: 'Desenvolvimento Web',
    text: 'Aprendizagem autónoma de HTML, CSS, JavaScript, React, Python, SQL, Git, GitHub, Vercel, Supabase e Inteligência Artificial aplicada ao desenvolvimento de software.',
  },
  {
    year: '2026',
    title: 'Plataforma para IPSS',
    text: 'Conceção de uma aplicação web para gestão de refeições, ementas, stocks, custos, relatórios e automatização com Inteligência Artificial, consolidando a transição para a Engenharia Informática.',
  },
  {
    year: '2026',
    title: 'Próximo passo',
    text: 'Candidatura ao Mestrado em Engenharia Informática e Tecnologia Web, procurando consolidar cientificamente as competências adquiridas através da experiência profissional e do desenvolvimento de projetos.',
  },
]

export default function Timeline() {
  return (
    <section className="timeline section" id="percurso">
      <div className="timeline-background-number" aria-hidden="true">06</div>

      <Container>
        <ChapterDivider
          number="06"
          title="Capítulo VI"
          subtitle="Evolução do Percurso"
        />

        <header className="timeline-header">
          <p className="timeline-kicker">
            Cada etapa preparou a seguinte
          </p>

          <h2 className="timeline-title">
            O percurso não mudou.
            <span> Evoluiu.</span>
          </h2>

          <p className="timeline-intro">
            Da organização da informação ao desenvolvimento de software, cada
            experiência acrescentou competências que hoje convergem naturalmente
            para a Engenharia Informática e Tecnologia Web.
          </p>
        </header>

        <div className="timeline-list">
          {timelineItems.map((item, index) => (
            <article className="timeline-item" key={`${item.year}-${item.title}`}>
              <div className="timeline-marker" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="timeline-year">{item.year}</div>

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
