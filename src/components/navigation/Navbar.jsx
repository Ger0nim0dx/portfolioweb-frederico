import { useEffect, useState } from 'react'
import Container from '../common/Container'

const navigationItems = [
  { id: 'conhecimento', label: 'Conhecimento' },
  { id: 'cultura', label: 'Cultura' },
  { id: 'gastronomia', label: 'Gastronomia' },
  { id: 'tecnologia', label: 'Tecnologia' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'percurso', label: 'Percurso' },
  { id: 'futuro', label: 'Futuro' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = [
        document.getElementById('inicio'),
        ...navigationItems.map((item) =>
          document.getElementById(item.id),
        ),
      ].filter(Boolean)

      const currentSection = [...sections]
        .reverse()
        .find((section) => section.offsetTop <= window.scrollY + 180)

      if (currentSection) {
        setActiveSection(currentSection.id)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleNavigation = () => {
    setMenuOpen(false)
  }

  const exportPortfolio = () => {
    setMenuOpen(false)
    window.print()
  }

  return (
    <header
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
    >
      <Container className="navbar-container">
        <a
          href="#inicio"
          className="navbar-brand"
          onClick={handleNavigation}
          aria-label="Voltar ao início"
        >
          <span>FSP</span>
          <small>Da Palavra ao Código</small>
        </a>

        <button
          type="button"
          className={`navbar-toggle ${
            menuOpen ? 'navbar-toggle-open' : ''
          }`}
          onClick={() => setMenuOpen((current) => !current)}
          aria-label="Abrir ou fechar menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <nav
          className={`navbar-menu ${
            menuOpen ? 'navbar-menu-open' : ''
          }`}
          aria-label="Navegação principal"
        >
          <ul className="navbar-links">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={
                    activeSection === item.id ? 'active' : ''
                  }
                  onClick={handleNavigation}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <a
              href="https://github.com/Ger0nim0dx"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-action"
            >
              GitHub
            </a>

            <a href="/cv" className="navbar-action">
              CV
            </a>

            <a href="/carta" className="navbar-action">
              Carta de Motivação
            </a>

            <button
              type="button"
              className="navbar-export"
              onClick={exportPortfolio}
            >
              Exportar PDF
            </button>
          </div>
        </nav>
      </Container>
    </header>
  )
}