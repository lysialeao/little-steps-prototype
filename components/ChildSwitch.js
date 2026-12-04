"use client"

import { selectChild, useStore } from "../lib/store"

export function ChildSwitch() {
  const { state, setChild } = useStore()
  const active = selectChild(state)
  return (
    <div className="avatars" role="group" aria-label="Filhos">
      {state.children.map((child) => (
        <button
          key={child.id}
          type="button"
          className={child.id}
          aria-pressed={child.id === active.id}
          onClick={() => setChild(child.id)}
        >
          <span className={`avatar ${child.id}`}>{child.name.slice(0, 1)}</span>
          {child.name}
        </button>
      ))}
    </div>
  )
}
