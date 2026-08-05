import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const GoalsContext = createContext()

const defaultGoals = [
  { id: 1, title: 'Finish 50 DSA questions', targetDate: '2026-08-15', progress: 68, milestones: ['Array basics', 'Trees', 'Graphs'] },
  { id: 2, title: 'Build 3 portfolio projects', targetDate: '2026-09-01', progress: 45, milestones: ['Landing page', 'Dashboard app', 'API project'] },
]

export const GoalsProvider = ({ children }) => {
  const [goals, setGoals] = useState(() => JSON.parse(localStorage.getItem('devlaunch-goals') || 'null') || defaultGoals)

  useEffect(() => {
    localStorage.setItem('devlaunch-goals', JSON.stringify(goals))
  }, [goals])

  const resetGoals = () => {
    setGoals(defaultGoals)
  }

  const value = useMemo(() => ({ goals, setGoals, resetGoals }), [goals])

  return <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>
}

export const useGoals = () => useContext(GoalsContext)
