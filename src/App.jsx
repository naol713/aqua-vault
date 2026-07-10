import Header from './components/Header'
import HeroScroll from './components/HeroScroll'
import Features from './components/Features'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <main>
        <HeroScroll />
        <Features />
        {/* Pre-order section anchor */}
        <section id="preorder" className="relative z-10 py-28 px-6 text-center bg-gradient-to-b from-black via-cyan-950/10 to-black">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs tracking-[0.3em] text-cyan-400/70 uppercase">Limited Release</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white tracking-tight">
              Secure Yours Today
            </h2>
            <p className="mt-4 text-slate-400 text-lg leading-relaxed max-w-xl mx-auto">
              First run of 5,000 units. Each engraved with your edition number. Delivery begins Q3 2026.
            </p>
            <button className="mt-10 text-sm font-bold tracking-[0.2em] uppercase text-white px-10 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40">
              Pre-order Now — $249
            </button>
            <p className="mt-4 text-slate-600 text-xs tracking-wide">Free shipping worldwide · Lifetime warranty</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
