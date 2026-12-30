import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { currentYear, navLinks } from '../data/portfolio.js'

export function SectionHeading({ number, eyebrow, title, description, headingId }) {
  return (
    <div className="section-heading">
      <div className="section-heading__meta">
        <span className="section-heading__number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading__content">
        <h2 id={headingId}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

export function Header({ theme, onToggleTheme, homePath = '' }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header section-wrap">
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={19} /> : <Menu size={19} />}
      </button>
      <nav
        className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navLinks.map(([label, href]) => (
          <a key={href} href={`${homePath}${href}`} onClick={closeMenu}>{label}</a>
        ))}
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
      </nav>
    </header>
  )
}

export function ExpertiseCard({ item }) {
  const Icon = item.icon
  return (
    <article className="expertise-item">
      <div className="expertise-item__top">
        <span className="expertise-item__number">{item.number}</span>
        <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h3>{item.title}<ArrowDownRight size={17} aria-hidden="true" /></h3>
      <p>{item.text}</p>
      <ul className="expertise-item__tags" aria-label={`${item.title} areas`}>
        {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
    </article>
  )
}

export function SkillGroup({ group, index }) {
  const Icon = group.icon
  return (
    <article className="skill-group">
      <div className="skill-group__heading">
        <span className="skill-group__number">0{index + 1}</span>
        <span className="skill-group__icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></span>
        <h3>{group.title}</h3>
      </div>
      <ul className="skill-list">
        {group.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  )
}

export function Footer({ homePath = '' }) {
  return (
    <footer className="site-footer section-wrap">
      <p>Software, search and practical problem-solving.</p>
      <a className="back-to-top" href={`${homePath}#home`}>Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
      <span className="footer-note">© {currentYear} Abhinav Kumar</span>
    </footer>
  )
}
