import Section from './Section'
import { benefits } from '../data'
export default function WhyUs() {
  return (
    <Section id="why" title="Why choose us" className="dark">
      <div className="grid two">
        {benefits.map(([t, d]) => <div className="benefit" key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </Section>
  )
}
