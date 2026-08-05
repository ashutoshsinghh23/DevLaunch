import { useState } from 'react'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'
import { useNotes } from '../context/NotesContext'

const NotesPage = () => {
  const { notes, setNotes } = useNotes()
  const [form, setForm] = useState({ title: '', content: '', category: 'Study' })

  const saveNote = (event) => {
    event.preventDefault()
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Please add a title and content for the note')
      return
    }
    setNotes((prev) => [...prev, { id: Date.now(), ...form, title: form.title.trim(), content: form.content.trim(), pinned: false }])
    toast.success('Note saved successfully')
    setForm({ title: '', content: '', category: 'Study' })
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Notes</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Capture your thoughts and ideas</h1>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Create note</h2>
            <form onSubmit={saveNote} className="mt-4 space-y-3">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Title" />
              <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="min-h-32 w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Write something useful..." />
              <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Category" />
              <button className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 font-semibold text-white" type="submit">Save note</button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Recent notes</h2>
            <div className="mt-4 space-y-3">
              {notes.map((note) => (
                <div key={note.id} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-white">{note.title}</p>
                    {note.pinned && <span className="text-sm text-cyan-300">Pinned</span>}
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{note.content}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">{note.category}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

export default NotesPage
