"use client"

import Link from "next/link"
import { useStore, selectChild } from "../../lib/store"
import { Shell } from "../../components/Shell"
import { DayClock } from "../../components/DayClock"
import { PERIODS, formatLong, iso, occursOn } from "../../lib/dates"

const STATUS = {
  todo: "A fazer",
  doing: "Agora",
  waiting: "Aguardando",
  done: "Feita",
  help: "Pediu ajuda",
}

export default function ChildDayPage() {
  const { state } = useStore()
  const child = selectChild(state)
  const today = iso(new Date())
  const tasks = state.tasks
    .filter((item) => item.childId === child.id && occursOn(item, today))
    .sort((a, b) => a.sort - b.sort)
  const hero = tasks.find((item) => ["todo", "doing", "help"].includes(item.status))
  const events = state.events.filter((item) => item.childId === child.id && item.date === today)
  const upcoming = state.events
    .filter((item) => item.childId === child.id && item.date > today)
    .sort((a, b) => a.date.localeCompare(b.date))[0]

  return (
    <Shell area="crianca">
      <header className="page-head">
        <p className="eyebrow">Meu dia</p>
        <h1>Olá, {child.name}</h1>
        <p className="muted">{formatLong(today)} · {child.points} pontos</p>
      </header>
      <div className="day-grid">
        <div className="stack">
          {hero ? <Hero task={hero} /> : (
            <section className="hero">
              <h2>O dia está em dia.</h2>
              <p className="muted">Quando a família confirmar, os pontos entram no seu caminho.</p>
              <Link className="btn btn-primary" href="/crianca/progresso">Ver meu progresso</Link>
            </section>
          )}
          <Link className="btn btn-ghost is-extra" href="/crianca/ordem">Eu escolho a ordem da manhã</Link>
        </div>
        <div className="stack is-extra">
          <DayClock size="sm" />
          {PERIODS.map((period) => {
            const mine = tasks.filter((item) => item.period === period.id)
            const school = events.filter((item) => item.period === period.id)
            if (!mine.length && !school.length) return null
            return (
              <section className="period" key={period.id}>
                <h3>{period.label}</h3>
                {mine.map((item) => <TaskLink key={item.id} task={item} />)}
                {school.map((item) => (
                  <article className="event-row" key={item.id}>
                    <span className="icon-tile">🏫</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p className="muted">{item.time} · Escola</p>
                    </div>
                  </article>
                ))}
              </section>
            )
          })}
          {upcoming ? <p className="muted">Depois, na escola: {upcoming.title}.</p> : null}
        </div>
      </div>
    </Shell>
  )
}

function Hero({ task }) {
  const href = task.choices && !task.chosen ? `/crianca/escolher/${task.id}` : `/crianca/tarefa/${task.id}`
  const label = task.choices && !task.chosen ? "Eu escolho" : task.status === "help" ? "Continuar" : "Começar"
  return (
    <section className="hero">
      <div className="hero-top">
        <span className="icon-tile" aria-hidden="true">{task.icon}</span>
        <div>
          <p className="eyebrow">{task.time} · {task.category}</p>
          <h2>{task.title}</h2>
        </div>
      </div>
      <div className="chips">
        <span className={`pill pill-${task.status}`}>{STATUS[task.status]}</span>
        <span className="pill">{task.points} pontos</span>
        {task.confirm === "confianca" ? <span className="pill">Vale na hora</span> : null}
      </div>
      <Link className="btn btn-primary btn-block" href={href}>{label}</Link>
    </section>
  )
}

function TaskLink({ task }) {
  const href = task.status === "done" || task.status === "waiting"
    ? `/crianca/tarefa/${task.id}`
    : task.choices && !task.chosen ? `/crianca/escolher/${task.id}` : `/crianca/tarefa/${task.id}`
  return (
    <Link className="task-row" href={href}>
      <span className="icon-tile" aria-hidden="true">{task.icon}</span>
      <div>
        <strong>{task.title}</strong>
        <p className="muted">{task.time} · {STATUS[task.status]}</p>
      </div>
    </Link>
  )
}
