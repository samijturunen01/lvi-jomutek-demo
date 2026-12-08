/**
 * Reusable page blocks: page heads, FAQ, contact person cards, the closing call to action, the
 * Google review and the brand rows. Built for LVI Jomutek; no starter styling.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ChevronDown, Mail, Phone, Star } from 'lucide-react'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { site, asset } from '../core/runtime'
import { googleRating, links, review, type Person } from '../data/company'
import type { Faq } from '../data/services'
import { Eyebrow, Pilasters, SectionHeading } from './brand'

/* ---------- Page head ---------- */

export function Breadcrumbs({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav aria-label="Murupolku" className="text-sm text-steel">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link to="/" className="hover:text-indigo hover:underline">
            Etusivu
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.to ? (
              <Link to={item.to} className="hover:text-indigo hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-indigo">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  image,
  imageAlt,
  crumbs,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
  image?: ImageName
  imageAlt?: string
  crumbs?: Array<{ label: string; to?: string }>
}) {
  return (
    <section className="lamella-light relative overflow-hidden border-b border-line">
      <Pilasters className="absolute inset-y-0 right-0 hidden w-[42px] opacity-90 lg:block" />
      <div className={`wrap grid gap-10 pt-8 pb-12 lg:pt-10 lg:pb-16 ${image ? 'lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14' : ''}`}>
        <div>
          {crumbs && <Breadcrumbs items={crumbs} />}
          <Eyebrow className="mt-8">{eyebrow}</Eyebrow>
          <h1 className="display-xl mt-4 max-w-4xl">{title}</h1>
          {lead && <div className="lead mt-6 max-w-2xl text-steel">{lead}</div>}
          {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
        {image && (
          <div className="frame-j relative aspect-[4/3] lg:mr-6">
            <ResponsiveImage name={image} alt={imageAlt ?? ''} priority fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)" />
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

export function FaqSection({ items, title = 'Usein kysyttyä', eyebrow = 'Kysymykset' }: { items: Faq[]; title?: string; eyebrow?: string }) {
  return (
    <section aria-labelledby="faq-title" className="py-16 lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <SectionHeading id="faq-title" eyebrow={eyebrow} title={title}>
          <p>
            Etkö löytänyt vastausta? Soita <PhoneLink phone={site.business.phone} location="faq" className="link nowrap" /> tai kysy{' '}
            <Link to="/yhteystiedot#lomake" className="link">
              tarjouspyynnöllä
            </Link>
            .
          </p>
        </SectionHeading>
        <div className="border-t border-line">
          {items.map((f) => (
            <details key={f.question} className="group border-b border-line">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 font-display text-lg font-bold text-indigo [&::-webkit-details-marker]:hidden">
                {f.question}
                <ChevronDown aria-hidden="true" className="size-5 flex-none transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-3xl pb-6 text-steel">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- People ---------- */

export function PersonCard({ person, note, light }: { person: Person; note?: string; light?: boolean }) {
  return (
    <div className={`flex gap-5 ${light ? 'text-sky' : 'text-steel'}`}>
      <div className="frame-j relative size-24 flex-none sm:size-28" style={{ borderRadius: '0.4rem 0.4rem 0.4rem 1.6rem' }}>
        <ResponsiveImage name={person.image} alt={`${person.name}, ${person.role.toLowerCase()}`} fill imgClassName="h-full w-full object-cover" sizes="112px" />
      </div>
      <div className="min-w-0">
        {note && <p className={`eyebrow ${light ? 'text-sky-strong' : 'text-facade'}`}>{note}</p>}
        <p className={`mt-1 font-display text-xl font-bold ${light ? 'text-white' : 'text-indigo'}`}>{person.name}</p>
        <p className="text-sm">
          {person.role} · {person.title}
        </p>
        <ul className="mt-3 grid gap-1">
          <li>
            <PhoneLink phone={person.phone} location={`person_${person.id}`} className={`inline-flex min-h-8 items-center gap-2 font-semibold ${light ? 'text-white' : 'text-indigo'} hover:underline`}>
              <Phone aria-hidden="true" className="size-4" />
              <span className="nowrap">{person.phone}</span>
            </PhoneLink>
          </li>
          <li>
            <EmailLink email={person.email} location={`person_${person.id}`} className={`inline-flex min-h-8 items-center gap-2 text-[0.95rem] ${light ? 'text-white' : 'text-indigo'} hover:underline`}>
              <Mail aria-hidden="true" className="size-4 flex-none" />
              <span className="[overflow-wrap:anywhere]">
                {person.email.split('@')[0]}
                <wbr />@{person.email.split('@')[1]}
              </span>
            </EmailLink>
          </li>
        </ul>
      </div>
    </div>
  )
}

/* ---------- Closing call to action ---------- */

export function CtaBand({
  title,
  text,
  person,
  personNote,
  service,
  location,
}: {
  title: ReactNode
  text: ReactNode
  person?: Person
  personNote?: string
  /** Form preselection (?palvelu=…). */
  service?: string
  location: string
}) {
  const to = service ? `/yhteystiedot?palvelu=${service}#lomake` : '/yhteystiedot#lomake'
  return (
    <section aria-labelledby={`cta-${location}`} className="lamella on-dark relative overflow-hidden text-white">
      <Pilasters className="absolute inset-y-0 left-0 w-[42px] opacity-80" />
      <div className="wrap grid gap-12 py-16 pl-16 sm:pl-20 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:py-24">
        <div>
          <Eyebrow light>Pyydä tarjous</Eyebrow>
          <h2 id={`cta-${location}`} className="display-lg mt-4 text-white">
            {title}
          </h2>
          <div className="lead mt-5 max-w-2xl text-sky">{text}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to} className="btn btn-light" onClick={ctaClick(location, 'pyyda_tarjous')}>
              Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
            <PhoneLink phone={site.business.phone} location={location} className="btn btn-outline-light">
              <Phone aria-hidden="true" className="size-5" />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
          </div>
        </div>
        {person && (
          <div className="border-t border-white/20 pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <PersonCard person={person} note={personNote} light />
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------- Google review ---------- */

export function Stars({ count, className = '' }: { count: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${count} / 5 tähteä`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden="true" className={`size-4 ${i < count ? 'fill-current' : 'opacity-30'}`} />
      ))}
    </span>
  )
}

export function ReviewBlock({ className = '' }: { className?: string }) {
  return (
    <figure className={`relative bg-white p-7 shadow-[0_0_0_1px_var(--color-line)] sm:p-10 ${className}`} style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Stars count={review.stars} className="text-indigo" />
        <span className="eyebrow text-steel">Google-arvostelu</span>
      </div>
      <blockquote className="mt-5 text-lg leading-relaxed text-ink">
        <p>”{review.text}”</p>
      </blockquote>
      <figcaption className="mt-6 font-display font-bold text-indigo">
        {review.author} <span className="font-sans font-normal text-steel">· {review.date}</span>
      </figcaption>
      <div className="mt-8 border-t border-line pt-6 text-sm text-steel">
        <p>
          <strong className="font-display text-2xl text-indigo">{googleRating.value}</strong> / 5 · {googleRating.count} arvostelua Googlessa (tarkistettu{' '}
          {googleRating.checked}).
        </p>
        <p className="mt-2">Arvostelu on poimittu sellaisenaan yrityksen Google-profiilista. Muut arvostelut ovat tähtiarvioita ilman tekstiä.</p>
        <ExternalLink href={links.googleReviews} className="link mt-3 inline-block">
          Lue kaikki arvostelut Googlessa
        </ExternalLink>
      </div>
    </figure>
  )
}

/* ---------- Brands ---------- */

const partnerLogos = {
  uponor: { name: 'Uponor', ratio: 3.81 },
  danfoss: { name: 'Danfoss', ratio: 2.47 },
  grundfos: { name: 'Grundfos', ratio: 6.66 },
  jaspi: { name: 'Jäspi', ratio: 3.61 },
  'mitsubishi-electric': { name: 'Mitsubishi Electric', ratio: 3.27 },
  panasonic: { name: 'Panasonic', ratio: 5.87 },
} as const
export type PartnerId = keyof typeof partnerLogos

/** Brand logos in one neutral colour with equal visual area (Prompt §8 "Other brands' logos"). */
export function BrandRow({ ids, label }: { ids: PartnerId[]; label: string }) {
  const area = 3400 // px² per logo
  return (
    <div>
      <p className="eyebrow text-steel">{label}</p>
      <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-6">
        {ids.map((id) => {
          const { name, ratio } = partnerLogos[id]
          const h = Math.round(Math.sqrt(area / ratio))
          return (
            <li key={id}>
              <img src={asset(`brand/partners/${id}.svg`)} alt={name} height={h} width={Math.round(h * ratio)} style={{ height: h, width: 'auto' }} loading="lazy" />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ---------- Small facts ---------- */

export function FactList({ items, light }: { items: Array<{ value: ReactNode; label: ReactNode }>; light?: boolean }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 ${light ? 'text-sky' : 'text-steel'}`}>
      {items.map((item, i) => (
        <div key={i} className={`flex flex-col-reverse border-l-[3px] pl-4 ${light ? 'border-sky-strong' : 'border-indigo'}`}>
          <dt className="mt-1 text-sm leading-snug">{item.label}</dt>
          <dd className={`font-display text-3xl font-bold lg:text-4xl ${light ? 'text-white' : 'text-indigo'}`}>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
