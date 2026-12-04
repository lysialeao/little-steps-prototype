"use client"

import { useState } from "react"
import { ChildSwitch } from "../../../components/ChildSwitch"
import { DayClock } from "../../../components/DayClock"
import { Shell } from "../../../components/Shell"
import { WeekBoard } from "../../../components/WeekBoard"
import { iso, PERIODS, formatLong } from "../../../lib/dates"
import { selectChild, uid, useStore } from "../../../lib/store"

export default function AgendaPage() {
  const { state, addEvent, deleteEvent } = useStore()
  const child = selectChild(state)
  const [title, setTitle] = useState("")
  const [date, setDate] = useState(() => iso(new Date()))
  const [time, setTime] = useState("09:00")
  const [period, setPeriod] = useState("manha")
  const [error, setError] = useState("")
  const events = state.events.filter((item) => item.childId === child.id).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))

  return (
    <Shell area="pais">
      <header className="page-head">
        <p className="eyebrow">Agenda</p>
        <h1>Casa e escola</h1>
        <p className="muted">O relógio marca manhã, tarde e noite. A escola entra na mesma semana da rotina.</p>
      </header>
      <div className="page-switch" style={{ marginBottom: "0.8rem" }}><ChildSwitch /></div>
      <div className="split">
        <DayClock />
        <form
          className="card form"
          onSubmit={(event) => {
            event.preventDefault()
            if (!title.trim()) {
              setError("Dê um nome para o evento.")
              return
            }
            addEvent({ id: uid("escola"), childId: child.id, title: title.trim(), date, time, period })
            setTitle("")
            setError("")
          }}
        >
          <h2>Evento da escola</h2>
          <label>Nome
            <input value={title} onChange={(event) => setTitle(event.target.value)} />
          </label>
          {error ? <p className="error" role="alert">{error}</p> : null}
          <label>Data
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label>Horário
            <input type="time" value={time} onChange={(event) => setTime(event.target.value)} />
          </label>
          <label>Período
            <select value={period} onChange={(event) => setPeriod(event.target.value)}>
              {PERIODS.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
            </select>
          </label>
          <button className="btn btn-primary" type="submit">Colocar na agenda</button>
        </form>
      </div>
      <div className="stack" style={{ marginTop: "0.9rem" }}>
        <h2>Semana de {child.name}</h2>
        <WeekBoard detailed />
        <h2>Próximos da escola</h2>
        {events.map((item) => (
          <article className="event-row" key={item.id}>
            <span className="icon-tile">🏫</span>
            <div className="stack">
              <strong>{item.title}</strong>
              <p className="muted">{formatLong(item.date)} · {item.time}</p>
              <button type="button" className="btn btn-ghost" onClick={() => deleteEvent(item.id)}>Remover</button>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  )
}
