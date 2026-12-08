/**
 * Homepage hero – composition "text + stepped photo collage" (docs/PROJECT_STATUS.md → Creative
 * direction). Signature moment "Linjaus": an indigo pipe line is routed through the gaps between the
 * photos and ends in the hook of the logo's J, while the photos are revealed like a duct being
 * opened. Purely decorative: the H1, lead, CTAs and navigation are final from the first paint.
 */
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Phone } from 'lucide-react'
import { endIntro, hasIntro } from '../core/intro'
import { PhoneLink, ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { Eyebrow } from './brand'
import { OpenStatus } from './OpenStatus'

const photos = [
  {
    name: 'tekninen-tila' as const,
    alt: 'Jomutekin putkiasennukset teknisessä tilassa: eristetyt lämpöjohdot, venttiilit ja paisuntasäiliöt.',
    caption: 'Lämmönjako ja putkistot',
  },
  {
    name: 'iv-kanavisto' as const,
    alt: 'Ilmanvaihtokanavisto asennettuna alakaton yläpuolelle.',
    caption: 'Ilmanvaihtokanavat',
  },
  {
    name: 'ref-retailpark' as const,
    alt: 'Ilmakuva Joensuun Retail Park -liikekeskuksesta.',
    caption: 'Retail Park, Joensuu · 17 500 m²',
  },
]

/** Main phone number and the live office status. */
function ContactRow({ className = '' }: { className?: string }) {
  return (
    <div className={`flex-wrap items-center gap-x-6 gap-y-2 text-steel ${className}`}>
      <PhoneLink phone={site.business.phone} location="hero" className="inline-flex min-h-8 items-center gap-2 font-display text-lg font-bold text-indigo hover:text-facade">
        <Phone aria-hidden="true" className="size-4" strokeWidth={2.5} />
        <span className="nowrap">{site.business.phone}</span>
      </PhoneLink>
      <OpenStatus className="text-[0.95rem]" />
    </div>
  )
}

export function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="lamella-light absolute inset-y-0 right-0 hidden w-[44%] lg:block" aria-hidden="true" />
      <div className="wrap relative grid gap-6 pt-5 pb-8 sm:pt-10 lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-14 lg:py-8">
        <div className="max-w-2xl">
          <Eyebrow>LVI-urakointi · Joensuu</Eyebrow>
          <h1 id="hero-title" className="mt-4 font-display text-[clamp(1.75rem,0.95rem+3vw,min(4rem,8.6svh))] leading-[1.02] font-bold tracking-[-0.02em] text-indigo">
            Putket ja ilmanvaihto – yhdeltä urakoitsijalta vuodesta 1998
          </h1>
          <p className="lead mt-4 text-steel sm:mt-5">
            Laadukas ja luotettava talotekniikan kumppani rakennusliikkeille, taloyhtiöille, yrityksille ja kodeille.
            <span className="max-sm:hidden"> Teemme LVI-urakat teollisuushalleista omakotitaloihin, ja ilmanvaihdon erikoisosat valmistuvat omassa peltipajassamme.</span>
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:gap-3">
            <Link to="/yhteystiedot#lomake" className="btn btn-primary max-sm:px-3" onClick={ctaClick('hero', 'pyyda_tarjous')}>
              Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5 max-sm:hidden" />
            </Link>
            <Link to="/referenssit" className="btn btn-ghost max-sm:px-3" onClick={ctaClick('hero', 'referenssit')}>
              <span className="sm:hidden">Referenssit</span>
              <span className="max-sm:hidden">Katso referenssit</span>
            </Link>
          </div>
          <ContactRow className="mt-6 hidden lg:flex" />
        </div>

        {/* Desktop collage: one tall photo, two stacked; the pipe runs in the gaps. */}
        <div className="relative hidden h-[min(calc(100svh-9rem),40rem)] min-h-[25rem] pb-[6%] lg:block" data-hero-photos>
          <div className="grid h-full grid-cols-2 grid-rows-2 gap-[18px]">
            {photos.map((p, i) => (
              <figure key={p.name} className={`hero-photo frame-j relative ${i === 0 ? 'row-span-2' : ''}`} style={{ ['--delay' as string]: `${120 + i * 140}ms` }}>
                <ResponsiveImage name={p.name} alt={p.alt} priority={i === 0} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1280px) 22vw, 24vw" />
                <figcaption className="absolute right-3 bottom-3 rounded-[0.3rem_0.3rem_0.3rem_0.9rem] bg-indigo-deep/85 px-3 py-1.5 text-[0.8rem] font-semibold text-white backdrop-blur-sm">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none">
            <path
              className="pipe-path"
              pathLength={1}
              d="M500 -40 V880 Q500 970 420 970 H70 Q20 970 20 920"
              stroke="var(--color-indigo)"
              strokeWidth="7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path className="pipe-path" pathLength={1} d="M500 452 H1040" stroke="var(--color-facade)" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Phone strip: the same three photos in a row, the pipe below ending in the J hook. */}
        <div className="relative pb-6 lg:hidden" data-hero-photos>
          <div className="grid h-[min(30vw,11rem)] grid-cols-[1.25fr_1fr_1fr] gap-2.5">
            {photos.map((p, i) => (
              <div key={p.name} className="hero-photo frame-j relative" style={{ ['--delay' as string]: `${100 + i * 120}ms`, borderRadius: '0.4rem 0.4rem 0.4rem 1.4rem' }}>
                <ResponsiveImage name={p.name} alt={p.alt} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 640px) 33vw, 36vw" />
              </div>
            ))}
          </div>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-6 w-full overflow-visible" viewBox="0 0 1000 60" preserveAspectRatio="none" fill="none">
            <path
              className="pipe-path"
              pathLength={1}
              d="M1000 30 H40 Q10 30 10 0"
              stroke="var(--color-indigo)"
              strokeWidth="5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <ContactRow className="-mt-1 flex lg:hidden" />
      </div>
    </section>
  )
}
