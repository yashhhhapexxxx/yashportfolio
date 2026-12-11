import { useEffect, useState } from 'react'

/*
 * Scramble-then-resolve text (in the spirit of React Bits' <DecryptedText />).
 * Letters resolve left to right; unresolved letters cycle through hex glyphs,
 * which suits a page about on-chain work. Runs once on mount, or again on hover
 * when `replayOnHover` is set.
 */
const GLYPHS = '0123456789abcdef'

export default function DecryptedText({
  text,
  speed = 38,
  delay = 0,
  className = '',
  replayOnHover = false,
  as: Tag = 'span',
}) {
  const [out, setOut] = useState(text)
  const [run, setRun] = useState(0)

  useEffect(() => {
    // Reduced motion: `out` already starts as the plain text, so there is nothing to run.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let id = 0
    const start = setTimeout(() => {
      id = setInterval(() => {
        frame++
        const resolved = Math.floor(frame / 2)
        setOut(
          text
            .split('')
            .map((ch, i) =>
              ch === ' ' || i < resolved ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)].toUpperCase(),
            )
            .join(''),
        )
        if (resolved >= text.length) clearInterval(id)
      }, speed)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(id)
    }
  }, [text, speed, delay, run])

  return (
    <Tag
      className={className}
      aria-label={text}
      onPointerEnter={replayOnHover ? () => setRun((r) => r + 1) : undefined}
    >
      <span aria-hidden>{out}</span>
    </Tag>
  )
}
