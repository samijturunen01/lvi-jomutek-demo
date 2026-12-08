/**
 * Reference list migrated from the old website (referenssit page, checked 8.12.2026) – names, scope
 * and years as the company wrote them. Facebook details: docs/CONTENT_SOURCES.md.
 */
export type RefCategory = 'toimitilat' | 'julkiset' | 'asunnot'
export type RefWork = 'lvi' | 'putki' | 'iv'

export interface Reference {
  name: string
  scope: string
  year: string
  category: RefCategory
}

export const categoryLabels: Record<RefCategory, string> = {
  toimitilat: 'Toimitilat ja teollisuus',
  julkiset: 'Julkiset kohteet',
  asunnot: 'Asuntokohteet',
}

export const workLabels: Record<RefWork, string> = {
  lvi: 'LVI-urakat',
  putki: 'Putki- ja vesijohtotyöt',
  iv: 'Ilmanvaihto',
}

/** Kind of work from the scope text: IV = ventilation, LV/putki/vesijohto/LJ/lämpö = piping, LVI(A) = full. */
export function workOf(ref: Reference): RefWork {
  const s = ref.scope.toLowerCase()
  if (/\blvia?\b|lvi-|kvr|jäähdytys/.test(s)) return 'lvi'
  if (/\biv\b|iv-/.test(s)) return 'iv'
  return 'putki'
}

const t = (name: string, scope: string, year: string): Reference => ({ name, scope, year, category: 'toimitilat' })
const j = (name: string, scope: string, year: string): Reference => ({ name, scope, year, category: 'julkiset' })
const a = (name: string, scope: string, year: string): Reference => ({ name, scope, year, category: 'asunnot' })

export const references: Reference[] = [
  // Toimitilat
  t('Stora Enso, Enocellin tehdas, UKP-metallilaboratorio', 'LVI-urakka', '2026'),
  t('Palvelukoti Tavana, Joensuu', 'LV-urakka', '2026'),
  t('Terveystalo Joensuu, laajennus', 'LVI-urakka', '2026'),
  t('Savon Voima, Joensuun voimalaitoksen lämpöpumppurakennus', 'LVI-urakka', '2026'),
  t('Kuntokeskus Energy Litmanen, Kuopio', 'LVI-urakka (KVR)', '2026'),
  t('Jula Joensuu', 'LVI-muutostyöt', '2026'),
  t('Sweco, Joensuun toimisto', 'LVI-muutostyöt', '2025'),
  t('Liperin pirtti, lastensuojeluyksikkö', 'LVI-urakka', '2024'),
  t('Energy Karhunmäki', 'LVI-urakka', '2024'),
  t('Stora Enso, Enocellin tehdas, TANK-projekti 1. osa', 'LVI-työt', '2024'),
  t('Joensuun ammattiopisto Luovi', 'LVI-työt', '2024'),
  t('Joensuun ammattiopisto Luovin asuntola', 'IV-työt', '2024'),
  t('Joensuun seurakunta, hautausmaan huoltorakennus', 'LV-työt', '2024'),
  t('Kontiolahden seurakunta, Hirvirannan leirikeskus', 'IV-työt', '2024'),
  t('Pilke tiedepäiväkoti Loiste', 'LVI-työt', '2024'),
  t('Joensuun Metsätalo', 'IV-koneiden uusiminen ja LTO-laitteiston asentaminen', '2023'),
  t('Rusta liiketalo, Joensuu', 'LVI-urakka', '2021–2022'),
  t('Palojärven sähköasema', 'LVI-työt', '2021–2022'),
  t('Nordea, Joensuun konttori', 'LVI-muutostyöt', '2021'),
  t('Rauhalinna, Savonlinna', 'LVI-uudis/saneeraus', '2020–2021'),
  t('Kiinteistö Toro Oy', 'LVI-saneeraus', '2020'),
  t('Tokmanni Joensuu', 'Vesijohtosaneeraus', '2020'),
  t('Energy Rantakylä', 'IV-saneeraus', '2020'),
  t('Kirkkokadun hammaslääkärit Oy', 'LVI-urakka', '2020'),
  t('Metropol Energy', 'Jäähdytysurakka', '2019'),
  t('Kuljetusliike Kantola & Koramo Oy, Joensuu', 'IV-saneeraus', '2019'),
  t('Kiteen Osuuspankki', 'LVI-saneeraus', '2018'),
  t('Hannun kone Oy, Joensuu', 'LVI-urakka', '2018'),
  t('CNC-Machining, Helatie 28, Joensuu', 'LVI-urakka', '2018'),
  t('Onninen Oy, Joensuu', 'LVI-työt', '2018'),
  t('Kuntokeskus Liikku, Joensuu', 'LVI-urakka', '2018'),
  t('KiOy Käsityökatu 22, Varkaus', 'LVI-työt', ''),
  t('HopLop, Joensuu', 'LVI-urakka', '2017'),
  t('Tokmanni Nurmes', 'IV-saneeraus', '2016'),
  t('Metrotukku, Kuopio', 'IV-saneeraus', '2016'),
  t('Nanocomp, Lehmo', 'Vesijohtosaneeraus', '2015'),
  t('Fortum Nepenmäki', 'LVI-urakka', '2015'),
  t('Fortum Kuurnankatu', 'Putkiurakka', '2015'),
  t('Terveystalo Kuopio', 'IV-urakka', '2015'),
  t('Rantakylän varaosan autokorjaamo', 'LVI-urakka', '2014'),
  t('Enon Osuuspankki, Eno', 'Lämpö- ja viemärisaneeraus', '2014'),
  t('Tapiola-talo, Rantakatu 23, Joensuu', 'LVI-urakka, saneeraus', '2013–2014'),
  t('Halli Ficon, Rekkatie 9, Joensuu', 'LVI-urakka', '2013'),
  t('AM-koneistus, Paljetie, Joensuu', 'LV-urakka', '2013'),
  t('Muuntosähkö Oy, laajennus', 'LVIA-urakka', '2013'),
  t('CNC-Machining, Helatie 28, Joensuu', 'LV-urakka', '2013'),
  t('Liikekeskus, Mikkeli', 'Jäähdytysjärjestelmä, 7 000 m²', '2009'),
  t('KOY Volttikatu 4, Kuopio', 'Liikekeskus 14 500 m²', '2008–2009'),
  t('S-Market Viinijärvi', 'Putkiurakka', '2008'),
  t('Vemta Oy, teollisuushalli, Joensuu', 'LVI-urakka', '2007–2008'),
  t('Retail Park, Joensuu', 'LVI-urakka, 17 500 m²', '2005–2006'),
  // Julkiset kohteet
  j('Joensuun urheilutalon saneeraus', 'LVI-urakka', '2026'),
  j('Joensuun kaupungintalon muutos museoksi', 'IV-urakka', '2025'),
  j('Kontiolahden kirkonkylän yhtenäiskoulu', 'Vanhan osan muutostyöt ja A/B-osan laajennus, LV-urakka', '2023'),
  j('Päiväkoti Lehdokki', 'LVI-saneeraus', '2023'),
  j('Opotantien päiväkoti, Joensuu', 'LVI-urakka', '2021'),
  j('Onttolan koulu', 'LVI-urakka', '2019'),
  j('RVL Onttolan ruokala, saneeraus', 'Putkiurakka', '2015'),
  j('Onttolan päiväkoti', 'IV-urakka', '2012'),
  j('Päiväkoti Peltosirkku, Kontiolahti', 'IV-urakka', '2011–2012'),
  j('Jyrin ruokala', 'LVI-urakka', '2008'),
  j('Vakkakuja 1, Joensuun Kodit Oy', 'LVIA-urakka', '2007–2008'),
  j('Apilakuja 5, Joensuun Kodit Oy', 'LVIA-urakka', '2007–2008'),
  j('Ortodoksikirkko, Joensuu', 'Putkisaneeraus', '2007'),
  j('Lehmon koulun laajennus', 'IV-urakka', '2007'),
  j('Vanhusten tuki ry, Ilomantsi', 'LVI-urakka, saneeraus, 61 asuntoa', '2005–2006'),
  // Asuntokohteet
  a('As Oy Joensuun Kakkoskaski', 'LVI-urakka, 30 asuntoa', '2026'),
  a('As Oy Joensuun Koulukatu 38', 'Vesijohtosaneeraus, 24 asuntoa', '2026'),
  a('Joensuun Ellin Kodit, Latolankatu 15 b', 'LVI-saneeraus, 42 asuntoa', '2026'),
  a('Joensuun Ellin Kodit, Apajakuja 1', 'LVI-saneeraus, 62 asuntoa', '2025'),
  a('As Oy Verkkomerkki', 'Vesijohtosaneeraus, 47 asuntoa', '2025'),
  a('Kiinteistö Oy Kultakenkä', 'Vesijohtosaneeraus rakennustöineen', '2025'),
  a('TA-asumisoikeus, Tulliportinkatu 7 b ja c', 'LVI-urakka, 46 asuntoa', '2025'),
  a('TA-asumisoikeus, Tulliportinkatu 9 d', 'LVI-urakka, 48 asuntoa', '2024'),
  a('As Oy Kirkkokatu 22', 'LJ-saneeraus, 28 asuntoa', '2024'),
  a('As Oy Joensuun Kiviseppä', 'LVI-urakka, 45 asuntoa', '2023'),
  a('As Oy Joensuun Kuriiri', 'LVI-urakka, 53 asuntoa', '2023'),
  a('Joensuun Kodit Oy, Noljakankaari 10', 'LVI-saneeraus, 33 asuntoa', '2022'),
  a('As Oy Joensuun Pursiranta', 'Vesijohtosaneeraus ja lämpökanaalien uusinta rakennustöineen', '2022'),
  a('As Oy Joensuun Puronsuunkatu 4', 'Vesijohtosaneeraus rakennustöineen', '2022'),
  a('As Oy Joensuun Artesaani', 'LVI-urakka, 38 asuntoa', '2021'),
  a('Kauppakatu 27, Joensuu', 'Lämpöjohtosaneeraus', '2021'),
  a('As Oy Pyykkipoika, Joensuu', 'Putkiurakka', '2020–2021'),
  a('Asunto Oy Joensuun Koulukatu 39–41', 'LJ-saneeraus', '2020'),
  a('As Oy Paimenpuisto, Joensuu', 'Vesijohtosaneeraus', '2020'),
  a('As Oy Joensuun Suvikulma', 'Putkiurakka, 49 asuntoa', '2020'),
  a('As Oy Joensuun Paimenpuisto', 'Vesijohtosaneeraus', '2019'),
  a('Asunto Oy Joensuun Aapeli', 'Putkiurakka, 44 asuntoa', '2018'),
  a('KOY Uimaharjunhaka', 'Vesijohtosaneeraus', '2015–2016'),
  a('As Oy Joensuun Yrittäjienpursi', 'Vesijohtosaneeraus', '2015–2016'),
  a('As Oy Joensuun Multipiha', 'Putkiurakka', '2015–2016'),
  a('Pakarilantie 22, rivitalosaneeraus, Hammaslahti', 'LVI-urakka', '2015'),
  a('Rossinkatu 1, uudisrakennus, rivitalo 27 huoneistoa', 'Putkiurakka', '2014'),
  a('Ellintie 8, rivitalo, Lehmo', 'LV-urakka', '2013'),
  a('As Oy Helsingfors Bulevarden 10, Helsinki', 'Vaativa LVIA-saneeraus', '2011–2016'),
  a('As Oy Enonmäki', 'LV-saneeraus', '2012'),
  a('As Oy Kirkkokulma 2', 'LVI-saneeraus', '2011'),
  a('Lepikkoahontie 3, Joensuun Kodit Oy', 'LVIA-saneeraus', '2008–2009'),
  a('KOY Joensuun vuokrapääsky', 'LVI-saneeraus', '2007'),
  a('KOY Nokian Sufika, Espoo', 'LVI-saneeraus, 42 huoneistoa', '2001–2002'),
  a('As Oy Espoon Kotiportti, Espoo', 'Putkiurakka, 70 huoneistoa', '2000–2001'),
]

export const referenceCount = references.length

/** Featured projects with authentic photos (photo ↔ project as on the company's own pages). */
export interface FeaturedReference {
  id: string
  name: string
  place: string
  scope: string
  year: string
  image: 'ref-rusta' | 'ref-helsingfors' | 'ref-artesaani' | 'ref-rauhalinna' | 'ref-onttola' | 'ref-retailpark' | 'ref-kettuvaarantie'
  alt: string
  note: string
  category: RefCategory
}

export const featured: FeaturedReference[] = [
  {
    id: 'retail-park',
    name: 'Retail Park',
    place: 'Joensuu',
    scope: 'LVI-urakka, 17 500 m²',
    year: '2005–2006',
    image: 'ref-retailpark',
    alt: 'Ilmakuva Joensuun Retail Park -liikekeskuksesta pysäköintialueineen.',
    note: 'Joensuun suuren liikekeskuksen LVI-urakka, 17 500 neliömetriä.',
    category: 'toimitilat',
  },
  {
    id: 'helsingfors',
    name: 'As Oy Helsingfors Bulevarden 10',
    place: 'Helsinki',
    scope: 'Vaativa LVIA-saneeraus',
    year: '2011–2016',
    image: 'ref-helsingfors',
    alt: 'Helsingin Bulevardilla sijaitsevan vanhan kivitalon julkisivu.',
    note: 'Vanhan kivitalon vaativa LVIA-saneeraus Helsingin keskustassa.',
    category: 'asunnot',
  },
  {
    id: 'rusta',
    name: 'Rusta liiketalo',
    place: 'Joensuu',
    scope: 'LVI-urakka',
    year: '2021–2022',
    image: 'ref-rusta',
    alt: 'Rustan liiketalo Joensuussa, keltainen sisäänkäynti ja pysäköintialue.',
    note: 'Uuden liiketalon LVI-urakka.',
    category: 'toimitilat',
  },
  {
    id: 'rauhalinna',
    name: 'Rauhalinna',
    place: 'Savonlinna',
    scope: 'LVI-uudis/saneeraus',
    year: '2020–2021',
    image: 'ref-rauhalinna',
    alt: 'Savonlinnan Rauhalinnan koristeellinen puuhuvila remontin aikana, edessä työkoneita.',
    note: 'Arvorakennuksen talotekniikka uusittiin saneerauksen yhteydessä.',
    category: 'toimitilat',
  },
  {
    id: 'artesaani',
    name: 'As Oy Joensuun Artesaani',
    place: 'Joensuu',
    scope: 'LVI-urakka, 38 asuntoa',
    year: '2021',
    image: 'ref-artesaani',
    alt: 'Punatiilinen kerrostalo Joensuussa, lasitetut parvekkeet.',
    note: 'Uudiskerrostalon LVI-urakka.',
    category: 'asunnot',
  },
  {
    id: 'onttola',
    name: 'Onttolan koulu',
    place: 'Kontiolahti',
    scope: 'LVI-urakka',
    year: '2019',
    image: 'ref-onttola',
    alt: 'Ilmakuva Onttolan koulusta Kontiolahdella.',
    note: 'Koulurakennuksen LVI-urakka.',
    category: 'julkiset',
  },
  {
    id: 'kettuvaarantie',
    name: 'ASPA Palveluiden hoivakohde',
    place: 'Kettuvaarantie 28, Joensuu',
    scope: 'LV-urakka, tilaaja Hoivarakentajat Oy',
    year: '2025',
    image: 'ref-kettuvaarantie',
    alt: 'Ilmakuva rakenteilla olevasta kaksikerroksisesta hoivakodista Joensuussa.',
    note: 'Hankkeen yhteinen tavoite: varmatoiminen ja käyttäjilleen turvallinen hoivaympäristö.',
    category: 'toimitilat',
  },
]
