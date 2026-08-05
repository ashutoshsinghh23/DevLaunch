import { useState } from 'react'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import PageTransition from '../components/PageTransition'
import { useGitHub } from '../context/GitHubContext'

const GitHubAnalyzer = () => {
  const [username, setUsername] = useState('')
  const { profile, loading, error, fetchProfile } = useGitHub()

  return (
    <PageTransition>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">GitHub Analyzer</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Inspect your GitHub footprint</h1>
          <div className="mt-4 flex flex-col gap-3 md:flex-row">
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="flex-1 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none" placeholder="Enter GitHub username" />
            <button onClick={() => {
              if (!username.trim()) {
                toast.error('Please enter a GitHub username')
                return
              }
              fetchProfile(username.trim())
              toast.success('Fetching profile...')
            }} className="rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 font-semibold text-white">Analyze</button>
          </div>
          {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
        </Card>

        {loading && <Card className="p-6 text-slate-300">Fetching profile…</Card>}

        {profile && (
          <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <img src={profile.avatar_url} alt="avatar" className="h-20 w-20 rounded-full border border-white/10" />
                <div>
                  <h2 className="text-xl font-semibold text-white">{profile.login}</h2>
                  <p className="text-sm text-slate-400">{profile.bio || 'Developer building products'}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900/60 p-3">
                  <p className="text-sm text-slate-400">Followers</p>
                  <p className="text-xl font-semibold text-white">{profile.followers}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/60 p-3">
                  <p className="text-sm text-slate-400">Following</p>
                  <p className="text-xl font-semibold text-white">{profile.following}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/60 p-3">
                  <p className="text-sm text-slate-400">Repositories</p>
                  <p className="text-xl font-semibold text-white">{profile.public_repos}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/60 p-3">
                  <p className="text-sm text-slate-400">Created</p>
                  <p className="text-xl font-semibold text-white">{new Date(profile.created_at).getFullYear()}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">Top repositories</h2>
              <div className="mt-4 space-y-3">
                {[{name:'devlaunch', description:'A premium productivity dashboard', stars:120, forks:24},{name:'placement-kit', description:'Curated resources for interviews', stars:80, forks:15}].map((repo)=> (
                  <div key={repo.name} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">{repo.name}</p>
                        <p className="text-sm text-slate-400">{repo.description}</p>
                      </div>
                      <span className="text-sm text-cyan-300">★ {repo.stars}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </PageTransition>
  )
}

export default GitHubAnalyzer
