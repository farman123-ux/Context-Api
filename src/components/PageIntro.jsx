function PageIntro({ label, title, description }) {
  return (
    <header className="border-b border-[#ded7ca] pb-7">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b76e52]">{label}</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-[#243d35] sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#62645e] sm:text-base">{description}</p>
    </header>
  )
}

export default PageIntro
