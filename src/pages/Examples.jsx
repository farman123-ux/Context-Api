import { createContext, useContext, useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import PageIntro from '../components/PageIntro'

const ExampleUserContext = createContext(null)
const ExampleThemeContext = createContext(null)

function ExampleNavbar() {
  const { name } = useContext(ExampleUserContext)

  return (
    <div className="border-b border-[#ded7ca] pb-3 text-sm text-[#62645e]">
      Example navigation <span className="float-right font-semibold text-[#243d35]">Signed in as {name}</span>
    </div>
  )
}

function ExampleProfile() {
  const { name, setName } = useContext(ExampleUserContext)

  return (
    <div className="pt-4">
      <h3 className="font-serif text-xl text-[#243d35]">Hello, {name}</h3>
      <button
        type="button"
        onClick={() => setName(name === 'Sam' ? 'Riley' : 'Sam')}
        className="mt-3 border border-[#243d35] px-3 py-2 text-xs font-semibold text-[#243d35] hover:border-[#b76e52] hover:text-[#8d4e3a]"
      >
        Change shared name
      </button>
    </div>
  )
}

function UsernameExample() {
  const [name, setName] = useState('Sam')

  return (
    <ExampleUserContext.Provider value={{ name, setName }}>
      <div className="border border-[#ded7ca] bg-[#faf8f3] p-5">
        <ExampleNavbar />
        <ExampleProfile />
        <p className="mt-4 text-xs leading-5 text-[#817d73]">Click the button. Both components update because they read the same context value.</p>
      </div>
    </ExampleUserContext.Provider>
  )
}

function ThemePreview() {
  const { theme } = useContext(ExampleThemeContext)
  const isDark = theme === 'dark'

  return (
    <div className={`mt-4 border p-5 ${isDark ? 'border-[#243d35] bg-[#243d35] text-[#f5f0e8]' : 'border-[#ded7ca] bg-[#faf8f3] text-[#292d2b]'}`}>
      The shared theme is <strong>{theme}</strong>.
    </div>
  )
}

function ThemeExample() {
  const [theme, setTheme] = useState('light')
  const isDark = theme === 'dark'

  return (
    <ExampleThemeContext.Provider value={{ theme, setTheme }}>
      <div className="border border-[#ded7ca] bg-[#faf8f3] p-5">
        <p className="text-sm leading-6 text-[#62645e]">The button changes state in this parent. ThemePreview reads the value from context.</p>
        <button
          type="button"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="mt-4 bg-[#243d35] px-3 py-2 text-xs font-semibold text-white hover:bg-[#355448]"
        >
          Switch to {isDark ? 'light' : 'dark'} preview
        </button>
        <ThemePreview />
      </div>
    </ExampleThemeContext.Provider>
  )
}

function Examples() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <PageIntro
        label="LEARN BY EXAMPLE"
        title="Follow the value."
        description="Compare passing props with reading context, then try changing shared username and theme values yourself."
      />

      <section className="grid gap-8 border-b border-[#ded7ca] py-9 md:grid-cols-2 md:gap-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">EXAMPLE 01 / PROP DRILLING</p>
          <h2 className="mt-3 font-serif text-2xl text-[#243d35]">Pass it through each layer</h2>
          <p className="mt-3 text-sm leading-7 text-[#62645e]">Child does not need the name, but it must accept the prop just to pass it to Grandchild.</p>
          <CodeBlock title="Without context">{`function Parent() {
  const name = 'Sam';
  return <Child name={name} />;
}

function Child({ name }) {
  return <Grandchild name={name} />;
}

function Grandchild({ name }) {
  return <p>Hello, {name}</p>;
}`}</CodeBlock>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">THE CONTEXT VERSION</p>
          <h2 className="mt-3 font-serif text-2xl text-[#243d35]">Read it where it’s used</h2>
          <p className="mt-3 text-sm leading-7 text-[#62645e]">The provider makes name available; Grandchild can read it without Child passing it along.</p>
          <CodeBlock title="With context">{`const NameContext = createContext(null);

<NameContext.Provider value="Sam">
  <Child />
</NameContext.Provider>

function Grandchild() {
  const name = useContext(NameContext);
  return <p>Hello, {name}</p>;
}`}</CodeBlock>
        </div>
      </section>

      <section className="grid gap-8 border-b border-[#ded7ca] py-9 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">EXAMPLE 02 / SHARED USERNAME</p>
          <h2 className="mt-3 font-serif text-2xl text-[#243d35]">One name, two components</h2>
          <p className="mt-3 text-sm leading-7 text-[#62645e]">Navbar and Profile read the same name from a provider. Change it in Profile and watch both places update.</p>
        </div>
        <UsernameExample />
      </section>

      <section className="grid gap-8 py-9 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">EXAMPLE 03 / SHARED THEME</p>
          <h2 className="mt-3 font-serif text-2xl text-[#243d35]">A theme every child can read</h2>
          <p className="mt-3 text-sm leading-7 text-[#62645e]">A parent changes theme state and provides it. The preview reads the value and changes its own background and text colors.</p>
        </div>
        <div>
          <ThemeExample />
          <CodeBlock title="The same pattern">{`const [theme, setTheme] = useState('light');

<ThemeContext.Provider value={{ theme, setTheme }}>
  <Navbar />
  <Page />
</ThemeContext.Provider>

const { theme } = useContext(ThemeContext);`}</CodeBlock>
        </div>
      </section>
    </div>
  )
}

export default Examples
