import CodeBlock from '../components/CodeBlock'
import PageIntro from '../components/PageIntro'

const lessons = [
  {
    id: 'what-is-context',
    title: 'What is Context API?',
    description: 'Context is a React feature for sharing information with components below a provider. A theme, current user, or language are common examples.',
    code: `const UserContext = createContext(null);

<UserContext.Provider value="Alex">
  <Profile />
</UserContext.Provider>`,
    note: 'The provider makes its value available to Profile and other components rendered inside it.',
  },
  {
    id: 'prop-drilling',
    title: 'What is prop drilling?',
    description: 'Prop drilling means passing a value through components that only forward it, until it reaches the component that actually needs it.',
    code: `function Parent() {
  const userName = 'Alex';
  return <Child userName={userName} />;
}

function Child({ userName }) {
  return <Grandchild userName={userName} />;
}`,
    note: 'Child does not use userName; it only passes it to Grandchild. This can become noisy in a deep component tree.',
  },
  {
    id: 'why-context',
    title: 'Why do we need Context API?',
    description: 'When many distant components need the same value, context gives them a shared place to read it instead of threading props through every layer.',
    code: `function Profile() {
  const user = useContext(UserContext);
  return <p>Hello, {user.name}</p>;
}`,
    note: 'Use context for data shared across a part of your app. Keep simple parent-to-child values as props.',
  },
  {
    id: 'create-context',
    title: 'What is createContext()?',
    description: 'createContext() creates a context object. You create it once, usually in its own file, then use that same object for the provider and consumers.',
    code: `import { createContext } from 'react';

const UserContext = createContext(null);
export default UserContext;`,
    note: 'null is the fallback value when there is no provider above the component reading this context.',
  },
  {
    id: 'provider',
    title: 'What is a Provider?',
    description: 'A Provider wraps the components that need the shared value. The value prop is the information those components will read.',
    code: `<UserContext.Provider value={user}>
  <Navbar />
  <Profile />
</UserContext.Provider>`,
    note: 'Both Navbar and Profile are inside this provider, so either can read user from UserContext.',
  },
  {
    id: 'use-context',
    title: 'What is useContext()?',
    description: 'useContext() is a React hook. Give it a context object and it returns the value from the nearest matching provider above the component.',
    code: `import { useContext } from 'react';
import UserContext from './UserContext';

function Navbar() {
  const user = useContext(UserContext);
  return <p>{user.name}</p>;
}`,
    note: 'Call useContext at the top level of your function component, not inside a condition or loop.',
  },
  {
    id: 'sharing-data',
    title: 'Sharing data between components',
    description: 'The component with state passes the value and the setter to its provider. Any child can then read the current value or call the setter.',
    code: `const [name, setName] = useState('Alex');

<UserContext.Provider value={{ name, setName }}>
  <Navbar />
  <Profile />
</UserContext.Provider>`,
    note: 'Keep one source of truth: the name state lives in one place and both components read it from context.',
  },
  {
    id: 'practical-examples',
    title: 'Context API practical examples',
    description: 'This project uses AuthContext for the signed-in user and CardContext for the shared card list. Login and Dashboard, for example, use the same auth state.',
    code: `const { user, login, logout } = useContext(AuthContext);
const { cards, addCard } = useContext(CardContext);`,
    note: 'Open Examples for a small interactive shared-username example, or Register and sign in to try the real app contexts.',
  },
]

function Learn() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <PageIntro
        label="THE LEARNING GUIDE"
        title="Context, one step at a time."
        description="Start with the problem, learn the three building blocks, then see how one shared value reaches multiple components."
      />
      <nav className="my-7 flex flex-wrap gap-2 border-b border-[#ded7ca] pb-6" aria-label="Lesson topics">
        {lessons.map((lesson, index) => (
          <a key={lesson.id} href={`#${lesson.id}`} className="border border-[#ded7ca] bg-[#faf8f3] px-3 py-2 text-xs text-[#243d35] hover:border-[#b76e52]">
            0{index + 1} {lesson.title}
          </a>
        ))}
      </nav>
      <div>
        {lessons.map((lesson, index) => (
          <article id={lesson.id} key={lesson.id} className="scroll-mt-6 grid gap-4 border-b border-[#ded7ca] py-8 md:grid-cols-[180px_1fr] md:gap-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">LESSON 0{index + 1}</p>
            <div>
              <h2 className="font-serif text-2xl text-[#243d35]">{lesson.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#62645e]">{lesson.description}</p>
              <CodeBlock title="A small example">{lesson.code}</CodeBlock>
              <p className="border-l-2 border-[#b76e52] pl-3 text-xs leading-6 text-[#62645e]">{lesson.note}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Learn
