import { Link } from 'react-router-dom'

const topics = [
  ['01', 'Context API basics', 'Understand shared values and providers.'],
  ['02', 'Prop drilling', 'See why deeply passing props gets repetitive.'],
  ['03', 'createContext and useContext', 'Create a context and read it in a component.'],
  ['04', 'Real application patterns', 'Practice with sign-in, cards, and forms.'],
]

function Home() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b76e52]">A practical React learning space</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight text-[#243d35] sm:text-6xl lg:text-7xl">
            Learn to share state <em className="font-normal text-[#b76e52]">with care.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#62645e]">
            ContextHub teaches React Context API through clear explanations and
            small, working examples—from your first provider to a useful app.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/learn" className="bg-[#243d35] px-5 py-3 text-sm font-semibold text-[#faf8f3] hover:bg-[#355448]">Start learning <span aria-hidden="true">→</span></Link>
            <Link to="/examples" className="border border-[#243d35] px-5 py-3 text-sm font-semibold text-[#243d35] hover:border-[#b76e52] hover:text-[#8d4e3a]">Explore examples</Link>
          </div>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#817d73]">No backend · No extra state libraries · Just React</p>
        </div>

        <aside className="border border-[#243d35] bg-[#243d35] p-6 text-[#f5f0e8] sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#e7b85e]">THE SHORT VERSION</p>
            <span className="h-2 w-2 rounded-full bg-[#e7b85e]" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#f5f0e8]">One value.<br />Many components.</h2>
          <p className="mt-4 text-sm leading-6 text-[#d5dbd3]">
            A provider shares information with everything beneath it. Those
            components can read the value directly, without passing it through
            every step in between.
          </p>
          <div className="mt-6 border border-white/20 p-4" aria-label="Context data flows from a provider to nested components">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px]">
              <span className="text-[#e7b85e]">PROVIDER</span>
              <span className="text-[#d5dbd3]">value = user</span>
            </div>
            <div className="ml-3 mt-4 border-l border-white/30 pl-4">
              <div className="grid grid-cols-2 gap-2">
                <span className="border border-white/20 bg-white/10 px-3 py-2 text-xs">Navbar</span>
                <span className="border border-[#e7b85e]/60 bg-[#e7b85e]/10 px-3 py-2 text-xs">Profile</span>
                <span className="border border-white/20 bg-white/10 px-3 py-2 text-xs">Dashboard</span>
                <span className="border border-white/20 bg-white/10 px-3 py-2 text-xs">Cards</span>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="border-y border-[#ded7ca] bg-[#faf8f3]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-14">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#b76e52]">A CLEAR START</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#243d35]">What is React Context API?</h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-[#62645e]">
            <p>Context is a way to make information available to components throughout part of your app without threading it through every component as props.</p>
            <p>Think of a shared noticeboard: someone posts the information once, and the people who need it can read it. In React, a <code className="bg-[#eee9df] px-1 text-[#243d35]">Provider</code> shares the value and <code className="bg-[#eee9df] px-1 text-[#243d35]">useContext</code> reads it.</p>
            <Link to="/learn" className="inline-block font-semibold text-[#243d35] underline decoration-[#b76e52] underline-offset-4 hover:text-[#8d4e3a]">Read the beginner guide →</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#b76e52]">THE LEARNING PATH</p>
            <h2 className="mt-3 font-serif text-3xl text-[#243d35]">Small ideas, useful skills.</h2>
          </div>
          <Link to="/learn" className="text-sm font-semibold text-[#243d35] hover:text-[#b76e52]">All lessons →</Link>
        </div>
        <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
          {topics.map(([number, title, description]) => (
            <Link key={number} to="/learn" className="grid grid-cols-[44px_1fr] gap-3 border-t border-[#ded7ca] py-5 hover:bg-[#eee9df]">
              <span className="font-mono text-xs text-[#b76e52]">{number}</span>
              <span>
                <strong className="font-serif text-xl font-normal text-[#243d35]">{title}</strong>
                <span className="mt-1 block text-sm leading-6 text-[#62645e]">{description}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#243d35] text-[#f5f0e8]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-12">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#d39275]">WHY CONTEXT?</p>
            <h2 className="mt-3 font-serif text-3xl">Keep shared state close to where it’s used.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="border-l border-[#d39275] pl-4">
              <h3 className="font-semibold">Less prop drilling</h3>
              <p className="mt-2 text-sm leading-6 text-[#d5dbd3]">Skip passing the same value through components that don’t use it.</p>
            </div>
            <div className="border-l border-[#d39275] pl-4">
              <h3 className="font-semibold">One shared source</h3>
              <p className="mt-2 text-sm leading-6 text-[#d5dbd3]">Several components can read the same up-to-date value.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#b76e52]">BUILT FOR PRACTICE</p>
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          <div className="border-t border-[#ded7ca] pt-4"><span className="font-mono text-xs text-[#b76e52]">01</span><h2 className="mt-2 font-serif text-xl text-[#243d35]">Read and try</h2><p className="mt-2 text-sm leading-6 text-[#62645e]">Learn each idea with short examples and beginner-friendly explanations.</p></div>
          <div className="border-t border-[#ded7ca] pt-4"><span className="font-mono text-xs text-[#b76e52]">02</span><h2 className="mt-2 font-serif text-xl text-[#243d35]">Build a real pattern</h2><p className="mt-2 text-sm leading-6 text-[#62645e]">Try authentication and shared cards backed by small Context providers.</p></div>
          <div className="border-t border-[#ded7ca] pt-4"><span className="font-mono text-xs text-[#b76e52]">03</span><h2 className="mt-2 font-serif text-xl text-[#243d35]">Keep the code yours</h2><p className="mt-2 text-sm leading-6 text-[#62645e]">No backend, Redux, or extra state libraries to get in the way.</p></div>
        </div>
      </section>
    </div>
  )
}

export default Home
