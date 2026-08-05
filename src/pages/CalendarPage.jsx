import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'

const CalendarPage = () => {
  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Calendar</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Track events, interviews, and contests</h1>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card className="p-6">
            <Calendar className="!border-0 !bg-transparent !text-white" />
          </Card>
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white">Upcoming highlights</h2>
            <div className="mt-4 space-y-3">
              {['Placement interview • Jul 31', 'Contest day • Aug 2', 'System design revision • Aug 5'].map((event, index) => (
                <div key={index} className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-sm text-slate-300">{event}</div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

export default CalendarPage
