import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const DSAContext = createContext()

const defaultQuestions = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', platform: 'LeetCode', topic: 'Arrays', date: '2026-07-28', status: 'Solved', notes: 'Used hashmap' },
  { id: 2, title: 'Merge Intervals', difficulty: 'Medium', platform: 'GFG', topic: 'Intervals', date: '2026-07-29', status: 'In Progress', notes: 'Need optimize' },
]

export const DSAProvider = ({ children }) => {
  const [questions, setQuestions] = useState(() => JSON.parse(localStorage.getItem('devlaunch-dsa') || 'null') || defaultQuestions)

  useEffect(() => {
    localStorage.setItem('devlaunch-dsa', JSON.stringify(questions))
  }, [questions])

  const resetQuestions = () => {
    setQuestions(defaultQuestions)
  }

  const value = useMemo(() => ({ questions, setQuestions, resetQuestions }), [questions])

  return <DSAContext.Provider value={value}>{children}</DSAContext.Provider>
}

export const useDSA = () => useContext(DSAContext)
