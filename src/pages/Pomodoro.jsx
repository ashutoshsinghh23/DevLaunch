import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'

const Pomodoro = () => {
  const [mode, setMode] = useState('focus')
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    if (!isRunning) return
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000)
    return () => clearInterval(timer)
  }, [isRunning])

  useEffect(() => {
    if (timeLeft > 0) return
    setIsRunning(false)
    setSessions((prev) => prev + 1)
    const nextMode = mode === 'focus' ? 'break' : 'focus'
    setMode(nextMode)
    setTimeLeft(nextMode === 'focus' ? 25 * 60 : 5 * 60)
    toast.success(nextMode === 'focus' ? 'Focus session complete. Start another sprint!' : 'Break time is over. Back to work!')
  }, [timeLeft, mode])

  const progress = useMemo(() => (timeLeft / (mode === 'focus' ? 25 * 60 : 5 * 60)) * 100, [timeLeft, mode])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0')
    const secs = (seconds % 60).toString().padStart(2, '0')
    return `${mins}:${secs}`
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Pomodoro Timer</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Stay in flow and recover smart</h1>
        </Card>

        <Card className="p-6">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
            <div className="flex flex-col items-center">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 30, ease: 'linear' }} className="relative flex h-64 w-64 items-center justify-center rounded-full border border-cyan-400/20 bg-slate-900/70">
                <div className="absolute inset-4 rounded-full border border-dashed border-cyan-400/30" />
                <div className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(#22d3ee ${progress}%, rgba(255,255,255,0.08) 0)` }} />
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-slate-950 text-center">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{mode === 'focus' ? 'Focus' : 'Break'}</p>
                    <p className="mt-2 text-5xl font-semibold text-white">{formatTime(timeLeft)}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="w-full max-w-sm space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <button onClick={() => { setMode('focus'); setTimeLeft(25 * 60); setIsRunning(false) }} className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white">25 / 5</button>
                <button onClick={() => { setMode('focus'); setTimeLeft(50 * 60); setIsRunning(false) }} className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white">50 / 10</button>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setIsRunning((prev) => !prev)} className="flex-1 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-3 font-semibold text-white">{isRunning ? 'Pause' : 'Start'}</button>
                <button onClick={() => { setIsRunning(false); setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60) }} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-300">Reset</button>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm text-slate-400">Sessions completed</p>
                <p className="mt-2 text-2xl font-semibold text-white">{sessions}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </PageTransition>
  )
}

export default Pomodoro
