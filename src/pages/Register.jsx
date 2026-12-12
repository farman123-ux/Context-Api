
import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

const inputClass = 'mt-1 w-full border border-[#ded7ca] bg-[#faf8f3] px-3 py-3 text-sm text-[#292d2b] placeholder:text-[#999187] focus:border-[#b76e52] focus:outline-none'

function Register() {
  const { register } = useContext(AuthContext)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [nameError, setNameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    setNameError('')
    setEmailError('')
    setPasswordError('')
    setError('')
    setSuccess(false)

    let isValid = true

    if (!name.trim()) {
      setNameError('Please enter your name.')
      isValid = false
    } else if (name.trim().length < 3) {
      setNameError('Name must be at least 3 characters.')
      isValid = false
    }


    if (!email.trim()) {
      setEmailError('Please enter your email.')
      isValid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Enter a valid email, e.g. abc@gmail.com.')
      isValid = false
    }

    if (!password.trim()) {
      setPasswordError('Please enter your password.')
      isValid = false
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.')
      isValid = false
    }

    if (!isValid) return

    const registrationError = register(
      name.trim(),
      email.trim(),
      password
    )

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
        <h1 className="mt-3 font-serif text-4xl text-[#243d35] sm:text-5xl">
          Join the practice.
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#62645e]">
          Registration is stored in React state only. Refreshing the page clears demo accounts.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="border border-[#ded7ca] bg-[#faf8f3] p-6 sm:p-8"
      >
        {error && (
          <p
            className="mb-4 border-l-2 border-[#b76e52] bg-[#f3e7df] px-3 py-2 text-sm text-[#8d4e3a]"
            role="alert"
          >
            {error}
          </p>
        )}

        {success && (
          <p
            className="mb-4 border-l-2 border-[#6e806f] bg-[#e8ede5] px-3 py-2 text-sm text-[#243d35]"
            role="status"
          >
            Account created.{' '}
            <Link
              className="font-semibold underline underline-offset-4"
              to="/login"
            >
              Go to login
            </Link>
            {' '}to sign in.
          </p>
        )}

        <label className="block text-xs font-semibold text-[#243d35]">
          Name

          <input
            className={inputClass}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setNameError('')
              setError('')
            }}
            placeholder="Your name"
          />

          {nameError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {nameError}
            </p>
          )}
        </label>

        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Email

          <input
            className={inputClass}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setEmailError('')
              setError('')
            }}
            placeholder="abc@gmail.com"
          />

          {emailError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {emailError}
            </p>
          )}
        </label>

        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Password

          <input
            className={inputClass}
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setPasswordError('')
              setError('')
            }}
            placeholder="At least 6 characters"
          />

          {passwordError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {passwordError}
            </p>
          )}
        </label>

        <button
          className="mt-6 w-full bg-[#243d35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#355448]"
          type="submit"
        >
          Create account
        </button>

        <p className="mt-5 text-center text-xs text-[#62645e]">
          Already registered?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#243d35] underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Register
