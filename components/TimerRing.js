"use client"

import { useEffect, useRef, useState } from "react"
import { formatClock } from "../lib/dates"

export function TimerRing({ total, running, onDone, caption }) {
  const [remaining, setRemaining] = useState(total)
  const done = useRef(onDone)
  done.current = onDone
  const size = 220
  const r = 86
  const c = 2 * Math.PI * r
  const progress = total === 0 ? 1 : (total - remaining) / total
  const offset = c * (1 - progress)

  useEffect(() => { setRemaining(total) }, [total])

  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => {
      setRemaining((value) => {
        if (value <= 0) return 0
        if (value === 1) {
          done.current?.()
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [running])

  return (
    <div className="clock">
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={remaining === 0 ? "Tempo da atividade encerrado" : "Relógio da atividade"}>
        <circle cx="110" cy="110" r={r} fill="none" stroke="var(--line)" strokeWidth="14" />
        <circle
          cx="110"
          cy="110"
          r={r}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform="rotate(-90 110 110)"
        />
        <text x="110" y="118" textAnchor="middle" className="ring-copy" fill="var(--ink)" fontSize="42" fontWeight="800">
          {formatClock(remaining)}
        </text>
      </svg>
      {caption ? <p className="muted">{caption}</p> : null}
    </div>
  )
}
