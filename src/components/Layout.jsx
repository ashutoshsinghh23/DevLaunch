import { motion } from 'framer-motion'
import { FiBell, FiMenu, FiMoon, FiSearch, FiSun, FiX } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { navItems } from '../constants'
import { useTheme } from '../context/ThemeContext'

const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${isActive ? 'bg-white/10 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <div className="flex min-h-screen">
        <motion.aside
          initial={false}
          animate={{ width: collapsed ? 88 : 260 }}
          className="hidden md:flex flex-col border-r border-white/10 bg-slate-950/70 backdrop-blur-xl p-4"
        >
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 text-lg font-semibold">D</div>
              {!collapsed && <div><p className="text-sm font-semibold">DevLaunch</p><p className="text-xs text-slate-400">Productivity Hub</p></div>}
            </div>
            <button onClick={() => setCollapsed(!collapsed)} className="rounded-xl border border-white/10 p-2 text-slate-400 hover:text-white">{collapsed ? '›' : '‹'}</button>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={navClass} onClick={() => setMobileOpen(false)}>
                <span className="text-lg">{item.icon}</span>
                {!collapsed && <span>{item.name}</span>}
              </NavLink>
            ))}
          </nav>
        </motion.aside>

        {mobileOpen && <div className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm md:hidden" onClick={() => setMobileOpen(false)} />}

        <motion.div
          initial={false}
          animate={{ x: mobileOpen ? 0 : '-100%' }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="fixed left-0 top-0 z-50 flex h-full w-72 flex-col border-r border-white/10 bg-slate-950/90 p-4 md:hidden"
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 text-lg font-semibold">D</div>
              <div>
                <p className="text-sm font-semibold">DevLaunch</p>
                <p className="text-xs text-slate-400">Productivity Hub</p>
              </div>
            </div>
            <button onClick={() => setMobileOpen(false)} className="rounded-xl border border-white/10 p-2 text-slate-400 hover:text-white"><FiX /></button>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={navClass} onClick={() => setMobileOpen(false)}>
                <span className="text-lg">{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </motion.div>

        <div className="flex-1">
          <header className="border-b border-white/10 bg-slate-950/60 px-4 py-4 backdrop-blur-xl md:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <button className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300 md:hidden" onClick={() => setMobileOpen(true)}>
                  <FiMenu />
                </button>
                <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-slate-400 sm:min-w-[260px]">
                  <FiSearch />
                  <input className="w-full bg-transparent outline-none" placeholder="Search everything" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                  {theme === 'dark' ? <FiSun /> : <FiMoon />}
                </button>
                <button className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300"><FiBell /></button>
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-400" />
                  <div className="hidden sm:block">
                    <p className="text-sm font-semibold">Ashutosh</p>
                    <p className="text-xs text-slate-400">Senior Engineer</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="p-4 md:p-8">{children}</main>
        </div>
      </div>
    </div>
  )
}

export default Layout
