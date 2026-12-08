/**
 * Etusivu – journey: hero (what, for whom, next step) → proof figures → "Kenelle teemme?" selector
 * → services → Joen Peltipaja → references → review and credentials → FAQ → closing CTA.
 * Strategy: docs/CONVERSION_STRATEGY.md.
 */
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { Eyebrow, PeltipajaLogo, SectionHeading } from '../components/brand'
import { BrandRow, CtaBand, FactList, FaqSection, ReviewBlock } from '../components/blocks'
import { Hero } from '../components/Hero'
import { SituationSelector } from '../components/SituationSelector'
import { founded, googleRating, people, staff } from '../data/company'
import { featured, referenceCount } from '../data/references'
import { homeFaq, services } from '../data/services'

const serviceImages = {
  putki: { name: 'lampokeskus', alt: 'Lämmönjakohuone, jossa varaajat ja kupariputkistot.' },
  iv: { name: 'iv-kanavisto', alt: 'Ilmanvaihtokanavia asennettuna alakaton yläpuolelle.' },
  kvr: { name: 'tekninen-tila', alt: 'Tekninen tila eristettyine putkistoineen.' },
  ilp: { name: 'ilp-sisayksikko', alt: 'Ilmalämpöpumpun sisäyksikkö asennettuna puupaneloidulle seinälle.' },
} as const

export function HomePage() {
  const featuredHome = featured.filter((f) => ['helsingfors', 'rusta', 'rauhalinna', 'artesaani'].includes(f.id))
  return (
    <>
      <Hero />

      {/* Proof figures */}
      <section aria-label="LVI Jomutek lukuina" className="border-y border-line bg-paper">
        <div className="wrap py-10 lg:py-12">
          <FactList
            items={[
              { value: founded, label: 'Toimintaa Joensuussa vuodesta' },
              { value: staff.replace('noin ', 'n. '), label: 'LVI-alan ammattilaista' },
              { value: referenceCount, label: 'kohdetta referenssilistallamme' },
              { value: `${googleRating.value} / 5`, label: `Google-arvio, ${googleRating.count} arvostelua` },
            ]}
          />
        </div>
      </section>

      {/* Who we work for */}
      <section aria-labelledby="kenelle-title" className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="kenelle-title" eyebrow="Kenelle teemme" title="Teollisuushalleista omakotitaloihin" className="max-w-3xl">
            <p>Jokaisella hankkeella on uniikit piirteensä. Valitse, millaisesta kohteesta on kyse – näet, mitä teemme ja missä olemme tehneet sitä ennenkin.</p>
          </SectionHeading>
          <div className="mt-12">
            <SituationSelector />
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="palvelut-title" className="lamella-light py-16 lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="palvelut-title" eyebrow="Palvelut" title="Mitä urakoimme" className="max-w-2xl">
              <p>Toteutamme järjestelmät erillisinä urakoina tai kokonaisuutena. Asiantuntemuksemme on käytössä jo hankesuunnitteluvaiheesta lähtien.</p>
            </SectionHeading>
            <Link to="/palvelut" className="btn btn-ghost">
              Kaikki palvelut <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden bg-line sm:grid-cols-2" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
            {services.map((s, i) => {
              const img = serviceImages[s.id]
              return (
                <li key={s.id} data-reveal style={{ ['--delay' as string]: `${(i % 2) * 90}ms` }}>
                  <Link to={s.path} className="group grid h-full grid-cols-[1fr_auto] gap-5 bg-white p-6 transition-colors hover:bg-[#fbfbfd] sm:p-8">
                    <div className="flex flex-col">
                      <span className="font-display text-sm font-bold text-facade">0{i + 1}</span>
                      <h3 className="mt-2 font-display text-2xl font-bold text-indigo">{s.name}</h3>
                      <p className="mt-3 text-steel">{s.short}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-display font-bold text-indigo">
                        Lue lisää <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                    <div className="relative hidden size-28 overflow-hidden sm:block lg:size-36" style={{ borderRadius: '0.4rem 0.4rem 0.4rem 1.6rem' }}>
                      <ResponsiveImage name={img.name} alt={img.alt} fill imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" sizes="144px" />
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
          <p className="mt-6 text-steel">
            Lisäksi: <Link to="/palvelut#konsultointi" className="link">talotekninen konsultointi</Link> sekä{' '}
            <Link to="/palvelut#huolto" className="link">asennus-, huolto- ja ylläpitopalvelut</Link> huoltosopimuksineen.
          </p>
        </div>
      </section>

      {/* Joen Peltipaja */}
      <section aria-labelledby="peltipaja-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div className="grid grid-cols-[1.2fr_1fr] gap-3 sm:gap-4" data-reveal="wipe">
            <div className="frame-j relative row-span-2 aspect-[3/4]">
              <ResponsiveImage name="huuva-lamelli" alt="Joen Peltipajassa valmistettu teräksinen lamellirakenne verstaan lattialla." fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 24vw, 50vw" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <ResponsiveImage name="iv-osat-pihalla" alt="Ilmanvaihdon peltiosia lavoilla Avainkujan pihalla." fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 18vw, 40vw" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <ResponsiveImage name="kaaritty-laite" alt="Suojamuoviin kääritty peltilaite lavalla toimitusta odottamassa." fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 18vw, 40vw" />
            </div>
          </div>
          <div>
            <Eyebrow>Oma peltipaja</Eyebrow>
            <PeltipajaLogo className="mt-5 h-8 w-auto sm:h-9" />
            <h2 id="peltipaja-title" className="display-lg mt-6">
              Erikoisosat nopeallakin aikataululla
            </h2>
            <div className="lead mt-5 text-steel">
              <p>
                Samoissa tiloissa toimiva Joen Peltipaja valmistaa ohutpeltituotteita, mikä tukee ilmanvaihtourakointiamme: kun kohteeseen tarvitaan erikoisosa, sitä ei
                tarvitse odottaa muualta.
              </p>
              <p className="mt-4">Peltipaja palvelee myös muita asiakkaita – ilmanvaihdon peltiosista ikkuna- ja piipunpelteihin mittojesi mukaan.</p>
            </div>
            <Link to="/joen-peltipaja" className="btn btn-ghost mt-8" onClick={ctaClick('home_peltipaja', 'joen_peltipaja')}>
              Tutustu Joen Peltipajaan <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* References */}
      <section aria-labelledby="referenssit-title" className="lamella on-dark py-16 text-sky lg:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="referenssit-title" eyebrow="Referenssit" title="Jokaisella hankkeella on uniikit piirteensä" light className="max-w-3xl">
              <p>
                Referenssilistallamme on {referenceCount} kohdetta: liikekeskuksia, tehtaita, kouluja, päiväkoteja ja satoja koteja. Tässä muutama, joista meillä on myös kuva.
              </p>
            </SectionHeading>
            <Link to="/referenssit" className="btn btn-light" onClick={ctaClick('home_references', 'referenssit')}>
              Kaikki referenssit <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            {featuredHome.map((f, i) => (
              <li
                key={f.id}
                data-reveal
                style={{ ['--delay' as string]: `${i * 80}ms` }}
                className={i === 0 ? 'lg:col-span-7 lg:row-span-2' : i === 1 ? 'lg:col-span-5' : i === 2 ? 'lg:col-span-5' : 'md:col-span-2 lg:col-span-12'}
              >
                <figure className="group relative h-full min-h-[16rem] overflow-hidden" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
                  <ResponsiveImage
                    name={f.image}
                    alt={f.alt}
                    fill
                    imgClassName={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${f.id === 'rauhalinna' ? 'object-[50%_60%]' : ''}`}
                    sizes={i === 0 ? '(min-width: 1024px) 52vw, (min-width: 768px) 50vw, calc(100vw - 2.5rem)' : '(min-width: 1024px) 38vw, (min-width: 768px) 50vw, calc(100vw - 2.5rem)'}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-deep via-indigo-deep/80 to-transparent p-6 pt-16 text-white">
                    <span className="eyebrow text-sky">
                      {f.place} · {f.year}
                    </span>
                    <span className="mt-1 block font-display text-xl font-bold lg:text-2xl">{f.name}</span>
                    <span className="block text-sky">{f.scope}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trust: review + credentials */}
      <section aria-labelledby="luottamus-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading id="luottamus-title" eyebrow="Vastuullisesti" title="Sitoutuneena vastuulliseen ja luotettavaan toimintatapaan">
              <p>Tätä on ohjannut toimintaamme yrityksen perustamisesta 1998 alkaen. Tavoitteena on aina asiakkaan tavoitteita mahdollisimman hyvin palveleva lopputulos.</p>
            </SectionHeading>
            <ul className="mt-10 grid gap-5 border-t border-line pt-8">
              <li>
                <p className="font-display text-lg font-bold text-indigo">AAA – korkein luottoluokitus</p>
                <p className="text-steel">Dun & Bradstreet 2024. Vahva taloudellinen ja tekninen ymmärrys on hyvä pohja pitkillekin urakoille.</p>
              </li>
              <li>
                <p className="font-display text-lg font-bold text-indigo">Suomen LVI-liitto SuLVI</p>
                <p className="text-steel">Olemme LVI-alan järjestön jäsen.</p>
              </li>
              <li>
                <p className="font-display text-lg font-bold text-indigo">Tuotevalmistajariippumaton</p>
                <p className="text-steel">Valitsemme kuhunkin kohteeseen parhaiten soveltuvat tuotteet – hankintaverkostomme kautta löytyvät alan tärkeimmät merkit.</p>
              </li>
            </ul>
            <div className="mt-10">
              <BrandRow ids={['uponor', 'danfoss', 'grundfos', 'jaspi']} label="Esimerkkejä usein käyttämistämme valmistajista" />
            </div>
          </div>
          <div data-reveal>
            <ReviewBlock />
          </div>
        </div>
      </section>

      <div className="border-t border-line">
        <FaqSection items={homeFaq} />
      </div>

      <CtaBand
        location="home_cta"
        title="Onko hanke tarjousvaiheessa?"
        text={
          <p>
            Lähetä tarjouspyyntö tai urakkalaskenta-aineisto, niin palaamme asiaan. Hankkeen alkuvaiheen kysymyksissä voit soittaa myös suoraan toimitusjohtaja Jouko
            Mustoselle.
          </p>
        }
        person={people.jouko}
        personNote="Toimitusjohtaja"
      />
    </>
  )
}
