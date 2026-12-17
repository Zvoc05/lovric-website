import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
)

const services = [
  {
    title: 'Gradnja zgrada',
    text: 'Kompletna realizacija stambenih i poslovnih objekata od temelja do završnih radova.',
  },
  {
    title: 'Obnova i rekonstrukcije',
    text: 'Modernizacija, nadogradnja i prenamjena postojećih građevina uz očuvanje njihove vrijednosti.',
  },
  {
    title: 'Inženjerske usluge',
    text: 'Stručni nadzor, tehničko planiranje i koordinacija svih faza građevinskog projekta.',
  },
]

const projects = [
  {
    title: 'Vila Kvarner',
    place: 'Opatija',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Poslovna zona',
    place: 'Zagreb',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name')
    const email = data.get('email')
    const phone = data.get('phone')
    const message = data.get('message')
    const subject = encodeURIComponent(`Upit sa web stranice — ${name}`)
    const body = encodeURIComponent(
      `Ime i prezime: ${name}\nE-mail: ${email}\nTelefon: ${phone || 'Nije navedeno'}\n\nPoruka:\n${message}`
    )
    setSubmitted(true)
    event.currentTarget.reset()
    window.location.href = `mailto:info@lovric.hr?subject=${subject}&body=${body}`
  }

  return (
    <>
      <header className="header">
        <a className="brand" href="#" aria-label="Lovric početna">
          <img
            className="brand-logo"
            src={`${import.meta.env.BASE_URL}lovric-logo.png`}
            alt="Lovric Gradnje"
          />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Otvori izbornik"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Glavna navigacija">
          <a href="#o-nama" onClick={() => setMenuOpen(false)}>O nama</a>
          <a href="#usluge" onClick={() => setMenuOpen(false)}>Usluge</a>
          <a href="#projekti" onClick={() => setMenuOpen(false)}>Projekti</a>
          <a href="#reference" onClick={() => setMenuOpen(false)}>Reference</a>
          <a className="nav-contact" href="#kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="o-nama">
          <div className="hero-image" />
          <div className="hero-content">
            <p className="eyebrow">Građevinski partner</p>
            <h1>Gradimo na<br />čvrstim temeljima.</h1>
            <p className="hero-copy">Pouzdano gradimo objekte koji oplemenjuju zajednicu i traju generacijama.</p>
            <a className="button button-lime" href="#projekti">
              Pogledaj projekte <Arrow />
            </a>
          </div>
        </section>

        <section className="stats" aria-label="Lovric u brojevima">
          <div><strong>2021.</strong><span>Osnovali smo tvrtku</span></div>
          <div><strong>18+</strong><span>Završenih projekata</span></div>
          <div><strong>5+</strong><span>Godina iskustva</span></div>
          <div><strong>550</strong><span>Kvadratnih metara</span></div>
        </section>

        <section className="section services" id="usluge">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Što radimo</p>
              <h2>Što radimo?</h2>
            </div>
            <p className="heading-copy">Od prve ideje do predaje ključeva — vodimo projekt jasno, odgovorno i učinkovito.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="service-number">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#kontakt" aria-label={`Saznaj više o usluzi ${service.title}`}>
                  Saznaj više <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="featured" id="projekti">
          <div className="featured-heading">
            <div>
              <p className="eyebrow">Odabrani projekti</p>
              <h2>Odabrani projekti</h2>
            </div>
            <a className="button button-lime" href="#reference">Svi projekti <Arrow /></a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={project.title} />
                <div>
                  <p>{project.place}</p>
                  <h3>{project.title}</h3>
                  <a href="#kontakt" aria-label={`Pogledaj projekt ${project.title}`}><Arrow /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section areas" id="reference">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Naše stručnosti</p>
              <h2>Područja rada</h2>
            </div>
            <p className="heading-copy">Pratimo standarde moderne gradnje i prilagođavamo rješenja prostoru i investitoru.</p>
          </div>
          <div className="area-grid">
            {['Stambena gradnja', 'Poslovni objekti', 'Projektiranje', 'Nadzor gradnje'].map((area, index) => (
              <article key={area}>
                <span>0{index + 1}</span>
                <h3>{area}</h3>
                <p>{['Obiteljske kuće i višestambeni objekti.', 'Moderni objekti za poslovanje i razvoj.', 'Integralno planiranje i tehnička dokumentacija.', 'Kontrola kvalitete kroz sve faze izgradnje.'][index]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lime-cta" id="kontakt">
          <div className="contact-intro">
            <p className="eyebrow dark">Započnimo projekt</p>
            <h2>Imate ideju?<br />Recite nam!</h2>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Ime i prezime
                <input type="text" name="name" placeholder="Vaše ime" required />
              </label>
              <label>
                E-mail
                <input type="email" name="email" placeholder="ime@primjer.hr" required />
              </label>
            </div>
            <label>
              Telefon <span>(nije obvezno)</span>
              <input type="tel" name="phone" placeholder="+385" />
            </label>
            <label>
              Poruka
              <textarea name="message" rows="4" placeholder="Opišite kratko vaš projekt" required />
            </label>
            {submitted && <p className="form-success" role="status">Hvala! Vaš mail klijent će se sada otvoriti.</p>}
            <button className="button button-dark form-submit" type="submit">
              Pošalji upit <Arrow />
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#" aria-label="Lovric početna">
          <img
            className="brand-logo"
            src={`${import.meta.env.BASE_URL}lovric-logo.png`}
            alt="Lovric Gradnje"
          />
        </a>
        <div className="footer-meta">
          <p>Gradimo pouzdano i odgovorno.</p>
          <p>© 2026 Lovric. Sva prava pridržana.</p>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
