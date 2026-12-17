import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
)

const copy = {
  hr: {
    brand: 'Lovric početna',
    menu: 'Otvori izbornik',
    nav: ['O nama', 'Usluge', 'Projekti', 'Reference', 'Kontakt'],
    partner: 'Građevinski partner',
    titleOne: 'Gradimo na',
    titleTwo: 'čvrstim temeljima.',
    heroCopy: 'Pouzdano gradimo objekte koji oplemenjuju zajednicu i traju generacijama.',
    viewProjects: 'Pogledaj projekte',
    stats: ['Osnovali smo tvrtku', 'Završenih projekata', 'Godina iskustva', 'Kvadratnih metara'],
    whatWeDo: 'Što radimo',
    whatWeDoTitle: 'Što radimo?',
    whatWeDoCopy: 'Od prve ideje do predaje ključeva — vodimo projekt jasno, odgovorno i učinkovito.',
    services: [
      ['Gradnja zgrada', 'Kompletna realizacija stambenih i poslovnih objekata od temelja do završnih radova.'],
      ['Obnova i rekonstrukcije', 'Modernizacija, nadogradnja i prenamjena postojećih građevina uz očuvanje njihove vrijednosti.'],
      ['Inženjerske usluge', 'Stručni nadzor, tehničko planiranje i koordinacija svih faza građevinskog projekta.'],
    ],
    learnMore: 'Saznaj više',
    selectedProjects: 'Odabrani projekti',
    allProjects: 'Svi projekti',
    projects: [
      ['Vila Kvarner', 'Opatija'],
      ['Poslovna zona', 'Zagreb'],
    ],
    viewProject: 'Pogledaj projekt',
    expertise: 'Naše stručnosti',
    areasTitle: 'Područja rada',
    areasCopy: 'Pratimo standarde moderne gradnje i prilagođavamo rješenja prostoru i investitoru.',
    areas: [
      ['Stambena gradnja', 'Obiteljske kuće i višestambeni objekti.'],
      ['Poslovni objekti', 'Moderni objekti za poslovanje i razvoj.'],
      ['Projektiranje', 'Integralno planiranje i tehnička dokumentacija.'],
      ['Nadzor gradnje', 'Kontrola kvalitete kroz sve faze izgradnje.'],
    ],
    startProject: 'Započnimo projekt',
    contactTitleOne: 'Imate ideju?',
    contactTitleTwo: 'Recite nam!',
    name: 'Ime i prezime',
    namePlaceholder: 'Vaše ime',
    email: 'E-mail',
    emailPlaceholder: 'ime@primjer.hr',
    phone: 'Telefon',
    optional: 'nije obvezno',
    message: 'Poruka',
    messagePlaceholder: 'Opišite kratko vaš projekt',
    sent: 'Hvala! Vaš mail klijent će se sada otvoriti.',
    submit: 'Pošalji upit',
    mailSubject: 'Upit sa web stranice',
    notProvided: 'Nije navedeno',
    footer: 'Gradimo pouzdano i odgovorno.',
  },
  en: {
    brand: 'Lovric home',
    menu: 'Open menu',
    nav: ['About', 'Services', 'Projects', 'References', 'Contact'],
    partner: 'Construction partner',
    titleOne: 'Building on',
    titleTwo: 'solid foundations.',
    heroCopy: 'We build reliable spaces that enrich communities and last for generations.',
    viewProjects: 'View projects',
    stats: ['Founded in', 'Completed projects', 'Years of experience', 'Square meters'],
    whatWeDo: 'What we do',
    whatWeDoTitle: 'What we do',
    whatWeDoCopy: 'From the first idea to handover, we manage every project clearly, responsibly and efficiently.',
    services: [
      ['Building construction', 'Complete delivery of residential and commercial buildings, from foundations to finishing works.'],
      ['Renovation and reconstruction', 'Modernisation, extension and conversion of existing buildings while preserving their value.'],
      ['Engineering services', 'Professional supervision, technical planning and coordination of every project phase.'],
    ],
    learnMore: 'Learn more',
    selectedProjects: 'Selected projects',
    allProjects: 'All projects',
    projects: [
      ['Villa Kvarner', 'Opatija'],
      ['Business District', 'Zagreb'],
    ],
    viewProject: 'View project',
    expertise: 'Our expertise',
    areasTitle: 'Areas of work',
    areasCopy: 'We follow modern construction standards and adapt solutions to the space and investor.',
    areas: [
      ['Residential construction', 'Family houses and multi-residential buildings.'],
      ['Commercial buildings', 'Modern buildings for business and development.'],
      ['Planning', 'Integrated planning and technical documentation.'],
      ['Construction supervision', 'Quality control throughout every stage of construction.'],
    ],
    startProject: 'Start a project',
    contactTitleOne: 'Have an idea?',
    contactTitleTwo: 'Tell us!',
    name: 'Full name',
    namePlaceholder: 'Your name',
    email: 'E-mail',
    emailPlaceholder: 'name@example.com',
    phone: 'Phone',
    optional: 'optional',
    message: 'Message',
    messagePlaceholder: 'Briefly describe your project',
    sent: 'Thank you! Your email client will now open.',
    submit: 'Send inquiry',
    mailSubject: 'Website inquiry',
    notProvided: 'Not provided',
    footer: 'Building with confidence and responsibility.',
  },
}

function getInitialLanguage() {
  const saved = localStorage.getItem('lovric-language')
  if (saved === 'hr' || saved === 'en') return saved
  const browserLanguage = navigator.language || navigator.languages?.[0] || 'en'
  return browserLanguage.toLowerCase().startsWith('hr') ? 'hr' : 'en'
}

const projectImages = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [language, setLanguage] = useState(getInitialLanguage)
  const t = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'hr'
      ? 'Lovric — Gradimo na čvrstim temeljima'
      : 'Lovric — Building on solid foundations'
    localStorage.setItem('lovric-language', language)
  }, [language])

  function changeLanguage(nextLanguage) {
    setLanguage(nextLanguage)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name')
    const email = data.get('email')
    const phone = data.get('phone')
    const message = data.get('message')
    const subject = encodeURIComponent(`${t.mailSubject} — ${name}`)
    const body = encodeURIComponent(
      `${t.name}: ${name}\n${t.email}: ${email}\n${t.phone}: ${phone || t.notProvided}\n\n${t.message}:\n${message}`
    )
    setSubmitted(true)
    event.currentTarget.reset()
    window.location.href = `mailto:info@lovric.hr?subject=${subject}&body=${body}`
  }

  return (
    <>
      <header className="header">
        <a className="brand" href="#" aria-label={t.brand}>
          <img
            className="brand-logo"
            src={`${import.meta.env.BASE_URL}lovric-logo.png`}
            alt="Lovric Gradnje"
          />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={t.menu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          {['o-nama', 'usluge', 'projekti', 'reference', 'kontakt'].map((id, index) => (
            <a
              className={id === 'kontakt' ? 'nav-contact' : ''}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              key={id}
            >
              {t.nav[index]}
            </a>
          ))}
          <div className="language-toggle" aria-label="Language">
            <button type="button" className={language === 'hr' ? 'active' : ''} onClick={() => changeLanguage('hr')}>HR</button>
            <span>/</span>
            <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>EN</button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="o-nama">
          <div className="hero-image" />
          <div className="hero-content">
            <p className="eyebrow">{t.partner}</p>
            <h1>{t.titleOne}<br />{t.titleTwo}</h1>
            <p className="hero-copy">{t.heroCopy}</p>
            <a className="button button-lime" href="#projekti">
              {t.viewProjects} <Arrow />
            </a>
          </div>
        </section>

        <section className="stats" aria-label={language === 'hr' ? 'Lovric u brojevima' : 'Lovric in numbers'}>
          <div><strong>2021.</strong><span>{t.stats[0]}</span></div>
          <div><strong>18+</strong><span>{t.stats[1]}</span></div>
          <div><strong>5+</strong><span>{t.stats[2]}</span></div>
          <div><strong>550</strong><span>{t.stats[3]}</span></div>
        </section>

        <section className="section services" id="usluge">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">{t.whatWeDo}</p>
              <h2>{t.whatWeDoTitle}</h2>
            </div>
            <p className="heading-copy">{t.whatWeDoCopy}</p>
          </div>
          <div className="service-grid">
            {t.services.map((service, index) => (
              <article className="service-card" key={service[0]}>
                <span className="service-number">0{index + 1}</span>
                <h3>{service[0]}</h3>
                <p>{service[1]}</p>
                <a href="#kontakt" aria-label={`${t.learnMore}: ${service[0]}`}>
                  {t.learnMore} <Arrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="featured" id="projekti">
          <div className="featured-heading">
            <div>
              <p className="eyebrow">{t.selectedProjects}</p>
              <h2>{t.selectedProjects}</h2>
            </div>
            <a className="button button-lime" href="#reference">{t.allProjects} <Arrow /></a>
          </div>
          <div className="project-grid">
            {t.projects.map((project, index) => (
              <article className="project-card" key={project[0]}>
                <img src={projectImages[index]} alt={project[0]} />
                <div>
                  <p>{project[1]}</p>
                  <h3>{project[0]}</h3>
                  <a href="#kontakt" aria-label={`${t.viewProject}: ${project[0]}`}><Arrow /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section areas" id="reference">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">{t.expertise}</p>
              <h2>{t.areasTitle}</h2>
            </div>
            <p className="heading-copy">{t.areasCopy}</p>
          </div>
          <div className="area-grid">
            {t.areas.map((area, index) => (
              <article key={area[0]}>
                <span>0{index + 1}</span>
                <h3>{area[0]}</h3>
                <p>{area[1]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lime-cta" id="kontakt">
          <div className="contact-intro">
            <p className="eyebrow dark">{t.startProject}</p>
            <h2>{t.contactTitleOne}<br />{t.contactTitleTwo}</h2>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                {t.name}
                <input type="text" name="name" placeholder={t.namePlaceholder} required />
              </label>
              <label>
                {t.email}
                <input type="email" name="email" placeholder={t.emailPlaceholder} required />
              </label>
            </div>
            <label>
              {t.phone} <span>({t.optional})</span>
              <input type="tel" name="phone" placeholder="+385" />
            </label>
            <label>
              {t.message}
              <textarea name="message" rows="4" placeholder={t.messagePlaceholder} required />
            </label>
            {submitted && <p className="form-success" role="status">{t.sent}</p>}
            <button className="button button-dark form-submit" type="submit">
              {t.submit} <Arrow />
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#" aria-label={t.brand}>
          <img
            className="brand-logo"
            src={`${import.meta.env.BASE_URL}lovric-logo.png`}
            alt="Lovric Gradnje"
          />
        </a>
        <div className="footer-meta">
          <p>{t.footer}</p>
          <p>© 2026 Lovric. {language === 'hr' ? 'Sva prava pridržana.' : 'All rights reserved.'}</p>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
