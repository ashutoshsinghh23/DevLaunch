import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const NotesContext = createContext()

const defaultNotes = [
  { id: 1, title: 'Interview Tips', content: 'Practice system design and behavioral rounds.', category: 'Work', pinned: true },
  { id: 2, title: 'Quick Learnings', content: 'Focus on async patterns and React performance.', category: 'Study', pinned: false },
]

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem('devlaunch-notes') || 'null') || defaultNotes)

  useEffect(() => {
    localStorage.setItem('devlaunch-notes', JSON.stringify(notes))
  }, [notes])

  const resetNotes = () => {
    setNotes(defaultNotes)
  }

  const value = useMemo(() => ({ notes, setNotes, resetNotes }), [notes])

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
}

export const useNotes = () => useContext(NotesContext)
