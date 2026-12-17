export default function Section({ id, title, className = '', children }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="wrap"><h2>{title}</h2>{children}</div>
    </section>
  )
}
