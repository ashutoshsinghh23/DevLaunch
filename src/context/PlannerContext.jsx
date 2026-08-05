import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const PlannerContext = createContext()

const defaultTasks = [
  { id: 1, title: 'System Design Revision', priority: 'High', status: 'In Progress', dueDate: '2026-07-30', category: 'Study' },
  { id: 2, title: 'Mock Interview Prep', priority: 'Medium', status: 'Pending', dueDate: '2026-08-01', category: 'Interview' },
]

export const PlannerProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('devlaunch-planner') || 'null') || defaultTasks)

  useEffect(() => {
    localStorage.setItem('devlaunch-planner', JSON.stringify(tasks))
  }, [tasks])

  const resetTasks = () => {
    setTasks(defaultTasks)
  }

  const value = useMemo(() => ({ tasks, setTasks, resetTasks }), [tasks])

  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
}

export const usePlanner = () => useContext(PlannerContext)
