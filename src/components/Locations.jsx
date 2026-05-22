import { MapPin } from 'lucide-react'
import { LOCATIONS } from '../data/content'

export default function Locations() {
  return (
    <section id="adresses" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-tomate-600">
            Nos adresses
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Retrouvez-nous à Kinshasa
          </h2>
          <p className="mt-3 text-charcoal/70">
            Cinq points de vente pour vous servir partout dans la ville.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {LOCATIONS.map((loc) => (
            <article
              key={loc.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-charcoal/5 transition hover:shadow-xl"
            >
              <div className="grid sm:grid-cols-2">
                <div className="relative h-56 sm:h-auto sm:min-h-[220px]">
                  <img
                    src={loc.image}
                    alt={loc.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-tomate-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md">
                    <MapPin size={14} />
                    {loc.name}
                  </div>
                </div>
                <div className="flex flex-col justify-center p-6">
                  <h3 className="text-xl font-bold text-tomate-800">{loc.name}</h3>
                  <p className="mt-2 font-medium text-charcoal">{loc.address}</p>
                  <p className="mt-1 text-sm text-charcoal/65">{loc.reference}</p>
                  <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                    {loc.gallery.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={`${loc.name} ${i + 1}`}
                        className="h-16 w-16 shrink-0 rounded-lg object-cover ring-2 ring-tomate-100"
                        loading="lazy"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
