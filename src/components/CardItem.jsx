import { useState } from 'react'

const fieldClass = 'mt-1 w-full border border-[#ded7ca] bg-[#faf8f3] px-3 py-2 text-sm text-[#292d2b] focus:border-[#b76e52] focus:outline-none'

function CardItem({ card, onSave, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description)
  const [category, setCategory] = useState(card.category)

  function handleSubmit(event) {
    event.preventDefault()
    onSave(card.id, { title: title.trim(), description: description.trim(), category })
    setIsEditing(false)
  }

  function cancelEdit() {
    setTitle(card.title)
    setDescription(card.description)
    setCategory(card.category)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <form onSubmit={handleSubmit} className="border border-[#ded7ca] bg-[#faf8f3] p-5">
        <label className="block text-xs font-semibold text-[#243d35]">
          Card title
          <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={70} />
        </label>
        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Description
          <textarea className={fieldClass} value={description} onChange={(event) => setDescription(event.target.value)} rows="3" required maxLength={300} />
        </label>
        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Category
          <select className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>React</option>
            <option>Context API</option>
            <option>JavaScript</option>
            <option>Learning notes</option>
          </select>
        </label>
        <div className="mt-4 flex gap-3">
          <button className="bg-[#243d35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#355448]" type="submit">Save changes</button>
          <button className="border border-[#ded7ca] px-4 py-2 text-xs font-semibold text-[#62645e] hover:border-[#b76e52]" type="button" onClick={cancelEdit}>Cancel</button>
        </div>
      </form>
    )
  }

  return (
    <article className="flex flex-col border border-[#ded7ca] bg-[#faf8f3] p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b76e52]">{card.category}</p>
      <h2 className="mt-3 font-serif text-xl text-[#243d35]">{card.title}</h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#62645e]">{card.description}</p>
      <div className="mt-5 flex gap-4 border-t border-[#ded7ca] pt-4">
        <button type="button" onClick={() => setIsEditing(true)} className="text-xs font-semibold text-[#243d35] underline underline-offset-4 hover:text-[#b76e52]">Edit</button>
        <button type="button" onClick={() => onDelete(card.id)} className="text-xs font-semibold text-[#8d4e3a] underline underline-offset-4 hover:text-[#b76e52]">Delete</button>
      </div>
    </article>
  )
}

export default CardItem
