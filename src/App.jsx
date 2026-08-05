import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import DSATracker from './pages/DSATracker'
import GitHubAnalyzer from './pages/GitHubAnalyzer'
import StudyPlanner from './pages/StudyPlanner'
import Pomodoro from './pages/Pomodoro'
import CalendarPage from './pages/CalendarPage'
import NotesPage from './pages/NotesPage'
import GoalsPage from './pages/GoalsPage'
import SettingsPage from './pages/SettingsPage'
import { ThemeProvider } from './context/ThemeContext'
import { DSAProvider } from './context/DSAContext'
import { PlannerProvider } from './context/PlannerContext'
import { NotesProvider } from './context/NotesContext'
import { GoalsProvider } from './context/GoalsContext'
import { GitHubProvider } from './context/GitHubContext'

function App() {
  return (
    <ThemeProvider>
      <DSAProvider>
        <PlannerProvider>
          <NotesProvider>
            <GoalsProvider>
              <GitHubProvider>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dsa" element={<DSATracker />} />
                    <Route path="/github" element={<GitHubAnalyzer />} />
                    <Route path="/planner" element={<StudyPlanner />} />
                    <Route path="/pomodoro" element={<Pomodoro />} />
                    <Route path="/calendar" element={<CalendarPage />} />
                    <Route path="/notes" element={<NotesPage />} />
                    <Route path="/goals" element={<GoalsPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                  </Routes>
                </Layout>
                <Toaster position="top-right" toastOptions={{ style: { background: '#111827', color: '#fff' } }} />
              </GitHubProvider>
            </GoalsProvider>
          </NotesProvider>
        </PlannerProvider>
      </DSAProvider>
    </ThemeProvider>
  )
}

export default App
