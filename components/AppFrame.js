"use client"

import { useStore } from "../lib/store"

const OPTIONS = [
  { id: "mobile", label: "Celular" },
  { id: "desktop", label: "Computador" },
  { id: "auto", label: "Automático" },
]

export function AppFrame({ children }) {
  const { state, ready, setPrefs } = useStore()
  return (
    <div className="stage">
      <div className="chrome">
        <span className="chrome-label">Protótipo</span>
        <div className="seg" role="group" aria-label="Visualização">
          {OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={state.prefs.layout === option.id}
              onClick={() => setPrefs({ layout: option.id })}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="device">
        {ready ? children : <div className="splash">Little Steps</div>}
        <div className="toasts" aria-live="polite">
          {state.toasts.map((item) => (
            <div className="toast" role="status" key={item.id}>{item.message}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
