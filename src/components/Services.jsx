import { PartyPopper, Truck, Utensils } from 'lucide-react'
import { SERVICES } from '../data/content'

const ICONS = [Utensils, PartyPopper, Truck]

export default function Services() {
  return (
    <section id="services" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-tomate-600">
            Nos services
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Tout pour vos moments gourmands
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i]
            return (
              <article
                key={service.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg shadow-charcoal/5 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-or-500 text-charcoal shadow-md">
                    <Icon size={22} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-tomate-800">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {service.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
