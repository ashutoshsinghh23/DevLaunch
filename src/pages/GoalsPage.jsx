import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'
import { useGoals } from '../context/GoalsContext'

const GoalsPage = () => {
  const { goals, setGoals } = useGoals()
  const [form, setForm] = useState({ title: '', targetDate: '', progress: 0, milestones: '' })

  const addGoal = (event) => {
    event.preventDefault()
    if (!form.title.trim()) {
      toast.error('Please set a goal title')
      return
    }
    setGoals((prev) => [...prev, { id: Date.now(), title: form.title.trim(), targetDate: form.targetDate, progress: Number(form.progress), milestones: form.milestones.split(',').map((item) => item.trim()).filter(Boolean) }])
    toast.success('Goal added successfully')
    setForm({ title: '', targetDate: '', progress: 0, milestones: '' })
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Goal Tracker</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Turn your ambitions into measurable progress</h1>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Create goal</h2>
            <form onSubmit={addGoal} className="mt-4 space-y-3">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Goal name" />
              <input type="date" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" />
              <input type="number" min="0" max="100" value={form.progress} onChange={(e) => setForm({ ...form, progress: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Progress %" />
              <input value={form.milestones} onChange={(e) => setForm({ ...form, milestones: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Milestones (comma separated)" />
              <button className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 font-semibold text-white" type="submit">Add goal</button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Your goals</h2>
            <div className="mt-4 space-y-4">
              {goals.map((goal) => (
                <motion.div key={goal.id} whileHover={{ scale: 1.01 }} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-white">{goal.title}</p>
                    <span className="text-sm text-cyan-300">{goal.progress}%</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" style={{ width: `${goal.progress}%` }} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {goal.milestones.map((milestone) => (
                      <span key={milestone} className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">{milestone}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

export default GoalsPage
