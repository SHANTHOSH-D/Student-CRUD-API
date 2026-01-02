import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <header style={{ padding: 12, borderBottom: '1px solid #eee' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between' }}>
        <div>My App</div>
        <div>
          <Link to="/">Home</Link>
        </div>
      </div>
    </header>
  )
}