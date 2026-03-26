import { useState } from 'react'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'

function App() {
  // 'login' | 'register'
  const [view, setView] = useState('login')

  return (
    <div className="w-full min-w-[320px] max-w-[400px]">
      <h1 className="text-center mb-6 text-2xl text-gray-900 font-semibold tracking-tight">Auth Forms</h1>

      {/* Tab buttons */}
      <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-lg">
        <button
          className={`flex-1 py-2 border-none bg-transparent cursor-pointer text-sm font-medium rounded-md transition-all duration-200 ${
            view === 'login' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
          }`}
          onClick={() => setView('login')}
        >
          Login
        </button>
        <button
          className={`flex-1 py-2 border-none bg-transparent cursor-pointer text-sm font-medium rounded-md transition-all duration-200 ${
            view === 'register' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
          }`}
          onClick={() => setView('register')}
        >
          Register
        </button>
      </div>

      {view === 'login' ? <LoginForm /> : <RegisterForm />}
    </div>
  )
}

export default App
