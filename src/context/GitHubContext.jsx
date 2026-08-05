import { createContext, useContext, useMemo, useState } from 'react'
import axios from 'axios'

const GitHubContext = createContext()

export const GitHubProvider = ({ children }) => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchProfile = async (username) => {
    if (!username) return
    setLoading(true)
    setError('')
    try {
      const { data } = await axios.get(`https://api.github.com/users/${username}`)
      setProfile(data)
    } catch (err) {
      setError('Unable to fetch GitHub profile right now.')
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }

  const value = useMemo(() => ({ profile, loading, error, fetchProfile }), [profile, loading, error])

  return <GitHubContext.Provider value={value}>{children}</GitHubContext.Provider>
}

export const useGitHub = () => useContext(GitHubContext)
