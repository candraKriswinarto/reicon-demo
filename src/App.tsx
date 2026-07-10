import { useState } from 'react'
import {
  Home, ChartBar, User, Bell, Settings, Search, Sun, Moon,
  Wallet, Activity2, Mailbox, Envelope,
} from 'reicon-react'
import './App.css'

const NAV = [
  { label: 'Dashboard', Icon: Home },
  { label: 'Analytics', Icon: ChartBar },
  { label: 'Users', Icon: User },
  { label: 'Messages', Icon: Envelope },
  { label: 'Settings', Icon: Settings },
] as const

const STATS = [
  { label: 'Total Users', value: '12,430', Icon: User },
  { label: 'Revenue', value: '$48,290', Icon: Wallet },
  { label: 'Active Sessions', value: '1,842', Icon: Activity2 },
  { label: 'Messages', value: '3,671', Icon: Mailbox },
] as const

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const isDark = theme === 'dark'

  const weight = isDark ? 'Filled' : 'Outline'
  const color = isDark ? '#e0e0e0' : '#444'

  return (
    <div className="layout" data-theme={theme}>
      <aside className="sidebar">
        <h2 className="logo">Dashboard</h2>
        <nav>
          {NAV.map(({ label, Icon }) => (
            <a key={label} href="#" className="nav-item">
              <Icon size={20} weight={weight} color={color} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <div className="main-area">
        <header className="header">
          <div className="search-box">
            <Search size={18} weight={weight} color={color} />
            <input type="text" placeholder="Search..." />
          </div>
          <button className="theme-btn" onClick={() => setTheme(isDark ? 'light' : 'dark')}>
            {isDark ? <Sun size={20} weight={weight} color={color} /> : <Moon size={20} weight={weight} color={color} />}
          </button>
        </header>

        <main className="content">
          <h1>Overview</h1>
          <div className="stats">
            {STATS.map(({ label, value, Icon }) => (
              <div key={label} className="stat-card">
                <Icon size={28} weight={weight} color={color} />
                <div className="stat-info">
                  <span className="stat-value">{value}</span>
                  <span className="stat-label">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
