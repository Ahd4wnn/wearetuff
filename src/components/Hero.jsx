import { motion } from 'framer-motion'
import DotField from './DotField.jsx'

const lineAnim = {
  hidden: { y: '110%' },
  show: (i) => ({
    y: '0%',
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.12 },
  }),
}

export default function Hero({ ready }) {
  return (
    <header className="hero section">
      <motion.div
        className="hero__field"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.6, delay: 0.7 }}
      >
        <DotField />
      </motion.div>
      <h1 className="hero__headline">
        <span className="line">
          <motion.span custom={0} variants={lineAnim} initial="hidden" animate={ready ? 'show' : 'hidden'}>
            Software,
          </motion.span>
        </span>
        <span className="line line--indent">
          <motion.span custom={1} variants={lineAnim} initial="hidden" animate={ready ? 'show' : 'hidden'}>
            <em>built the</em>
          </motion.span>
        </span>
        <span className="line">
          <motion.span custom={2} variants={lineAnim} initial="hidden" animate={ready ? 'show' : 'hidden'}>
            hard way.
          </motion.span>
        </span>
      </h1>
      <motion.div
        className="hero__meta"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <p>
          wearetuff is a web &amp; app development practice. No templates, no
          shortcuts, no decoration without reason — just deliberate engineering
          and design that holds up.
        </p>
        <span className="hero__scrollcue">Scroll — est. 2026</span>
      </motion.div>
    </header>
  )
}
