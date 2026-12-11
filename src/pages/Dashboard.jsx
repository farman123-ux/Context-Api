import { useContext } from 'react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import AuthContext from '../context/AuthContext'
import CardContext from '../context/CardContext'

function Dashboard() {
  const { user } = useContext(AuthContext)
  const { cards } = useContext(CardContext)
  const recentCards = cards.slice(0, 3)

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <PageIntro
        label="YOUR LEARNING SPACE"
        title={`Welcome, ${user.name}.`}
        description="This dashboard reads your account and cards from shared contexts. Add a learning note and it will appear here and on My Cards."
      />

      <section className="grid gap-4 py-8 sm:grid-cols-3">
        <div className="border border-[#ded7ca] bg-[#faf8f3] p-5 sm:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#817d73]">Signed in as</p>
          <h2 className="mt-2 font-serif text-2xl text-[#243d35]">{user.name}</h2>
          <p className="mt-1 text-sm text-[#62645e]">{user.email}</p>
        </div>
        <div className="bg-[#243d35] p-5 text-[#f5f0e8]">
          <p className="text-xs uppercase tracking-[0.12em] text-[#d5dbd3]">Cards created</p>
          <p className="mt-2 font-serif text-4xl">{cards.length}</p>
        </div>
      </section>

      <section className="grid gap-3 border-b border-[#ded7ca] pb-8 sm:grid-cols-2">
        <Link to="/my-cards" className="border border-[#ded7ca] bg-[#faf8f3] p-5 hover:border-[#b76e52]">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">YOUR COLLECTION</span>
          <h2 className="mt-2 font-serif text-2xl text-[#243d35]">My Cards <span aria-hidden="true">→</span></h2>
          <p className="mt-2 text-sm leading-6 text-[#62645e]">Review and edit your saved learning notes.</p>
        </Link>
        <Link to="/add-card" className="border border-[#ded7ca] bg-[#faf8f3] p-5 hover:border-[#b76e52]">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">SAVE AN IDEA</span>
          <h2 className="mt-2 font-serif text-2xl text-[#243d35]">Add a Card <span aria-hidden="true">→</span></h2>
          <p className="mt-2 text-sm leading-6 text-[#62645e]">Capture a definition, example, or useful reminder.</p>
        </Link>
      </section>

      <section className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">LATEST NOTES</p>
            <h2 className="mt-2 font-serif text-2xl text-[#243d35]">Recent cards</h2>
          </div>
          <Link to="/my-cards" className="text-xs font-semibold text-[#243d35] underline underline-offset-4">See all cards</Link>
        </div>
        {recentCards.length ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recentCards.map((card) => (
              <article key={card.id} className="border border-[#ded7ca] bg-[#faf8f3] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#b76e52]">{card.category}</p>
                <h3 className="mt-2 font-serif text-lg text-[#243d35]">{card.title}</h3>
                <p className="mt-2 line-clamp-3 text-xs leading-5 text-[#62645e]">{card.description}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-5 border border-dashed border-[#ded7ca] p-5 text-sm text-[#62645e]">No cards yet. <Link className="font-semibold text-[#243d35] underline underline-offset-4" to="/add-card">Create your first learning card.</Link></p>
        )}
      </section>
    </div>
  )
}

export default Dashboard
