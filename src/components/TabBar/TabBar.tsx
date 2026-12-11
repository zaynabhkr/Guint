import { NavLink } from 'react-router'
import styles from './TabBar.module.css'

// Simple inline icons (no icon library needed). Each is 24x24, stroke-based.
const icons = {
  map: <path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2V6zM9 4v14M15 6v14" />,
  timeline: <path d="M4 7h16M4 12h16M4 17h10M8 3v4M16 3v4" />,
  saved: <path d="M7 3h10v18l-5-4-5 4V3z" />,
  about: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5" />,
}

const tabs = [
  { to: '/', label: 'Map', icon: icons.map },
  { to: '/timeline', label: 'Timeline', icon: icons.timeline },
  { to: '/saved', label: 'Saved', icon: icons.saved },
  { to: '/about', label: 'About', icon: icons.about },
]

export function TabBar() {
  return (
    <nav className={styles.bar} aria-label="Main">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          className={({ isActive }) => `${styles.tab} ${isActive ? styles.active : ''}`}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
            strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {tab.icon}
          </svg>
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
