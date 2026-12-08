/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { CompanyPage } from '../pages/Company'
import { ContactPage } from '../pages/Contact'
import { HomePage } from '../pages/Home'
import { NotFoundPage as NotFound, PrivacyPage } from '../pages/Misc'
import { PeltipajaPage } from '../pages/Peltipaja'
import { ReferencesPage } from '../pages/References'
import { IlpPage, IvPage, KvrPage, PutkiPage } from '../pages/ServiceDetail'
import { ServicesPage } from '../pages/Services'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  putkiurakointi: PutkiPage,
  ilmanvaihtourakointi: IvPage,
  'kvr-urakointi': KvrPage,
  ilmalampopumput: IlpPage,
  references: ReferencesPage,
  peltipaja: PeltipajaPage,
  company: CompanyPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
