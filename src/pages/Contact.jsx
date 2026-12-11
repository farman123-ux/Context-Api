
import { useContext, useState } from 'react'
import PageIntro from '../components/PageIntro'
import ContactContext from '../context/ContactContext'

const fieldClass =
  'mt-1 w-full border border-[#ded7ca] bg-[#faf8f3] px-3 py-3 text-sm text-[#292d2b] placeholder:text-[#999187] focus:border-[#b76e52] focus:outline-none'

function Contact() {
  const { addMessage } = useContext(ContactContext)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const [nameError, setNameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [messageError, setMessageError] = useState('')

  const [success, setSuccess] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()

    setNameError('')
    setEmailError('')
    setMessageError('')
    setSuccess(false)

    let isValid = true

    if (!name.trim()) {
      setNameError('Please enter your name.')
    } 

    if (!email.trim()) {
      setEmailError('Please enter your email.')
      isValid = false
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setEmailError('Enter a valid email address.')
      isValid = false
    }

    if (!message.trim()) {
      setMessageError('Please enter your message.')
      isValid = false
    }

    if (!isValid) return

    addMessage({
      name: name.trim(),
      email: email.trim(),
      message: message.trim()
    })

    setName('')
    setEmail('')
    setMessage('')
    setSuccess(true)
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-[0.8fr_1.2fr]">
      <div>
        <PageIntro
          label="GET IN TOUCH"
          title="Send a note."
          description="Have a question about a lesson or an idea for the project? Use this demo form."
        />

        <p className="mt-5 text-xs leading-5 text-[#817d73]">
          This form stores its messages in React state only. It does not send email or contact a server.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="border border-[#ded7ca] bg-[#faf8f3] p-6 sm:p-8"
      >
        {success && (
          <p
            className="mb-5 border-l-2 border-[#6e806f] bg-[#e8ede5] px-3 py-2 text-sm text-[#243d35]"
            role="status"
          >
            Thanks! Your message has been received in this demo.
          </p>
        )}

        <label className="block text-xs font-semibold text-[#243d35]">
          Name
          <input
            className={fieldClass}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setNameError('')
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
            className={fieldClass}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setEmailError('')
            }}
            placeholder="you@example.com"
          />
          {emailError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {emailError}
            </p>
          )}
        </label>

        <label className="mt-4 block text-xs font-semibold text-[#243d35]">
          Message
          <textarea
            className={fieldClass}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value)
              setMessageError('')
            }}
            placeholder="What would you like to share?"
            rows="5"
          />
          {messageError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {messageError}
            </p>
          )}
        </label>

        <button
          className="mt-6 bg-[#243d35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#355448]"
          type="submit"
        >
          Send message
        </button>
      </form>
    </div>
  )
}

export default Contact
