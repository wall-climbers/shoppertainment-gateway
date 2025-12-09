import { useState } from 'react'
import { Video, Globe, Sparkles, Users } from 'lucide-react'
import { UserRole } from '../types'
import LoginForm from '../components/auth/LoginForm'
import SignupForm from '../components/auth/SignupForm'

interface AuthPageProps {
  onLogin: (email: string, role: UserRole) => void
}

type AuthMode = 'login' | 'signup'

export default function AuthPage({ onLogin }: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>('login')

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-red-600 via-pink-600 to-purple-600 p-12 flex-col justify-between text-white">
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <Video className="w-10 h-10" />
            <h1 className="text-3xl font-bold">Shoppertainment Gateway</h1>
          </div>
          
          <div className="space-y-8 mt-16">
            <div className="flex items-start space-x-4">
              <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Global Reach</h3>
                <p className="text-white/90">
                  Publish your content to Facebook & Instagram, reaching audiences in Thailand, Vietnam, Philippines, and the US.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">AI-Powered Localization</h3>
                <p className="text-white/90">
                  Generate subtitles, lip-sync audio, and AI avatars tailored to different markets and demographics.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">MCN Partnerships</h3>
                <p className="text-white/90">
                  Bridge between content creators and Multi-Channel Networks for seamless collaboration.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-sm text-white/70">
          <p>Enabling Chinese content creators to create engaging shoppertainment content for global markets.</p>
        </div>
      </div>

      {/* Right Panel - Auth Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center space-x-2 mb-8">
            <Video className="w-8 h-8 text-red-600" />
            <h1 className="text-2xl font-bold text-gray-900">Shoppertainment Gateway</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {mode === 'login' ? 'Welcome back' : 'Get started'}
            </h2>
            <p className="text-gray-600">
              {mode === 'login' 
                ? 'Sign in to your account to continue' 
                : 'Create your account to start globalizing content'}
            </p>
          </div>

          {mode === 'login' ? (
            <LoginForm onLogin={onLogin} />
          ) : (
            <SignupForm onSignup={onLogin} />
          )}

          <div className="mt-6 text-center">
            <button
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-red-600 hover:text-red-700 font-medium"
            >
              {mode === 'login' 
                ? "Don't have an account? Sign up" 
                : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

