import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

const inputClass = 'mt-1 w-full border border-[#ded7ca] bg-[#faf8f3] px-3 py-3 text-sm text-[#292d2b] placeholder:text-[#999187] focus:border-[#b76e52] focus:outline-none'

function Login() {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!email.trim() || !password) {
      setError('Enter both your email and password.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter an email address in a valid format.')
      return
    }

    const loginError = login(email, password)

    if (loginError) {
      setError(loginError)
      return
    }

    navigate('/dashboard')
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-[1fr_0.8fr] md:items-center">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#b76e52]">WELCOME BACK</p>
        <h1 className="mt-3 font-serif text-4xl text-[#243d35] sm:text-5xl">Sign in to keep learning.</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-[#62645e]">Your demo account lets you try the protected dashboard and shared learning cards. Account data stays in memory while this page is open.</p>
        <div className="mt-6 border-l-2 border-[#b76e52] bg-[#eee9df] p-4 text-sm leading-6 text-[#62645e]">
          <strong className="text-[#243d35]">Try the demo account</strong><br />
          Email: demo@contexthub.dev<br />
          Password: learn123
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="border border-[#ded7ca] bg-[#faf8f3] p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-[#243d35]">Login</h2>
        {error && <p className="mt-4 border-l-2 border-[#b76e52] bg-[#f3e7df] px-3 py-2 text-sm text-[#8d4e3a]" role="alert">{error}</p>}
        <label className="mt-5 block text-xs font-semibold text-[#243d35]">
          Email
          <input className={inputClass} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
        </label>
        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Password
          <input className={inputClass} type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your password" required />
        </label>
        <button className="mt-6 w-full bg-[#243d35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#355448]" type="submit">Sign in</button>
        <p className="mt-5 text-center text-xs text-[#62645e]">New to ContextHub? <Link to="/register" className="font-semibold text-[#243d35] underline underline-offset-4">Create a demo account</Link></p>
      </form>
    </div>
  )
}

export default Login
