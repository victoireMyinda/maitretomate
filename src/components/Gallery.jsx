import { useEffect, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { GALLERY_IMAGES } from '../data/content'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <section id="galerie" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-tomate-600">
            Galerie
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Nos plats &amp; notre univers
          </h2>
          <p className="mt-3 text-charcoal/70">
            Laissez-vous séduire par nos créations et l&apos;ambiance de nos espaces.
          </p>
        </div>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:gap-5">
          {GALLERY_IMAGES.map((img, index) => (
            <button
              key={img.alt + index}
              type="button"
              onClick={() => setLightbox(img)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-tomate-500"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition group-hover:bg-charcoal/40">
                <ZoomIn
                  className="text-white opacity-0 transition group-hover:opacity-100"
                  size={32}
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-4"
          role="dialog"
          aria-modal
          aria-label="Image agrandie"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
            aria-label="Fermer"
          >
            <X size={28} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[90vh] max-w-full rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
