const points = ['Live mentor classes', 'Real projects', 'Tamil and English support']

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap split">
        <div>
          <h1>Learn a skill. Build the proof. Get hired.</h1>
          <p>Live, mentor-led courses for students and freshers, with real projects from the first month.</p>
          <div className="actions">
            <a href="#courses" className="btn">Explore courses</a>
            <a href="#contact" className="btn ghost">Book free demo</a>
          </div>
          <ul className="points">{points.map(p => <li key={p}>{p}</li>)}</ul>
        </div>
        <img src="/images/hero.svg" alt="A learning path climbing from lessons to projects to a job" />
      </div>
    </section>
  )
}
