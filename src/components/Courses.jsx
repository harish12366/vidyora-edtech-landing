import Section from './Section'
import CourseCard from './CourseCard'
import { courses } from '../data'
export default function Courses() {
  return (
    <Section id="courses" title="Popular courses" className="tint">
      <div className="grid">{courses.map(c => <CourseCard key={c.title} {...c} />)}</div>
    </Section>
  )
}
