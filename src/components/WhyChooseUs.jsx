import { useLang, useCopy } from '../i18n'

const REASONS = [
  {
    title: { en: 'Years of Proven Experience', es: 'Años de Experiencia Comprobada' },
    description: {
      en: 'Alex Denes brings decades of hands-on construction experience to every project — from single roofs in Montross to full custom homes in Stafford VA.',
      es: 'Alex Denes aporta décadas de experiencia práctica en construcción a cada proyecto — desde techos en Montross hasta casas a la medida en Stafford VA.',
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: { en: 'Quality Workmanship', es: 'Mano de Obra de Calidad' },
    description: {
      en: 'We don\'t cut corners. Every project is completed to the highest standards, whether it\'s a bathroom remodel in Fredericksburg VA or a new home build from the ground up.',
      es: 'No tomamos atajos. Cada proyecto se termina con los más altos estándares, ya sea la remodelación de un baño en Fredericksburg VA o una casa nueva desde los cimientos.',
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    title: { en: 'Fair & Transparent Pricing', es: 'Precios Justos y Transparentes' },
    description: {
      en: 'We provide detailed, honest estimates with no hidden fees. What we quote is what you pay — that\'s the Denes Construction promise to every homeowner in our service area.',
      es: 'Ofrecemos presupuestos detallados y honestos, sin cargos ocultos. Lo que cotizamos es lo que usted paga — esa es la promesa de Denes Construction a cada propietario de nuestra zona.',
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
  {
    title: { en: 'Licensed & Insured in Virginia', es: 'Con Licencia y Seguro en Virginia' },
    description: {
      en: 'Denes Construction is fully licensed and insured to operate in Virginia, giving Montross, Stafford, and Fredericksburg homeowners complete peace of mind.',
      es: 'Denes Construction cuenta con licencia y seguro para operar en Virginia, lo que da total tranquilidad a los propietarios de Montross, Stafford y Fredericksburg.',
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    title: { en: 'Satisfaction Guarantee', es: 'Satisfacción Garantizada' },
    description: {
      en: 'We stand behind every nail, board, and shingle. If you\'re not completely satisfied, we make it right — because our reputation in this community means everything to us.',
      es: 'Respaldamos cada clavo, tabla y teja. Si no queda completamente satisfecho, lo corregimos — porque nuestra reputación en esta comunidad lo es todo para nosotros.',
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
        <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" />
        <path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
      </svg>
    ),
  },
  {
    title: { en: 'Local & Family-Owned', es: 'Empresa Local y Familiar' },
    description: {
      en: 'We live and work in the same communities we serve. As neighbors in Montross, Stafford, and Fredericksburg VA, we treat every home as if it were our own.',
      es: 'Vivimos y trabajamos en las mismas comunidades que servimos. Como vecinos de Montross, Stafford y Fredericksburg VA, tratamos cada casa como si fuera la nuestra.',
    },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
]

const COPY = {
  en: {
    heading: 'Why Homeowners in Montross, Stafford & Fredericksburg VA Choose Denes Construction',
    paragraphs: [
      <>
        Denes Construction was founded by <strong className="text-navy-900">Alex Denes</strong> with a simple mission: deliver
        honest, high-quality construction services to families across Northern Virginia. We're not a large corporation — we're
        your neighbors right here in Montross, Stafford, and Fredericksburg VA, and we take enormous pride in every project we touch.
      </>,
      <>
        When you hire Denes Construction, you work directly with Alex. He personally oversees each job from the first estimate
        through the final walk-through, so you always know exactly who is responsible for your home. That personal accountability
        is what sets us apart from the big-box contractors.
      </>,
      <>
        Whether you need a roof replaced before winter, a kitchen transformed for the holidays, or a brand-new home built from
        the foundation up, the Denes Construction team brings the same dedication to every project — regardless of size.
      </>,
    ],
    start: 'Start Your Project',
    callAlex: 'Call Alex Directly',
  },
  es: {
    heading: 'Por Qué los Propietarios de Montross, Stafford y Fredericksburg VA Eligen a Denes Construction',
    paragraphs: [
      <>
        Denes Construction fue fundada por <strong className="text-navy-900">Alex Denes</strong> con una misión sencilla: ofrecer
        servicios de construcción honestos y de alta calidad a las familias del norte de Virginia. No somos una gran corporación —
        somos sus vecinos aquí mismo en Montross, Stafford y Fredericksburg VA, y nos enorgullece cada proyecto que realizamos.
      </>,
      <>
        Cuando contrata a Denes Construction, trabaja directamente con Alex. Él supervisa personalmente cada trabajo, desde el
        primer presupuesto hasta la inspección final, para que siempre sepa exactamente quién es responsable de su hogar. Esa
        responsabilidad personal es lo que nos distingue de las grandes empresas contratistas.
      </>,
      <>
        Ya sea que necesite cambiar el techo antes del invierno, transformar la cocina para las fiestas o construir una casa nueva
        desde los cimientos, el equipo de Denes Construction pone la misma dedicación en cada proyecto — sin importar su tamaño.
      </>,
    ],
    start: 'Comience su Proyecto',
    callAlex: 'Llame a Alex Directamente',
  },
}

export default function WhyChooseUs() {
  const { lang } = useLang()
  const c = useCopy(COPY)

  return (
    <section id="about" className="py-20 md:py-28 bg-gray-50" aria-labelledby="about-heading">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left — Story */}
          <div>
            <h2 id="about-heading" className="section-heading mb-6">
              {c.heading}
            </h2>

            <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4">
              {c.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary">
                {c.start}
              </a>
              <a href="tel:+15402951060" className="btn-secondary">
                {c.callAlex}
              </a>
            </div>
          </div>

          {/* Right — Reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {REASONS.map((reason) => (
              <div
                key={reason.title.en}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-3">
                  {reason.icon}
                </div>
                <h3 className="font-heading font-bold text-navy-900 text-base mb-1">{reason.title[lang]}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{reason.description[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
