import { useEffect } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Trainer } from './pages/Trainer'
import { Stats } from './pages/Stats'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { AppHeader } from './components/AppHeader'
import { useAuth } from './store/useAuth'

function RequireAuth() {
  const { user, status } = useAuth()

  if (status === 'loading') {
    return <div className="px-4 py-24 text-center text-slate-400">Loading…</div>
  }
  if (!user) return <Navigate to="/login" replace />

  return (
    <>
      <AppHeader />
      <Outlet />
    </>
  )
}

export default function App() {
  const bootstrap = useAuth((s) => s.bootstrap)

  useEffect(() => {
    void bootstrap()
  }, [bootstrap])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<RequireAuth />}>
          <Route path="/" element={<Home />} />
          <Route path="/train/:openingId" element={<Trainer />} />
          <Route path="/stats" element={<Stats />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
