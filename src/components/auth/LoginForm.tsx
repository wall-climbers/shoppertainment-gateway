import { useState, useEffect } from 'react'
import { UserRole } from '../../types'
import { useAnalytics } from '../../contexts/AnalyticsContext'

interface LoginFormProps {
  onLogin: (email: string, role: UserRole) => void
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState<UserRole>('creator')
  const { logImpression, logClick, logFormSubmit } = useAnalytics()

  // Track form impression on mount
  useEffect(() => {
    logImpression('login-form', 'form', { metadata: { formType: 'login' } })
  }, [logImpression])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Log form submission
    logFormSubmit('login-form', true, { 
      formName: 'Login Form',
      metadata: { role: selectedRole }
    })
    // In a real app, you would validate credentials here
    onLogin(email, selectedRole)
  }

  const handleRoleSelect = (role: UserRole) => {
    logClick(`role-selector-${role}`, 'button', { 
      elementText: role === 'creator' ? 'Content Creator' : 'MCN Admin',
      metadata: { previousRole: selectedRole, newRole: role }
    })
    setSelectedRole(role)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          placeholder="••••••••"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          I am a
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleRoleSelect('creator')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedRole === 'creator'
                ? 'border-red-600 bg-red-50 text-red-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-700'
            }`}
          >
            <div className="font-semibold">Content Creator</div>
            <div className="text-xs mt-1 opacity-80">Create & publish content</div>
          </button>
          
          <button
            type="button"
            onClick={() => handleRoleSelect('mcn')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedRole === 'mcn'
                ? 'border-red-600 bg-red-50 text-red-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-700'
            }`}
          >
            <div className="font-semibold">MCN Admin</div>
            <div className="text-xs mt-1 opacity-80">Manage network</div>
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors focus:ring-4 focus:ring-red-200"
      >
        Sign in
      </button>

      <div className="text-center">
        <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
          Forgot your password?
        </a>
      </div>
    </form>
  )
}

