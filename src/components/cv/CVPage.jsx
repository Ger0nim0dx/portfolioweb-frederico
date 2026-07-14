const skillGroups = [
    {
      title: 'Desenvolvimento',
      items: [
        'React',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Vite',
        'Python',
        'SQL',
        'Supabase',
        'Git e GitHub',
      ],
    },
    {
      title: 'Multimédia e Design',
      items: [
        'UX/UI',
        'Storytelling digital',
        'Design de interfaces',
        'Comunicação visual',
        'Fotografia',
        'Canva',
        'Figma',
      ],
    },
    {
      title: 'Inteligência Artificial',
      items: [
        'IA generativa',
        'Prompt engineering',
        'Cursor',
        'Automação',
      ],
    },
    {
      title: 'Informação e Documentação',
      items: [
        'Organização da informação',
        'Gestão documental',
        'Bibliotecas',
        'Documentação',
        'Literacia da informação',
      ],
    },
  ]
  
  const projects = [
    {
      title: 'Da Palavra ao Código',
      subtitle: 'Portefólio multimédia interativo',
      technologies: 'React · Vite · UX/UI · Storytelling',
      text: 'Portefólio digital concebido como uma experiência narrativa, articulando identidade visual, organização da informação, storytelling e desenvolvimento front-end para apresentar um percurso multidisciplinar orientado para a Tecnologia Multimédia.',
      url: 'https://fredericospinto.vercel.app',
    },
    {
      title: 'IPSS Gestão',
      subtitle: 'Aplicação web de gestão integrada',
      technologies: 'React · Supabase · JavaScript · IA',
      text: 'Aplicação destinada à gestão de refeições, ementas, custos, stocks e relatórios em instituições sociais, privilegiando a usabilidade, a organização da informação e a automatização de processos.',
      url: 'https://ipss-refeicoes.vercel.app',
    },
    {
      title: 'FredFood',
      subtitle: 'Identidade, fotografia e comunicação digital',
      technologies: 'Branding · Fotografia · Conteúdos digitais',
      text: 'Desenvolvimento de conteúdos visuais, fotografia gastronómica, promoção digital de produtos e gestão da comunicação da marca, articulando experiência, imagem e relação com o público.',
    },
    {
      title: 'Histórias do Tempo em que a Água Era um Bem Público',
      subtitle: 'Blogue literário e projeto de storytelling',
      technologies: 'Escrita criativa · Narrativa · Publicação digital',
      text: 'Projeto pessoal de escrita criativa e publicação digital dedicado à construção de um universo ficcional próprio e à exploração de técnicas de storytelling, comunicação escrita e crítica social.',
    },
  ]
  
  const experience = [
    {
      period: '2019 — Presente',
      role: 'Formador Profissional',
      organization: 'IEFP / BestCenter',
      text: 'Planeamento e dinamização de formação presencial e online; criação de conteúdos pedagógicos, recursos digitais e instrumentos de avaliação; utilização de metodologias de e-learning e ferramentas digitais.',
    },
    {
      period: '2022 — 2026',
      role: 'Gestor Operacional',
      organization: 'FredFood',
      text: 'Gestão operacional e administrativa, fotografia gastronómica, comunicação visual, produção de conteúdos digitais, promoção de produtos e otimização de processos.',
    },
    {
      period: '2013 — 2015',
      role: 'Técnico Superior de Biblioteca e Documentação',
      organization: 'Castro Verde',
      text: 'Tratamento documental, organização e gestão da informação, apoio técnico e dinamização de atividades culturais e de promoção da leitura.',
    },
  ]
  
  function SidebarSection({ title, children }) {
    return (
      <section className="cv-sidebar-section">
        <h2>{title}</h2>
        {children}
      </section>
    )
  }
  
  function CVPageOne() {
    return (
      <section className="cv-sheet cv-sheet-first">
        <aside className="cv-sidebar">
          <div className="cv-identity">
            <p className="cv-sidebar-label">Curriculum Vitae</p>
  
            <h1 className="cv-sidebar-name">
              Frederico
              <span>Sampaio Pinto</span>
            </h1>
  
            <p className="cv-sidebar-role">
              Informação · Comunicação · Tecnologia Multimédia
            </p>
          </div>
  
          <SidebarSection title="Contactos">
            <p>Alijó, Vila Real, Portugal</p>
            <a href="tel:+351937331329">937 331 329</a>
            <a href="mailto:fredericosampaiopinto@gmail.com">
              fredericosampaiopinto@gmail.com
            </a>
          </SidebarSection>
  
          <SidebarSection title="Ligações">
            <a
              href="https://fredericospinto.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Portefólio
            </a>
  
            <a
              href="https://github.com/Ger0nim0dx"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
  
            <a
              href="https://ipss-refeicoes.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              IPSS Gestão
            </a>
          </SidebarSection>
  
          <SidebarSection title="Competências">
            <div className="cv-sidebar-skills">
              {skillGroups.map((group) => (
                <div className="cv-sidebar-skill-group" key={group.title}>
                  <h3>{group.title}</h3>
  
                  <p>{group.items.join(' · ')}</p>
                </div>
              ))}
            </div>
          </SidebarSection>
  
          <SidebarSection title="Idiomas">
            <p>Português — Nativo</p>
            <p>Inglês — Avançado</p>
            <p>Espanhol — Avançado</p>
            <p>Francês — Básico</p>
          </SidebarSection>
        </aside>
  
        <div className="cv-main">
          <header className="cv-header">
            <p className="cv-header-kicker">
              Candidatura ao Mestrado em Tecnologia Multimédia
            </p>
  
            <h2>Transformar conhecimento em experiências digitais.</h2>
  
            <p className="cv-header-summary">
              Licenciado em Ciências da Informação e da Documentação, com um
              percurso que integra organização da informação, cultura, escrita,
              formação, comunicação e desenvolvimento tecnológico.
            </p>
          </header>
  
          <section className="cv-section cv-purpose">
            <h3>Projeto Académico e Profissional</h3>
  
            <p>
              A minha formação em Ciências da Informação e da Documentação
              permitiu-me compreender que organizar informação é criar condições
              para que o conhecimento seja acessível, compreensível e útil para
              as pessoas.
            </p>
  
            <p>
              Ao longo dos últimos anos desenvolvi um percurso multidisciplinar
              que integrou formação profissional, gestão da informação,
              dinamização cultural, escrita criativa, comunicação digital,
              fotografia gastronómica e desenvolvimento de aplicações web.
              Embora distintas, estas experiências tiveram um objetivo comum:
              transformar conhecimento em experiências significativas através da
              comunicação, da criatividade e da tecnologia.
            </p>
  
            <p>
              Paralelamente, aprofundei competências em desenvolvimento
              front-end, UX/UI, inteligência artificial e criação de conteúdos
              digitais, desenvolvendo projetos próprios que conjugam design,
              narrativa e tecnologia para responder a problemas concretos.
            </p>
  
            <p>
              A candidatura ao Mestrado em Tecnologia Multimédia representa a
              continuidade natural deste percurso. Pretendo consolidar
              competências técnicas e criativas que me permitam conceber soluções
              multimédia inovadoras, acessíveis e centradas nas pessoas.
            </p>
          </section>
  
          <section className="cv-section">
            <h3>Formação Académica</h3>
  
            <article className="cv-education-feature">
              <div className="cv-education-heading">
                <div>
                  <h4>
                    Licenciatura em Ciências da Informação e da Documentação
                  </h4>
  
                  <p className="cv-education-meta">
                    Universidade Aberta <span>·</span> Conclusão em 2012
                  </p>
                </div>
  
                <div className="cv-education-grade">
                  <small>Classificação Final</small>
                  <span>15 valores</span>
                </div>
              </div>
  
              <div className="cv-education-details">
                <p>
                  <strong>Major:</strong> Bibliotecas e Documentação
                </p>
  
                <p>
                  <strong>Minor:</strong> Educação e Leitura
                </p>
              </div>
            </article>
          </section>
  

          <section className="cv-section cv-training-section">
            <h3>Formação Complementar</h3>

            <div className="cv-training-list">
              <article className="cv-training-item">
                <h4>Certificado de Competências Pedagógicas</h4>
                <p>Formação de Formadores</p>
              </article>

              <article className="cv-training-item">
                <h4>Formação Pedagógica Contínua</h4>
                <p>e-Formador</p>
              </article>

              <article className="cv-training-item">
                <h4>Curso CEAGP</h4>
                <p>Instituto Nacional de Administração (INA)</p>
              </article>

              <article className="cv-training-item">
                <h4>Python</h4>
                <p>Santander Open Academy</p>
              </article>

              <article className="cv-training-item">
                <h4>Cursor com Python</h4>
                <p>Desenvolvimento inteligente com IA · Santander Open Academy</p>
              </article>
            </div>
          </section>

          <section className="cv-section">
            <h3>Percurso em Síntese</h3>
  
            <div className="cv-path">
              <span>Ciência da Informação</span>
              <b>→</b>
              <span>Cultura e Escrita</span>
              <b>→</b>
              <span>Comunicação e Experiência</span>
              <b>→</b>
              <span>Tecnologia Multimédia</span>
            </div>
          </section>
  
          <section className="cv-section">
            <h3>Áreas de Interesse</h3>
  
            <div className="cv-interest-list">
              <span>Tecnologia Multimédia</span>
              <span>UX/UI</span>
              <span>Storytelling Digital</span>
              <span>Inteligência Artificial</span>
              <span>Desenvolvimento Front-end</span>
              <span>Acessibilidade Digital</span>
            </div>
          </section>
        </div>
      </section>
    )
  }
  
  function CVPageTwo() {
    return (
      <section className="cv-sheet cv-sheet-second">
        <aside className="cv-sidebar">
  
          <SidebarSection title="Competências Transversais">
            <p>Pensamento analítico</p>
            <p>Resolução de problemas</p>
            <p>Aprendizagem autónoma</p>
            <p>Comunicação pedagógica</p>
            <p>Criatividade aplicada</p>
            <p>Gestão de projetos</p>
            <p>Adaptação tecnológica</p>
          </SidebarSection>
  
          <SidebarSection title="Princípios">
            <p>Clareza</p>
            <p>Acessibilidade</p>
            <p>Funcionalidade</p>
            <p>Criatividade</p>
            <p>Impacto social</p>
          </SidebarSection>
        </aside>
  
        <div className="cv-main">
          <header className="cv-page-two-header">
            <p className="cv-header-kicker">Projetos selecionados</p>
  
            <h2>Projetos que definem o meu percurso.</h2>
          </header>
  
          <section className="cv-section">
            <div className="cv-projects">
              {projects.map((project) => (
                <article className="cv-project" key={project.title}>
                  <div className="cv-project-heading">
                    <div>
                      <h4>{project.title}</h4>
                      <p>{project.subtitle}</p>
                    </div>
  
                    <span>{project.technologies}</span>
                  </div>
  
                  <p>{project.text}</p>
  
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cv-project-link"
                    >
                      Ver projeto →
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
  
          <section className="cv-section">
            <h3>Publicação e Storytelling</h3>
  
            <article className="cv-publication">
              <h4>A Anita Manda nos Homens</h4>
  
              <p>
                Conto publicado na obra{' '}
                <em>27 Acrobacias sobre (quase) a mesma coisa</em>, integrada num
                projeto editorial dedicado à igualdade de género, cidadania e
                criatividade. Esta participação permitiu aprofundar competências
                de escrita criativa, storytelling e comunicação, atualmente
                aplicadas no desenvolvimento de conteúdos e experiências
                multimédia.
              </p>
            </article>
          </section>
  
          <section className="cv-section">
            <h3>Experiência Profissional</h3>
  
            <div className="cv-experience-list">
              {experience.map((item) => (
                <article
                  className="cv-experience"
                  key={`${item.role}-${item.period}`}
                >
                  <div className="cv-experience-heading">
                    <div>
                      <h4>{item.role}</h4>
                      <p>{item.organization}</p>
                    </div>
  
                    <span>{item.period}</span>
                  </div>
  
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>
  
          <footer className="cv-footer">
            <div>
              <p>Frederico Sampaio Pinto</p>
              <span>Transformar conhecimento em experiências digitais.</span>
            </div>
  
            <a
              href="https://fredericospinto.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              fredericospinto.vercel.app
            </a>
          </footer>
        </div>
      </section>
    )
  }
  
  export default function CVPage() {
    return (
      <main className="cv-page">
        <div className="cv-toolbar">
          <a href="/" className="cv-toolbar-link">
            ← Voltar ao portefólio
          </a>
  
          <button
            type="button"
            className="cv-toolbar-button"
            onClick={() => window.print()}
          >
            Exportar PDF
          </button>
        </div>
  
        <CVPageOne />
        <CVPageTwo />
      </main>
    )
  }