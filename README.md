# ContextHub — React Context API Learning

A beginner-friendly React learning website with lessons, interactive examples, demo authentication, learning cards, a contact form, and a site-wide light/dark theme switch.

## Run the project

```bash
npm install
npm run dev
```

Open the address printed by Vite. Check the app with:

```bash
npm run build
npm run lint
```

## Follow the project step by step

1. **Start in `src/main.jsx`.** `BrowserRouter` enables page navigation, and `index.css` loads Tailwind CSS.
2. **Read `src/App.jsx`.** It sets up the routes and wraps every page in shared context providers.
3. **Try the theme button in `Navbar.jsx`.** `ThemeProvider.jsx` starts in light mode. Clicking the button changes shared theme state, and the root `data-theme` styling updates all pages together.
4. **Explore the learning pages.** `Home.jsx`, `About.jsx`, `Learn.jsx`, and `Examples.jsx` introduce Context API, prop drilling, `createContext()`, providers, and `useContext()`. Examples has live username and theme demonstrations.
5. **Read `src/context/AuthContext.jsx` and `AuthProvider.jsx`.** The first creates the context; the provider owns the current user and in-memory demo accounts. Login, Register, Navbar, and Dashboard read or update the shared auth state.
6. **Try the protected pages.** `ProtectedRoute.jsx` checks the shared signed-in state before showing Dashboard, My Cards, or Add Card.
7. **Follow card data.** `CardContext.jsx` creates the shared context, and `CardProvider.jsx` owns the cards. AddCard creates a card, MyCards edits or deletes it, and Dashboard reads the same list and count.
8. **Try the contact form.** `ContactProvider.jsx` stores submitted demo messages using `ContactContext.jsx`; Contact validates the form.

## Demo login

- Email: `demo@contexthub.dev`
- Password: `learn123`

You can also register an account and then sign in. This is demo-only authentication: accounts, login state, cards, and contact messages are held in React state and reset when the page is refreshed. There is no backend, and this must not be used to protect real data.

## How Context is shared

A context is created once:

```jsx
const CardContext = createContext(null)
```

The provider owns the state and makes it available below:

```jsx
<CardContext.Provider value={{ cards, addCard }}>
  <Dashboard />
  <MyCards />
</CardContext.Provider>
```

A child reads that same value:

```jsx
const { cards, addCard } = useContext(CardContext)
```

The cards have one source of truth in `CardContext`; the pages do not keep separate copies. The same pattern is used for authentication and contact messages.

## Project structure

```text
src/
  components/
    CardItem.jsx
    CodeBlock.jsx
    Footer.jsx
    Navbar.jsx
    PageIntro.jsx
    ProtectedRoute.jsx
  context/
    AuthContext.jsx
    AuthProvider.jsx
    CardContext.jsx
    CardProvider.jsx
    ContactContext.jsx
    ContactProvider.jsx
    ThemeContext.jsx
    ThemeProvider.jsx
  pages/
    About.jsx
    AddCard.jsx
    Contact.jsx
    Dashboard.jsx
    Examples.jsx
    Home.jsx
    Learn.jsx
    Login.jsx
    MyCards.jsx
    Register.jsx
  App.jsx
  index.css
  main.jsx
```
