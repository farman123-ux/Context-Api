import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import CardContext from '../context/CardContext'

const fieldClass = 'mt-1 w-full border border-[#ded7ca] bg-[#faf8f3] px-3 py-3 text-sm text-[#292d2b] focus:border-[#b76e52] focus:outline-none'

function AddCard() {
  const { addCard } = useContext(CardContext)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('React')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess(false)

    if (!title.trim() || !description.trim()) {
      setError('Add a title and description before saving.')
      return
    }

    addCard({ title: title.trim(), description: description.trim(), category })
    setTitle('')
    setDescription('')
    setCategory('React')
    setSuccess(true)
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <PageIntro
        label="BUILD YOUR COLLECTION"
        title="Save a learning note."
        description="A card is a small reminder you can revisit. Your new card is added to CardContext and appears on My Cards and your dashboard."
      />
      <form onSubmit={handleSubmit} className="mt-8 max-w-2xl border border-[#ded7ca] bg-[#faf8f3] p-6 sm:p-8">
        {error && <p className="mb-5 border-l-2 border-[#b76e52] bg-[#f3e7df] px-3 py-2 text-sm text-[#8d4e3a]" role="alert">{error}</p>}
        {success && (
          <p className="mb-5 border-l-2 border-[#6e806f] bg-[#e8ede5] px-3 py-2 text-sm text-[#243d35]" role="status">
            Card saved. <Link className="font-semibold underline underline-offset-4" to="/my-cards">View it in My Cards</Link>.
          </p>
        )}
        <label className="block text-xs font-semibold text-[#243d35]">
          Card title
          <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="For example: What a Provider does" maxLength={70} />
        </label>
        <label className="mt-5 block text-xs font-semibold text-[#243d35]">
          Description
          <textarea className={fieldClass} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Write a short definition or example..." rows="5" maxLength={300} />
        </label>
        <label className="mt-5 block text-xs font-semibold text-[#243d35]">
          Category
          <select className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>React</option>
            <option>Context API</option>
            <option>JavaScript</option>
            <option>Learning notes</option>
          </select>
        </label>
        <button className="mt-6 bg-[#243d35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#355448]" type="submit">Save card</button>
      </form>
    </div>
  )
}

export default AddCard
