import { useEffect, useRef, memo } from 'react'

const TWO_PI = Math.PI * 2

// Monochrome interactive dot grid. Ink-on-paper only: no glow layer,
// no color gradient — displacement and a slow idle wave carry the effect.
const DotField = memo(function DotField({
  dotRadius = 1.4,
  dotSpacing = 15,
  cursorRadius = 320,
  bulgeStrength = 46,
  waveAmplitude = 2.4,
  ink = '12, 12, 11',
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let dots = []
    let w = 0
    let h = 0
    let offsetX = 0
    let offsetY = 0
    let raf = null
    let resizeTimer = null
    let frame = 0
    let engagement = 0
    const mouse = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, speed: 0 }

    function build() {
      const rect = canvas.parentElement.getBoundingClientRect()
      w = rect.width
      h = rect.height
      offsetX = rect.left + window.scrollX
      offsetY = rect.top + window.scrollY

      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const step = dotRadius + dotSpacing
      const cols = Math.floor(w / step)
      const rows = Math.floor(h / step)
      const padX = (w % step) / 2
      const padY = (h % step) / 2
      dots = []
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const ax = padX + col * step + step / 2
          const ay = padY + row * step + step / 2
          dots.push({ ax, ay, sx: ax, sy: ay })
        }
      }
    }

    function onResize() {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(build, 100)
    }

    function onPointerMove(e) {
      mouse.x = e.pageX - offsetX
      mouse.y = e.pageY - offsetY
    }

    const speedInterval = setInterval(() => {
      const dx = mouse.prevX - mouse.x
      const dy = mouse.prevY - mouse.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      mouse.speed += (dist - mouse.speed) * 0.5
      if (mouse.speed < 0.001) mouse.speed = 0
      mouse.prevX = mouse.x
      mouse.prevY = mouse.y
    }, 20)

    function tick() {
      frame++
      const t = frame * 0.014
      const crSq = cursorRadius * cursorRadius

      engagement += (Math.min(mouse.speed / 5, 1) - engagement) * 0.06
      if (engagement < 0.001) engagement = 0

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = `rgba(${ink}, 0.30)`
      ctx.beginPath()

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        const dx = mouse.x - d.ax
        const dy = mouse.y - d.ay
        const distSq = dx * dx + dy * dy

        if (distSq < crSq && engagement > 0.01) {
          const dist = Math.sqrt(distSq)
          const falloff = 1 - dist / cursorRadius
          const push = falloff * falloff * bulgeStrength * engagement
          const angle = Math.atan2(dy, dx)
          d.sx += (d.ax - Math.cos(angle) * push - d.sx) * 0.15
          d.sy += (d.ay - Math.sin(angle) * push - d.sy) * 0.15
        } else {
          d.sx += (d.ax - d.sx) * 0.1
          d.sy += (d.ay - d.sy) * 0.1
        }

        let drawX = d.sx
        let drawY = d.sy
        if (waveAmplitude > 0 && !reducedMotion) {
          drawY += Math.sin(d.ax * 0.012 + t) * waveAmplitude
          drawX += Math.cos(d.ay * 0.012 + t * 0.7) * waveAmplitude * 0.5
        }

        ctx.moveTo(drawX + dotRadius / 2, drawY)
        ctx.arc(drawX, drawY, dotRadius / 2, 0, TWO_PI)
      }

      ctx.fill()
      raf = requestAnimationFrame(tick)
    }

    build()
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    if (reducedMotion) {
      // single static paint, no animation loop
      frame = 0
      tick()
      cancelAnimationFrame(raf)
    } else {
      raf = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(speedInterval)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [dotRadius, dotSpacing, cursorRadius, bulgeStrength, waveAmplitude, ink])

  return <canvas ref={canvasRef} className="dot-field" aria-hidden />
})

export default DotField
