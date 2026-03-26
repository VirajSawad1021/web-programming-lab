import { useState } from 'react'
import InputField from './InputField'

function LoginForm() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage]   = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    // Basic validation
    if (!email || !password) {
      setMessage({ type: 'error', text: 'All fields are required.' })
      return
    }

    // Simulate successful login (no real auth here)
    setMessage({ type: 'success', text: `Welcome back, ${email}!` })
    setEmail('')
    setPassword('')
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100">
      <form onSubmit={handleSubmit}>
        <h2 className="mb-6 text-xl text-gray-900 font-semibold tracking-tight">Welcome back</h2>

        <InputField
          label="Email address"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <InputField
          label="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button type="submit" className="w-full py-3 bg-gray-900 text-white border-none rounded-lg text-[0.95rem] font-semibold cursor-pointer transition-all duration-200 mt-2 hover:bg-gray-800 active:scale-[0.98]">
          Sign In
        </button>

        {message && (
          <div className={`mt-5 text-sm text-center p-3 rounded-lg font-medium border ${
            message.type === 'error' 
              ? 'bg-red-50 text-red-600 border-red-100' 
              : 'bg-emerald-50 text-emerald-600 border-emerald-100'
          }`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  )
}

export default LoginForm
