/**
 * Services – wording from the company's own pages, Facebook and Google description
 * (docs/CONTENT_SOURCES.md). Pure data: read by the route registry too.
 */
import type { Person } from './company'

export type ServiceId = 'putki' | 'iv' | 'kvr' | 'ilp'

export interface Faq {
  question: string
  answer: string
}

export interface Service {
  id: ServiceId
  route: string
  path: string
  name: string
  short: string
  /** Form preselection value (src/forms.ts). */
  formValue: string
  contact: Person['id']
}

export const services: Service[] = [
  {
    id: 'putki',
    route: 'putkiurakointi',
    path: '/palvelut/putkiurakointi',
    name: 'Putkiurakointi',
    short: 'Lämmitys-, käyttövesi- ja viemärijärjestelmät uudiskohteisiin ja putkiremontteihin – erillisinä tai kokonaisurakoina.',
    formValue: 'putkiurakointi',
    contact: 'pasi',
  },
  {
    id: 'iv',
    route: 'ilmanvaihtourakointi',
    path: '/palvelut/ilmanvaihtourakointi',
    name: 'Ilmanvaihtourakointi',
    short: 'Ilmanvaihtojärjestelmät uudis- ja korjauskohteisiin. Erikoisosat nopeasti omasta peltipajasta.',
    formValue: 'ilmanvaihto',
    contact: 'janne',
  },
  {
    id: 'kvr',
    route: 'kvr-urakointi',
    path: '/palvelut/kvr-urakointi',
    name: 'KVR-urakointi',
    short: 'Suunnittelu ja toteutus samalta vastuulliselta kumppanilta. Kannamme vastuun onnistumisesta.',
    formValue: 'kvr',
    contact: 'jouko',
  },
  {
    id: 'ilp',
    route: 'ilmalampopumput',
    path: '/palvelut/ilmalampopumput',
    name: 'Ilmalämpöpumput',
    short: 'Oikein mitoitetut ilmalämpöpumput asennettuina kotiin, mökille ja toimitiloihin.',
    formValue: 'ilmalampopumppu',
    contact: 'matias',
  },
]

export const serviceById = Object.fromEntries(services.map((s) => [s.id, s])) as Record<ServiceId, Service>

/* ---------- FAQ (answers only from verified facts) ---------- */

export const faqArea: Faq = {
  question: 'Millä alueella toimitte?',
  answer:
    'Kotipaikkamme on Joensuu, ja suurin osa kohteistamme on Joensuussa ja muualla Pohjois-Karjalassa. Referensseissämme on hankkeita myös esimerkiksi Kuopiosta, Savonlinnasta, Varkaudesta, Mikkelistä ja pääkaupunkiseudulta. Kerro kohteen sijainti tarjouspyynnössä.',
}

export const faqSize: Faq = {
  question: 'Teettekö myös pieniä kohteita, kuten omakotitaloja?',
  answer:
    'Kyllä. Hankkeemme vaihtelevat suurista teollisuus- ja toimitilakiinteistöistä omakotitaloihin. Omakotitaloihin teemme esimerkiksi ilmanvaihdon uusimisia ja ilmalämpöpumppujen asennuksia.',
}

export const faqBrands: Faq = {
  question: 'Oletteko sidottuja tiettyyn laitevalmistajaan?',
  answer:
    'Emme. Olemme tuotevalmistajariippumaton toimija, joten voimme hankkia kuhunkin projektiin parhaiten soveltuvat tuotteet. Hankintaverkostomme kautta löytyvät kaikki alan tärkeimmät tuotemerkit.',
}

export const faqService: Faq = {
  question: 'Teettekö huoltosopimuksia?',
  answer:
    'Kyllä. Kiinteistökohtaiset tarpeet huomioiva huoltosopimus parantaa talotekniikan toimintavarmuutta ja auttaa järjestelmiä toimimaan suunnitellusti koko elinkaarensa ajan. Kysy sopimusta tarjouspyynnöllä tai soita.',
}

export const faqAttachments: Faq = {
  question: 'Mitä tarjouspyyntöön kannattaa liittää?',
  answer:
    'Kohteen sijainti, työn laajuus ja toivottu aikataulu. Jos hankkeesta on suunnitelmia tai urakkalaskenta-asiakirjoja, lähetä ne sähköpostilla osoitteeseen info@lvijomutek.com ja mainitse lomakkeessa, että liitteet tulevat sähköpostitse.',
}

export const faqEarly: Faq = {
  question: 'Voiko teidät ottaa mukaan jo suunnitteluvaiheessa?',
  answer:
    'Voi. Asiantuntemuksemme on halutessasi käytössä jo hankesuunnitteluvaiheesta lähtien, ja KVR-urakassa vastaamme myös LVI-suunnittelusta.',
}

export const faqPipeAge: Faq = {
  question: 'Milloin taloyhtiön kannattaa selvittää putkiston kunto?',
  answer:
    'Kun käyttövesiputkilla ja viemäreillä alkaa olla ikää 40–50 vuotta, on aiheellista tilata putkiston kuntotutkimus. Se määrittelee lähitulevaisuuden toimenpiteet. Jos remontin tarve on jo selvä, pyydä meiltä tarjous.',
}

export const faqIlpCleaning: Faq = {
  question: 'Kuinka usein ilmalämpöpumppu pitää puhdistaa?',
  answer:
    'Yleensä kerran vuodessa. Sisä- ja ulkoyksikön säännöllinen puhdistus varmistaa, että laite toimii suunnitellusti.',
}

export const faqIlpRemote: Faq = {
  question: 'Voiko ilmalämpöpumppua ohjata puhelimella?',
  answer:
    'Jos laitemalli sen mahdollistaa, sisälämpötilaa voi seurata ja säätää kaukosäätimen lisäksi älypuhelimella wifi-yhteyden kautta – mökiltä, kotoa tai toimistolta.',
}

export const faqPeltipaja: Faq = {
  question: 'Valmistaako Joen Peltipaja osia myös muille kuin Jomutekin kohteisiin?',
  answer:
    'Kyllä. Joen Peltipaja valmistaa tilaustyönä ilmanvaihdon peltiosia, ikkuna- ja piipunpeltejä sekä muita ohutpeltituotteita asiakkaan mittojen mukaan. Tuotteet toimitetaan haluttuun paikkaan tai ne voi noutaa Avainkujalta.',
}

export const homeFaq: Faq[] = [faqSize, faqArea, faqEarly, faqBrands, faqAttachments]
export const contactFaq: Faq[] = [faqAttachments, faqArea, faqSize, faqService]

export const serviceFaq: Record<ServiceId, Faq[]> = {
  putki: [faqPipeAge, faqBrands, faqEarly, faqService],
  iv: [faqService, faqPeltipaja, faqSize, faqArea],
  kvr: [faqEarly, faqBrands, faqArea, faqAttachments],
  ilp: [faqIlpCleaning, faqIlpRemote, faqSize, faqArea],
}
