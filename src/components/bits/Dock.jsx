import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/*
 * Bottom navigation dock with macOS-style magnification
 * (in the spirit of React Bits' <Dock />). Items scale with transform only,
 * so the bar never reflows. Page links always show their label (icon-only
 * navigation is hard to discover, and hover tooltips don't exist on touch);
 * the icon-only external link keeps a tooltip and is hidden on small screens.
 */

function DockItem({ item, active, mouseX }) {
  const ref = useRef(null)
  const dist = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r || x === Infinity) return 999
    return x - (r.left + r.width / 2)
  })
  const scaleRaw = useTransform(dist, [-120, 0, 120], [1, 1.12, 1])
  const scale = useSpring(scaleRaw, { stiffness: 380, damping: 26, mass: 0.3 })
  const Icon = item.icon
  const labelled = !item.external

  return (
    <motion.a
      ref={ref}
      href={item.to}
      onClick={(e) => {
        if (item.external) return
        e.preventDefault()
        item.onGo(item.to)
      }}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noreferrer' : undefined}
      aria-label={labelled ? undefined : item.label}
      aria-current={active ? 'page' : undefined}
      style={{ scale }}
      className={`group relative flex h-11 origin-bottom items-center gap-2 rounded-xl px-3 text-[13px] font-semibold transition-colors duration-150 ${
        active ? 'bg-white/10 text-white' : 'text-neutral-300 hover:bg-white/5 hover:text-white'
      } ${item.external ? 'hidden sm:flex' : ''}`}
    >
      <Icon size={17} strokeWidth={1.8} aria-hidden />
      {labelled && <span className="font-sans">{item.label}</span>}
      {!labelled && (
        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border border-line bg-ink px-2 py-1 font-mono text-xs whitespace-nowrap text-neutral-200 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
          {item.label}
        </span>
      )}
    </motion.a>
  )
}

export default function Dock({ items, extra = [], path, onGo }) {
  const mouseX = useMotionValue(Infinity)
  return (
    <nav
      aria-label="Site"
      className="fixed inset-x-0 z-40 flex justify-center px-4"
      style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
    >
      <div
        onPointerMove={(e) => mouseX.set(e.clientX)}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="flex items-end gap-1 rounded-2xl border border-line bg-[#101010]/95 p-1.5 shadow-lg shadow-black/60"
      >
        {items.map((it) => (
          <DockItem key={it.to} item={{ ...it, onGo }} active={path === it.to} mouseX={mouseX} />
        ))}
        {extra.length > 0 && <span aria-hidden className="mx-1 hidden h-6 w-px self-center bg-line-strong sm:block" />}
        {extra.map((it) => (
          <DockItem key={it.to} item={{ ...it, external: true }} active={false} mouseX={mouseX} />
        ))}
      </div>
    </nav>
  )
}
