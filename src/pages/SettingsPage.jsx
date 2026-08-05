import { useState } from 'react'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'
import { useTheme } from '../context/ThemeContext'
import { useDSA } from '../context/DSAContext'
import { usePlanner } from '../context/PlannerContext'
import { useNotes } from '../context/NotesContext'
import { useGoals } from '../context/GoalsContext'

const SettingsPage = () => {
  const { theme, setTheme, resetTheme } = useTheme()
  const { resetQuestions } = useDSA()
  const { resetTasks } = usePlanner()
  const { resetNotes } = useNotes()
  const { resetGoals } = useGoals()
  const [accent, setAccent] = useState('cyan')

  const handleReset = () => {
    resetTheme()
    resetQuestions()
    resetTasks()
    resetNotes()
    resetGoals()
    toast.success('All app data has been reset')
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Settings</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Make the workspace yours</h1>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Appearance</h2>
            <div className="mt-4 space-y-3">
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-left text-sm text-white">Toggle {theme === 'dark' ? 'light' : 'dark'} mode</button>
              <select value={accent} onChange={(e) => setAccent(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white">
                <option value="cyan">Cyan</option><option value="violet">Violet</option><option value="emerald">Emerald</option>
              </select>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Profile</h2>
            <div className="mt-4 space-y-3">
              <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Display name" />
              <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Email" />
              <button onClick={handleReset} className="rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 px-4 py-2 font-semibold text-white">Reset Data</button>
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

export default SettingsPage
