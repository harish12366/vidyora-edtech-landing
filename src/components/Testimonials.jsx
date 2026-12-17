import Section from './Section'
import { testimonials } from '../data'
export default function Testimonials() {
  return (
    <Section title="What students say">
      <div className="grid">
        {testimonials.map(([name, course, quote]) => (
          <figure className="quote" key={name}>
            <blockquote>“{quote}”</blockquote>
            <figcaption><strong>{name}</strong><br />{course}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
