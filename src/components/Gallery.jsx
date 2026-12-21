import { useLang, useCopy } from '../i18n'

const PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'Roof replacement project completed by Denes Construction in Stafford VA — new asphalt shingles installed',
      es: 'Proyecto de reemplazo de techo terminado por Denes Construction en Stafford VA — tejas asfálticas nuevas instaladas',
    },
  },
  {
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'Modern kitchen remodel with white cabinets and quartz countertops in Fredericksburg VA',
      es: 'Remodelación moderna de cocina con gabinetes blancos y encimeras de cuarzo en Fredericksburg VA',
    },
  },
  {
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'Beautifully completed home exterior renovation by Denes Construction in Stafford VA',
      es: 'Renovación exterior de una casa terminada por Denes Construction en Stafford VA',
    },
  },
  {
    src: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'Luxury bathroom remodel with custom tile and fixtures in Montross VA',
      es: 'Remodelación de baño de lujo con azulejos y accesorios a la medida en Montross VA',
    },
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'Custom deck construction with composite decking in Fredericksburg VA',
      es: 'Construcción de terraza a la medida con madera compuesta en Fredericksburg VA',
    },
  },
  {
    src: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'New home build in progress by Denes Construction in Stafford VA — framing stage',
      es: 'Casa nueva en construcción por Denes Construction en Stafford VA — etapa de estructura',
    },
  },
  {
    src: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'Home interior renovation and addition completed by Denes Construction in Montross VA',
      es: 'Renovación interior y ampliación terminadas por Denes Construction en Montross VA',
    },
  },
  {
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop&q=80',
    alt: {
      en: 'Denes Construction crew on a general contracting project in Northern Virginia',
      es: 'Equipo de Denes Construction en un proyecto de contratista general en el norte de Virginia',
    },
  },
]

const COPY = {
  en: {
    heading: 'Project Gallery',
    intro: "A look at some of the roofing, remodeling, deck, and new construction projects we've completed across Montross, Stafford, and Fredericksburg VA.",
    prompt: 'Ready to add your home to our portfolio?',
    cta: 'Request a Free Estimate',
  },
  es: {
    heading: 'Galería de Proyectos',
    intro: 'Algunos de los proyectos de techos, remodelación, terrazas y construcción nueva que hemos terminado en Montross, Stafford y Fredericksburg VA.',
    prompt: '¿Listo para que su casa sea parte de nuestro portafolio?',
    cta: 'Solicite un Presupuesto Gratis',
  },
}

export default function Gallery() {
  const { lang } = useLang()
  const c = useCopy(COPY)

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white" aria-labelledby="gallery-heading">
      <div className="section-container">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 id="gallery-heading" className="section-heading">
            {c.heading}
          </h2>
          <p className="section-subheading mx-auto text-center">
            {c.intro}
          </p>
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {PHOTOS.map((photo, i) => (
            <div
              key={i}
              className="break-inside-avoid overflow-hidden rounded-xl"
            >
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
                width="800"
                height="600"
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">{c.prompt}</p>
          <a href="#contact" className="btn-primary">
            {c.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
