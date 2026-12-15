import { useState } from 'react'
import './App.css'

const ArrowUpRight = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const services = [
  {
    number: '01',
    title: 'Brand strategy',
    text: 'We clarify your position, sharpen your story, and build a brand people remember.',
  },
  {
    number: '02',
    title: 'Digital products',
    text: 'From focused websites to complete platforms, we turn complex ideas into elegant experiences.',
  },
  {
    number: '03',
    title: 'Growth systems',
    text: 'We connect brand, content, and conversion into one measurable growth engine.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Aperture home">
          <span className="brand-mark">
            <span />
          </span>
          Aperture
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let's talk <ArrowUpRight />
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Independent creative studio</p>
          <h1>Ideas with<br /><em>impact.</em></h1>
        </div>
        <div className="hero-side">
          <p>We help ambitious brands find clarity, create distinction, and build meaningful momentum.</p>
          <a className="text-link" href="#work">Explore our work <ArrowUpRight /></a>
        </div>

        <div className="hero-art" id="work">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="art-caption">
            <span>Featured project</span>
            <strong>Arc Materials / 2026</strong>
          </div>
        </div>
      </section>

      <section className="proof" id="about">
        <p>Trusted by teams at</p>
        <div className="logos" aria-label="Selected clients">
          <span>Inheritance</span>
          <span>Capacitor</span>
          <span>Python</span>
          <span>Java</span>
          <span>STUDIO 14</span>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <p className="eyebrow"><span /> What we do</p>
          <h2>Built to move<br />business forward.</h2>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span>{service.number}</span>
                <div className="card-arrow"><ArrowUpRight /></div>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="statement">
        <p className="eyebrow"><span /> Our perspective</p>
        <blockquote>
          “Great work doesn't chase attention.<br />
          <em>It earns it.</em>”
        </blockquote>
        <div className="statement-meta">
          <div>
            <strong>36</strong>
            <span>Brands transformed</span>
          </div>
          <div>
            <strong>12</strong>
            <span>Global awards</span>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div>
          <p className="eyebrow light"><span /> Start a project</p>
          <h2>Have an idea?<br /><em>Let's shape it.</em></h2>
        </div>
        <a className="contact-button" href="mailto:hello@aperture.studio">
          hello@aperture.studio
          <ArrowUpRight />
        </a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark"><span /></span>
          Aperture
        </a>
        <p>Strategy &amp; design studio<br />New York / London</p>
        <div className="footer-links">
          <a href="#top">Instagram</a>
          <a href="#top">LinkedIn</a>
          <a href="#top">Behance</a>
        </div>
      </footer>
    </main>
  )
}

export default App
