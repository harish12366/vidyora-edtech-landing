export default function CourseCard({ title, img, icon, color, weeks, level, price, text }) {
  return (
    <article className="card">
      <div className="thumb" style={{ background: `linear-gradient(135deg, ${color}, #14213d)` }}>
        <span aria-hidden="true">{icon}</span>
        <img src={`/images/${img}.jpg`} alt="" onError={e => (e.currentTarget.style.display = 'none')} />
        <b>{level}</b>
      </div>
      <div className="card-body">
        <h3>{title}</h3>
        <p>{text}</p>
        <p className="meta">⏱ {weeks} weeks · Live classes</p>
        <div className="card-foot"><strong>{price}</strong><a href="#contact">Enquire now</a></div>
      </div>
    </article>
  )
}