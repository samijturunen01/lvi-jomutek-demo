/**
 * Brand primitives: the authentic logo (traced SVG, served as a cached <img>), the Joen Peltipaja
 * wordmark, the "linja" pipe-run divider and the facade pilasters (docs/PROJECT_STATUS.md → Brand kit).
 */
import type { ReactNode } from 'react'
import { asset } from '../core/runtime'

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return <img src={asset(light ? 'brand/logo-white.svg' : 'brand/logo.svg')} alt="LVI Jomutek Oy" width={3956} height={556} className={className} />
}

export function PeltipajaLogo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <img
      src={asset(light ? 'brand/joen-peltipaja-white.svg' : 'brand/joen-peltipaja.svg')}
      alt="Joen Peltipaja"
      width={4716}
      height={714}
      className={className}
    />
  )
}

/**
 * The pipe-run line: a horizontal run that turns down with the curve of the logo's J. Used as a
 * section marker in front of eyebrows. Decorative.
 */
export function PipeMark({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 20" className={`h-4 w-10 flex-none ${className}`} fill="none">
      <path d="M2 4 H30 a12 12 0 0 1 12 12 V18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function Eyebrow({ children, light, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${light ? 'text-sky' : 'text-facade'} ${className}`}>
      <PipeMark />
      <span>{children}</span>
    </p>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  light,
  className = '',
  as: Tag = 'h2',
}: {
  id?: string
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  light?: boolean
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={className}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag id={id} className={`display-lg mt-4 ${light ? 'text-white' : ''}`}>
        {title}
      </Tag>
      {children && <div className={`lead mt-5 max-w-2xl ${light ? 'text-sky' : 'text-steel'}`}>{children}</div>}
    </div>
  )
}

/** Three vertical trims like the pilasters of the Avainkuja 1 facade. */
export function Pilasters({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pilasters ${className}`} />
}
