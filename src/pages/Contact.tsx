/**
 * Yhteystiedot – the quote form is the first content after the page heading (Prompt §7); then the
 * contact channels with the live office status, the people, the map (click-to-load), company and
 * invoicing details and FAQ. Preselection from links: ?palvelu=<service>&asiakas=<customer>.
 */
import { useMemo } from 'react'
import { useLocation } from 'react-router'
import { ArrowDown, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import type { FormValues } from '../core/forms/types'
import { useIsClient } from '../core/hooks/useIsClient'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { SectionHeading } from '../components/brand'
import { FaqSection, PageHero, PersonCard } from '../components/blocks'
import { OpenStatus } from '../components/OpenStatus'
import { QuoteForm } from '../components/QuoteForm'
import { hours, invoicing, links, peopleList } from '../data/company'
import { contactFaq } from '../data/services'
import { customerOptions, serviceOptions } from '../forms'

/** Reads the preselection from the URL once hydrated (the prerendered HTML has none). */
function usePreset(): Partial<FormValues> | undefined {
  const isClient = useIsClient()
  const { search } = useLocation()
  return useMemo(() => {
    if (!isClient) return undefined
    const params = new URLSearchParams(search)
    const service = params.get('palvelu') ?? ''
    const customer = params.get('asiakas') ?? ''
    const preset: Partial<FormValues> = {}
    if (serviceOptions.some((o) => o.value === service)) preset.service = service
    if (customerOptions.some((o) => o.value === customer)) preset.customer = customer
    return Object.keys(preset).length ? preset : undefined
  }, [isClient, search])
}

const card = 'group flex h-full flex-col gap-2 bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] transition-shadow hover:shadow-[0_0_0_2px_var(--color-indigo)]'
const cardRadius = { borderRadius: '0.5rem 0.5rem 0.5rem 1.75rem' }

export function ContactPage() {
  const preset = usePreset()
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Yhteystiedot' }]}
        eyebrow="Yhteystiedot"
        title="Pyydä tarjous tai ota yhteyttä"
        lead={
          <p>
            Tarjouspyynnöt ja asiakaspalvelu: <EmailLink email={site.business.email} location="contact_lead" className="link break-words" /> ja{' '}
            <PhoneLink phone={site.business.phone} location="contact_lead" className="link nowrap" />.
          </p>
        }
      >
        <SectionLink to="/yhteystiedot#lomake" className="btn btn-primary" onClick={ctaClick('contact_hero', 'lomake')}>
          Täytä tarjouspyyntö <ArrowDown aria-hidden="true" className="size-5" />
        </SectionLink>
        <OpenStatus className="text-[0.95rem] text-steel" />
      </PageHero>

      <section id="lomake" aria-labelledby="form-title" tabIndex={-1} className="py-14 focus:outline-none lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <SectionHeading id="form-title" eyebrow="Tarjouspyyntö" title="Kerro hankkeesta">
            <p>Mitä tarkemmin kerrot kohteesta, laajuudesta ja aikataulusta, sitä paremmin tarjous osuu kohdalleen.</p>
            <p className="mt-4">
              Suunnitelmat ja urakkalaskenta-aineiston voit lähettää sähköpostilla: <EmailLink email={site.business.email} location="contact_form_side" className="link break-words" />
            </p>
          </SectionHeading>
          <div className="bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] sm:p-10" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
            <QuoteForm key={preset ? JSON.stringify(preset) : 'empty'} initialValues={preset} />
          </div>
        </div>
      </section>

      <section aria-label="Yhteydenottotavat" className="pb-16">
        <ul className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <PhoneLink phone={site.business.phone} location="contact_card" className={card} style={cardRadius}>
              <Phone aria-hidden="true" className="size-6 text-facade" />
              <span className="eyebrow text-steel">Puhelin</span>
              <span className="nowrap font-display text-[1.6rem] font-bold text-indigo">{site.business.phone}</span>
              <span className="text-sm text-steel">Tarjouspyynnöt ja asiakaspalvelu</span>
            </PhoneLink>
          </li>
          <li>
            <EmailLink email={site.business.email} location="contact_card" className={card} style={cardRadius}>
              <Mail aria-hidden="true" className="size-6 text-facade" />
              <span className="eyebrow text-steel">Sähköposti</span>
              <span className="font-display text-[1.2rem] font-bold break-all text-indigo">{site.business.email}</span>
              <span className="text-sm text-steel">Myös suunnitelmat ja liitteet</span>
            </EmailLink>
          </li>
          <li>
            <ExternalLink href={links.directions} className={card} style={cardRadius} onClick={ctaClick('contact_card', 'reittiohjeet', 'directions_click')}>
              <MapPin aria-hidden="true" className="size-6 text-facade" />
              <span className="eyebrow text-steel">Käyntiosoite</span>
              <span className="font-display text-[1.2rem] font-bold text-indigo">
                {site.business.address.street}, {site.business.address.postalCode} {site.business.address.city}
              </span>
              <span className="text-sm text-steel">Katso reittiohjeet</span>
            </ExternalLink>
          </li>
          <li>
            <div className="flex h-full flex-col gap-2 bg-mist p-6" style={cardRadius}>
              <Clock aria-hidden="true" className="size-6 text-facade" />
              <span className="eyebrow text-steel">Toimisto avoinna</span>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 text-sm">
                {hours.map((h) => (
                  <div key={h.day} className="contents">
                    <dt className="text-steel">{h.day}</dt>
                    <dd className="font-semibold text-indigo">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <OpenStatus className="mt-2 text-sm text-ink" />
              <p className="text-xs text-steel">Arkipyhien aukioloajat voivat poiketa.</p>
            </div>
          </li>
        </ul>
      </section>

      <section aria-labelledby="ihmiset-title" className="lamella-light py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="ihmiset-title" eyebrow="Yhteyshenkilöt" title="Soita suoraan asiantuntijalle" />
          <ul className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {peopleList.map((p) => (
              <li key={p.id}>
                <PersonCard person={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="kartta-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <SectionHeading id="kartta-title" eyebrow="Sijainti" title="Avainkuja 1, Joensuu">
              <p>Toimistomme ja Joen Peltipaja ovat samassa osoitteessa. Peltituotteet voi myös noutaa täältä.</p>
            </SectionHeading>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalLink href={links.directions} className="btn btn-primary" onClick={ctaClick('contact_map', 'reittiohjeet', 'directions_click')}>
                <Navigation aria-hidden="true" className="size-5" /> Katso reittiohjeet
              </ExternalLink>
              <ExternalLink href={links.googleMaps} className="btn btn-ghost">
                Avaa Google Mapsissa
              </ExternalLink>
            </div>
            <dl className="mt-10 grid gap-5 border-t border-line pt-8">
              <div>
                <dt className="font-semibold text-indigo">Yritys</dt>
                <dd className="text-steel">
                  {site.business.legalName} (aputoiminimi Joen Peltipaja)
                  <br />
                  Y-tunnus {site.business.businessId}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-indigo">Laskutustiedot</dt>
                <dd className="text-steel">
                  Verkkolaskuosoite {invoicing.einvoice}
                  <br />
                  Operaattoritunnus {invoicing.operator}
                  <br />
                  Välittäjä {invoicing.broker}
                </dd>
              </div>
            </dl>
          </div>
          <ClickToLoadEmbed
            title="Kartta: LVI Jomutek Oy, Avainkuja 1, Joensuu"
            src={links.mapEmbed}
            buttonLabel="Näytä kartta"
            className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[0.5rem_0.5rem_0.5rem_2.75rem] bg-mist [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full"
            buttonClassName="btn btn-primary relative"
          >
            <div aria-hidden="true" className="lamella-light absolute inset-0 grid place-items-center">
              <MapPin className="size-20 text-indigo/30" strokeWidth={1.2} />
            </div>
            <p className="absolute inset-x-6 bottom-6 text-center text-sm text-steel">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
          </ClickToLoadEmbed>
        </div>
      </section>

      <div className="border-t border-line">
        <FaqSection items={contactFaq} />
      </div>
    </>
  )
}
