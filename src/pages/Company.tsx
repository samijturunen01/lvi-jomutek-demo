/**
 * Yritys – who LVI Jomutek is: since 1998, ~20 professionals, premises at Avainkuja 1 with Joen
 * Peltipaja, credentials, the people and the open application (old "Työpaikat" page).
 */
import { Link } from 'react-router'
import { Mail } from 'lucide-react'
import { EmailLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { Eyebrow, SectionHeading } from '../components/brand'
import { CtaBand, FactList, PageHero, PersonCard } from '../components/blocks'
import { founded, people, peopleList, staff } from '../data/company'
import { referenceCount } from '../data/references'

export function CompanyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Yritys' }]}
        eyebrow="Yritys"
        title="Joensuulainen talotekniikan urakoitsija vuodesta 1998"
        lead={
          <p>
            LVI Jomutek Oy toimittaa talotekniikkapalveluita vahvalla taloudellisella ja teknisellä ymmärryksellä. Päätoimialamme on uudis- ja saneerauskohteiden
            LVI-urakointi, ja meillä työskentelee {staff} LVI-alan ammattilaista.
          </p>
        }
        image="toimitila-ilmakuva"
        imageAlt="Ilmakuva LVI Jomutekin toimitilasta Avainkuja 1:ssä Joensuussa: harmaa peltijulkisivu sinisin pilarein ja yrityksen pakettiautot pihalla."
      />

      <section aria-labelledby="tarina-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading id="tarina-title" eyebrow="Toimintatapa" title="Vastuullisesti ja luotettavasti – asiakkaan tavoitteiden mukaan" />
          <div className="lead grid gap-5 text-steel">
            <p>
              Toimintaamme on ohjannut yrityksen perustamisesta 1998 alkaen sitoutuminen vastuulliseen ja luotettavaan toimintatapaan. Tähtäämme kaikessa toiminnassamme
              lopputulokseen, joka palvelee asiakkaidemme tavoitteita mahdollisimman hyvin.
            </p>
            <p>
              Hankkeemme vaihtelevat suurista teollisuus- ja toimitilakiinteistöistä omakotitaloihin. Toimitiloissamme tuotetaan myös ohutpeltituotteita{' '}
              <Link to="/joen-peltipaja" className="link">
                Joen Peltipajan
              </Link>{' '}
              toimesta, mikä tukee ilmanvaihtourakointiamme.
            </p>
            <p className="text-ink">LVI Jomutek Oy – laadun ja yhteistyön voimin eteenpäin.</p>
          </div>
        </div>
        <div className="wrap mt-14 border-t border-line pt-10">
          <FactList
            items={[
              { value: founded, label: 'toiminta alkoi' },
              { value: staff.replace('noin ', 'n. '), label: 'LVI-alan ammattilaista' },
              { value: referenceCount, label: 'kohdetta referenssilistalla' },
              { value: 'AAA', label: 'luottoluokitus (Dun & Bradstreet 2024)' },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="toimitila-title" className="lamella-light py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div className="frame-j relative aspect-[3/1]" data-reveal="wipe">
            <ResponsiveImage
              name="toimitila-panorama"
              alt="LVI Jomutekin toimitila Avainkujalla maan tasolta kuvattuna, edessä piha ja pakettiautoja."
              fill
              imgClassName="h-full w-full object-cover"
              sizes="(min-width: 1024px) 52vw, calc(100vw - 2.5rem)"
            />
          </div>
          <div>
            <SectionHeading id="toimitila-title" eyebrow="Toimitila" title="Avainkuja 1, Joensuu">
              <p>Toimistomme ja Joen Peltipaja ovat samassa osoitteessa. Pihan portilla ovat uudet LVI Jomutek Oy -kyltit.</p>
            </SectionHeading>
            <div className="mt-8 grid grid-cols-[auto_1fr] items-center gap-5">
              <div className="relative size-28 overflow-hidden rounded-[0.4rem_0.4rem_0.4rem_1.6rem]">
                <ResponsiveImage name="kyltti-portilla" alt="LVI Jomutek Oy -kyltti toimitilan portin vieressä." fill imgClassName="h-full w-full object-cover" sizes="112px" />
              </div>
              <p className="text-steel">Kartta ja reittiohjeet löytyvät <Link to="/yhteystiedot" className="link">yhteystiedoista</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="jasenyydet-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading id="jasenyydet-title" eyebrow="Luotettavuus" title="Luottoluokitus ja jäsenyydet" />
          <ul className="grid gap-px overflow-hidden bg-line sm:grid-cols-2" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
            <li className="bg-white p-7">
              <p className="font-display text-4xl font-bold text-indigo">AAA</p>
              <p className="mt-2 font-semibold text-indigo">Korkein luottoluokitus</p>
              <p className="mt-1 text-steel">Dun & Bradstreet 2024</p>
            </li>
            <li className="bg-white p-7">
              <p className="font-display text-2xl font-bold text-indigo">SuLVI</p>
              <p className="mt-2 font-semibold text-indigo">Suomen LVI-liitto</p>
              <p className="mt-1 text-steel">Jäsenyys LVI-alan valtakunnallisessa järjestössä</p>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="ihmiset-title" className="border-t border-line py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="ihmiset-title" eyebrow="Ihmiset" title="Yhteyshenkilöt">
            <p>
              Soita suoraan hankkeesi asiantuntijalle tai yleiseen numeroon <span className="nowrap">{site.business.phone}</span>.
            </p>
          </SectionHeading>
          <ul className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {peopleList.map((p) => (
              <li key={p.id}>
                <PersonCard person={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="tyopaikat" tabIndex={-1} aria-labelledby="tyopaikat-title" className="lamella on-dark py-16 text-sky lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
          <div>
            <Eyebrow light>Työpaikat</Eyebrow>
            <h2 id="tyopaikat-title" className="display-lg mt-4 text-white">
              Tule meille töihin
            </h2>
            <p className="lead mt-5 max-w-2xl">
              Avoimet työpaikat kokeneiden ammattilaistemme joukossa. Jos juuri nyt ei ole ilmoitettua paikkaa, lähetä avoin hakemus ja kerro, mitä haluaisit päästä
              tekemään kanssamme.
            </p>
          </div>
          <div className="border-t border-white/20 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <p className="font-display text-xl font-bold text-white">Avoin työhakemus</p>
            <p className="mt-2">Hakemukset sähköpostilla:</p>
            <EmailLink email={site.business.email} location="careers" className="btn btn-light mt-5">
              <Mail aria-hidden="true" className="size-5" />
              {site.business.email}
            </EmailLink>
          </div>
        </div>
      </section>

      <CtaBand
        location="company_cta"
        title="Tutustutaan hankkeen kautta"
        text={<p>Lähetä tarjouspyyntö tai soita – kerromme mielellämme lisää aiemmista kohteistamme.</p>}
        person={people.jouko}
        personNote="Toimitusjohtaja"
      />
    </>
  )
}
