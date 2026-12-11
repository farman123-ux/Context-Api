import { useContext } from 'react'
import { Link } from 'react-router-dom'
import CardItem from '../components/CardItem'
import PageIntro from '../components/PageIntro'
import CardContext from '../context/CardContext'

function MyCards() {
  const { cards, editCard, deleteCard } = useContext(CardContext)

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <PageIntro
        label="YOUR COLLECTION"
        title="My learning cards."
        description="These cards come from CardContext. Edit or remove a note here and the dashboard will show the same updated collection."
      />
      {cards.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <CardItem key={card.id} card={card} onSave={editCard} onDelete={deleteCard} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-[#ded7ca] bg-[#faf8f3] p-8 text-center">
          <h2 className="font-serif text-2xl text-[#243d35]">Your notes start here.</h2>
          <p className="mt-2 text-sm text-[#62645e]">Create your first learning card and it will appear in this collection.</p>
          <Link to="/add-card" className="mt-5 inline-block bg-[#243d35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#355448]">Add a card</Link>
        </div>
      )}
    </div>
  )
}

export default MyCards
