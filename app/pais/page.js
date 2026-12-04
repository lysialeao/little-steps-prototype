"use client"

import Link from "next/link"
import { ChildSwitch } from "../../components/ChildSwitch"
import { Shell } from "../../components/Shell"
import { WeekBoard } from "../../components/WeekBoard"
import { iso, occursOn, formatWhen } from "../../lib/dates"
import { selectChild, useStore } from "../../lib/store"

export default function ParentHomePage() {
  const { state } = useStore()
  const child = selectChild(state)
  const today = iso(new Date())
  const todayTasks = state.tasks.filter((item) => item.childId === child.id && occursOn(item, today))
  const done = todayTasks.filter((item) => item.status === "done").length
  const pending = todayTasks.filter((item) => item.status === "todo" || item.status === "doing").length
  const queue = state.tasks.filter((item) => item.childId === child.id && (item.status === "waiting" || item.status === "help"))
  const history = state.history.filter((item) => item.childId === child.id).slice(0, 4)

  return (
    <Shell area="pais">
      <header className="page-head">
        <p className="eyebrow">Painel da semana</p>
        <h1>{child.name}</h1>
        <p className="muted">{child.grade} · {child.points} pontos</p>
      </header>
      <div className="page-switch" style={{ marginBottom: "0.8rem" }}><ChildSwitch /></div>
      <div className="stats">
        <article className="stat"><span className="muted">Feitas hoje</span><strong>{done}</strong></article>
        <article className="stat"><span className="muted">A fazer</span><strong>{pending}</strong></article>
        <article className="stat"><span className="muted">Na fila</span><strong>{queue.length}</strong></article>
      </div>
      <section className="stack is-extra" style={{ marginTop: "0.9rem" }}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
          <h2>Semana</h2>
          <Link href="/pais/agenda">Abrir agenda</Link>
        </div>
        <WeekBoard />
      </section>
      <div className="split" style={{ marginTop: "0.9rem" }}>
        <section className="stack">
          <h2>Para confirmar</h2>
          {queue.length ? queue.slice(0, 3).map((item) => (
            <article className="queue-card" key={item.id}>
              <span className="icon-tile" aria-hidden="true">{item.icon}</span>
              <div>
                <strong>{item.title}</strong>
                <p className="muted">{item.status === "help" ? "Pediu ajuda" : "Aguardando confirmação"}</p>
              </div>
            </article>
          )) : <p className="card" style={{ padding: "1rem" }}>Nada esperando confirmação.</p>}
          <Link className="btn btn-primary" href="/pais/confirmar">Abrir a fila</Link>
        </section>
        <section className="stack is-extra">
          <h2>Quem registrou</h2>
          <ul className="history card" style={{ padding: "1rem" }}>
            {history.map((item) => (
              <li key={item.id}>
                <span>{item.title}</span>
                <span className="muted">{item.by} · {formatWhen(item.at)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Shell>
  )
}
