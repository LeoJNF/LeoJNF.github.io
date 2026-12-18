import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Camera, MapPin, Menu, MessageCircle, X } from 'lucide-react'

const whatsappNumber = '5512988374028'
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de conhecer os móveis da Central dos Móveis de Madeira.')}`

const categories = [
  {
    name: 'Dormitório',
    eyebrow: 'Coleção',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Cozinha',
    eyebrow: 'Ambientes',
    image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Sala de estar',
    eyebrow: 'Coleção',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Aparadores e decoração',
    eyebrow: 'Detalhes',
    image: 'https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Mesas e outros móveis',
    eyebrow: 'Para viver',
    image: 'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1200&q=85',
  },
]

const gallery = [
  {
    title: 'A beleza dos detalhes',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88',
  },
  {
    title: 'Naturalmente acolhedor',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=88',
  },
  {
    title: 'Linhas que valorizam o espaço',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=88',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const moveLightbox = (direction: number) => {
    if (lightbox === null) return
    setLightbox((lightbox + direction + gallery.length) % gallery.length)
  }

  return (
    <>
      <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
        <a className="brand" href="#inicio" aria-label="Central dos Móveis de Madeira — início">
          <span className="brand-mark">CM</span>
          <span className="brand-name">Central dos Móveis<br /><b>de Madeira</b></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#colecao" onClick={closeMenu}>Coleção de móveis</a>
          <a href="#ambientes" onClick={closeMenu}>Ambientes</a>
          <a href="#sobre" onClick={closeMenu}>Sobre nós</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
        </nav>
        <a className="header-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> WhatsApp
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-image" role="img" aria-label="Sala ampla com móveis em madeira natural" />
          <div className="hero-shade" />
          <div className="hero-content reveal">
            <p className="eyebrow light">Móveis em madeira · São José dos Campos</p>
            <h1>Madeira que<br />transforma ambientes.</h1>
            <p className="hero-lead">Elegância, personalidade e versatilidade em móveis que valorizam cada espaço da sua casa.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#colecao">Conheça nossa coleção</a>
              <a className="button button-ghost" href={whatsappLink} target="_blank" rel="noreferrer">
                Fale com um consultor <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="intro reveal">
          <p className="eyebrow">Da natureza à sua casa</p>
          <h2>O valor da madeira em um novo olhar sobre a sua casa.</h2>
        </section>

        <section className="collection" id="colecao">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">Nosso universo</p>
              <h2>Coleção de móveis</h2>
            </div>
            <p>Móveis que fazem parte da identidade de cada ambiente — do espaço mais reservado aos momentos de convivência.</p>
          </div>
          <div className="collection-grid">
            {categories.map((category, index) => (
              <a
                className={`collection-card reveal collection-card-${index + 1}`}
                href={`${whatsappLink}&category=${encodeURIComponent(category.name)}`}
                target="_blank"
                rel="noreferrer"
                key={category.name}
              >
                <img src={category.image} alt={`Ambiente com móveis de madeira para ${category.name}`} loading="lazy" />
                <div className="card-overlay" />
                <div className="card-content">
                  <span>{category.eyebrow}</span>
                  <h3>{category.name}</h3>
                </div>
                <span className="card-arrow"><ArrowUpRight size={20} /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="environments" id="ambientes">
          <div className="environment-header reveal">
            <p className="eyebrow">Inspirações</p>
            <h2>Ambientes para viver bem</h2>
          </div>
          <div className="environment-grid">
            {gallery.map((item, index) => (
              <button className={`environment-item environment-item-${index + 1} reveal`} onClick={() => setLightbox(index)} key={item.title}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="about" id="sobre">
          <div className="about-image reveal">
            <img src="https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1200&q=88" alt="Detalhe de mobiliário em madeira" loading="lazy" />
          </div>
          <div className="about-copy reveal">
            <p className="eyebrow">Sobre a Central</p>
            <h2>Mais que móveis.<br />Parte da sua história.</h2>
            <p>Na Central dos Móveis de Madeira, acreditamos que os móveis vão além da funcionalidade. Eles fazem parte da identidade de cada ambiente, trazendo aconchego, personalidade e elegância para o dia a dia.</p>
            <a className="text-link" href={whatsappLink} target="_blank" rel="noreferrer">Conheça nosso atendimento <ArrowUpRight size={18} /></a>
          </div>
        </section>

        <section className="contact" id="contato">
          <div className="contact-heading reveal">
            <p className="eyebrow light">Estamos em São José dos Campos</p>
            <h2>Vamos conversar sobre seu ambiente?</h2>
          </div>
          <div className="contact-grid reveal">
            <div className="contact-info">
              <div>
                <span>Visite a loja</span>
                <p>Avenida Juscelino Kubitschek, 5511<br />Monte Castelo — São José dos Campos, SP</p>
              </div>
              <div>
                <span>Fale conosco</span>
                <p>(12) 98837-4028</p>
              </div>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Conversar pelo WhatsApp</a>
              <a className="button button-ghost" href="https://instagram.com/moveis.decor.madeira" target="_blank" rel="noreferrer"><Camera size={18} /> @moveis.decor.madeira</a>
              <a className="button button-ghost" href="https://www.google.com/maps/search/?api=1&query=Avenida+Juscelino+Kubitschek+5511+Monte+Castelo+São+José+dos+Campos" target="_blank" rel="noreferrer"><MapPin size={18} /> Ver no Google Maps</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand brand-footer" href="#inicio">
          <span className="brand-mark">CM</span>
          <span className="brand-name">Central dos Móveis<br /><b>de Madeira</b></span>
        </a>
        <nav aria-label="Navegação do rodapé">
          <a href="#colecao">Coleção</a>
          <a href="#ambientes">Ambientes</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#contato">Contato</a>
        </nav>
        <p>© {new Date().getFullYear()} Central dos Móveis de Madeira</p>
      </footer>

      <a className="floating-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp">
        <MessageCircle size={24} />
      </a>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Visualização ampliada">
          <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Fechar"><X /></button>
          <button className="lightbox-nav lightbox-prev" onClick={() => moveLightbox(-1)} aria-label="Imagem anterior"><ChevronLeft /></button>
          <img src={gallery[lightbox].image} alt={gallery[lightbox].title} />
          <button className="lightbox-nav lightbox-next" onClick={() => moveLightbox(1)} aria-label="Próxima imagem"><ChevronRight /></button>
        </div>
      )}
    </>
  )
}

export default App
