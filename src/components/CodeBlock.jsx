function CodeBlock({ title, children }) {
  return (
    <figure className="my-4 overflow-hidden border border-[#30483e] bg-[#263d35]">
      {title && (
        <figcaption className="border-b border-white/15 px-4 py-2 font-mono text-[11px] text-[#c5cabb]">
          {title}
        </figcaption>
      )}
      <pre className="overflow-x-auto p-4 text-xs leading-6 text-[#f5f0e8]">
        <code>{children}</code>
      </pre>
    </figure>
  )
}

export default CodeBlock
