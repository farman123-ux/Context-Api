import { useContext } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import AuthProvider from './context/AuthProvider'
import CardProvider from './context/CardProvider'
import ContactProvider from './context/ContactProvider'
import ThemeContext from './context/ThemeContext'
import ThemeProvider from './context/ThemeProvider'
import About from './pages/About'
import AddCard from './pages/AddCard'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import Examples from './pages/Examples'
import Home from './pages/Home'
import Learn from './pages/Learn'
import Login from './pages/Login'
import MyCards from './pages/MyCards'
import Register from './pages/Register'

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

function AppContent() {
  const { theme } = useContext(ThemeContext)

  return (
    <AuthProvider>
      <CardProvider>
        <ContactProvider>
          <div data-theme={theme} className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/examples" element={<Examples />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/my-cards" element={<MyCards />} />
                  <Route path="/add-card" element={<AddCard />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </ContactProvider>
      </CardProvider>
    </AuthProvider>
  )
}

function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center">
      <p className="font-mono text-sm text-[#b76e52]">404 / PAGE NOT FOUND</p>
      <h1 className="mt-4 font-serif text-4xl text-[#243d35]">This page isn’t here.</h1>
      <Link className="mt-6 inline-block font-semibold text-[#243d35] underline underline-offset-4" to="/">Return home</Link>
    </section>
  )
}

export default App
