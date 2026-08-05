import { motion } from 'framer-motion'
import { FiArrowRight, FiCheckCircle, FiClock, FiCode, FiTarget } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { LineChart, Line, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'
import { stats } from '../constants'
import { useGoals } from '../context/GoalsContext'
import { usePlanner } from '../context/PlannerContext'
import { useDSA } from '../context/DSAContext'

const studyData = [
  { name: 'Mon', hours: 3.4 },
  { name: 'Tue', hours: 2.8 },
  { name: 'Wed', hours: 4.1 },
  { name: 'Thu', hours: 3.7 },
  { name: 'Fri', hours: 4.5 },
  { name: 'Sat', hours: 5.2 },
  { name: 'Sun', hours: 2.9 },
]

const languageData = [
  { name: 'JavaScript', value: 42 },
  { name: 'TypeScript', value: 28 },
  { name: 'Python', value: 20 },
  { name: 'Go', value: 10 },
]

const Dashboard = () => {
  const navigate = useNavigate()
  const { goals } = useGoals()
  const { tasks } = usePlanner()
  const { questions } = useDSA()

  return (
    <PageTransition>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[32px] border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-4 shadow-glow sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-300 sm:text-sm">Developer Productivity Hub</p>
              <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Welcome back, Ashutosh.</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-400">You are on track for placement prep with a strong focus streak and excellent DSA momentum.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-300">
              <p className="font-medium text-white">Today’s progress</p>
              <p className="mt-1 text-2xl font-semibold text-cyan-300">78%</p>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <Card key={item.label}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">{item.change}</span>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">Weekly study hours</h2>
                <p className="text-sm text-slate-400">Focus trend over the week</p>
              </div>
              <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300">+18%</span>
            </div>
            <div className="h-56 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={studyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Line type="monotone" dataKey="hours" stroke="#22d3ee" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">GitHub contribution summary</h2>
                <p className="text-sm text-slate-400">Last 30 days</p>
              </div>
              <div className="rounded-full bg-fuchsia-500/20 px-3 py-1 text-sm text-fuchsia-300">8.4k</div>
            </div>
            <div className="mt-4 h-56 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={languageData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={3}>
                    <Cell fill="#22d3ee" />
                    <Cell fill="#8b5cf6" />
                    <Cell fill="#34d399" />
                    <Cell fill="#f59e0b" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">Upcoming goals</h2>
                <p className="text-sm text-slate-400">Stay focused on the next milestones</p>
              </div>
              <button onClick={() => navigate('/goals')} className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm text-slate-300">View all <FiArrowRight /></button>
            </div>
            <div className="space-y-3">
              {goals.slice(0, 3).map((goal) => (
                <div key={goal.id} className="rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-white">{goal.title}</p>
                    <span className="text-sm text-cyan-300">{goal.progress}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" style={{ width: `${goal.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">Quick actions</h2>
                <p className="text-sm text-slate-400">Jump into the work that matters</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Solve 3 DSA problems', icon: <FiCode />, path: '/dsa' },
                { label: 'Review weekly planner', icon: <FiTarget />, path: '/planner' },
                { label: 'Start focus sprint', icon: <FiClock />, path: '/pomodoro' },
              ].map((action, idx) => (
                <button key={idx} onClick={() => { navigate(action.path); toast.success(`${action.label} opened`) }} className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 px-3 py-3 text-left">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-cyan-500/20 p-2 text-cyan-300">{action.icon}</div>
                    <span className="text-sm text-slate-300">{action.label}</span>
                  </div>
                  <FiArrowRight className="text-slate-500" />
                </button>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">Recent activity</h2>
                <p className="text-sm text-slate-400">Your most recent momentum</p>
              </div>
            </div>
            <div className="space-y-3">
              {[{text:'Solved Two Sum', meta:'LeetCode • 12 min ago'},{text:'Completed system design revision',meta:'Planner • 45 min ago'},{text:'Saved a new interview note',meta:'Notes • 1 hr ago'}].map((item,index)=> (
                <div key={index} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-3">
                  <FiCheckCircle className="mt-1 text-cyan-300" />
                  <div>
                    <p className="text-sm font-medium text-white">{item.text}</p>
                    <p className="text-xs text-slate-400">{item.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">DSA progress overview</h2>
                <p className="text-sm text-slate-400">Progress and completion</p>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">{questions.length} problems</span>
            </div>
            <div className="h-48 sm:h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[{name:'Solved', count:questions.filter(q=>q.status==='Solved').length},{name:'In Progress', count:questions.filter(q=>q.status==='In Progress').length},{name:'Pending', count:questions.filter(q=>q.status==='Pending').length}]}> 
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[8,8,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

export default Dashboard
