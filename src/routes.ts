/**
 * PROJECT ROUTE REGISTRY – LVI Jomutek Oy (Apollo). Pure data: Playwright and Node load it too.
 * Information architecture and customer journeys: docs/CONVERSION_STRATEGY.md.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { contactFaq, homeFaq, serviceFaq, services, type ServiceId } from './data/services'

const area = site.business.areaServed

const meta: Record<ServiceId, { title: string; description: string; breadcrumb: string }> = {
  putki: {
    title: 'Putkiurakointi ja putkiremontit Joensuussa',
    breadcrumb: 'Putkiurakointi',
    description:
      'Lämmitys-, käyttövesi- ja viemärijärjestelmät uudiskohteisiin ja putkiremontteihin vuodesta 1998. LVI Jomutek Oy, Joensuu – pyydä tarjous.',
  },
  iv: {
    title: 'Ilmanvaihtourakointi uudis- ja korjauskohteisiin',
    breadcrumb: 'Ilmanvaihtourakointi',
    description:
      'Ilmanvaihtourakat toimitiloihin, julkisiin kohteisiin ja asuntoihin. Erikoisosat nopeasti omasta peltipajasta. LVI Jomutek Oy, Joensuu.',
  },
  kvr: {
    title: 'KVR-urakointi – LVI-suunnittelu ja toteutus',
    breadcrumb: 'KVR-urakointi',
    description:
      'KVR-urakassa LVI Jomutek vastaa sekä LVI-suunnittelusta että toteutuksesta. Yksi vastuullinen kumppani – kannamme vastuun onnistumisesta.',
  },
  ilp: {
    title: 'Ilmalämpöpumput – mitoitus, tuotteet ja asennus',
    breadcrumb: 'Ilmalämpöpumput',
    description:
      'Oikein mitoitettu ilmalämpöpumppu asennettuna Joensuun seudulla. Mitsubishi Electric, Panasonic ja muut merkit. Pyydä tarjous LVI Jomutekilta.',
  },
}

const serviceRoutes: RouteDef[] = services.map((s) => ({
  id: s.route,
  path: s.path,
  title: meta[s.id].title,
  breadcrumbLabel: meta[s.id].breadcrumb,
  description: meta[s.id].description,
  jsonLd: ({ url, siteUrl }) => [
    serviceJsonLd({ name: s.name, description: meta[s.id].description, url, siteUrl, areaServed: area }),
    faqJsonLd(serviceFaq[s.id]),
  ],
}))

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Talotekniikan urakointi Joensuussa vuodesta 1998',
    description:
      'Putki- ja ilmanvaihtourakointi, KVR-urakat ja ilmalämpöpumput uudis- ja korjauskohteisiin. LVI Jomutek Oy ja Joen Peltipaja, Joensuu – pyydä tarjous.',
    nav: { label: 'Etusivu', order: 0 },
    jsonLd: () => [faqJsonLd(homeFaq)],
  },
  {
    id: 'services',
    path: '/palvelut',
    title: 'Palvelut – putki, ilmanvaihto, KVR ja huolto',
    breadcrumbLabel: 'Palvelut',
    description:
      'LVI Jomutekin palvelut: putkiurakointi, ilmanvaihtourakointi, KVR-urakointi, ilmalämpöpumput, talotekninen konsultointi sekä huolto- ja ylläpitopalvelut.',
    nav: { label: 'Palvelut', order: 10 },
  },
  ...serviceRoutes,
  {
    id: 'references',
    path: '/referenssit',
    title: 'Referenssit – yli sata toteutettua LVI-kohdetta',
    breadcrumbLabel: 'Referenssit',
    description:
      'Toimitilat, teollisuus, koulut, päiväkodit ja asuinkerrostalot: selaa LVI Jomutekin toteuttamia putki-, ilmanvaihto- ja LVI-urakoita vuodesta 2000 alkaen.',
    nav: { label: 'Referenssit', order: 20 },
  },
  {
    id: 'peltipaja',
    path: '/joen-peltipaja',
    title: 'Joen Peltipaja – ohutpeltityöt mittojesi mukaan',
    breadcrumbLabel: 'Joen Peltipaja',
    description:
      'Ilmanvaihdon peltiosat, ikkunapellit, piipunpellit, huuvat ja muut ohutpeltituotteet tilaustyönä Joensuussa. Joen Peltipaja, Avainkuja 1.',
    nav: { label: 'Joen Peltipaja', order: 30 },
  },
  {
    id: 'company',
    path: '/yritys',
    title: 'Yritys – joensuulainen LVI-urakoitsija',
    breadcrumbLabel: 'Yritys',
    description:
      'LVI Jomutek Oy on vuodesta 1998 toiminut joensuulainen talotekniikkayritys, jossa työskentelee noin 20 LVI-alan ammattilaista. Tutustu meihin ja tule töihin.',
    nav: { label: 'Yritys', order: 40 },
  },
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja tarjouspyyntö',
    breadcrumbLabel: 'Yhteystiedot',
    description:
      'Pyydä tarjous LVI Jomutekilta tai soita 020 741 1140. Avainkuja 1, 80100 Joensuu. Yhteyshenkilöt, aukioloajat, kartta ja laskutustiedot.',
    nav: { label: 'Yhteystiedot', order: 50 },
    jsonLd: () => [faqJsonLd(contactFaq)],
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    title: 'Tietosuojaseloste',
    description: 'LVI Jomutek Oy:n verkkosivuston tietosuojaseloste: mitä tietoja tarjouspyyntölomake käsittelee ja miten.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Siirry etusivulle, palveluihin tai ota yhteyttä LVI Jomutekiin.',
  },
]

export const routes = defineRoutes(routeList, site)
