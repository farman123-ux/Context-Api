import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-[#ded7ca] bg-[#ede7dc]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Link to="/" className="font-serif text-lg font-bold text-[#243d35]">
            Context<span className="text-[#b76e52]">Hub</span>
          </Link>
          <p className="mt-2 max-w-sm text-xs leading-5 text-[#62645e]">
            A practical learning space for understanding React Context, one small example at a time.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#62645e]" aria-label="Footer navigation">
          <Link className="hover:text-[#b76e52]" to="/">Home</Link>
          <Link className="hover:text-[#b76e52]" to="/about">About</Link>
          <Link className="hover:text-[#b76e52]" to="/learn">Learn</Link>
          <Link className="hover:text-[#b76e52]" to="/contact">Contact</Link>
        </nav>
        <p className="text-xs text-[#817d73]">© 2026 ContextHub · Demo project</p>
      </div>
    </footer>
  )
}

export default Footer

