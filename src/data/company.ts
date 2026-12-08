/**
 * Verified company facts beyond site.config.ts (docs/CONTENT_SOURCES.md). Pure data: also read by
 * the route registry and tests, so no build constants here.
 */

/** Word joiner: keeps number ranges such as 7–16 on one line (Prompt §4 "Word breaks"). */
export const WJ = '⁠'
export const range = (a: string | number, b: string | number) => `${a}${WJ}–${WJ}${b}`

export const founded = 1998
export const staff = 'noin 20'

export const links = {
  googleReviews: 'https://search.google.com/local/reviews?placeid=ChIJvRjlN_qGm0YRMtIBnnrFCII',
  googleMaps: 'https://www.google.com/maps/search/?api=1&query=LVI%20Jomutek%20Oy%2C%20Avainkuja%201%2C%2080100%20Joensuu&query_place_id=ChIJvRjlN_qGm0YRMtIBnnrFCII',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=LVI%20Jomutek%20Oy%2C%20Avainkuja%201%2C%2080100%20Joensuu&destination_place_id=ChIJvRjlN_qGm0YRMtIBnnrFCII',
  mapEmbed: 'https://www.google.com/maps?q=LVI%20Jomutek%20Oy,%20Avainkuja%201,%2080100%20Joensuu&z=15&output=embed',
  facebook: 'https://www.facebook.com/profile.php?id=100092394734870',
  linkedin: 'https://www.linkedin.com/company/lvi-jomutek-oy/',
} as const

/** Google rating, checked 8.12.2026 – refresh before production. */
export const googleRating = { value: '4,9', count: 7, checked: '8.12.2026' }

export const review = {
  author: 'Erkki H.',
  stars: 5,
  date: 'toukokuu 2023',
  text: 'Ilmanvaihdon päivitys 2000-luvulta 2023-luvulle. Vallox Digit SE:n tilalle energiatehokkaampi Enerventin Salla E Wind. Vaati vanhojen putkistojen uusimisen ja eristämisen, kanaviston nuohoamisen sekä ilmanvaihdon huonekohtaiset mittaukset ja säädöt. Toteutus tilauksesta toimitukseen viikossa valmiiksi. Avaimet käteen -periaatteella uudet sisään ja vanhat romppeet nurkista pois. Siistiä ammattitaitoista toteutusta. Laite toimii hienosti ja ilma raikastui huomattavasti.',
}

export interface Person {
  id: 'jouko' | 'pasi' | 'janne' | 'matias' | 'eetu'
  name: string
  role: string
  title: string
  phone: string
  email: string
  image: 'hlo-jouko' | 'hlo-pasi' | 'hlo-janne' | 'hlo-matias' | 'hlo-eetu'
}

export const people: Record<Person['id'], Person> = {
  jouko: {
    id: 'jouko',
    name: 'Jouko Mustonen',
    role: 'Toimitusjohtaja',
    title: 'LVI-insinööri',
    phone: '040 569 5208',
    email: 'jouko.mustonen@lvijomutek.com',
    image: 'hlo-jouko',
  },
  pasi: {
    id: 'pasi',
    name: 'Pasi Varonen',
    role: 'Projektipäällikkö',
    title: 'LVI-teknikko',
    phone: '0400 349 110',
    email: 'pasi.varonen@lvijomutek.com',
    image: 'hlo-pasi',
  },
  janne: {
    id: 'janne',
    name: 'Janne Laakkonen',
    role: 'IV-projektipäällikkö',
    title: 'LVI-teknikko',
    phone: '0400 675 573',
    email: 'janne.laakkonen@lvijomutek.com',
    image: 'hlo-janne',
  },
  matias: {
    id: 'matias',
    name: 'Matias Mustonen',
    role: 'Projekti-insinööri',
    title: 'Talotekniikan insinööri',
    phone: '0400 254 116',
    email: 'matias.mustonen@lvijomutek.com',
    image: 'hlo-matias',
  },
  eetu: {
    id: 'eetu',
    name: 'Eetu Mustonen',
    role: 'Kehitys- ja tekoälyvastaava',
    title: 'DI, rakennustuotanto ja talotekniikka',
    phone: '0400 480 129',
    email: 'eetu.mustonen@live.fi',
    image: 'hlo-eetu',
  },
}

export const peopleList: Person[] = [people.jouko, people.pasi, people.janne, people.matias, people.eetu]

/** Office hours (Google Business Profile). Minutes from midnight; null = closed. 0 = Sunday. */
export type Schedule = Record<number, readonly [number, number] | null>
export const schedule: Schedule = {
  0: null,
  1: [7 * 60, 16 * 60],
  2: [7 * 60, 16 * 60],
  3: [7 * 60, 16 * 60],
  4: [7 * 60, 16 * 60],
  5: [7 * 60, 15 * 60],
  6: null,
}

export const clock = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h}.${String(m).padStart(2, '0')}` : String(h)
}

const DAY_LABELS = ['Sunnuntai', 'Maanantai', 'Tiistai', 'Keskiviikko', 'Torstai', 'Perjantai', 'Lauantai']

/** Visible hours list, Monday first – generated from the same schedule as the live status. */
export const hours = [1, 2, 3, 4, 5, 6, 0].map((d) => {
  const h = schedule[d]
  return { day: DAY_LABELS[d], time: h ? range(clock(h[0]), clock(h[1])) : 'Suljettu' }
})

export const hoursSummary = `Ma${WJ}–${WJ}to ${range(clock(schedule[1]![0]), clock(schedule[1]![1]))}, pe ${range(clock(schedule[5]![0]), clock(schedule[5]![1]))}`

export const invoicing = {
  einvoice: '003727088989',
  operator: '003721291126',
  broker: 'Maventa',
}
