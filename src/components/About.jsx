import { Award, Clock, Heart, Sparkles } from 'lucide-react'
import { ABOUT_POINTS } from '../data/content'

const ICONS = [Sparkles, Award, Clock, Heart]

export default function About() {
  return (
    <section id="apropos" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-tomate-600">
            À propos
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            L&apos;excellence au service de votre assiette
          </h2>
          <p className="mt-4 text-lg text-charcoal/75">
            Chez Maître Tomate, nous célébrons la cuisine congolaise avec passion,
            générosité et un savoir-faire qui fait la différence.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_POINTS.map((point, i) => {
            const Icon = ICONS[i]
            return (
              <article
                key={point.title}
                className="rounded-2xl border border-tomate-100 bg-tomate-50/50 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg hover:shadow-tomate-200/40"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-tomate-600 text-white">
                  <Icon size={26} />
                </div>
                <h3 className="text-lg font-bold text-tomate-800">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {point.text}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
