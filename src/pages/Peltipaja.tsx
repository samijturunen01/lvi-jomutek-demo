/**
 * Joen Peltipaja – the auxiliary trade name of LVI Jomutek Oy (PRH). Products and the order process
 * as the company describes them on its own page and Facebook poster.
 */
import { Link } from 'react-router'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { EmailLink, PhoneLink, ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { Eyebrow, PeltipajaLogo, SectionHeading } from '../components/brand'
import { Breadcrumbs, CtaBand, FaqSection } from '../components/blocks'
import { faqAttachments, faqPeltipaja } from '../data/services'

const products = ['Ilmanvaihtojärjestelmien peltiosat ja erikoisosat', 'Ikkunapellit', 'Piipunpellit', 'Peltilistat', 'Huuvat', 'Muut ohutlevytyöt mittojesi mukaan']

const steps = [
  { title: 'Lähetä suunnitelmat', text: 'Lähetä suunnitelmat tai mitat tilattavista peltiosista. Pyydämme tarvittaessa täydennyksiä tai annamme ehdotuksia suunnitelmiin.' },
  { title: 'Hyväksy tarjous', text: 'Saat tarjouksen hyväksyttäväksi. Tilausvahvistuksen jälkeen tuotteesi siirtyvät työjonoon.' },
  { title: 'Toimitus tai nouto', text: 'Tuotteet toimitetaan haluamaasi paikkaan, tai voit noutaa ne toimipisteeltämme osoitteesta Avainkuja 1, Joensuu.' },
]

const gallery = [
  { name: 'huuva-runko' as const, alt: 'Teräksinen huuvan runko verstaan lattialla.' },
  { name: 'iv-osat-pihalla' as const, alt: 'Ilmanvaihdon peltiosia lavoilla Avainkujan pihalla.' },
  { name: 'peltipaja-iv-osa' as const, alt: 'Suuri ilmanvaihdon peltiosa suojamuoviin käärittynä.' },
  { name: 'iv-laitteet-lavoilla' as const, alt: 'Peltisiä ilmanvaihtolaitteita lavoilla ulkona.' },
]

export function PeltipajaPage() {
  return (
    <>
      <section className="lamella on-dark relative overflow-hidden text-sky">
        <div className="wrap grid gap-10 pt-8 pb-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:pt-10 lg:pb-20">
          <div>
            <div className="[&_a]:text-sky [&_a:hover]:text-white [&_nav]:text-sky [&_span[aria-current]]:text-white">
              <Breadcrumbs items={[{ label: 'Joen Peltipaja' }]} />
            </div>
            <PeltipajaLogo light className="mt-10 h-9 w-auto sm:h-11" />
            <h1 className="display-xl mt-6 text-white">Ohutpeltityöt luotettavasti Joensuussa</h1>
            <p className="lead mt-6 max-w-2xl">
              Joen Peltipaja valmistaa tilaustyönä ikkunapellit, piipunpellit, ilmanvaihdon peltiosat ja muut ohutpeltituotteet mittojesi mukaan – korkealaatuisesti ja
              nopealla aikataululla. Peltipaja toimii LVI Jomutekin tiloissa Avainkujalla.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/yhteystiedot?palvelu=peltityot#lomake" className="btn btn-light" onClick={ctaClick('peltipaja_hero', 'pyyda_tarjous')}>
                Pyydä tarjous peltitöistä <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
              <PhoneLink phone={site.business.phone} location="peltipaja_hero" className="btn btn-outline-light">
                <Phone aria-hidden="true" className="size-5" />
                <span className="nowrap">{site.business.phone}</span>
              </PhoneLink>
            </div>
          </div>
          <div className="frame-j relative aspect-[4/3]">
            <ResponsiveImage
              name="peltipaja-kone"
              alt="Joen Peltipajan peltitaivutuskonetta siirretään trukilla paikalleen."
              priority
              fill
              imgClassName="h-full w-full object-cover"
              sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="tuotteet-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading id="tuotteet-title" eyebrow="Valmistamme" title="Peltituotteet mittojesi mukaan">
            <p>Ilmanvaihtourakoissa peltipaja tuo erikoisosat nopeasti työmaalle. Samaa ammattitaitoa saavat myös muut asiakkaat.</p>
          </SectionHeading>
          <ul className="grid gap-px self-start overflow-hidden bg-line sm:grid-cols-2" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
            {products.map((p, i) => (
              <li key={p} className="flex min-h-20 items-center gap-4 bg-white px-6 py-5 font-display text-lg font-bold text-indigo">
                <span className="font-display text-sm text-facade">0{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="tilaus-title" className="lamella-light py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="tilaus-title" eyebrow="Tarjous ja tilaus" title="Näin tilaat peltityön" />
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="relative border-t-[3px] border-indigo pt-6" data-reveal style={{ ['--delay' as string]: `${i * 100}ms` }}>
                <span className="font-display text-4xl font-bold text-facade">{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-steel">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] sm:p-8" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2rem' }}>
            <p className="font-display text-lg font-bold text-indigo">Peltitöiden asiakaspalvelu</p>
            <EmailLink email={site.business.email} location="peltipaja" className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo hover:underline">
              <Mail aria-hidden="true" className="size-5" />
              {site.business.email}
            </EmailLink>
            <PhoneLink phone={site.business.phone} location="peltipaja" className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo hover:underline">
              <Phone aria-hidden="true" className="size-5" />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="galleria-title" className="py-16 lg:py-24">
        <div className="wrap">
          <Eyebrow>Peltipajan töitä</Eyebrow>
          <h2 id="galleria-title" className="display-lg mt-4">
            Huuvista ilmanvaihdon erikoisosiin
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <li key={g.name} className="relative aspect-[3/4] overflow-hidden" style={{ borderRadius: i === 0 ? '0.5rem 0.5rem 0.5rem 2.75rem' : '0.5rem' }} data-reveal="wipe">
                <ResponsiveImage name={g.name} alt={g.alt} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 22vw, 46vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-t border-line">
        <FaqSection items={[faqPeltipaja, faqAttachments]} />
      </div>

      <CtaBand
        location="peltipaja_cta"
        title="Tarvitsetko peltiosia mittojen mukaan?"
        text={<p>Lähetä suunnitelmat tai mitat, niin saat tarjouksen hyväksyttäväksi.</p>}
        service="peltityot"
      />
    </>
  )
}
