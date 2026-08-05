import { useState } from 'react'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'
import { usePlanner } from '../context/PlannerContext'

const StudyPlanner = () => {
  const { tasks, setTasks } = usePlanner()
  const [form, setForm] = useState({ title: '', priority: 'High', status: 'Pending', dueDate: '', category: 'Study' })

  const addTask = (event) => {
    event.preventDefault()
    if (!form.title.trim()) {
      toast.error('Please enter a task title')
      return
    }
    setTasks((prev) => [...prev, { id: Date.now(), ...form, title: form.title.trim() }])
    toast.success('Task saved to your planner')
    setForm({ title: '', priority: 'High', status: 'Pending', dueDate: '', category: 'Study' })
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Study Planner</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Plan your week with precision</h1>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Add task</h2>
            <form onSubmit={addTask} className="mt-4 space-y-3">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Task title" />
              <div className="grid gap-3 md:grid-cols-2">
                <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm">
                  <option>High</option><option>Medium</option><option>Low</option>
                </select>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm">
                  <option>Pending</option><option>In Progress</option><option>Done</option>
                </select>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm" />
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm" placeholder="Category" />
              </div>
              <button className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 font-semibold text-white" type="submit">Save task</button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Upcoming tasks</h2>
            <div className="mt-4 space-y-3">
              {tasks.map((task) => (
                <div key={task.id} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-white">{task.title}</p>
                    <span className="text-sm text-cyan-300">{task.priority}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-400">
                    <span>{task.category}</span>
                    <span>{task.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

export default StudyPlanner
