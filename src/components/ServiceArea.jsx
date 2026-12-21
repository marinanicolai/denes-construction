import { useLang, useCopy } from '../i18n'

const AREAS = [
  {
    name: 'Montross, VA',
    county: { en: 'Westmoreland County', es: 'Condado de Westmoreland' },
    description: {
      en: [
        'Denes Construction is proud to serve the community of Montross VA and the surrounding Westmoreland County area. Montross is a charming town in Virginia\'s Northern Neck, where many homeowners have properties that reflect the area\'s rich history — and deserve expert care.',
        'From storm-damaged roofs in need of replacement to kitchen and bathroom remodels that bring historic homes into the modern era, our team brings the same big-city craftsmanship to Montross that you\'d expect from a major metro contractor — at prices that make sense for this community.',
        'We also specialize in deck construction and home additions for Montross homeowners looking to expand their living space and enjoy everything rural Northern Neck Virginia has to offer.',
      ],
      es: [
        'Denes Construction se enorgullece de servir a la comunidad de Montross VA y al área del condado de Westmoreland. Montross es un pueblo encantador en el Northern Neck de Virginia, donde muchas casas reflejan la rica historia de la zona — y merecen un cuidado experto.',
        'Desde techos dañados por tormentas que necesitan reemplazo hasta remodelaciones de cocinas y baños que modernizan casas históricas, nuestro equipo trae a Montross la misma calidad que esperaría de un contratista de una gran ciudad — a precios que tienen sentido para esta comunidad.',
        'También nos especializamos en la construcción de terrazas y ampliaciones de viviendas para los propietarios de Montross que desean ampliar su espacio y disfrutar todo lo que ofrece la zona rural del Northern Neck de Virginia.',
      ],
    },
    services: ['Roof Replacement', 'Bathroom Remodeling', 'Deck Building', 'Home Additions'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    name: 'Stafford, VA',
    county: { en: 'Stafford County', es: 'Condado de Stafford' },
    description: {
      en: [
        'Stafford VA is one of the fastest-growing areas in Northern Virginia, with new neighborhoods and established communities alike. Denes Construction has been an active part of that growth, handling everything from new home builds in developing subdivisions to complete kitchen remodels in established Stafford County neighborhoods.',
        'Whether you\'re in Aquia Harbour, Embrey Mill, or anywhere throughout Stafford County, Alex Denes and his crew are ready to bring your project to life. Our licensed and insured team understands the local building codes and permit requirements for Stafford VA, ensuring every project goes smoothly from start to finish.',
        'Roofing is one of our most requested services in Stafford VA — the area\'s weather patterns make regular roof inspections and timely replacements a must for every homeowner.',
      ],
      es: [
        'Stafford VA es una de las zonas de mayor crecimiento del norte de Virginia, con vecindarios nuevos y comunidades establecidas. Denes Construction ha sido parte activa de ese crecimiento, con proyectos que van desde casas nuevas en urbanizaciones en desarrollo hasta remodelaciones completas de cocinas en vecindarios establecidos del condado de Stafford.',
        'Ya sea en Aquia Harbour, Embrey Mill o en cualquier parte del condado de Stafford, Alex Denes y su equipo están listos para hacer realidad su proyecto. Nuestro equipo con licencia y seguro conoce los códigos de construcción y los requisitos de permisos de Stafford VA, para que cada proyecto avance sin contratiempos de principio a fin.',
        'Los techos son uno de nuestros servicios más solicitados en Stafford VA — el clima de la zona hace que las inspecciones regulares y los reemplazos a tiempo sean indispensables para todo propietario.',
      ],
    },
    services: ['Roof Replacement', 'Kitchen Remodeling', 'New Home Builds', 'General Contracting'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    name: 'Fredericksburg, VA',
    county: { en: 'Fredericksburg City & Spotsylvania County', es: 'Ciudad de Fredericksburg y Condado de Spotsylvania' },
    description: {
      en: [
        'Fredericksburg VA is a historic city with a dynamic mix of older homes that need thoughtful renovation and newer developments that benefit from skilled general contracting. Denes Construction is experienced working in both environments — preserving the character of classic Fredericksburg homes while modernizing them for today\'s families.',
        'Our Fredericksburg VA services include full kitchen and bathroom remodels, roof replacements on aging homes, deck construction for suburban backyards, and home additions for families who love their neighborhood but need more space.',
        'We also serve the broader Fredericksburg area including Spotsylvania County and surrounding communities. When homeowners in Fredericksburg VA search for a contractor they can trust, Denes Construction delivers the personal service of a local company with the skill of a professional crew.',
      ],
      es: [
        'Fredericksburg VA es una ciudad histórica con una mezcla dinámica de casas antiguas que requieren una renovación cuidadosa y desarrollos nuevos que se benefician de un contratista general capacitado. Denes Construction tiene experiencia en ambos entornos — conservando el carácter de las casas clásicas de Fredericksburg mientras las modernizamos para las familias de hoy.',
        'Nuestros servicios en Fredericksburg VA incluyen remodelaciones completas de cocinas y baños, reemplazo de techos en casas antiguas, construcción de terrazas para patios suburbanos y ampliaciones para familias que aman su vecindario pero necesitan más espacio.',
        'También servimos al área de Fredericksburg en general, incluido el condado de Spotsylvania y las comunidades cercanas. Cuando los propietarios de Fredericksburg VA buscan un contratista de confianza, Denes Construction ofrece la atención personal de una empresa local con la habilidad de un equipo profesional.',
      ],
    },
    services: ['Kitchen Remodeling', 'Bathroom Remodeling', 'Roof Replacement', 'Home Additions', 'Deck Building'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
]

const COPY = {
  en: {
    heading: 'Proudly Serving Three Communities',
    intro: (
      <>
        Denes Construction is rooted in Northern Virginia. We serve homeowners in{' '}
        <strong className="text-orange-400">Montross VA</strong>,{' '}
        <strong className="text-orange-400">Stafford VA</strong>, and{' '}
        <strong className="text-orange-400">Fredericksburg VA</strong> — and the communities in between.
      </>
    ),
    notSure: 'Not sure if we serve your area?',
    callAlex: 'Call Alex at (540) 295-1060',
    rightAway: "— we'll let you know right away.",
  },
  es: {
    heading: 'Con Orgullo al Servicio de Tres Comunidades',
    intro: (
      <>
        Denes Construction tiene sus raíces en el norte de Virginia. Atendemos a propietarios en{' '}
        <strong className="text-orange-400">Montross VA</strong>,{' '}
        <strong className="text-orange-400">Stafford VA</strong> y{' '}
        <strong className="text-orange-400">Fredericksburg VA</strong> — y las comunidades cercanas.
      </>
    ),
    notSure: '¿No está seguro si atendemos su zona?',
    callAlex: 'Llame a Alex al (540) 295-1060',
    rightAway: '— le confirmamos de inmediato.',
  },
}

export default function ServiceArea() {
  const { lang } = useLang()
  const c = useCopy(COPY)

  return (
    <section id="service-area" className="py-20 md:py-28 bg-navy-900 text-white" aria-labelledby="area-heading">
      <div className="section-container">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 id="area-heading" className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
            {c.heading}
          </h2>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
            {c.intro}
          </p>
        </div>

        {/* Area cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {AREAS.map((area) => (
            <article
              key={area.name}
              className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-2xl p-8 hover:bg-opacity-10 transition-colors"
            >
              {/* Icon + Name */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-orange-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                  {area.icon}
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-white leading-tight">{area.name}</h3>
                  <p className="text-orange-400 text-xs font-medium mt-0.5">{area.county[lang]}</p>
                </div>
              </div>

              {/* Paragraphs */}
              <div className="space-y-3">
                {area.description[lang].map((para, i) => (
                  <p key={i} className="text-gray-300 text-sm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

            </article>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-gray-400 mt-12 text-sm">
          {c.notSure}{' '}
          <a
            href="tel:+15402951060"
            className="text-orange-400 hover:text-orange-300 underline font-medium transition-colors"
          >
            {c.callAlex}
          </a>{' '}
          {c.rightAway}
        </p>
      </div>
    </section>
  )
}
