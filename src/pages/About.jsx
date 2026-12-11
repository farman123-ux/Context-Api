import PageIntro from '../components/PageIntro'

const objectives = [
  'Explain createContext, Provider, and useContext in your own words.',
  'Recognize prop drilling and know when context can help.',
  'Share authentication and card data between separate pages.',
  'Build confidence by reading and changing simple React code.',
]

function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <PageIntro
        label="ABOUT CONTEXTHUB"
        title="Learn by seeing context at work."
        description="ContextHub is a small educational project for React beginners. It explains Context API with plain language, short examples, and a working multi-page app."
      />

      <div className="grid gap-10 py-9 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <section>
          <h2 className="font-serif text-2xl text-[#243d35]">What Context API does</h2>
          <p className="mt-4 text-sm leading-7 text-[#62645e]">
            React Context lets a parent component make a value available to
            components further down the tree. A provider supplies the value;
            components read it with <code className="bg-[#eee9df] px-1 text-[#243d35]">useContext</code>.
            That can save passing props through components that do not use them.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#62645e]">
            Context is not a replacement for every prop. For a value used by a
            parent and its direct child, a regular prop is usually easier to
            follow.
          </p>
        </section>
        <aside className="border-l-2 border-[#b76e52] bg-[#eee9df] p-5 sm:p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#b76e52]">WHY THIS PROJECT?</p>
          <h2 className="mt-3 font-serif text-2xl text-[#243d35]">A real app makes shared state concrete.</h2>
          <p className="mt-3 text-sm leading-6 text-[#62645e]">
            Instead of stopping at a diagram, this project uses contexts for a
            demo account, card collection, and contact form. You can follow one
            value from its provider to the components that need it.
          </p>
        </aside>
      </div>

      <section className="border-t border-[#ded7ca] py-8">
        <h2 className="font-serif text-2xl text-[#243d35]">What you’ll practice</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {objectives.map((objective, index) => (
            <li key={objective} className="flex gap-3 border-t border-[#ded7ca] py-4">
              <span className="font-mono text-xs text-[#b76e52]">0{index + 1}</span>
              <span className="text-sm leading-6 text-[#62645e]">{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[#ded7ca] py-8">
        <h2 className="font-serif text-2xl text-[#243d35]">Tools in this project</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['React', 'Build the interface with function components.'],
            ['JavaScript', 'Keep the examples familiar and readable.'],
            ['Vite', 'Run a quick local development server.'],
            ['Tailwind CSS', 'Style the pages with utility classes.'],
            ['React Router', 'Move between pages without a full reload.'],
            ['Context API', 'Share app data between components.'],
          ].map(([name, description]) => (
            <div key={name} className="border-t border-[#b76e52] bg-[#faf8f3] p-4">
              <h3 className="font-semibold text-[#243d35]">{name}</h3>
              <p className="mt-2 text-xs leading-5 text-[#62645e]">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
