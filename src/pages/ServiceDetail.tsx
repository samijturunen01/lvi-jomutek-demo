/**
 * Service pages (putki, iv, kvr, ilp). Copy is built from the company's own service pages, Facebook
 * posts and reference list – no invented prices, processes or guarantees.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { Eyebrow, SectionHeading } from '../components/brand'
import { BrandRow, CtaBand, FaqSection, PageHero, ReviewBlock, type PartnerId } from '../components/blocks'
import { people } from '../data/company'
import { references, workOf, type RefWork } from '../data/references'
import { serviceById, serviceFaq, type ServiceId } from '../data/services'

interface Block {
  title: string
  body: ReactNode
  points?: string[]
}

interface ServiceContent {
  eyebrow: string
  title: string
  lead: ReactNode
  hero: ImageName
  heroAlt: string
  intro: { title: string; body: ReactNode }
  blocks: Block[]
  photo?: { name: ImageName; alt: string; caption: string }
  brands?: { ids: PartnerId[]; label: string }
  refs: { work: RefWork[]; title: string; text: string }
  review?: boolean
  cta: { title: string; text: ReactNode; note: string }
}

const content: Record<ServiceId, ServiceContent> = {
  putki: {
    eyebrow: 'Putkiurakointi',
    title: 'Lämmitys, käyttövesi ja viemärit – uudiskohteisiin ja putkiremontteihin',
    lead: (
      <p>
        Toteutamme lämmitys-, käyttövesi- ja viemärijärjestelmiä erillisinä tai kokonaisurakoina. Kokemusta löytyy monipuolisesti vaativista korjausrakennushankkeista ja
        moderneista uudiskohteista.
      </p>
    ),
    hero: 'tekninen-tila',
    heroAlt: 'Tekninen tila: eristetyt lämpöjohdot merkintöineen, venttiilit ja paisuntasäiliöt.',
    intro: {
      title: 'Asiantuntemus käytössä jo hankesuunnittelusta',
      body: (
        <p>
          Lämmitysjärjestelmä on tärkeä osatekijä asumismukavuuden, ylläpitokustannusten ja ympäristövaikutusten hallinnassa. Olemme tuotevalmistajariippumaton toimija,
          joten voimme hankkia kuhunkin projektiin parhaiten soveltuvat tuotteet. Halutessasi asiantuntemuksemme on käytössä jo hankesuunnitteluvaiheesta lähtien.
        </p>
      ),
    },
    blocks: [
      {
        title: 'Lämmitysjärjestelmät',
        body: <p>Lämmönjako, lämpöjohdot ja lämmitysjärjestelmien uusiminen – uudisrakennuksiin ja saneerauksiin.</p>,
        points: ['Lämpöjohtosaneeraukset', 'Lämmönjakohuoneet', 'Hankintaverkoston kautta alan tärkeimmät tuotemerkit'],
      },
      {
        title: 'Putkiremontit ja saneeraukset',
        body: (
          <p>
            Alkaako käyttövesiputkilla ja viemäreillä olla ikää 40–50 vuotta? Nyt voi olla aiheellista tilata putkiston kuntotutkimus, joka määrittelee lähitulevaisuuden
            toimenpiteet. Jos remontin tarve on jo selvä, kysy meiltä tarjousta.
          </p>
        ),
        points: ['Vesijohtosaneeraukset', 'LJ- ja LVI-saneeraukset', 'Saneeraukset myös rakennustöineen'],
      },
      {
        title: 'Uudiskohteet',
        body: <p>Olemme toteuttaneet käyttövesi- ja viemärijärjestelmiä jo vuodesta 1998. Referensseihimme kuuluu useita toimitila-, asuinrakennus- ja julkisrakennushankkeita.</p>,
        points: ['Asuinkerrostalot ja rivitalot', 'Liike- ja teollisuusrakennukset', 'Koulut ja päiväkodit'],
      },
    ],
    photo: { name: 'lampokeskus', alt: 'Lämmönjakohuone, jossa kaksi varaajaa ja kupariputkistoja.', caption: 'Lämmönjako ja varaajat' },
    brands: { ids: ['jaspi', 'uponor', 'danfoss', 'grundfos'], label: 'Esimerkkejä usein käyttämistämme tuotevalmistajista' },
    refs: { work: ['putki', 'lvi'], title: 'Putki- ja LVI-urakoita', text: 'Viimeisimpiä putki- ja LVI-kohteitamme referenssilistalta.' },
    cta: {
      title: 'Putkiremontti tai uudiskohteen putkiurakka?',
      text: <p>Lähetä tarjouspyyntö tai soita projektipäällikkö Pasi Varoselle.</p>,
      note: 'Putkiurakointi',
    },
  },
  iv: {
    eyebrow: 'Ilmanvaihtourakointi',
    title: 'Puhdas ja tarkoituksenmukainen ilmanvaihto – tehtaista kotisohville',
    lead: (
      <p>
        Puhdas ja tarkoituksenmukainen ilmanvaihto on aina ollut asiakastyytyväisyytemme edellytys – niin tehtaissa, sairaaloiden leikkaussaleissa kuin työpäivän päätteeksi
        kotisohvalla.
      </p>
    ),
    hero: 'iv-kanavisto',
    heroAlt: 'Ilmanvaihtokanavisto haaroineen asennettuna alakaton yläpuolelle.',
    intro: {
      title: 'Uudis- ja korjauskohteisiin – erikoisosat omasta peltipajasta',
      body: (
        <p>
          Teemme ilmanvaihtotyöt uudiskohteisiin ja modernisointia vaativiin korjausrakennuskohteisiin. Erikoisosat pystymme toimittamaan nopeallakin aikataululla, koska
          tiloissamme toimii ohutlevytuotteisiin erikoistunut{' '}
          <Link to="/joen-peltipaja" className="link">
            Joen Peltipaja
          </Link>
          .
        </p>
      ),
    },
    blocks: [
      {
        title: 'IV-urakat ja -saneeraukset',
        body: <p>Ilmanvaihtojärjestelmät liike- ja toimitiloihin, julkisiin rakennuksiin, asuntoihin ja teollisuuteen.</p>,
        points: ['IV-koneiden uusiminen', 'LTO-laitteistojen asentaminen', 'Kanavistojen uusiminen ja eristys'],
      },
      {
        title: 'Teollisuuden kohdepoistot',
        body: (
          <p>
            Suunnittelimme ja rakensimme teollisuuskäyttöön liimojen kärynpoistohuuvan. Prototyyppi osoittautui toimivaksi noin vuoden koekäytössä, mikä johti isompaan
            tilaukseen.
          </p>
        ),
      },
      {
        title: 'Huoltosopimus',
        body: <p>Kiinteistökohtaiset tarpeet huomioiva huoltosopimus parantaa IV-järjestelmän toimintavarmuutta ja varmistaa suunnitellun mukaista elinkaarta.</p>,
      },
    ],
    photo: { name: 'huuva-runko', alt: 'Teollisuuden kärynpoistohuuvan peltirunko verstaalla.', caption: 'Kärynpoistohuuvan runko, Joen Peltipaja' },
    refs: { work: ['iv'], title: 'Ilmanvaihtourakoita', text: 'Ilmanvaihtokohteitamme referenssilistalta.' },
    review: true,
    cta: {
      title: 'Ilmanvaihdon urakka tai saneeraus edessä?',
      text: <p>Lähetä tarjouspyyntö tai soita IV-projektipäällikkö Janne Laakkoselle.</p>,
      note: 'Ilmanvaihtourakointi',
    },
  },
  kvr: {
    eyebrow: 'KVR-urakointi',
    title: 'Kannamme vastuun onnistumisesta – suunnittelusta toteutukseen',
    lead: (
      <p>
        KVR-urakointi on vaivaton tapa toteuttaa rakennusprojektin talotekniikka: yksi vastuullinen kumppani huolehtii kaikesta suunnittelusta toteutukseen ja varmistaa
        laadukkaan ja aikataulussa etenevän lopputuloksen.
      </p>
    ),
    hero: 'lampokeskus',
    heroAlt: 'Lämmönjakohuone varaajineen ja putkistoineen.',
    intro: {
      title: 'Mitä KVR tarkoittaa käytännössä?',
      body: (
        <p>
          KVR eli kokonaisvastuurakentaminen tarkoittaa, että urakoitsija vastaa toteutuksen lisäksi myös suunnittelusta. KVR-tyyppisessä LVI-urakassa
          vastaamme siis sekä LVI-suunnittelusta että asennuksista – tilaajalla on talotekniikassa yksi vastuullinen kumppani.
        </p>
      ),
    },
    blocks: [
      {
        title: 'Esimerkki: Kuntokeskus Energy Litmanen, Kuopio',
        body: (
          <p>
            Vastaamme Energy Litmasen uusien toimitilojen LVI-tekniikasta KVR-tyyppisesti eli myös suunnittelusta. Kohteessa viihtyvyys, sisäilman laatu ja
            energiataloudellisuus ovat keskiössä. Pääurakoitsijana toimii Lujatalo Oy.
          </p>
        ),
      },
      {
        title: 'Talotekninen konsultointi',
        body: <p>Asiantuntemuksemme on halutessasi käytössä jo hankesuunnitteluvaiheessa, kun ratkaisuja ja kustannuksia vielä punnitaan.</p>,
      },
      {
        title: 'Vahva tekninen ja taloudellinen pohja',
        body: <p>LVI Jomutek on vahvan taloudellisen ja teknisen ymmärryksen omaava yhtiö. Luottoluokituksemme on AAA (Dun & Bradstreet 2024).</p>,
      },
    ],
    photo: { name: 'iv-laitteet-lavoilla', alt: 'Peltisiä ilmanvaihtolaitteita lavoilla odottamassa toimitusta.', caption: 'Laitteet valmiina toimitukseen' },
    brands: { ids: ['uponor', 'danfoss', 'grundfos', 'jaspi'], label: 'Esimerkkejä usein käyttämistämme tuotevalmistajista' },
    refs: { work: ['lvi'], title: 'LVI-kokonaisurakoita', text: 'Kohteita, joissa olemme vastanneet koko LVI-urakasta.' },
    cta: {
      title: 'Harkitsetko KVR-mallia hankkeeseesi?',
      text: <p>Kerro hankkeesta tarjouspyynnöllä tai soita toimitusjohtaja Jouko Mustoselle.</p>,
      note: 'KVR-urakointi',
    },
  },
  ilp: {
    eyebrow: 'Ilmalämpöpumput',
    title: 'Ilmalämpöpumput – mitoitus, tuotteet ja asennukset',
    lead: (
      <p>
        Toteutamme ilmalämpöpumppujen asennukset asiakkaan toiveiden mukaan. Oikein teholtaan mitoitetut tuotteet ja tarpeeseen soveltuvat ominaisuudet lisäävät tilojen
        käyttömukavuutta.
      </p>
    ),
    hero: 'ilp-sisayksikko',
    heroAlt: 'Ilmalämpöpumpun sisäyksikkö asennettuna puupaneloidulle seinälle.',
    intro: {
      title: 'Energiataloudellisuus: COP, SCOP, EER ja SEER',
      body: (
        <>
          <p>
            Lämpöpumppua hankkiessa vastaan tulevat termit COP ja SCOP sekä EER ja SEER. Ne kertovat, mitä lämmitys ja jäähdytys maksavat käytössä. Korkeammat arvot
            tarkoittavat pienempiä energiakustannuksia ja ympäristövaikutuksia.
          </p>
          <p className="mt-4">
            <strong className="text-indigo">Esimerkki:</strong> jos lämpöpumpun COP-arvo on 4, se tuottaa neljä kertaa enemmän lämpöä kuin kuluttaa sähköä – yhdellä
            kilowatilla sähköä saadaan neljä kilowattia lämpöä.
          </p>
        </>
      ),
    },
    blocks: [
      {
        title: 'Lämmitys – COP ja SCOP',
        body: (
          <p>
            COP mittaa energiatehokkuutta yhdellä hetkellä vakio-olosuhteissa, SCOP koko lämmityskauden ajalta. COP laskee pakkasella, joten kokonaistaloudellisuuden
            mittarina kannattaa käyttää SCOP-arvoa. Korkeamman SCOP-arvon laitteet maksavat yleensä hieman enemmän, mutta niiden käyttökustannukset ovat matalammat.
          </p>
        ),
      },
      {
        title: 'Jäähdytys – EER ja SEER',
        body: <p>EER mittaa jäähdytyksen energiatehokkuutta tietyssä hetkessä, SEER koko jäähdytyskauden keskiarvona. SEER on siksi kattavampi ja realistisempi mittari.</p>,
      },
      {
        title: 'Muuta huomioitavaa',
        body: <p>Käyttömukavuuden kannalta kannattaa valita akustisesti miellyttävä laitteisto. Jos ulkoyksikkö halutaan piilottaa, laitteen riittävä ilmansaanti on huomioitava.</p>,
        points: ['Sisä- ja ulkoyksikön puhdistus yleensä kerran vuodessa', 'Etähallinta älypuhelimella, jos laitemalli sen mahdollistaa'],
      },
    ],
    brands: { ids: ['mitsubishi-electric', 'panasonic'], label: 'Esimerkkejä käyttämistämme tuotemerkeistä' },
    refs: { work: [], title: '', text: '' },
    review: false,
    cta: {
      title: 'Kiinnostaako ilmalämpöpumppu?',
      text: <p>Kerro kohteesta ja tarpeesta, niin ehdotamme sopivaa laitetta. Voit myös soittaa projekti-insinööri Matias Mustoselle.</p>,
      note: 'Ilmalämpöpumput',
    },
  },
}

export function ServicePage({ id }: { id: ServiceId }) {
  const s = serviceById[id]
  const c = content[id]
  const person = people[s.contact]
  const refs = c.refs.work.length ? references.filter((r) => c.refs.work.includes(workOf(r))).slice(0, 8) : []

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Palvelut', to: '/palvelut' }, { label: s.name }]}
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
        image={c.hero}
        imageAlt={c.heroAlt}
      >
        <Link to={`/yhteystiedot?palvelu=${s.formValue}#lomake`} className="btn btn-primary" onClick={ctaClick(`service_${id}_hero`, 'pyyda_tarjous')}>
          Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
        <Link to="/referenssit" className="btn btn-ghost">
          Referenssit
        </Link>
      </PageHero>

      <section aria-labelledby="intro-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <Eyebrow>{s.name}</Eyebrow>
            <h2 id="intro-title" className="display-lg mt-4">
              {c.intro.title}
            </h2>
          </div>
          <div className="lead text-steel">{c.intro.body}</div>
        </div>

        <div className="wrap mt-14">
        <div className="grid gap-px overflow-hidden bg-line md:grid-cols-3" style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}>
          {c.blocks.map((b, i) => (
            <article key={b.title} className="flex flex-col bg-white p-7 sm:p-9" data-reveal style={{ ['--delay' as string]: `${i * 90}ms` }}>
              <span className="font-display text-sm font-bold text-facade">0{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-bold">{b.title}</h3>
              <div className="mt-3 text-steel">{b.body}</div>
              {b.points && (
                <ul className="mt-5 grid gap-2">
                  {b.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check aria-hidden="true" className="mt-1 size-4 flex-none text-facade" strokeWidth={3} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
        </div>

        {(c.photo || c.brands) && (
          <div className="wrap mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
            {c.photo && (
              <figure data-reveal="wipe">
                <div className="frame-j relative aspect-[4/3]">
                  <ResponsiveImage name={c.photo.name} alt={c.photo.alt} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)" />
                </div>
                <figcaption className="mt-3 text-sm text-steel">{c.photo.caption}</figcaption>
              </figure>
            )}
            {c.brands && (
              <div>
                <BrandRow ids={c.brands.ids} label={c.brands.label} />
                <p className="mt-6 text-steel">Olemme tuotevalmistajariippumaton toimija: hankintaverkostomme kautta löytyvät kaikki alan tärkeimmät tuotemerkit.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {refs.length > 0 && (
        <section aria-labelledby="refs-title" className="lamella-light py-16 lg:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <SectionHeading id="refs-title" eyebrow="Referenssit" title={c.refs.title}>
              <p>{c.refs.text}</p>
            </SectionHeading>
            <div>
              <ul className="border-t border-line">
                {refs.map((r) => (
                  <li key={r.name + r.year + r.scope} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                    <div>
                      <p className="font-display text-lg font-bold text-indigo">{r.name}</p>
                      <p className="text-steel">{r.scope}</p>
                    </div>
                    <p className="font-display font-semibold text-facade">{r.year}</p>
                  </li>
                ))}
              </ul>
              <Link to="/referenssit" className="btn btn-ghost mt-8">
                Kaikki referenssit <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {c.review && (
        <section aria-label="Asiakkaan arvio" className="py-16 lg:py-24">
          <div className="wrap max-w-4xl">
            <ReviewBlock />
          </div>
        </section>
      )}

      <div className={c.review ? 'border-t border-line' : ''}>
        <FaqSection items={serviceFaq[id]} />
      </div>

      <CtaBand location={`service_${id}`} title={c.cta.title} text={c.cta.text} person={person} personNote={c.cta.note} service={s.formValue} />
    </>
  )
}

export const PutkiPage = () => <ServicePage id="putki" />
export const IvPage = () => <ServicePage id="iv" />
export const KvrPage = () => <ServicePage id="kvr" />
export const IlpPage = () => <ServicePage id="ilp" />
