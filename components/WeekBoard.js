"use client"

import { iso, occursOn, statusOn, weekDates, weekdayLabel } from "../lib/dates"
import { selectChild, useStore } from "../lib/store"

const STATUS = {
  todo: "A fazer",
  doing: "Agora",
  waiting: "Aguardando",
  done: "Feita",
  help: "Pediu ajuda",
}

export function WeekBoard({ detailed = false }) {
  const { state } = useStore()
  const child = selectChild(state)
  const todayIso = iso(new Date())
  const days = weekDates(todayIso)

  return (
    <div className="week" role="list">
      {days.map((day) => {
        const tasks = state.tasks
          .filter((item) => item.childId === child.id && occursOn(item, day))
          .sort((a, b) => a.sort - b.sort)
        const events = state.events.filter((item) => item.childId === child.id && item.date === day)
        const counts = tasks.reduce((acc, item) => {
          const status = statusOn(item, day, todayIso)
          acc[status] = (acc[status] || 0) + 1
          return acc
        }, {})
        return (
          <section role="listitem" key={day} className={day === todayIso ? "is-today" : ""}>
            <header>
              <span>{weekdayLabel(day)}</span>
              <strong>{Number(day.slice(-2))}</strong>
            </header>
            {events.map((event) => (
              <p className="mini" key={event.id}><strong>Escola.</strong> {event.time} {event.title}</p>
            ))}
            {detailed ? tasks.map((item) => {
              const status = statusOn(item, day, todayIso)
              return <p className="mini" key={item.id}>{item.time} {item.title} · {STATUS[status]}</p>
            }) : (
              <p className="mini">{summary(day, todayIso, tasks.length, counts)}</p>
            )}
          </section>
        )
      })}
    </div>
  )
}

function summary(day, today, total, counts) {
  if (!total) return "Sem rotina"
  if (day < today) return "Rotina feita"
  if (day > today) return "Rotina prevista"
  const open = (counts.todo || 0) + (counts.doing || 0)
  const queue = (counts.waiting || 0) + (counts.help || 0)
  return `${counts.done || 0} feitas · ${open} a fazer · ${queue} na fila`
}
