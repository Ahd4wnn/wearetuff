import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const TEXT = [
  ['The', false], ['internet', false], ['is', false], ['drowning', false],
  ['in', false], ['sameness.', true], ['Generated', false], ['layouts,', false],
  ['borrowed', false], ['gradients,', false], ['copy', false], ['that', false],
  ['says', false], ['nothing.', true], ['We', false], ['make', false],
  ['the', false], ['other', false], ['kind', false], ['—', false],
  ['considered,', true], ['durable,', true], ['yours.', true],
]

export default function Manifesto() {
  const ref = useRef(null)

  useEffect(() => {
    const words = ref.current.querySelectorAll('.word')
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 78%',
      end: 'bottom 45%',
      scrub: true,
      onUpdate: (self) => {
        const lit = Math.floor(self.progress * words.length)
        words.forEach((w, i) => w.classList.toggle('is-lit', i <= lit))
      },
    })
    return () => st.kill()
  }, [])

  return (
    <section className="manifesto section">
      <span className="label">Point of view</span>
      <p className="manifesto__text" ref={ref}>
        {TEXT.map(([word, italic], i) => (
          <span key={i}>
            {italic ? <em className="word">{word}</em> : <span className="word">{word}</span>}
            {' '}
          </span>
        ))}
      </p>
    </section>
  )
}
