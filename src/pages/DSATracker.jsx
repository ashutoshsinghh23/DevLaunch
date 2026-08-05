import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiPlus, FiSearch } from 'react-icons/fi'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'
import { useDSA } from '../context/DSAContext'

const DSAForm = ({ onAdd }) => {
  const [form, setForm] = useState({ title: '', difficulty: 'Easy', platform: 'LeetCode', topic: '', date: '', status: 'Solved', notes: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) {
      toast.error('Please add a question title first')
      return
    }
    onAdd({ ...form, id: Date.now(), title: form.title.trim() })
    toast.success('Question added to your tracker')
    setForm({ title: '', difficulty: 'Easy', platform: 'LeetCode', topic: '', date: '', status: 'Solved', notes: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none" placeholder="Question title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <div className="grid gap-3 md:grid-cols-2">
        <select className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
          <option>Easy</option><option>Medium</option><option>Hard</option>
        </select>
        <select className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm" value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })}>
          <option>LeetCode</option><option>NeetCode</option><option>GFG</option><option>Codeforces</option>
        </select>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none" placeholder="Topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
        <input type="date" className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <select className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option>Solved</option><option>In Progress</option><option>Pending</option>
        </select>
        <input className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      </div>
      <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white" type="submit"><FiPlus /> Add question</button>
    </form>
  )
}

const DSATracker = () => {
  const { questions, setQuestions } = useDSA()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const matchesQuery = `${question.title} ${question.topic}`.toLowerCase().includes(query.toLowerCase())
      const matchesFilter = filter === 'All' || question.status === filter
      return matchesQuery && matchesFilter
    })
  }, [questions, query, filter])

  const completion = Math.round((questions.filter((q) => q.status === 'Solved').length / Math.max(questions.length, 1)) * 100)

  const addQuestion = (question) => setQuestions((prev) => [...prev, question])

  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">DSA Tracker</p>
              <h1 className="mt-2 text-3xl font-semibold text-white">Track every problem you solve</h1>
              <p className="mt-2 text-sm text-slate-400">Store your progress locally with notes, topics, and status updates.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm">
              <p className="text-slate-400">Completion</p>
              <p className="text-2xl font-semibold text-cyan-300">{completion}%</p>
            </div>
          </div>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Add solved questions</h2>
            <p className="mt-1 text-sm text-slate-400">Capture the problem, platform, topic, and notes in one place.</p>
            <div className="mt-4"><DSAForm onAdd={addQuestion} /></div>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-slate-400">
                <FiSearch />
                <input value={query} onChange={(e) => setQuery(e.target.value)} className="bg-transparent outline-none" placeholder="Search topics or titles" />
              </div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
                <option>All</option><option>Solved</option><option>In Progress</option><option>Pending</option>
              </select>
            </div>
            <div className="space-y-3">
              {filteredQuestions.map((question) => (
                <motion.div whileHover={{ y: -3 }} key={question.id} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{question.title}</p>
                      <p className="text-sm text-slate-400">{question.topic} • {question.platform}</p>
                    </div>
                    <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">{question.status}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-400">
                    <span>{question.difficulty}</span>
                    <span>{question.date}</span>
                  </div>
                  {question.notes && <p className="mt-3 text-sm text-slate-300">{question.notes}</p>}
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

export default DSATracker
