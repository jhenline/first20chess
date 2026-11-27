import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/useAuth'

export function AppHeader() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const onLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="border-b border-slate-800 bg-slate-900/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-semibold text-white">
          Chess Opening Trainer
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {user && <span className="hidden text-slate-400 sm:inline">{user.email}</span>}
          <button
            onClick={onLogout}
            className="rounded-lg border border-slate-700 px-3 py-1.5 font-medium text-slate-200 transition hover:bg-slate-800"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  )
}
