import { useState } from 'react'
import AuthContext from './AuthContext'

const demoUser = {
  name: 'Farman Khan',
  email: 'farman123@gmail.com',
  password: 'Farman123',
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [registeredUsers, setRegisteredUsers] = useState([demoUser])

  function login(email, password) {
    const foundUser = registeredUsers.find(
      (savedUser) =>
        savedUser.email === email.trim().toLowerCase() &&
        savedUser.password === password,
    )

    if (!foundUser) {
      return 'Email or password is not correct.'
    }

    setUser({ name: foundUser.name, email: foundUser.email })
    return ''
  }

  function register(name, email, password) {
    const cleanEmail = email.trim().toLowerCase()
    const alreadyRegistered = registeredUsers.some(
      (savedUser) => savedUser.email === cleanEmail,
    )

    if (alreadyRegistered) {
      return 'An account with this email already exists.'
    }

    setRegisteredUsers([
      ...registeredUsers,
      { name: name.trim(), email: cleanEmail, password },
    ])
    return ''
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
