import { ArrowUpRight } from 'lucide-react'
import { tech } from '../data.js'
import { navigate } from '../router.js'

/* Inline tech chip, like a key cap sitting in a sentence. */
export function Pill({ name, className = '' }) {
  const c = tech[name] || '#9ca3af'
  return (
    <span
      className={`mx-0.5 inline-flex translate-y-[-1px] items-center gap-1.5 rounded-md border border-line-strong bg-card px-1.5 py-0.5 align-middle font-mono text-[12px] font-semibold text-neutral-100 shadow-[0_2px_0_0_rgba(255,255,255,0.06)] ${className}`}
    >
      <span className="size-2 rounded-[2px]" style={{ background: c }} />
      {name}
    </span>
  )
}

export function Tag({ children }) {
  return (
    <span className="rounded-md border border-line bg-ink px-2 py-0.5 font-mono text-xs text-neutral-400">
      {children}
    </span>
  )
}

export function ExtLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group/l inline-flex items-center gap-1 rounded-md border border-line-strong bg-ink min-h-8 px-3 py-1.5 font-mono text-xs font-semibold text-neutral-200 transition duration-150 hover:-translate-y-px hover:border-lime/60 hover:text-lime active:translate-y-0 ${className}`}
    >
      {children}
      <ArrowUpRight size={12} className="transition-transform duration-150 group-hover/l:translate-x-px group-hover/l:-translate-y-px" />
    </a>
  )
}

/* Internal link button that uses the History router. */
export function GoButton({ to, children }) {
  return (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault()
        navigate(to)
      }}
      className="inline-flex items-center gap-2 rounded-md border border-line-strong px-4 py-2 font-mono text-xs font-semibold text-neutral-300 transition duration-150 hover:-translate-y-px hover:border-neutral-400 hover:text-white active:translate-y-0"
    >
      {children}
    </a>
  )
}

export function SectionTitle({ children, aside }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="font-mono text-xl font-bold text-balance text-neutral-100">{children}</h2>
      {aside}
    </div>
  )
}

/* Inner-page header: big serif title, centered, as on the reference's /project page. */
export function PageHeader({ title, children }) {
  return (
    <header className="mx-auto max-w-xl pt-28 pb-16 text-center sm:pt-36">
      <h1 className="font-serif text-6xl leading-none text-balance text-neutral-50 sm:text-7xl">{title}</h1>
      {children && <p className="mt-5 text-lg leading-relaxed text-pretty text-neutral-400">{children}</p>}
    </header>
  )
}
