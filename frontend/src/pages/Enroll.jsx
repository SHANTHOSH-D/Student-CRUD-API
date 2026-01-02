import { useState } from 'react'
import { addStudent } from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Enroll() {
  const [form, setForm] = useState({ name: '', age: '', course: '' })
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    addStudent({ name: form.name, age: Number(form.age), course: form.course })
      .then(() => navigate('/students'))
      .catch((err) => alert('Error: ' + err.message))
      .finally(() => setSubmitting(false))
  }

  return (
    <div>
      <h1>Enroll Student</h1>
      <form onSubmit={onSubmit} style={{ maxWidth: 600 }} className="form">
        <div className="form-row">
          <label>Name</label>
          <input name="name" value={form.name} onChange={onChange} required className="input" />
        </div>
        <div className="form-row">
          <label>Age</label>
          <input name="age" value={form.age} onChange={onChange} type="number" className="input" />
        </div>
        <div className="form-row">
          <label>Course</label>
          <input name="course" value={form.course} onChange={onChange} className="input" />
        </div>
        <div style={{ marginTop: 12 }}>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Enroll'}
          </button>
        </div>
      </form>
    </div>
  )
}