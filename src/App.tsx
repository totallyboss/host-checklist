import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import confetti from 'canvas-confetti'
import { CHECKLIST_ITEMS } from './checklist'
import './App.css'

const STORAGE_KEY = 'host-checklist:checked'

function loadChecked(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

const CONFETTI_COLORS = ['#ffb3c6', '#b8e0d2', '#ffe5a0', '#c9c1ff', '#a8d8ff']
const CELEBRATION_MESSAGE = 'The meeting is ready to go, outstanding job!'
const CELEBRATION_RAIN_MS = 2200
const CELEBRATION_BANNER_MS = 4500

function App() {
  const [checked, setChecked] = useState<Record<string, boolean>>(loadChecked)
  const [showCelebration, setShowCelebration] = useState(false)
  const wasAllCompleteRef = useRef(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
  }, [checked])

  const displayNumbers = useMemo(() => {
    const numbers: Record<string, string> = {}
    let mainCount = 0
    let subCount = 0
    for (const item of CHECKLIST_ITEMS) {
      if (item.indent) {
        subCount += 1
        numbers[item.id] = `${mainCount}${String.fromCharCode(96 + subCount)}`
      } else {
        mainCount += 1
        subCount = 0
        numbers[item.id] = `${mainCount}`
      }
    }
    return numbers
  }, [])

  const total = CHECKLIST_ITEMS.length
  const doneCount = useMemo(
    () => CHECKLIST_ITEMS.reduce((n, item) => n + (checked[item.id] ? 1 : 0), 0),
    [checked],
  )
  const progress = total === 0 ? 0 : doneCount / total

  const fireConfetti = useCallback(
    (originY: number) => {
      if (prefersReducedMotion) return
      confetti({
        particleCount: 40,
        spread: 55,
        startVelocity: 28,
        gravity: 1,
        scalar: 0.8,
        ticks: 120,
        origin: { x: 0.9, y: originY },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      })
    },
    [prefersReducedMotion],
  )

  const fireConfettiRain = useCallback(() => {
    if (prefersReducedMotion) return
    const end = Date.now() + CELEBRATION_RAIN_MS
    const frame = () => {
      for (let i = 0; i < 3; i++) {
        confetti({
          particleCount: 6,
          startVelocity: 55,
          spread: 90,
          angle: 90,
          gravity: 1.6,
          scalar: 1.2,
          ticks: 420,
          origin: { x: Math.random(), y: -0.05 },
          colors: CONFETTI_COLORS,
          disableForReducedMotion: true,
        })
      }
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [prefersReducedMotion])

  useEffect(() => {
    const isAllComplete = total > 0 && doneCount === total
    if (isAllComplete && !wasAllCompleteRef.current) {
      wasAllCompleteRef.current = true
      setShowCelebration(true)
      fireConfettiRain()
    } else if (!isAllComplete) {
      wasAllCompleteRef.current = false
    }
  }, [doneCount, total, fireConfettiRain])

  useEffect(() => {
    if (!showCelebration) return
    const hideTimer = setTimeout(() => setShowCelebration(false), CELEBRATION_BANNER_MS)
    return () => clearTimeout(hideTimer)
  }, [showCelebration])

  const toggleItem = useCallback(
    (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
      const originY = e.currentTarget.getBoundingClientRect().top / window.innerHeight
      setChecked((prev) => {
        const nextValue = !prev[id]
        if (nextValue) {
          fireConfetti(originY)
        }
        return { ...prev, [id]: nextValue }
      })
    },
    [fireConfetti],
  )

  const resetAll = useCallback(() => {
    setChecked({})
    setShowCelebration(false)
  }, [])

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-heading">
            <h1>Host Checklist</h1>
            <span className="progress-label">
              {doneCount} / {total} done
            </span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={total}>
            <motion.div
              className="progress-fill"
              animate={{ width: `${progress * 100}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {showCelebration ? (
          <motion.div
            className="celebration"
            role="status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.15 } }}
            exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeOut' } }}
          >
            <motion.div
              className="celebration-card"
              initial={{ opacity: 0, scale: 0.7, y: 16 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { type: 'spring', stiffness: 500, damping: 20 },
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: -8,
                transition: { duration: 0.9, ease: 'easeOut' },
              }}
            >
              <span className="celebration-emoji">🎉</span>
              <h2 className="celebration-heading">All done</h2>
              <p className="celebration-text">{CELEBRATION_MESSAGE}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main className="list-wrap">
        <ul className="checklist">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = !!checked[item.id]
            return (
              <li key={item.id} className={item.indent ? 'row indent' : 'row'}>
                {item.heading ? <h2 className="section-heading">{item.heading}</h2> : null}
                <button
                  type="button"
                  className={isChecked ? 'item checked' : 'item'}
                  onClick={(e) => toggleItem(item.id, e)}
                  aria-pressed={isChecked}
                >
                  <span className="item-number">{displayNumbers[item.id]}</span>
                  <span className="checkbox">
                    <AnimatePresence initial={false} mode="wait">
                      {isChecked ? (
                        <motion.svg
                          key="check"
                          viewBox="0 0 24 24"
                          initial={{ scale: 0, rotate: -20, opacity: 0 }}
                          animate={{ scale: 1, rotate: 0, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        >
                          <path
                            d="M5 13l4 4L19 7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </motion.svg>
                      ) : null}
                    </AnimatePresence>
                  </span>
                  <span className="item-text">
                    <span className="item-label">{item.label}</span>
                    {item.note ? <span className="item-note">{item.note}</span> : null}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </main>

      <footer className="footer">
        <button type="button" className="reset-btn" onClick={resetAll}>
          Reset checklist
        </button>
      </footer>
    </div>
  )
}

export default App
