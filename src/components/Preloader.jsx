import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const WORDS = ['discipline', 'restraint', 'craft', 'tuff']

export default function Preloader({ onDone }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index >= WORDS.length - 1) {
      const t = setTimeout(onDone, 620)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setIndex((i) => i + 1), 430)
    return () => clearTimeout(t)
  }, [index, onDone])

  return (
    <motion.div
      className="preloader"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader__word">
        <motion.span
          key={index}
          style={{ display: 'block' }}
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {WORDS[index]}
        </motion.span>
      </div>
      <div className="preloader__count">
        {String(Math.round(((index + 1) / WORDS.length) * 100)).padStart(3, '0')}
      </div>
    </motion.div>
  )
}
