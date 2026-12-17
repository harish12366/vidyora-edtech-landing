import { useState } from 'react'
import Section from './Section'

const empty = { name: '', email: '', phone: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email, like name@example.com.'
  if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = 'Enter a 10-digit mobile number.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const change = e => { setValues({ ...values, [e.target.name]: e.target.value }); setDone(false) }
  const submit = e => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) { setDone(true); setValues(empty) }
  }

  return (
    <Section id="contact" title="Contact us">
      <form className="form" onSubmit={submit} noValidate>
        {Object.keys(empty).map(key => {
          const Tag = key === 'message' ? 'textarea' : 'input'
          return (
            <label key={key}>{key[0].toUpperCase() + key.slice(1)}
              <Tag name={key} value={values[key]} onChange={change} aria-invalid={!!errors[key]} />
              {errors[key] && <small role="alert">{errors[key]}</small>}
            </label>
          )
        })}
        <button className="btn">Send message</button>
        {done && <p role="status">Form checked successfully. This is a demo, so nothing was sent.</p>}
      </form>
    </Section>
  )
}
