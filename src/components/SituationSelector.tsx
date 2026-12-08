/**
 * "Kenelle teemme?" – a tab-style selector of customer situations (Prompt §9). All panels share one
 * grid cell, so the area is as tall as the tallest panel and choosing a tab never moves the page.
 * Content changes only on click, tap or keyboard (no hover preview: this is not a service list).
 */
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { ctaClick } from '../core/media/links'

interface Situation {
  id: string
  tab: string
  title: string
  text: string
  points: string[]
  cta: { label: string; to: string }
}

const situations: Situation[] = [
  {
    id: 'rakennusliike',
    tab: 'Rakennusliike',
    title: 'LVI-urakoitsija pääurakoitsijan rinnalle',
    text: 'Toimimme aliurakoitsijana uudis- ja korjausrakennushankkeissa: asuinkerrostaloissa, hoivakohteissa, liiketiloissa ja teollisuudessa. Työntekijöidemme vahva projektiosaaminen ja tekninen ymmärrys tähtäävät suunnitelman mukaiseen lopputulokseen.',
    points: [
      'Tulliportinkatu 7 B ja C (YIT): 46 asuntoa luovutettiin nollavirheluovutuksena',
      'Tulliportinkadulle yhteensä jo 177 uudisasunnon LVI-työt',
      'Apajakuja 1 (Rakennusliike Soimu Oy): 62 asunnon LVI-saneeraus',
    ],
    cta: { label: 'Lähetä urakkalaskentapyyntö', to: '/yhteystiedot?asiakas=rakennusliike#lomake' },
  },
  {
    id: 'taloyhtio',
    tab: 'Taloyhtiö',
    title: 'Putkiremontti ja vesijohtosaneeraus taloyhtiöön',
    text: 'Alkaako käyttövesiputkilla ja viemäreillä olla ikää 40–50 vuotta? Silloin on aiheellista selvittää putkiston kunto. Kun remontin tarve on selvä, toteutamme vesijohto-, lämpöjohto- ja LVI-saneeraukset.',
    points: [
      'As Oy Verkkomerkki: vesijohtosaneeraus, 47 asuntoa (2025)',
      'Joensuun Ellin Kodit, Latolankatu 15 b: LVI-saneeraus, 42 asuntoa (2026)',
      'As Oy Kirkkokatu 22: LJ-saneeraus, 28 asuntoa (2024)',
    ],
    cta: { label: 'Pyydä tarjous putkiremontista', to: '/yhteystiedot?asiakas=taloyhtio&palvelu=putkiurakointi#lomake' },
  },
  {
    id: 'yritys',
    tab: 'Yritys tai julkinen tilaaja',
    title: 'Toimitilat, teollisuus ja julkiset rakennukset',
    text: 'Teemme LVI-urakoita ja muutostöitä tehtaisiin, voimalaitoksiin, liiketiloihin, kouluihin ja päiväkoteihin. Olemme tuotevalmistajariippumaton toimija, ja asiantuntemuksemme on käytössä jo hankesuunnitteluvaiheesta lähtien.',
    points: [
      'Stora Enso, Enocellin tehdas: TANK-projektin LVI-työt ja UKP-metallilaboratorion LVI-urakka',
      'Savon Voima, Joensuun voimalaitoksen lämpöpumppurakennus (2026)',
      'Ammattiopisto Luovi ja asuntola, Joensuu (2024)',
    ],
    cta: { label: 'Pyydä tarjous toimitilahankkeesta', to: '/yhteystiedot?asiakas=yritys#lomake' },
  },
  {
    id: 'koti',
    tab: 'Omakotitalo',
    title: 'Ilmalämpöpumppu tai ilmanvaihdon uusiminen kotiin',
    text: 'Hankkeemme vaihtelevat suurista kiinteistöistä omakotitaloihin. Kotiin mitoitamme ja asennamme ilmalämpöpumput ja uusimme ilmanvaihtokoneita kanavistoineen – samalla ammattitaidolla kuin isoissa kohteissa.',
    points: [
      'Oikein teholtaan mitoitettu ilmalämpöpumppu ja tarpeeseen sopivat ominaisuudet',
      'Ilmanvaihtokoneen vaihto, kanaviston uusiminen, mittaukset ja säädöt',
      'Google-arvio 4,9 / 5 (7 arvostelua)',
    ],
    cta: { label: 'Pyydä tarjous kotiin', to: '/yhteystiedot?asiakas=koti#lomake' },
  },
]

export function SituationSelector() {
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()

  const onKey = (e: KeyboardEvent) => {
    const last = situations.length - 1
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = active === last ? 0 : active + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = active === 0 ? last : active - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-12" data-situations>
      <div role="tablist" aria-label="Valitse asiakasryhmä" aria-orientation="vertical" className="grid grid-cols-2 gap-2 lg:grid-cols-1" onKeyDown={onKey}>
        {situations.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex min-h-14 items-center justify-between gap-3 rounded-[0.35rem_0.35rem_0.35rem_1.2rem] px-4 py-3 text-left font-display font-bold transition-colors lg:px-5 lg:text-lg ${
                selected ? 'bg-indigo text-white' : 'bg-white text-indigo shadow-[inset_0_0_0_1.5px_var(--color-line)] hover:shadow-[inset_0_0_0_2px_var(--color-indigo)]'
              }`}
            >
              {s.tab}
              <ArrowRight aria-hidden="true" className={`hidden size-5 flex-none transition-transform lg:block ${selected ? 'translate-x-0' : '-translate-x-1 opacity-40'}`} />
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)]" data-situation-panels>
        {situations.map((s, i) => {
          const selected = i === active
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${s.id}`}
              aria-labelledby={`${base}-tab-${s.id}`}
              tabIndex={selected ? 0 : -1}
              inert={!selected}
              className={`flex flex-col bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] [grid-area:1/1] sm:p-10 ${selected ? 'visible' : 'invisible'}`}
              style={{ borderRadius: '0.5rem 0.5rem 0.5rem 2.75rem' }}
            >
              <h3 className="display-md">{s.title}</h3>
              <p className="mt-4 max-w-3xl text-steel">{s.text}</p>
              <ul className="mt-6 grid gap-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-5 flex-none text-facade" strokeWidth={2.5} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link to={s.cta.to} className="btn btn-primary" onClick={ctaClick('situation', s.id)}>
                  {s.cta.label} <ArrowRight aria-hidden="true" className="size-5 flex-none" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
