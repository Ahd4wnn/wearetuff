const LINKS = [
  { text: 'Work', href: '#work' },
  { text: 'Services', href: '#services' },
  { text: 'Contact', href: '#contact' },
]

export default function Nav() {
  return (
    <nav className="nav">
      <a href="#" className="nav__logo">
        weare<em>tuff</em>
      </a>
      <div className="nav__links">
        {LINKS.map((l) => (
          <a key={l.text} className="nav__link" href={l.href} data-text={l.text.toLowerCase()}>
            <span className="nav__link-inner">{l.text}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
