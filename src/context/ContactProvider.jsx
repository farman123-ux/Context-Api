import { useState } from 'react'
import ContactContext from './ContactContext'

function ContactProvider({ children }) {
  const [messages, setMessages] = useState([])

  function addMessage(message) {
    setMessages([{ ...message, id: Date.now() }, ...messages])
  }

  return (
    <ContactContext.Provider value={{ messages, addMessage }}>
      {children}
    </ContactContext.Provider>
  )
}

export default ContactProvider
