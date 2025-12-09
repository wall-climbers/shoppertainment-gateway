import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import AuthPage from './pages/AuthPage'
import CreatorDashboard from './pages/CreatorDashboard'
import MCNDashboard from './pages/MCNDashboard'
import { UserRole } from './types'

function App() {
  const [user, setUser] = useState<{ email: string; role: UserRole } | null>(null)

  const handleLogin = (email: string, role: UserRole) => {
    setUser({ email, role })
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/auth" 
          element={
            user ? (
              <Navigate to={user.role === 'creator' ? '/creator' : '/mcn'} replace />
            ) : (
              <AuthPage onLogin={handleLogin} />
            )
          } 
        />
        <Route 
          path="/creator" 
          element={
            user && user.role === 'creator' ? (
              <CreatorDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/auth" replace />
            )
          } 
        />
        <Route 
          path="/mcn" 
          element={
            user && user.role === 'mcn' ? (
              <MCNDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/auth" replace />
            )
          } 
        />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </Router>
  )
}

export default App

