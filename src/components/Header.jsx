import { useState, useEffect } from 'react'
import { useLang, useCopy } from '../i18n'

// Houses icon only (cropped to the artwork), so it stays sharp at small sizes.
export function LogoIcon({ className = '' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="55 3 150 70" className={className} aria-hidden="true" focusable="false">
      <polygon points="55,57 98,14 141,57 141,73 55,73" fill="currentColor"/>
      <rect x="78" y="10" width="9" height="24" fill="currentColor"/>
      <polygon points="109,57 157,3 205,57 205,73 109,73" fill="currentColor"/>
      <rect x="149" y="60" width="16" height="11" fill="#ea6c0a"/>
    </svg>
  )
}

// Horizontal lockup: icon beside real text, so the name is legible on every
// screen size instead of being shrunk inside an SVG.
function LogoMark() {
  return (
    <span className="flex items-center gap-3">
      <LogoIcon className="h-9 w-auto text-navy-900" />
      <span className="flex flex-col leading-none">
        <span className="font-['Playfair_Display',Georgia,serif] font-bold text-2xl tracking-wider text-navy-900">
          DENES
        </span>
        <span className="mt-1 text-[11px] font-semibold tracking-[0.25em] text-slate-500">
          CONSTRUCTION
        </span>
      </span>
    </span>
  )
}

export const NAV_LINKS = {
  en: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Service Area', href: '#service-area' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],
  es: [
    { label: 'Inicio', href: '#home' },
    { label: 'Servicios', href: '#services' },
    { label: 'Nosotros', href: '#about' },
    { label: 'Área de Servicio', href: '#service-area' },
    { label: 'Galería', href: '#gallery' },
    { label: 'Contacto', href: '#contact' },
  ],
}

const COPY = {
  en: {
    backToTop: 'Denes Construction – Back to top',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    call: 'Call Denes Construction at (540) 295-1060',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  es: {
    backToTop: 'Denes Construction – Volver arriba',
    mainNav: 'Navegación principal',
    mobileNav: 'Navegación móvil',
    call: 'Llame a Denes Construction al (540) 295-1060',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
  },
}

// Switches between English and Spanish. The label is written in the language
// it switches to, so a Spanish speaker sees "Español" on the English page.
function LanguageToggle({ className = '', onClick }) {
  const { lang, setLang } = useLang()
  const next = lang === 'en' ? 'es' : 'en'
  return (
    <button
      type="button"
      onClick={() => {
        setLang(next)
        onClick?.()
      }}
      lang={next}
      className={`flex items-center gap-1.5 whitespace-nowrap border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white text-sm font-semibold px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${className}`}
      aria-label={next === 'es' ? 'Ver el sitio en español' : 'View the site in English'}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
      </svg>
      {next === 'es' ? 'Español' : 'English'}
    </button>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const { lang } = useLang()
  const c = useCopy(COPY)
  const links = NAV_LINKS[lang]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a
            href="#home"
            aria-label={c.backToTop}
            className="flex-shrink-0 rounded-md transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-4"
            onClick={closeMenu}
          >
            <LogoMark />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label={c.mainNav}>
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="whitespace-nowrap text-sm font-semibold text-navy-900 hover:text-orange-600 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA: language toggle beside the phone number */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageToggle />
            <a
              href="tel:+15402951060"
              className="flex items-center gap-2 whitespace-nowrap bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
              aria-label={c.call}
            >
              <PhoneIcon />
              (540) 295-1060
            </a>
          </div>

          {/* Mobile: language toggle + hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle className="px-2.5 py-1.5" onClick={closeMenu} />
            <button
              className="p-2 rounded-md text-navy-900 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? c.closeMenu : c.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label={c.mobileNav}>
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-navy-900 font-semibold py-2 px-3 rounded-md hover:bg-orange-50 hover:text-orange-600 transition-colors"
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <div className="pt-3 border-t border-gray-100 mt-2">
            <a
              href="tel:+15402951060"
              className="flex items-center gap-2 bg-orange-600 text-white font-semibold px-4 py-3 rounded-lg w-full justify-center"
              onClick={closeMenu}
              aria-label={c.call}
            >
              <PhoneIcon />
              (540) 295-1060
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
