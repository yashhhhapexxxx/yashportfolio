import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

/* Number that counts up once when scrolled into view (React Bits' <CountUp />). */
export default function CountUp({ to, duration = 1.2, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  // Reduced motion starts at the final value, so the effect below never runs a count.
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [n, setN] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to, duration, reduce])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {n}
    </span>
  )
}
