import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

const inputClass = 'mt-1 w-full border border-[#ded7ca] bg-[#faf8f3] px-3 py-3 text-sm text-[#292d2b] placeholder:text-[#999187] focus:border-[#b76e52] focus:outline-none'

function Register() {
  const { register } = useContext(AuthContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess(false)

    if (!name.trim() || !email.trim() || !password) {
      setError('Fill in your name, email, and password.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter an email address in a valid format.')
      return
    }

    if (password.length < 6) {
      setError('Choose a password with at least 6 characters.')
      return
    }

    const registrationError = register(name, email, password)

    if (registrationError) {
      setError(registrationError)
      return
    }

    setSuccess(true)
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className="mx-auto max-w-xl px-5 py-10 sm:px-8 sm:py-14">
      <header className="mb-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#b76e52]">CREATE A DEMO ACCOUNT</p>
        <h1 className="mt-3 font-serif text-4xl text-[#243d35] sm:text-5xl">Join the practice.</h1>
        <p className="mt-4 text-sm leading-7 text-[#62645e]">Registration is stored in React state only. Refreshing the page clears demo accounts.</p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="border border-[#ded7ca] bg-[#faf8f3] p-6 sm:p-8">
        {error && <p className="mb-4 border-l-2 border-[#b76e52] bg-[#f3e7df] px-3 py-2 text-sm text-[#8d4e3a]" role="alert">{error}</p>}
        {success && (
          <p className="mb-4 border-l-2 border-[#6e806f] bg-[#e8ede5] px-3 py-2 text-sm text-[#243d35]" role="status">
            Account created. <Link className="font-semibold underline underline-offset-4" to="/login">Go to login</Link> to sign in.
          </p>
        )}
        <label className="block text-xs font-semibold text-[#243d35]">
          Name
          <input className={inputClass} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required />
        </label>
        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Email
          <input className={inputClass} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
        </label>
        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Password
          <input className={inputClass} type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" minLength={6} required />
        </label>
        <button className="mt-6 w-full bg-[#243d35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#355448]" type="submit">Create account</button>
        <p className="mt-5 text-center text-xs text-[#62645e]">Already registered? <Link to="/login" className="font-semibold text-[#243d35] underline underline-offset-4">Sign in</Link></p>
      </form>
    </div>
  )
}

export default Register
