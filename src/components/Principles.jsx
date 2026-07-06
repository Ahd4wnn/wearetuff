import { motion } from 'framer-motion'

const PRINCIPLES = [
  {
    num: 'i.',
    title: 'No decoration without reason',
    body: 'Every element earns its place. If removing it changes nothing, it was never needed.',
  },
  {
    num: 'ii.',
    title: 'Performance is design',
    body: 'A beautiful page that loads slowly is a broken page. We budget milliseconds like money.',
  },
  {
    num: 'iii.',
    title: 'Built to be handed over',
    body: 'You own the code, and it reads like someone cared. Because someone did.',
  },
]

export default function Principles() {
  return (
    <section className="principles">
      {PRINCIPLES.map((p, i) => (
        <motion.div
          className="principle"
          key={p.num}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: i * 0.15 }}
        >
          <div className="principle__num">{p.num}</div>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </motion.div>
      ))}
    </section>
  )
}
