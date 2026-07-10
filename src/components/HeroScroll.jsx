import { useRef, useEffect, useState } from 'react'

// ═══════════════════════════════════════════════════════════════════════
// ★ PASTE YOUR FRAME FILENAMES HERE ★
// After unzipping into public/frames/, copy the list from your folder
// and paste it into this array. The order in your filesystem is the
// order the animation will play — sort by name if needed.
// ═══════════════════════════════════════════════════════════════════════
const FRAME_FILES = [
  'ezgif-frame-001.png',
  'ezgif-frame-002.png',
  'ezgif-frame-003.png',
  'ezgif-frame-004.png',
  'ezgif-frame-005.png',
  'ezgif-frame-006.png',
  'ezgif-frame-007.png',
  'ezgif-frame-008.png',
  'ezgif-frame-009.png',
  'ezgif-frame-010.png',
  'ezgif-frame-011.png',
  'ezgif-frame-012.png',
  'ezgif-frame-013.png',
  'ezgif-frame-014.png',
  'ezgif-frame-015.png',
  'ezgif-frame-016.png',
  'ezgif-frame-017.png',
  'ezgif-frame-018.png',
  'ezgif-frame-019.png',
  'ezgif-frame-020.png',
  'ezgif-frame-021.png',
  'ezgif-frame-022.png',
  'ezgif-frame-023.png',
  'ezgif-frame-024.png',
  'ezgif-frame-025.png',
  'ezgif-frame-026.png',
  'ezgif-frame-027.png',
  'ezgif-frame-028.png',
  'ezgif-frame-029.png',
  'ezgif-frame-030.png',
  'ezgif-frame-031.png',
  'ezgif-frame-032.png',
  'ezgif-frame-033.png',
  'ezgif-frame-034.png',
  'ezgif-frame-035.png',
  'ezgif-frame-036.png',
  'ezgif-frame-037.png',
  'ezgif-frame-038.png',
  'ezgif-frame-039.png',
  'ezgif-frame-040.png',
  'ezgif-frame-041.png',
  'ezgif-frame-042.png',
  'ezgif-frame-043.png',
  'ezgif-frame-044.png',
  'ezgif-frame-045.png',
  'ezgif-frame-046.png',
  'ezgif-frame-047.png',
  'ezgif-frame-048.png',
  'ezgif-frame-049.png',
  'ezgif-frame-050.png',
  'ezgif-frame-051.png',
  'ezgif-frame-052.png',
  'ezgif-frame-053.png',
  'ezgif-frame-054.png',
  'ezgif-frame-055.png',
  'ezgif-frame-056.png',
  'ezgif-frame-057.png',
  'ezgif-frame-058.png',
  'ezgif-frame-059.png',
  'ezgif-frame-060.png',
  'ezgif-frame-061.png',
  // ── Add new filenames above this line ──
]

// Each frame's scroll distance = this many viewport heights
// With 61 frames and 3vh each, total scroll = ~183vh
const SCROLL_FACTOR = 3

// ─── Overlay text shown at various scroll progress points ───
const OVERLAYS = [
  {
    from: 0,
    to: 0.15,
    lines: [
      { text: 'AQUA VAULT', className: 'text-5xl md:text-8xl font-extrabold tracking-[0.2em] text-white' },
      { text: 'Redefining Hydration', className: 'text-lg md:text-2xl font-light tracking-[0.3em] text-cyan-300/80 mt-4' },
    ],
  },
  {
    from: 0.25,
    to: 0.45,
    lines: [
      { text: 'ENGINEERED', className: 'text-4xl md:text-7xl font-bold tracking-[0.15em] text-white' },
      { text: 'from aerospace-grade titanium', className: 'text-base md:text-xl font-light tracking-widest text-slate-300 mt-3' },
    ],
  },
  {
    from: 0.55,
    to: 0.75,
    lines: [
      { text: '24-HOUR', className: 'text-4xl md:text-7xl font-bold tracking-[0.15em] text-white' },
      { text: 'thermal precision. ice cold. piping hot.', className: 'text-base md:text-xl font-light tracking-widest text-cyan-300/70 mt-3' },
    ],
  },
  {
    from: 0.82,
    to: 1,
    lines: [
      { text: 'ARRIVING', className: 'text-4xl md:text-7xl font-bold tracking-[0.15em] text-white' },
      { text: 'summer 2026', className: 'text-base md:text-xl font-light tracking-widest text-slate-300 mt-3' },
    ],
  },
]

export default function HeroScroll() {
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const rafRef = useRef(null)
  const lastIndexRef = useRef(-1)
  const progressRef = useRef(0)
  const [ready, setReady] = useState(false)
  const [sectionHeight, setSectionHeight] = useState('100vh')

  // ─── Preload all images ───
  useEffect(() => {
    let cancelled = false
    let loaded = 0
    const total = FRAME_FILES.length
    const imgs = new Array(total)

    FRAME_FILES.forEach((file, i) => {
      const img = new Image()
      img.onload = () => {
        loaded++
        if (loaded >= total && !cancelled) setReady(true)
      }
      img.onerror = () => {
        // If one frame fails, still check if we're done
        loaded++
        if (loaded >= total && !cancelled) setReady(true)
      }
      img.src = `/frames/${file}`
      imgs[i] = img
    })

    imagesRef.current = imgs

    return () => {
      cancelled = true
    }
  }, [])

  // ─── Draw a single frame ───
  const drawFrame = (index) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const img = imagesRef.current[index]
    if (!img) return

    // Size canvas to viewport
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Cover fill (object-fit: cover equivalent)
    const imgRatio = img.naturalWidth / img.naturalHeight
    const winRatio = canvas.width / canvas.height
    let sx, sy, sw, sh

    if (imgRatio > winRatio) {
      sh = img.naturalHeight
      sw = sh * winRatio
      sx = (img.naturalWidth - sw) / 2
      sy = 0
    } else {
      sw = img.naturalWidth
      sh = sw / winRatio
      sx = 0
      sy = (img.naturalHeight - sh) / 2
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height)
  }

  // ─── Scroll handler ───
  useEffect(() => {
    if (!ready) return

    const totalFrames = FRAME_FILES.length
    // How much extra scroll space we create (in pixels)
    const extraScrollPx = totalFrames * SCROLL_FACTOR * window.innerHeight
    const totalHeight = window.innerHeight + extraScrollPx
    setSectionHeight(`${totalHeight}px`)

    const onScroll = () => {
      progressRef.current = window.scrollY / (window.innerHeight * SCROLL_FACTOR * totalFrames)
    }

    const tick = () => {
      const progress = Math.min(progressRef.current, 1)
      const index = Math.min(Math.floor(progress * FRAME_FILES.length), FRAME_FILES.length - 1)

      if (index !== lastIndexRef.current && imagesRef.current[index]) {
        lastIndexRef.current = index
        drawFrame(index)
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll() // initial
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [ready])

  // ─── Resize handler ───
  useEffect(() => {
    if (!ready) return

    const onResize = () => {
      // Recalculate section height on resize
      const totalFrames = FRAME_FILES.length
      const extraScrollPx = totalFrames * SCROLL_FACTOR * window.innerHeight
      const totalHeight = window.innerHeight + extraScrollPx
      setSectionHeight(`${totalHeight}px`)
      
      if (lastIndexRef.current >= 0) drawFrame(lastIndexRef.current)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [ready])

  // ─── Get current overlay text based on scroll progress ───
  const getOverlay = () => {
    const p = progressRef.current
    for (const o of OVERLAYS) {
      if (p >= o.from && p <= o.to) return o
    }
    return null
  }

  const overlay = getOverlay()

  return (
    <section className="relative w-full" style={{ height: sectionHeight }}>
      {/* Sticky canvas container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
        {/* Loading spinner */}
        {!ready && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black">
            <div className="w-10 h-10 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
            <p className="mt-6 text-sm tracking-[0.25em] text-slate-400 uppercase">
              Loading frames
            </p>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none z-10" />

        {/* Overlay text */}
        {ready && overlay && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none px-6">
            {overlay.lines.map((line, i) => (
              <p key={i} className={line.className}>
                {line.text}
              </p>
            ))}
          </div>
        )}

        {/* Scroll indicator */}
        {ready && progressRef.current < 0.02 && (
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs tracking-[0.3em] text-white/40 uppercase">Scroll</span>
            <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        )}
      </div>
    </section>
  )
}
