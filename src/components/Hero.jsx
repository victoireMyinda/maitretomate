import { MessageCircle, UtensilsCrossed } from 'lucide-react'
import { SITE } from '../data/content'

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-[92svh] items-center justify-center overflow-hidden"
    >
      <img
        src={SITE.heroBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/25 via-charcoal/35 to-charcoal/65" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-28 text-center sm:px-6">
        <img
          src={SITE.logo}
          alt={SITE.name}
          className="mx-auto mb-6 h-24 w-24 rounded-full border-4 border-or-400 object-cover shadow-2xl sm:h-28 sm:w-28"
        />
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-or-400">
          Gastronomie & Restauration
        </p>
        <h1 className="font-display text-3xl font-bold leading-tight text-white text-balance sm:text-5xl lg:text-6xl">
          {SITE.name}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/90 text-balance sm:text-xl">
          {SITE.tagline}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-tomate-600 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-tomate-700 hover:shadow-xl sm:w-auto"
          >
            <UtensilsCrossed size={20} />
            Commander maintenant
          </a>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <span className="block h-10 w-6 rounded-full border-2 border-white/50 p-1">
          <span className="mx-auto block h-2 w-1 rounded-full bg-white/80" />
        </span>
      </div>
    </section>
  )
}
