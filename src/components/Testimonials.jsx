import { useLang, useCopy } from '../i18n'

const REVIEWS = [
  {
    name: 'Sarah M.',
    location: 'Stafford, VA',
    rating: 5,
    text: {
      en: 'Alex and his team replaced our roof after storm damage and did an incredible job from start to finish. They were professional, punctual, and the price was exactly what was quoted — no surprises. I highly recommend Denes Construction to anyone in the Stafford area looking for a contractor they can trust.',
      es: 'Alex y su equipo reemplazaron nuestro techo después de daños por una tormenta e hicieron un trabajo increíble de principio a fin. Fueron profesionales, puntuales y el precio fue exactamente lo que cotizaron — sin sorpresas. Recomiendo ampliamente a Denes Construction a cualquiera en el área de Stafford que busque un contratista de confianza.',
    },
    service: 'Roof Replacement',
  },
  {
    name: 'Mike & Linda R.',
    location: 'Fredericksburg, VA',
    rating: 5,
    text: {
      en: 'We hired Denes Construction for a full kitchen remodel in our Fredericksburg home and the results are absolutely stunning. Alex kept us informed every single step of the way, the crew was respectful of our home, and the craftsmanship is outstanding. Worth every penny — we cook in there every night now.',
      es: 'Contratamos a Denes Construction para remodelar por completo la cocina de nuestra casa en Fredericksburg y el resultado es impresionante. Alex nos mantuvo informados en cada paso, el equipo fue respetuoso con nuestro hogar y la calidad del trabajo es excepcional. Valió cada centavo — ahora cocinamos ahí todas las noches.',
    },
    service: 'Kitchen Remodeling',
  },
  {
    name: 'Tom K.',
    location: 'Montross, VA',
    rating: 5,
    text: {
      en: 'Our deck was falling apart and we needed it repaired quickly before summer. Alex came out to Montross, gave us a fair honest estimate, and had the whole thing done in just a few days. The new deck looks better than the original. Excellent work, great communication. Will use Denes Construction again.',
      es: 'Nuestra terraza se estaba cayendo a pedazos y necesitábamos repararla rápido antes del verano. Alex vino a Montross, nos dio un presupuesto justo y honesto, y terminó todo en solo unos días. La terraza nueva se ve mejor que la original. Excelente trabajo y gran comunicación. Volveremos a contratar a Denes Construction.',
    },
    service: 'Deck Repair',
  },
]

function StarRating({ count, label }) {
  return (
    <div className="flex gap-1" role="img" aria-label={label}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

const COPY = {
  en: {
    heading: 'What Our Customers Say',
    intro: 'Hear from homeowners in Montross VA, Stafford VA, and Fredericksburg VA who trusted Denes Construction with their most important investment — their home.',
    stars: (n) => `${n} out of 5 stars`,
    trust: 'Join hundreds of satisfied homeowners across Montross, Stafford, and Fredericksburg VA.',
    cta: 'Get Your Free Estimate Today',
  },
  es: {
    heading: 'Lo Que Dicen Nuestros Clientes',
    intro: 'Escuche a propietarios de Montross VA, Stafford VA y Fredericksburg VA que confiaron a Denes Construction su inversión más importante — su hogar.',
    stars: (n) => `${n} de 5 estrellas`,
    trust: 'Únase a cientos de propietarios satisfechos en Montross, Stafford y Fredericksburg VA.',
    cta: 'Pida su Presupuesto Gratis Hoy',
  },
}

export default function Testimonials() {
  const { lang } = useLang()
  const c = useCopy(COPY)

  return (
    <section className="py-20 md:py-28 bg-gray-50" aria-labelledby="testimonials-heading">
      <div className="section-container">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 id="testimonials-heading" className="section-heading">
            {c.heading}
          </h2>
          <p className="section-subheading mx-auto text-center">
            {c.intro}
          </p>
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col"
            >
              <StarRating count={review.rating} label={c.stars(review.rating)} />

              <p className="text-gray-600 leading-relaxed mt-4 flex-1 italic">
                "{review.text[lang]}"
              </p>

              <footer className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <cite className="not-italic font-heading font-bold text-navy-900 text-sm">{review.name}</cite>
                  <p className="text-gray-400 text-xs mt-0.5">{review.location}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Trust note */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            {c.trust}
          </p>
          <a href="#contact" className="btn-primary mt-6">
            {c.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
