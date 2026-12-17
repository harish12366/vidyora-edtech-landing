import { links, courses } from '../data'

const socials = [
  ['Instagram', 'https://instagram.com'],
  ['LinkedIn', 'https://linkedin.com'],
  ['YouTube', 'https://youtube.com'],
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <a href="#home" className="logo"><img src="/images/logo.svg" alt="" />Vidyora</a>
          <p>Practical, mentor-led courses for students and freshers.</p>
          <div className="socials">
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>
            ))}
          </div>
        </div>
        <nav aria-label="Quick links">
          <h3>Quick links</h3>
          {links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div>
          <h3>Courses</h3>
          {courses.slice(0, 5).map(c => <a key={c.title} href="#courses">{c.title}</a>)}
        </div>
        <div>
          <h3>Contact us</h3>
          <a href="mailto:hello@example.com">✉ hello@example.com</a>
          <a href="tel:+910000000000">☎ +91 00000 00000</a>
          <a href="#contact" className="btn">Book free demo</a>
        </div>
      </div>
      <div className="wrap copy">
        <span>© {new Date().getFullYear()} Vidyora. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}