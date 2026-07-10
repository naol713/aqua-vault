import { useState, useEffect } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/70 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">AV</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            Aqua<span className="text-cyan-400">Vault</span>
          </span>
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Technology', 'Reviews'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-slate-300 hover:text-white transition-colors tracking-wide"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#preorder"
          className="relative group text-sm font-semibold tracking-widest uppercase text-white px-6 py-2.5 rounded-full overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative z-10">Pre-order Now</span>
        </a>
      </nav>
    </header>
  )
}
