/**
 * Referenssit – featured projects with photos, then the full reference list migrated from the old
 * site with filters by building type and kind of work. The list is in the prerendered HTML; the
 * filters only hide rows (no content is invented).
 */
import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { SectionHeading } from '../components/brand'
import { CtaBand, FactList, PageHero } from '../components/blocks'
import { people } from '../data/company'
import { categoryLabels, featured, references, workLabels, workOf, type RefCategory, type RefWork } from '../data/references'

type CatFilter = RefCategory | 'all'
type WorkFilter = RefWork | 'all'

const chip = (active: boolean) =>
  `inline-flex min-h-11 items-center gap-2 rounded-[0.3rem_0.3rem_0.3rem_1rem] px-4 py-2 font-display font-semibold transition-colors ${
    active ? 'bg-indigo text-white' : 'bg-white text-indigo shadow-[inset_0_0_0_1.5px_var(--color-line)] hover:shadow-[inset_0_0_0_2px_var(--color-indigo)]'
  }`

export function ReferencesPage() {
  const [cat, setCat] = useState<CatFilter>('all')
  const [work, setWork] = useState<WorkFilter>('all')
  const shown = useMemo(() => references.filter((r) => (cat === 'all' || r.category === cat) && (work === 'all' || workOf(r) === work)), [cat, work])
  const count = (c: CatFilter) => references.filter((r) => c === 'all' || r.category === c).length
  const homes = 177

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Referenssit' }]}
        eyebrow="Referenssit"
        title="Jokaisella hankkeella on uniikit piirteensä"
        lead={
          <p>
            Tehtaita, liikekeskuksia, kouluja, päiväkoteja ja asuinkerrostaloja – Joensuusta Kuopioon, Savonlinnaan ja pääkaupunkiseudulle. Alla koko referenssilistamme
            vuodesta 2000 alkaen.
          </p>
        }
      >
        <Link to="/yhteystiedot#lomake" className="btn btn-primary" onClick={ctaClick('references_hero', 'pyyda_tarjous')}>
          Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
      </PageHero>

      <section aria-label="Referenssit lukuina" className="border-b border-line">
        <div className="wrap py-10">
          <FactList
            items={[
              { value: references.length, label: 'kohdetta referenssilistalla' },
              { value: count('toimitilat'), label: 'toimitila- ja teollisuuskohdetta' },
              { value: count('julkiset'), label: 'julkista kohdetta' },
              { value: homes, label: 'uudisasunnon LVI-työt Tulliportinkadulla' },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="featured-title" className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="featured-title" eyebrow="Kuvina" title="Valikoituja kohteita" />
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((f, i) => (
              <li key={f.id} data-reveal style={{ ['--delay' as string]: `${(i % 3) * 90}ms` }}>
                <figure>
                  <div className="frame-j relative aspect-[4/3]">
                    <ResponsiveImage
                      name={f.image}
                      alt={f.alt}
                      fill
                      imgClassName={`h-full w-full object-cover ${f.id === 'rauhalinna' ? 'object-[50%_65%]' : ''}`}
                      sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, calc(100vw - 2.5rem)"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <span className="eyebrow text-facade">
                      {categoryLabels[f.category]} · {f.year}
                    </span>
                    <span className="mt-1 block font-display text-xl font-bold text-indigo">{f.name}</span>
                    <span className="block text-steel">
                      {f.place} · {f.scope}
                    </span>
                    <span className="mt-2 block text-sm text-steel">{f.note}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="list-title" className="lamella-light py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="list-title" eyebrow="Koko lista" title="Kaikki referenssit">
            <p>Rajaa listaa kohdetyypin tai työn mukaan.</p>
          </SectionHeading>

          <div className="mt-10 grid gap-5">
            <div role="group" aria-label="Kohdetyyppi" className="flex flex-wrap gap-2">
              {(['all', 'toimitilat', 'julkiset', 'asunnot'] as const).map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>
                  {c === 'all' ? 'Kaikki kohteet' : categoryLabels[c]}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Työn laji" className="flex flex-wrap gap-2">
              {(['all', 'lvi', 'putki', 'iv'] as const).map((w) => (
                <button key={w} type="button" aria-pressed={work === w} onClick={() => setWork(w)} className={chip(work === w)}>
                  {w === 'all' ? 'Kaikki työt' : workLabels[w]}
                </button>
              ))}
            </div>
            <p className="text-steel" aria-live="polite" data-ref-count>
              Näytetään {shown.length} / {references.length} kohdetta
            </p>
          </div>

          <ul className="mt-8 grid border-t border-line md:grid-cols-2 md:gap-x-12" data-ref-list>
            {shown.map((r) => (
              <li key={r.name + r.scope + r.year} className="grid grid-cols-[1fr_auto] gap-4 border-b border-line py-4">
                <div>
                  <p className="font-display font-bold text-indigo">{r.name}</p>
                  <p className="text-sm text-steel">
                    {r.scope} · <span className="text-steel/90">{categoryLabels[r.category]}</span>
                  </p>
                </div>
                <p className="font-display text-sm font-semibold whitespace-nowrap text-facade">{r.year}</p>
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="mt-6 text-steel">Valinnoilla ei löytynyt kohteita.</p>}
        </div>
      </section>

      <CtaBand
        location="references_cta"
        title="Seuraava referenssi voisi olla sinun hankkeesi"
        text={<p>Lähetä tarjouspyyntö tai urakkalaskenta-aineisto. Kysy rohkeasti myös aiemmista kohteistamme.</p>}
        person={people.jouko}
        personNote="Toimitusjohtaja"
      />
    </>
  )
}
