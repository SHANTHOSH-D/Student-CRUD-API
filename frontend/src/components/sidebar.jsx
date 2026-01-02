import { NavLink } from 'react-router-dom'
import './sidebar.css'

export default function Sidebar() {
  const link = (to, label, opts = {}) => (
    <li>
      <NavLink to={to} end={opts.end} className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}>
        {label}
      </NavLink>
    </li>
  )

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">My App</h2>
      <nav>
        <ul>
          {link('/', 'Dashboard', { end: true })}
          {link('/courses', 'Courses')}
          {link('/students', 'Students')}
          {link('/enroll', 'Enroll')}
          {link('/profile', 'Profile')}
          {link('/reports', 'Reports')}
          {link('/about', 'About')}
        </ul>
      </nav>
    </aside>
  )
}