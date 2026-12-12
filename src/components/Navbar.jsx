import { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'
import ThemeContext from '../context/ThemeContext'

function Navbar() {
  const { user, isAuthenticated, logout } = useContext(AuthContext)
  const { theme, setTheme } = useContext(ThemeContext)
  const navigate = useNavigate()
  const isDark = theme === 'dark'
  const linkClass = ({ isActive }) =>
    `text-sm transition-colors hover:text-[#b76e52] ${isActive ? 'font-semibold text-[#243d35]' : 'text-[#62645e]'}`

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#ded7ca] bg-[#faf8f3]">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8" aria-label="Main navigation">
        <NavLink to="/" className="font-serif text-xl font-bold tracking-tight text-[#243d35]">
          Context<span className="text-[#b76e52]">Hub</span>
        </NavLink>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/learn" className={linkClass}>Learn</NavLink>
          <NavLink to="/examples" className={linkClass}>Examples</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
              <NavLink to="/my-cards" className={linkClass}>My Cards</NavLink>
              <NavLink to="/add-card" className={linkClass}>Add Card</NavLink>
              <span className="hidden text-xs text-[#817d73] lg:inline">Hi, {user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="border border-[#ded7ca] px-3 py-2 text-xs font-semibold text-[#243d35] hover:border-[#b76e52]"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink to="/register" className="border border-[#243d35] bg-[#243d35] px-3 py-2 text-xs font-semibold text-[#faf8f3] hover:bg-[#355448]">
                Register
              </NavLink>
            </>
          )}
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="border border-[#ded7ca] cursor-pointer px-3 py-2 text-xs font-semibold text-[#243d35] hover:border-[#b76e52]"          >
            {isDark ? '☼ Light mode' : '◐ Dark mode'}
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
