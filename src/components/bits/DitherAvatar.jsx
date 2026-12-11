import { useEffect, useRef } from 'react'

/*
 * Animated, dithered portrait (in the spirit of React Bits' <Dither />).
 * The image is quantised with a 4×4 Bayer matrix into a small palette and drawn
 * as chunky pixels. On load it "develops" from coarse to fine pixels; while idle
 * it throws an occasional horizontal glitch slice and a slow scanline. Hovering
 * dissolves the dither and shows the original picture.
 * Loops pause off-screen and are skipped entirely under reduced motion.
 */

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => v / 16 - 0.5)
const LEVELS = 6 // colour levels per channel

function ditherFrame(src, w, h, cell, out) {
  const s = src.data
  const o = out.data
  const step = 255 / (LEVELS - 1)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const t = BAYER[(y % 4) * 4 + (x % 4)] * step * cell
      o[i] = Math.round((s[i] + t) / step) * step
      o[i + 1] = Math.round((s[i + 1] + t) / step) * step
      o[i + 2] = Math.round((s[i + 2] + t) / step) * step
      o[i + 3] = 255
    }
  }
}

export default function DitherAvatar({ src, alt, size = 176, pixel = 3 }) {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const hover = useRef(0) // 0 = dithered, 1 = original

  useEffect(() => {
    const cvs = canvas.current
    const ctx = cvs.getContext('2d', { willReadFrequently: true })
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    cvs.width = size * dpr
    cvs.height = size * dpr
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const img = new Image()
    img.src = src
    const small = document.createElement('canvas')
    const sctx = small.getContext('2d', { willReadFrequently: true })

    let raf = 0
    let visible = true
    let start = 0
    let glitchUntil = 0
    let glitchY = 0
    let nextGlitch = 1800
    let hoverTarget = 0

    const draw = (now) => {
      if (!start) start = now
      const t = now - start
      hover.current += (hoverTarget - hover.current) * 0.12

      // develop: very coarse pixels → target pixel size over ~1.4s
      const develop = reduce ? 1 : Math.min(1, t / 1400)
      const px = Math.max(pixel, Math.round(pixel + (1 - develop) ** 2 * 22))
      const gw = Math.ceil(size / px)

      small.width = gw
      small.height = gw
      sctx.drawImage(img, 0, 0, gw, gw)
      const data = sctx.getImageData(0, 0, gw, gw)
      const out = sctx.createImageData(gw, gw)
      ditherFrame(data, gw, gw, 1, out)
      sctx.putImageData(out, 0, 0)

      ctx.imageSmoothingEnabled = false
      ctx.globalAlpha = 1
      ctx.drawImage(small, 0, 0, cvs.width, cvs.height)

      // hover: fade the real picture over the dither
      if (hover.current > 0.01) {
        ctx.imageSmoothingEnabled = true
        ctx.globalAlpha = hover.current
        ctx.drawImage(img, 0, 0, cvs.width, cvs.height)
        ctx.globalAlpha = 1
      }

      if (!reduce) {
        // occasional horizontal glitch slice with an RGB offset
        if (t > nextGlitch) {
          glitchUntil = t + 160
          glitchY = Math.random() * cvs.height * 0.85
          nextGlitch = t + 2200 + Math.random() * 2600
        }
        if (t < glitchUntil && hover.current < 0.5) {
          const sh = cvs.height * (0.04 + Math.random() * 0.06)
          const dx = (Math.random() - 0.5) * 18 * dpr
          ctx.drawImage(cvs, 0, glitchY, cvs.width, sh, dx, glitchY, cvs.width, sh)
          ctx.fillStyle = 'rgba(255,40,80,0.18)'
          ctx.fillRect(0, glitchY, cvs.width, sh * 0.35)
          ctx.fillStyle = 'rgba(40,200,255,0.14)'
          ctx.fillRect(0, glitchY + sh * 0.6, cvs.width, sh * 0.3)
        }
        // slow travelling scanline
        const sy = ((t / 22) % (cvs.height + 40)) - 20
        ctx.fillStyle = 'rgba(255,255,255,0.06)'
        ctx.fillRect(0, sy, cvs.width, 2 * dpr)
      }

      if (visible && !reduce) raf = requestAnimationFrame(draw)
    }

    const onLoad = () => {
      if (reduce) draw(performance.now())
      else raf = requestAnimationFrame(draw)
    }
    img.addEventListener('load', onLoad)

    const io = new IntersectionObserver(([e]) => {
      const was = visible
      visible = e.isIntersecting
      if (visible && !was && !reduce && img.complete) raf = requestAnimationFrame(draw)
    })
    io.observe(cvs)

    const el = wrap.current
    const enter = () => {
      hoverTarget = 1
      if (reduce) {
        hover.current = 1
        draw(performance.now())
      }
    }
    const leave = () => {
      hoverTarget = 0
      if (reduce) {
        hover.current = 0
        draw(performance.now())
      }
    }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      img.removeEventListener('load', onLoad)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
    }
  }, [src, size, pixel])

  return (
    <div ref={wrap} className="relative shrink-0" style={{ width: size + 14, height: size + 14 }}>
      {/* offset frame, like a print slightly out of register */}
      <div className="absolute inset-0 translate-x-[6px] translate-y-[6px] rounded-[3px] border border-line-strong" />
      <div className="absolute inset-0 rounded-[3px] border border-line-strong bg-ink p-[6px]">
        <canvas
          ref={canvas}
          role="img"
          aria-label={alt}
          className="block rounded-[2px]"
          style={{ width: size, height: size, imageRendering: 'pixelated' }}
        />
      </div>
    </div>
  )
}
