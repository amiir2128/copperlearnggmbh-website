import { Link } from 'react-router-dom'
import { Instagram, Mail, ArrowRight } from 'lucide-react'
import { PageHero, Reveal, TikTokIcon } from '../components/ui'
import { SITE } from '../config'

export default function ComingSoon() {
  return (
    <>
      <PageHero eyebrow="Bald verfügbar" title="Die CopperLearn-App startet bald.">
        Wir bauen gerade die App, mit der ihr Nachhilfe findet, bucht und gebt. Bis sie fertig ist,
        erfahrt ihr hier und auf unseren Kanälen alles über CopperLearn.
      </PageHero>
      <section className="container-x pb-10">
        <Reveal className="grid gap-4 sm:grid-cols-3">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 hover:border-brand-300">
            <Instagram className="h-7 w-7 text-brand-600" />
            <div><p className="font-semibold">Instagram</p><p className="text-sm text-muted">Neuigkeiten zum Start</p></div>
          </a>
          <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 hover:border-brand-300">
            <TikTokIcon className="h-7 w-7 text-brand-600" />
            <div><p className="font-semibold">TikTok</p><p className="text-sm text-muted">Einblicke ins Team</p></div>
          </a>
          <a href={`mailto:${SITE.email}`} className="card flex items-center gap-4 hover:border-brand-300">
            <Mail className="h-7 w-7 text-brand-600" />
            <div><p className="font-semibold">E-Mail</p><p className="text-sm text-muted">Fragen? Schreibt uns.</p></div>
          </a>
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap gap-3">
          <Link to="/so-funktionierts" className="btn-primary">So wird die App funktionieren <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/ueber-uns" className="btn-ghost">Das Team kennenlernen</Link>
        </Reveal>
      </section>
    </>
  )
}
