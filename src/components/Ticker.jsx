import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const ITEMS = [
  ['Web development', 'react'],
  ['App development', 'native'],
  ['Design systems', 'tokens'],
  ['Interfaces', 'motion'],
  ['Commerce', 'headless'],
  ['Performance', 'sub-second'],
]

function Sequence() {
  return (
    <>
      {ITEMS.map(([name, tag]) => (
        <span className="ticker__item" key={name}>
          <span>{name}</span>
          <em>{tag}</em>
          <span aria-hidden>·</span>
        </span>
      ))}
    </>
  )
}

export default function Ticker() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const half = track.scrollWidth / 2
    const tween = gsap.to(track, {
      x: -half,
      duration: 38,
      ease: 'none',
      repeat: -1,
    })
    return () => tween.kill()
  }, [])

  return (
    <div className="ticker" aria-hidden>
      <div className="ticker__track" ref={trackRef}>
        <Sequence />
        <Sequence />
      </div>
    </div>
  )
}
