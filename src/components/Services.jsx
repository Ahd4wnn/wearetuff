import { motion } from 'framer-motion'

const SERVICES = [
  {
    name: <>Web <em>development</em></>,
    desc: 'Marketing sites, platforms and products in React — engineered for speed you can feel and code your next team can read.',
  },
  {
    name: <>App <em>development</em></>,
    desc: 'iOS, Android and cross-platform apps that respect the platform they live on instead of fighting it.',
  },
  {
    name: <>Design <em>systems</em></>,
    desc: 'Typography, tokens and components that keep a product coherent long after launch day.',
  },
  {
    name: <>Commerce &amp; <em>platforms</em></>,
    desc: 'Headless storefronts and custom backends that scale without turning into a rewrite.',
  },
]

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="services__head">
        <span className="label">Services</span>
        <span className="label">04 disciplines</span>
      </div>
      {SERVICES.map((s, i) => (
        <motion.div
          className="service-row"
          key={i}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
        >
          <span className="service-row__index">/{String(i + 1).padStart(2, '0')}</span>
          <h3 className="service-row__name">{s.name}</h3>
          <p className="service-row__desc">{s.desc}</p>
          <span className="service-row__arrow" aria-hidden>→</span>
        </motion.div>
      ))}
    </section>
  )
}
