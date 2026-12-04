"use client"

import { useEffect, useState } from "react"
import { PERIODS, dayProgress } from "../lib/dates"

export function DayClock({ size = "lg" }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])
  const { t, period } = dayProgress(now)
  const r = 78
  const c = 2 * Math.PI * r
  const offset = c * (1 - t)
  const angle = ((-90 + t * 360) * Math.PI) / 180
  const cx = 100 + Math.cos(angle) * r
  const cy = 100 + Math.sin(angle) * r

  return (
    <div className={`clock card ${size === "sm" ? "sm" : ""}`}>
      <svg viewBox="0 0 200 200" role="img" aria-label={`Agenda do dia, período da ${PERIODS.find((item) => item.id === period).label.toLowerCase()}`}>
        <circle cx="100" cy="100" r={r} fill="none" stroke="var(--line)" strokeWidth="12" />
        <circle
          className="day-arc"
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          style={{ "--c": c, "--offset": offset, strokeDashoffset: offset }}
          transform="rotate(-90 100 100)"
        />
        <circle className="pulse" cx={cx} cy={cy} r="7" fill="var(--clay)" />
        <text x="100" y="96" textAnchor="middle" fill="var(--muted)" fontSize="13" fontWeight="800">AGORA</text>
        <text x="100" y="122" textAnchor="middle" fill="var(--ink)" fontSize="22" fontWeight="800">
          {PERIODS.find((item) => item.id === period).label}
        </text>
      </svg>
      <div className="legend">
        {PERIODS.map((item) => (
          <span className="pill" data-on={item.id === period} key={item.id}>{item.label}</span>
        ))}
      </div>
    </div>
  )
}
