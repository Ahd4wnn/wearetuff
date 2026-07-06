import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const IMAGES = [
  { src: '/images/monolith.webp', title: 'Structure', num: '01', alt: 'Concrete geometric monolith on white' },
  { src: '/images/silk.webp', title: 'Motion', num: '02', alt: 'Silk fabric suspended mid-air' },
  { src: '/images/sphere.webp', title: 'Precision', num: '03', alt: 'Polished obsidian sphere on marble' },
  { src: '/images/stair.webp', title: 'Systems', num: '04', alt: 'Brutalist spiral staircase from below' },
]

export default function Gallery() {
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const pin = pinRef.current

    const ctx = gsap.context(() => {
      const getDistance = () => track.scrollWidth - window.innerWidth

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.5}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(barRef.current, { scaleX: self.progress })
          },
        },
      })

      tl.to(track, { x: () => -getDistance(), ease: 'none' })

      // counter-parallax inside each frame
      track.querySelectorAll('.gallery__frame img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -9 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: pin,
              start: 'top top',
              end: () => `+=${getDistance() + window.innerHeight * 0.5}`,
              scrub: true,
            },
          },
        )
      })
    }, pin)

    return () => ctx.revert()
  }, [])

  return (
    <section className="gallery" id="work">
      <div className="gallery__pin" ref={pinRef}>
        <div className="gallery__head">
          <h2 className="gallery__title">What we hold ourselves to</h2>
          <span className="label">Drag nothing — just scroll</span>
        </div>
        <div className="gallery__track" ref={trackRef}>
          {IMAGES.slice(0, 2).map((img) => (
            <Card key={img.num} {...img} />
          ))}
          <div className="gallery__card gallery__card--text">
            <p>
              Every build starts as a <em>question of intent</em> — not a
              template with your logo on it.
            </p>
          </div>
          {IMAGES.slice(2).map((img) => (
            <Card key={img.num} {...img} />
          ))}
        </div>
        <div className="gallery__progress">
          <div className="gallery__progress-bar" ref={barRef} />
        </div>
      </div>
    </section>
  )
}

function Card({ src, title, num, alt }) {
  return (
    <figure className="gallery__card">
      <div className="gallery__frame">
        <img src={src} alt={alt} loading="lazy" />
      </div>
      <figcaption className="gallery__caption">
        <h3>{title}</h3>
        <span>{num} / 04</span>
      </figcaption>
    </figure>
  )
}
