import { useState } from 'react'
import Section from './Section'
import { faqs } from '../data'
export default function FAQ() {
  const [active, setActive] = useState(null)
  return (
    <Section id="faq" title="Common questions" className="tint">
      <div className="faq">
        {faqs.map(([q, a], i) => (
          <div className="faq-item" key={q}>
            <button aria-expanded={active === i} onClick={() => setActive(active === i ? null : i)}>
              {q}<span>{active === i ? '−' : '+'}</span>
            </button>
            {active === i && <p>{a}</p>}
          </div>
        ))}
      </div>
    </Section>
  )
}
