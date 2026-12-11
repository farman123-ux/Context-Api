import { useState } from 'react'
import CardContext from './CardContext'

function CardProvider({ children }) {
  const [cards, setCards] = useState([])

  function addCard(newCard) {
    setCards([{ ...newCard, id: Date.now() }, ...cards])
  }

  function editCard(cardId, updatedCard) {
    setCards(
      cards.map((card) =>
        card.id === cardId ? { ...card, ...updatedCard } : card,
      ),
    )
  }

  function deleteCard(cardId) {
    setCards(cards.filter((card) => card.id !== cardId))
  }

  return (
    <CardContext.Provider value={{ cards, addCard, editCard, deleteCard }}>
      {children}
    </CardContext.Provider>
  )
}

export default CardProvider
