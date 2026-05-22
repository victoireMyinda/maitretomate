import { MessageCircle, Phone } from 'lucide-react'
import FacebookIcon from './FacebookIcon'
import { SITE } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="bg-tomate-800 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-or-400">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Une question ? Commandez !
          </h2>
          <p className="mt-3 text-white/80">
            Appelez-nous, écrivez sur WhatsApp ou suivez-nous sur Facebook.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          <a
            href={SITE.phoneHref}
            className="flex flex-col items-center rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm transition hover:bg-white/15"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-or-500 text-charcoal">
              <Phone size={26} />
            </span>
            <span className="mt-4 text-sm text-white/70">Téléphone</span>
            <span className="mt-1 text-lg font-bold">{SITE.phone}</span>
          </a>

          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center rounded-2xl bg-vert-600 p-8 text-center shadow-lg transition hover:bg-vert-700"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-vert-700">
              <MessageCircle size={26} />
            </span>
            <span className="mt-4 text-sm text-white/90">WhatsApp</span>
            <span className="mt-1 text-lg font-bold">{SITE.whatsapp}</span>
          </a>

          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm transition hover:bg-white/15"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1877F2] text-white">
              <FacebookIcon size={26} />
            </span>
            <span className="mt-4 text-sm text-white/70">Facebook</span>
            <span className="mt-1 text-lg font-bold">Gastronomie 85N</span>
          </a>
        </div>
      </div>
    </section>
  )
}
