/**
 * LVI Jomutek layout: white header with the authentic wordmark, the main phone number and the
 * quote CTA; the indigo "facade" footer with the Joen Peltipaja mark and the "Konseptidemo" notice;
 * a phone-width call bar for the two main actions.
 */
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { ArrowRight, FileText, Menu, Phone, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { Logo, PeltipajaLogo, Pilasters } from '../components/brand'
import { hoursSummary, links } from '../data/company'
import { services } from '../data/services'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-2.5 py-2 font-display text-[0.98rem] font-semibold transition-colors xl:px-3.5 after:absolute after:inset-x-2.5 xl:after:inset-x-3.5 after:-bottom-0.5 after:h-[3px] after:rounded-bl-full after:origin-left after:bg-indigo after:transition-transform ${
    isActive ? 'text-indigo after:scale-x-100' : 'text-steel hover:text-indigo after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-line py-3 font-display text-[1.55rem] font-bold ${isActive ? 'text-facade' : 'text-indigo'}`

/** Marks [data-reveal] elements once they scroll into view (IntersectionObserver only). */
function useReveals() {
  const { pathname } = useLocation()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-shown', ''))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  useReveals()

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SkipLink>Siirry sisältöön</SkipLink>
      <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.75rem]">
          <HomeLink className="-ml-1 flex-none p-1">
            <Logo className="h-[1.35rem] w-auto sm:h-6 xl:h-7" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <PhoneLink phone={site.business.phone} location="header" className="hidden min-h-11 items-center gap-2 px-3 font-display font-bold text-indigo hover:text-facade xl:inline-flex">
              <Phone aria-hidden="true" className="size-4" strokeWidth={2.5} />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
            <Link to="/yhteystiedot#lomake" className="btn btn-primary hidden min-h-11 px-4 py-2 text-[0.96rem] sm:inline-flex" onClick={ctaClick('header', 'pyyda_tarjous')}>
              Pyydä tarjous
            </Link>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 px-3 py-2 font-display text-base font-bold text-indigo lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
              <span className="max-[379px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <div className="wrap pt-2 pb-10">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink} />
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link to="/yhteystiedot#lomake" className="btn btn-primary w-full" onClick={ctaClick('mobile_menu', 'pyyda_tarjous')}>
                Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
              <PhoneLink phone={site.business.phone} location="mobile_menu" className="btn btn-ghost w-full">
                <Phone aria-hidden="true" className="size-5" />
                <span>
                  Soita <span className="nowrap">{site.business.phone}</span>
                </span>
              </PhoneLink>
              <p className="text-sm text-steel">Toimisto avoinna {hoursSummary}.</p>
            </div>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <footer className="lamella on-dark relative overflow-hidden pb-24 text-sky md:pb-0">
        <Pilasters className="absolute inset-y-0 right-0 hidden w-[42px] opacity-70 md:block" />
        <div className="wrap grid gap-12 pt-16 pb-12 md:grid-cols-2 md:pr-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light className="h-7 w-auto" />
            <p className="mt-6 max-w-xs">Talotekniikan urakointia uudis- ja korjauskohteisiin Joensuusta vuodesta 1998.</p>
            <div className="mt-8 border-t border-white/15 pt-6">
              <Link to="/joen-peltipaja" className="inline-block p-1 -m-1 hover:opacity-80">
                <PeltipajaLogo light className="h-6 w-auto" />
              </Link>
              <p className="mt-2 text-sm">Ohutpeltityöt samoissa tiloissa.</p>
            </div>
          </div>
          <div>
            <h2 className="eyebrow text-white">Yhteystiedot</h2>
            <ul className="mt-4 grid gap-2">
              <li>
                <PhoneLink phone={site.business.phone} location="footer" className="nowrap font-semibold text-white hover:underline" />
              </li>
              <li>
                <EmailLink email={site.business.email} location="footer" className="break-all text-white hover:underline" />
              </li>
              <li className="pt-2">
                {site.business.address.street}
                <br />
                {site.business.address.postalCode} {site.business.address.city}
              </li>
              <li className="pt-2 text-sm">Toimisto {hoursSummary}</li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white">Palvelut</h2>
            <ul className="mt-4 grid gap-2">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="hover:text-white hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/palvelut#huolto" className="hover:text-white hover:underline">
                  Huolto ja ylläpito
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-white">Sivut</h2>
            <ul className="mt-4 grid gap-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/yritys#tyopaikat" className="hover:text-white hover:underline">
                  Työpaikat
                </Link>
              </li>
              <li className="flex gap-4 pt-2">
                <ExternalLink href={links.linkedin} className="link-light">
                  LinkedIn
                </ExternalLink>
                <ExternalLink href={links.facebook} className="link-light">
                  Facebook
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap flex flex-col gap-3 border-t border-white/15 pt-6 pb-10 text-sm md:flex-row md:items-center md:justify-between md:pr-20">
          <p>
            © {site.business.legalName} · Y-tunnus {site.business.businessId}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="text-white underline underline-offset-4" />
            <DemoNotice className="text-sky">– Hades Designin ehdotus uudeksi verkkosivustoksi, ei yrityksen virallinen sivusto.</DemoNotice>
          </p>
        </div>
      </footer>

      {/* Phone-width call bar: the call and the quote request within one thumb's reach. */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto] gap-2 border-t border-line bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <PhoneLink phone={site.business.phone} location="mobile_bar" className="btn btn-primary min-h-12 w-full px-3">
          <Phone aria-hidden="true" className="size-5" />
          <span>
            Soita <span className="nowrap">{site.business.phone}</span>
          </span>
        </PhoneLink>
        <Link to="/yhteystiedot#lomake" className="btn btn-ghost min-h-12 bg-white px-4" onClick={ctaClick('mobile_bar', 'pyyda_tarjous')}>
          <FileText aria-hidden="true" className="size-5" />
          <span className="max-[379px]:sr-only">Tarjous</span>
        </Link>
      </div>
    </div>
  )
}
