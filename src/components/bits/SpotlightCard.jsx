import { useRef } from 'react'

/*
 * Card with a soft light that follows the pointer
 * (in the spirit of React Bits' <SpotlightCard />).
 * The light is a CSS variable update, so nothing re-renders on move.
 */
export default function SpotlightCard({ children, className = '', color = 'rgba(255,255,255,0.07)', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Tag
      ref={ref}
      onPointerMove={move}
      className={`group/spot relative overflow-hidden ${className}`}
      {...rest}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), ${color}, transparent 70%)`,
        }}
      />
      <div className="relative">{children}</div>
    </Tag>
  )
}
