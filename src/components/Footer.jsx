import { LogoIcon, NAV_LINKS } from './Header'
import { useLang, useCopy } from '../i18n'

const COPY = {
  en: {
    backToTop: 'Denes Construction — Back to top',
    about: (
      <>
        Family-owned construction company founded by Alex Denes, proudly serving{' '}
        <strong className="text-gray-300">Montross VA</strong>,{' '}
        <strong className="text-gray-300">Stafford VA</strong>, and{' '}
        <strong className="text-gray-300">Fredericksburg VA</strong>.
      </>
    ),
    quickLinks: 'Quick Links',
    ourServices: 'Our Services',
    contact: 'Contact Alex Denes',
    call: 'Call Alex Denes at (540) 295-1060',
    services: [
      'Roof Replacement',
      'Kitchen Remodeling',
      'Bathroom Remodeling',
      'Deck Building & Repair',
      'New Home Builds',
      'Home Additions',
      'General Contracting',
    ],
    rights: 'Alex Denes, Owner · All rights reserved.',
    tagline: 'Construction Company · Montross VA · Stafford VA · Fredericksburg VA · Northern Virginia',
    madeBy: 'Website designed & built by',
  },
  es: {
    backToTop: 'Denes Construction — Volver arriba',
    about: (
      <>
        Empresa de construcción familiar fundada por Alex Denes, con orgullo al servicio de{' '}
        <strong className="text-gray-300">Montross VA</strong>,{' '}
        <strong className="text-gray-300">Stafford VA</strong> y{' '}
        <strong className="text-gray-300">Fredericksburg VA</strong>.
      </>
    ),
    quickLinks: 'Enlaces Rápidos',
    ourServices: 'Nuestros Servicios',
    contact: 'Contacte a Alex Denes',
    call: 'Llame a Alex Denes al (540) 295-1060',
    services: [
      'Reemplazo de Techos',
      'Remodelación de Cocinas',
      'Remodelación de Baños',
      'Construcción y Reparación de Terrazas',
      'Construcción de Casas Nuevas',
      'Ampliaciones de Viviendas',
      'Contratista General',
    ],
    rights: 'Alex Denes, Propietario · Todos los derechos reservados.',
    tagline: 'Empresa de Construcción · Montross VA · Stafford VA · Fredericksburg VA · Norte de Virginia',
    madeBy: 'Sitio web diseñado y desarrollado por',
  },
}

export default function Footer() {
  const year = new Date().getFullYear()
  const { lang } = useLang()
  const c = useCopy(COPY)

  return (
    <footer className="bg-navy-950 text-gray-400" role="contentinfo">
      <div className="section-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            {/* Logo lockup for dark background */}
            <a
              href="#home"
              className="inline-flex items-center gap-3 mb-4 rounded-md transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950"
              aria-label={c.backToTop}
            >
              <LogoIcon className="h-9 w-auto text-white" />
              <span className="flex flex-col leading-none">
                <span className="font-['Playfair_Display',Georgia,serif] font-bold text-2xl tracking-wider text-white">
                  DENES
                </span>
                <span className="mt-1 text-[11px] font-semibold tracking-[0.25em] text-gray-400">
                  CONSTRUCTION
                </span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-gray-400">
              {c.about}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">{c.quickLinks}</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS[lang].map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">{c.ourServices}</h3>
            <ul className="space-y-2.5">
              {c.services.map((svc) => (
                <li key={svc}>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">{c.contact}</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+15402951060"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-orange-400 transition-colors group"
                  aria-label={c.call}
                >
                  <span className="w-8 h-8 bg-white bg-opacity-10 group-hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </span>
                  (540) 295-1060
                </a>
              </li>
              <li>
                <a
                  href="mailto:denesconstruction@gmail.com"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-orange-400 transition-colors group"
                >
                  <span className="w-8 h-8 bg-white bg-opacity-10 group-hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </span>
                  denesconstruction@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <span className="w-8 h-8 bg-white bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </span>
                Montross VA · Stafford VA · Fredericksburg VA
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white border-opacity-10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>
            &copy; {year} Denes Construction · {c.rights}
          </p>
          <p className="text-center sm:text-right">
            {c.tagline}
          </p>
        </div>

        {/* Agency credit */}
        <p className="mt-6 text-center text-xs text-gray-500">
          {c.madeBy}{' '}
          <a
            href="https://bridgelineworks.com/"
            target="_blank"
            rel="noopener"
            className="font-semibold text-gray-300 hover:text-orange-400 underline underline-offset-2 transition-colors"
          >
            Bridgeline Works
          </a>
        </p>
      </div>
    </footer>
  )
}
