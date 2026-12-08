/**
 * LVI Jomutek Oy – customer-specific browser tests: verified contact details, the first screen
 * (H1, CTA, phone and the hero photos), the "Kenelle teemme?" selector (keyboard, no hover change,
 * constant height), the quote form (first on the contact page, preselection, demo delivery), the
 * reference filters, the live office status, the Google review with its source, whole words in
 * display text and the absence of links to the old website.
 */
import { expect, test, type Page } from '@playwright/test'
import { pages, ready, trackErrors, url } from '../starter/helpers'

const PHONE = 'tel:+358207411140'

/** Every [data-hero-photos] block that is displayed lies fully inside the first screen, above the call bar. */
async function heroPhotosInFirstScreen(page: Page) {
  return page.evaluate(() => {
    const bar = [...document.querySelectorAll<HTMLElement>('div.fixed.bottom-0')].find((b) => getComputedStyle(b).display !== 'none')
    const limit = bar ? bar.getBoundingClientRect().top : window.innerHeight
    const blocks = [...document.querySelectorAll<HTMLElement>('[data-hero-photos]')].filter((el) => getComputedStyle(el).display !== 'none')
    return blocks.length > 0 && blocks.every((el) => {
      const r = el.getBoundingClientRect()
      return r.top >= 0 && r.bottom <= limit + 1 && r.height > 40
    })
  })
}

test('home: H1, value proposition, quote CTA and phone are in the first screen', async ({ page }) => {
  await page.goto(url('/'))
  const h1 = page.locator('h1')
  await expect(h1).toContainText('Putket ja ilmanvaihto')
  await expect(h1).toBeInViewport()
  await expect(page.locator('#main').getByRole('link', { name: /Pyydä tarjous/ }).first()).toBeInViewport()
  await expect(page.locator(`#main a[href="${PHONE}"]:visible`).first()).toBeInViewport()
})

test('home: the hero photos are fully visible without scrolling at the reference sizes', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own viewports')
  for (const [width, height] of [
    [1366, 768],
    [1280, 720],
    [1920, 1080],
    [1024, 768],
    [390, 844],
    [360, 740],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto(url('/'))
    await ready(page)
    expect(await heroPhotosInFirstScreen(page), `hero photos at ${width}×${height}`).toBe(true)
    await expect(page.locator('h1'), `H1 at ${width}×${height}`).toBeInViewport({ ratio: 1 })
  }
})

test('contact details are the verified ones on every page', async ({ page }) => {
  for (const route of pages.filter((r) => r.id !== 'privacy')) {
    await page.goto(url(route.path))
    await expect(page.locator(`a[href="${PHONE}"]`).first(), route.path).toBeAttached()
    await expect(page.locator('footer')).toContainText('2708898-9')
    await expect(page.locator('footer')).toContainText('Avainkuja 1')
  }
})

test('no link, image or file points to the old website', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('[href],[src],[srcset]')]
        .map((el) => `${el.getAttribute('href') ?? ''} ${el.getAttribute('src') ?? ''} ${el.getAttribute('srcset') ?? ''}`)
        .filter((v) => /https?:\/\/(www\.)?lvijomutek\.com|wixstatic|parastorage/i.test(v)),
    )
    expect(bad, route.path).toEqual([])
  }
})

test('situation selector: same height for every option, keyboard and click, no hover change', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-situations] [role="tab"]')
  const count = await tabs.count()
  expect(count).toBe(4)
  const below = page.locator('#palvelut-title')
  await tabs.first().scrollIntoViewIfNeeded()
  const start = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  for (let i = 0; i < count; i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    const now = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
    expect(Math.abs(now - start), `content below moved for option ${i}`).toBeLessThan(1)
  }
  // Keyboard: arrows move the selection and the focus, wrapping around.
  await tabs.nth(count - 1).focus()
  await page.keyboard.press('ArrowRight')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await expect(tabs.first()).toBeFocused()
  await page.keyboard.press('End')
  await expect(tabs.nth(count - 1)).toHaveAttribute('aria-selected', 'true')
  // Hover does not change the content (not a service list).
  await tabs.nth(1).hover()
  await page.waitForTimeout(250)
  await expect(tabs.nth(count - 1)).toHaveAttribute('aria-selected', 'true')
  const visiblePanels = await page.locator('[data-situation-panels] [role="tabpanel"]').evaluateAll((els) => els.filter((e) => getComputedStyle(e).visibility === 'visible').length)
  expect(visiblePanels).toBe(1)
})

test('contact: the quote form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  const order = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('#main > section, #main > div')]
    return sections.slice(0, 2).map((s) => (s.querySelector('h1') ? 'heading' : s.querySelector('form[data-form]') ? 'form' : 'other'))
  })
  expect(order).toEqual(['heading', 'form'])
})

test('contact: links preselect the service and the customer type, and the demo sends nothing', async ({ page, baseURL }) => {
  const errors = trackErrors(page)
  const external: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== new URL(baseURL!).origin) external.push(r.url())
  })
  await page.goto(url('/yhteystiedot?palvelu=ilmanvaihto&asiakas=taloyhtio#lomake'))
  await ready(page)
  const form = page.locator('form[data-form]')
  await expect(form.locator('select')).toHaveValue('ilmanvaihto')
  await expect(form.locator('input[value="taloyhtio"]')).toBeChecked()
  await form.locator('textarea').fill('Kerrostalon ilmanvaihdon saneeraus, 30 asuntoa.')
  await form.getByLabel('Nimi').fill('Testi Henkilö')
  await form.getByLabel('Sähköposti').fill('testi@example.com')
  await form.getByRole('button', { name: /Lähetä tarjouspyyntö/ }).click()
  await expect(page.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(external).toEqual([])
  expect(errors).toEqual([])
})

test('references: filters narrow the list and the count follows', async ({ page }) => {
  await page.goto(url('/referenssit'))
  await ready(page)
  const rows = page.locator('[data-ref-list] > li')
  const all = await rows.count()
  expect(all).toBeGreaterThan(90)
  await page.getByRole('button', { name: 'Julkiset kohteet' }).click()
  const pub = await rows.count()
  expect(pub).toBeGreaterThan(0)
  expect(pub).toBeLessThan(all)
  await expect(page.locator('[data-ref-count]')).toContainText(`${pub} / ${all}`)
  await page.getByRole('button', { name: 'Ilmanvaihto' }).click()
  expect(await rows.count()).toBeLessThanOrEqual(pub)
  await page.getByRole('button', { name: 'Kaikki kohteet' }).click()
  await page.getByRole('button', { name: 'Kaikki työt' }).click()
  expect(await rows.count()).toBe(all)
})

test('live office status is computed in the browser', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('[data-open-status]').first()).toHaveText(/Toimisto (auki nyt – suljemme|suljettu – avaamme) /)
})

test('Google review is quoted with its source, rating and link', async ({ page }) => {
  await page.goto(url('/'))
  const review = page.locator('figure', { hasText: 'Google-arvostelu' })
  await expect(review).toContainText('Erkki H.')
  await expect(review).toContainText('4,9')
  await expect(review).toContainText('poimittu sellaisenaan')
  await expect(review.locator('a[href^="https://search.google.com/local/reviews"]')).toBeAttached()
})

test('display text never splits a word across lines', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own viewports')
  for (const width of [320, 360, 390, 768, 1024, 1366]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of pages) {
      await page.goto(url(route.path))
      const broken = await page.evaluate(() => {
        const out: string[] = []
        for (const el of document.querySelectorAll<HTMLElement>('h1, h2, h3, .btn, nav a, dd, figcaption span')) {
          if (!el.offsetParent) continue
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
          let node: Node | null
          while ((node = walker.nextNode())) {
            const text = node.textContent ?? ''
            const re = /[\p{L}\d]+/gu
            let m: RegExpExecArray | null
            while ((m = re.exec(text))) {
              const range = document.createRange()
              range.setStart(node, m.index)
              range.setEnd(node, m.index + m[0].length)
              const tops = new Set([...range.getClientRects()].map((r) => Math.round(r.top)))
              if (tops.size > 1) out.push(m[0])
            }
          }
        }
        return out
      })
      expect(broken, `${route.path} at ${width}px`).toEqual([])
    }
  }
})
