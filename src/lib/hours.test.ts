import { describe, expect, it } from 'vitest'
import { hours, hoursSummary } from '../data/company'
import { openState as rawOpenState } from './hours'

// The status keeps 'klo' and the hour together with a no-break space; compare with plain spaces.
const openState = (d: Date) => {
  const s = rawOpenState(d)
  return { ...s, text: s.text.split(String.fromCharCode(0xa0)).join(' ') }
}

// Helsinki is UTC+2 in winter (EET) and UTC+3 in summer (EEST).
const winter = (iso: string) => new Date(`${iso}+02:00`)
const summer = (iso: string) => new Date(`${iso}+03:00`)

describe('open status (Europe/Helsinki, ma–to 7–16, pe 7–15)', () => {
  it('is open on a weekday during office hours', () => {
    // Tuesday 8.12.2026 10:00
    expect(openState(winter('2026-12-08T10:00:00'))).toEqual({ open: true, text: 'Toimisto auki nyt – suljemme klo 16' })
  })

  it('is closed before opening and names today', () => {
    expect(openState(winter('2026-12-08T06:59:00'))).toEqual({ open: false, text: 'Toimisto suljettu – avaamme tänään klo 7' })
  })

  it('opens exactly at opening time', () => {
    expect(openState(winter('2026-12-08T07:00:00')).open).toBe(true)
  })

  it('closes exactly at closing time and names tomorrow', () => {
    expect(openState(winter('2026-12-08T15:59:00')).open).toBe(true)
    expect(openState(winter('2026-12-08T16:00:00'))).toEqual({ open: false, text: 'Toimisto suljettu – avaamme huomenna klo 7' })
  })

  it('closes earlier on Friday', () => {
    expect(openState(winter('2026-12-11T14:59:00'))).toEqual({ open: true, text: 'Toimisto auki nyt – suljemme klo 15' })
    expect(openState(winter('2026-12-11T15:00:00')).text).toBe('Toimisto suljettu – avaamme maanantaina klo 7')
  })

  it('is closed at the weekend and names Monday', () => {
    expect(openState(winter('2026-12-12T11:00:00')).text).toBe('Toimisto suljettu – avaamme maanantaina klo 7')
    // Sunday evening → tomorrow
    expect(openState(winter('2026-12-13T20:00:00')).text).toBe('Toimisto suljettu – avaamme huomenna klo 7')
  })

  it('follows Finnish summer time whatever the visitor time zone', () => {
    // Wednesday 1.7.2026 07:00 Helsinki = 04:00 UTC
    expect(openState(summer('2026-07-01T07:00:00')).open).toBe(true)
    expect(openState(new Date('2026-07-01T03:59:00Z')).open).toBe(false)
    expect(openState(new Date('2026-07-01T12:59:00Z')).open).toBe(true) // 15:59 Helsinki
    expect(openState(new Date('2026-07-01T13:00:00Z')).open).toBe(false) // 16:00 Helsinki
  })

  it('the visible hours come from the same schedule', () => {
    expect(hours.map((h) => h.time.replace(/\u2060/g, ''))).toEqual(['7–16', '7–16', '7–16', '7–16', '7–15', 'Suljettu', 'Suljettu'])
    expect(hoursSummary.replace(/\u2060/g, '')).toBe('Ma–to 7–16, pe 7–15')
  })
})
