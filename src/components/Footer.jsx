import { MessageCircle } from 'lucide-react'
import FacebookIcon from './FacebookIcon'
import { SITE } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-tomate-200 bg-charcoal py-10 text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <img
            src={SITE.logo}
            alt=""
            className="h-10 w-10 rounded-full border border-or-400 object-cover"
          />
          <div>
            <p className="font-semibold text-white">{SITE.shortName}</p>
            <p className="text-xs text-white/60">
              © {year} {SITE.name}. Tous droits réservés.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-vert-600 p-3 text-white transition hover:bg-vert-700"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#1877F2] p-3 text-white transition hover:opacity-90"
            aria-label="Facebook"
          >
            <FacebookIcon size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}
