import { useState } from 'react'
import { links } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="nav">
      <div className="topbar">New batches open. Book your free demo class.</div>
      <div className="wrap nav-row">
        <a href="#home" className="logo" onClick={close}>
          <img src="/images/logo.svg" alt="" />Vidyora
        </a>
        <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'} Menu
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={close}>{label}</a>)}
          <a href="#contact" className="btn" onClick={close}>Book free demo</a>
        </nav>
      </div>
    </header>
  )
}