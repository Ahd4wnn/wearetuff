import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Footer() {
  const markRef = useRef(null)

  useEffect(() => {
    const el = markRef.current
    const tween = gsap.fromTo(
      el,
      { yPercent: 34 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <footer className="footer" id="contact">
      <div className="footer__cta">
        <span className="label">New business</span>
        <a
          className="footer__mail"
          href="https://instagram.com/wearetuff.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          @wearetuff.dev
        </a>
      </div>
      <div className="footer__row">
        <span>© 2026 wearetuff</span>
        <span>Made deliberately</span>
      </div>
      <div className="footer__wordmark" ref={markRef} aria-hidden>
        WEARE<em>tuff</em>
      </div>
    </footer>
  )
}
