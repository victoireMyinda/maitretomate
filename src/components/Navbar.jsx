import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const headerClass = scrolled
    ? 'bg-cream border-b border-tomate-200/80 shadow-md shadow-tomate-900/5'
    : 'bg-cream/92 border-b border-white/60 shadow-sm shadow-black/5'

  const linkClass = scrolled
    ? 'text-tomate-800 hover:bg-tomate-100 hover:text-tomate-700'
    : 'text-tomate-800 hover:bg-white/80 hover:text-tomate-600'

  const menuBtnClass = scrolled ? 'text-tomate-800' : 'text-tomate-800'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerClass}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollTo('accueil')}
          className="flex items-center gap-3 text-left"
        >
          <img
            src={SITE.logo}
            alt={SITE.name}
            className="h-11 w-11 rounded-full border-2 border-or-400 object-cover shadow-sm sm:h-12 sm:w-12"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold text-tomate-700 sm:text-base">
              Gastronomie 85N
            </span>
            <span className="block text-xs text-charcoal/75">Chez Maître Tomate</span>
          </span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition ${linkClass}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-vert-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-vert-700 md:inline-flex"
        >
          Commander
        </a>

        <button
          type="button"
          className={`rounded-lg p-2 md:hidden ${menuBtnClass}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-tomate-200/70 bg-cream px-4 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="w-full rounded-lg px-3 py-3 text-left text-base font-semibold text-tomate-800 hover:bg-tomate-100"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full justify-center rounded-full bg-vert-600 py-3 font-semibold text-white"
          >
            Commander sur WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
