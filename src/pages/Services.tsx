/**
 * Palvelut – overview of all services: the four service pages plus consulting, maintenance and
 * Joen Peltipaja (homepage service list of the old site).
 */
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { SectionHeading } from '../components/brand'
import { CtaBand, PageHero } from '../components/blocks'
import { people } from '../data/company'
import { services } from '../data/services'

const images = {
  putki: { name: 'tekninen-tila', alt: 'Tekninen tila eristettyine putkistoineen.' },
  iv: { name: 'iv-kanavisto', alt: 'Ilmanvaihtokanavia alakaton yläpuolella.' },
  kvr: { name: 'lampokeskus', alt: 'Lämmönjakohuone varaajineen.' },
  ilp: { name: 'ilp-sisayksikko', alt: 'Ilmalämpöpumpun sisäyksikkö seinällä.' },
} as const

export function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Palvelut' }]}
        eyebrow="Palvelut"
        title="Talotekniikan urakointi, huolto ja asennukset kaikkiin kiinteistöihin"
        lead={
          <p>
            Päätoimialamme on uudis- ja saneerauskohteiden LVI-urakointi. Hankkeet vaihtelevat suurista teollisuus- ja toimitilakiinteistöistä omakotitaloihin.
          </p>
        }
      >
        <Link to="/yhteystiedot#lomake" className="btn btn-primary" onClick={ctaClick('services_hero', 'pyyda_tarjous')}>
          Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
      </PageHero>

      <section aria-label="Urakointipalvelut" className="py-16 lg:py-24">
        <ul className="wrap grid gap-14 lg:gap-20">
          {services.map((s, i) => {
            const img = images[s.id]
            return (
              <li key={s.id} className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <Link to={s.path} className="frame-j group relative block aspect-[16/10]" tabIndex={-1} aria-hidden="true" data-reveal="wipe">
                  <ResponsiveImage name={img.name} alt="" fill imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)" />
                </Link>
                <div data-reveal>
                  <span className="font-display text-sm font-bold text-facade">0{i + 1}</span>
                  <h2 className="display-lg mt-2">
                    <Link to={s.path} className="hover:text-facade">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="lead mt-4 text-steel">{s.short}</p>
                  <Link to={s.path} className="btn btn-ghost mt-7">
                    Lue lisää: {s.name.toLowerCase()} <ArrowUpRight aria-hidden="true" className="size-5" />
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-label="Muut palvelut" className="lamella-light py-16 lg:py-24">
        <div className="wrap grid gap-px overflow-hidden bg-line lg:grid-cols-3" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
          <article id="konsultointi" tabIndex={-1} className="bg-white p-8 sm:p-10">
            <SectionHeading eyebrow="Konsultointi" title="Talotekninen konsultointi" />
            <p className="mt-5 text-steel">
              Asiantuntemuksemme on halutessasi käytössä jo hankesuunnitteluvaiheesta lähtien – silloin, kun järjestelmien valinnoilla on suurin vaikutus
              asumismukavuuteen, ylläpitokustannuksiin ja ympäristövaikutuksiin.
            </p>
            <Link to="/palvelut/kvr-urakointi" className="link mt-5 inline-block">
              Suunnittelu ja toteutus samasta paikasta: KVR-urakointi
            </Link>
          </article>
          <article id="huolto" tabIndex={-1} className="bg-white p-8 sm:p-10">
            <SectionHeading eyebrow="Huolto" title="Asennus-, huolto- ja ylläpitopalvelut" />
            <p className="mt-5 text-steel">
              Kiinteistökohtaiset tarpeet huomioiva huoltosopimus parantaa taloteknisten järjestelmien toimintavarmuutta ja varmistaa suunnitellun mukaista elinkaarta.
            </p>
            <Link to="/yhteystiedot?palvelu=huolto#lomake" className="link mt-5 inline-block" onClick={ctaClick('services_huolto', 'huoltosopimus')}>
              Kysy huoltosopimusta
            </Link>
          </article>
          <article className="bg-white p-8 sm:p-10">
            <SectionHeading eyebrow="Ohutpeltityöt" title="Joen Peltipaja" />
            <p className="mt-5 text-steel">
              Ilmanvaihtojärjestelmien peltiosat, piipunpellit, ikkunapellit ja muut ohutpeltituotteet mittojesi mukaan – samoissa tiloissa Avainkujalla.
            </p>
            <Link to="/joen-peltipaja" className="link mt-5 inline-block">
              Tutustu Joen Peltipajaan
            </Link>
          </article>
        </div>
      </section>

      <CtaBand
        location="services_cta"
        title="Kerro hankkeesta – kokoamme tarjouksen"
        text={<p>Liitä mukaan suunnitelmat sähköpostilla, jos niitä on. Voit myös soittaa suoraan projektipäällikölle.</p>}
        person={people.pasi}
        personNote="Projektipäällikkö"
      />
    </>
  )
}
