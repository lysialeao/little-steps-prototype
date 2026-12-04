"use client"

import Link from "next/link"
import { Shell } from "../../../components/Shell"
import { iso, occursOn } from "../../../lib/dates"
import { selectChild, useStore } from "../../../lib/store"

export default function OrderPage() {
  const { state, makeNext } = useStore()
  const child = selectChild(state)
  const today = iso(new Date())
  const tasks = state.tasks
    .filter((item) => item.childId === child.id && item.period === "manha" && occursOn(item, today) && ["todo", "doing", "help"].includes(item.status))
    .sort((a, b) => a.sort - b.sort)

  return (
    <Shell area="crianca">
      <header className="page-head">
        <p className="eyebrow">Eu escolho</p>
        <h1>Ordem da manhã</h1>
        <p className="muted">Toque na atividade que você quer fazer agora. As outras esperam.</p>
      </header>
      <div className="stack">
        {tasks.length ? tasks.map((item, index) => (
          <button key={item.id} type="button" className="task-row" onClick={() => makeNext(item.id)}>
            <span className="icon-tile" aria-hidden="true">{item.icon}</span>
            <div>
              <strong>{index === 0 ? "Agora: " : ""}{item.title}</strong>
              <p className="muted">{item.time}</p>
            </div>
          </button>
        )) : <p className="card" style={{ padding: "1rem" }}>A manhã já está encaminhada.</p>}
        <Link className="btn btn-ghost" href="/crianca">Voltar ao meu dia</Link>
      </div>
    </Shell>
  )
}
