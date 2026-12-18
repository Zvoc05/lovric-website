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
    companyEyebrow: 'O nama',
    companyName: 'LOVRIĆ GRAĐENJE d.o.o.',
    companyCopy: 'Građevinska tvrtka sa sjedištem u Garešničkom Brestovcu, osnovana 2017. godine.',
    companyLabels: ['Sjedište', 'Djelatnost', 'OIB'],
    companyAddress: '30. svibnja 39A, 43280 Garešnički Brestovac',
    companyActivity: 'Građenje stambenih i nestambenih zgrada',
    whatWeDo: 'Što radimo',
    whatWeDoTitle: 'Što radimo?',
    whatWeDoCopy: 'Gradnja počinje dobrom pripremom i jasnim dogovorom o potrebama projekta.',
    services: [
      ['Gradnja zgrada', 'Građevinski radovi na stambenim i nestambenim objektima.'],
      ['Obnova i rekonstrukcije', 'Radovi na obnovi i prilagodbi postojećih građevina.'],
      ['Priprema projekta', 'Razgovor o potrebama, opsegu radova i mogućnostima izvedbe.'],
    ],
    learnMore: 'Saznaj više',
    selectedProjects: 'Odabrani projekti',
    projectPlaceholder: 'Informacije i fotografije projekata bit će objavljene naknadno.',
    expertise: 'Naše stručnosti',
    areasTitle: 'Područja rada',
    areasCopy: 'Svaki projekt ima različite zahtjeve. Opseg radova dogovara se prema potrebama projekta.',
    areas: [
      ['Stambena gradnja', 'Obiteljske kuće i višestambeni objekti.'],
      ['Poslovni objekti', 'Moderni objekti za poslovanje i razvoj.'],
      ['Obnova', 'Prilagodba i obnova postojećih prostora.'],
      ['Građevinski radovi', 'Radovi prema dogovorenim potrebama projekta.'],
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
    contactUnavailable: 'Kontakt obrazac trenutačno nije dostupan. Kontakt podaci bit će objavljeni naknadno.',
    submit: 'Pošalji upit',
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
    companyEyebrow: 'About us',
    companyName: 'LOVRIĆ GRAĐENJE d.o.o.',
    companyCopy: 'A construction company based in Garešnički Brestovac, founded in 2017.',
    companyLabels: ['Registered address', 'Main activity', 'Company ID (OIB)'],
    companyAddress: '30. svibnja 39A, 43280 Garešnički Brestovac, Croatia',
    companyActivity: 'Construction of residential and non-residential buildings',
    whatWeDo: 'What we do',
    whatWeDoTitle: 'What we do',
    whatWeDoCopy: 'Construction starts with careful preparation and a clear understanding of the project.',
    services: [
      ['Building construction', 'Construction work on residential and non-residential buildings.'],
      ['Renovation and reconstruction', 'Renovation and adaptation of existing buildings.'],
      ['Project preparation', 'Discussing the project requirements, scope and construction options.'],
    ],
    learnMore: 'Learn more',
    selectedProjects: 'Selected projects',
    projectPlaceholder: 'Project information and photos will be added later.',
    expertise: 'Our expertise',
    areasTitle: 'Areas of work',
    areasCopy: 'Every project has different requirements. The scope of work is agreed to suit each project.',
    areas: [
      ['Residential construction', 'Family houses and multi-residential buildings.'],
      ['Commercial buildings', 'Modern buildings for business and development.'],
      ['Renovation', 'Adapting and renovating existing spaces.'],
      ['Construction work', 'Work tailored to the agreed project requirements.'],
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
    contactUnavailable: 'The contact form is currently unavailable. Contact details will be added later.',
    submit: 'Send inquiry',
    footer: 'Building with confidence and responsibility.',
  },
}

function getInitialLanguage() {
  const saved = localStorage.getItem('lovric-language')
  if (saved === 'hr' || saved === 'en') return saved
  const browserLanguage = navigator.language || navigator.languages?.[0] || 'en'
  return browserLanguage.toLowerCase().startsWith('hr') ? 'hr' : 'en'
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState(getInitialLanguage)
  const t = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'hr'
      ? 'LOVRIĆ GRAĐENJE d.o.o. | Garešnički Brestovac'
      : 'LOVRIĆ GRAĐENJE d.o.o. | Construction in Garešnički Brestovac'
    document.querySelector('meta[name="description"]').setAttribute('content', language === 'hr'
      ? 'LOVRIĆ GRAĐENJE d.o.o. je građevinska tvrtka iz Garešničkog Brestovca. Građenje stambenih i nestambenih zgrada.'
      : 'LOVRIĆ GRAĐENJE d.o.o. is a construction company in Garešnički Brestovac, Croatia, building residential and non-residential properties.')
    localStorage.setItem('lovric-language', language)
  }, [language])

  function changeLanguage(nextLanguage) {
    setLanguage(nextLanguage)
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

        <section className="company-info" aria-labelledby="company-heading">
          <div>
            <p className="eyebrow dark">{t.companyEyebrow}</p>
            <h2 id="company-heading">{t.companyName}</h2>
            <p className="company-copy">{t.companyCopy}</p>
          </div>
          <dl className="company-details">
            <div><dt>{t.companyLabels[0]}</dt><dd>{t.companyAddress}</dd></div>
            <div><dt>{t.companyLabels[1]}</dt><dd>{t.companyActivity}</dd></div>
            <div><dt>{t.companyLabels[2]}</dt><dd>66371201250</dd></div>
          </dl>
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
          </div>
          <p className="project-placeholder">{t.projectPlaceholder}</p>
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
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <p className="contact-unavailable" role="status">{t.contactUnavailable}</p>
            <div className="form-row">
              <label>
                {t.name}
                <input type="text" name="name" placeholder={t.namePlaceholder} disabled />
              </label>
              <label>
                {t.email}
                <input type="email" name="email" placeholder={t.emailPlaceholder} disabled />
              </label>
            </div>
            <label>
              {t.phone} <span>({t.optional})</span>
              <input type="tel" name="phone" placeholder="+385" disabled />
            </label>
            <label>
              {t.message}
              <textarea name="message" rows="4" placeholder={t.messagePlaceholder} disabled />
            </label>
            <button className="button button-dark form-submit" type="submit" disabled>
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
