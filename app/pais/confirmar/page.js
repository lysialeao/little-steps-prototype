"use client"

import { ChildSwitch } from "../../../components/ChildSwitch"
import { Shell } from "../../../components/Shell"
import { selectChild, useStore } from "../../../lib/store"

export default function ConfirmPage() {
  const { state, confirmTask, confirmAll, resolveHelp } = useStore()
  const child = selectChild(state)
  const items = state.tasks.filter((item) => item.childId === child.id && (item.status === "waiting" || item.status === "help"))
  const waiting = items.filter((item) => item.status === "waiting").length

  return (
    <Shell area="pais">
      <header className="page-head">
        <p className="eyebrow">Fila de confirmação</p>
        <h1>{child.name}</h1>
      </header>
      <div className="page-switch" style={{ marginBottom: "0.8rem" }}><ChildSwitch /></div>
      <div className="stack">
        <button type="button" className="btn btn-primary" disabled={!waiting} onClick={() => confirmAll(child.id)}>
          Confirmar todas de {child.name}
        </button>
        {items.length ? items.map((item) => (
          <article className="card stack" key={item.id}>
            <div className="hero-top">
              <span className="icon-tile" aria-hidden="true">{item.icon}</span>
              <div>
                <h2>{item.title}</h2>
                <p className="muted">{item.time} · {item.points} pontos · {item.status === "help" ? "Pediu ajuda" : "Enviada para confirmar"}</p>
              </div>
            </div>
            {item.status === "help" ? (
              <>
                <p>A ajuda não reduz pontos nem a mesada.</p>
                <button type="button" className="btn btn-clay" onClick={() => resolveHelp(item.id)}>Já ajudei</button>
              </>
            ) : (
              <button type="button" className="btn btn-primary" onClick={() => confirmTask(item.id)}>Confirmar</button>
            )}
          </article>
        )) : <p className="card" style={{ padding: "1rem" }}>A fila desta criança está vazia.</p>}
      </div>
    </Shell>
  )
}
