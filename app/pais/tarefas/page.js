"use client"

import { useState } from "react"
import { ChildSwitch } from "../../../components/ChildSwitch"
import { Shell } from "../../../components/Shell"
import { iso, PERIODS } from "../../../lib/dates"
import { selectChild, uid, useStore } from "../../../lib/store"

const ICONS = ["⭐", "🦷", "👕", "🥣", "📚", "🎒", "📖", "🧹", "⚽", "🎨", "🛏️", "🍎"]
const EMPTY = {
  title: "",
  icon: "⭐",
  category: "Casa",
  period: "tarde",
  time: "16:00",
  points: 10,
  skill: "autonomia",
  confirm: "responsavel",
  days: "todos",
  stepsText: "",
}

export default function TasksPage() {
  const { state, saveTask, deleteTask } = useStore()
  const child = selectChild(state)
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState("")
  const tasks = state.tasks.filter((item) => item.childId === child.id).sort((a, b) => a.sort - b.sort)

  function edit(item) {
    setError("")
    setDraft({ ...item, stepsText: item.steps.join("\n") })
  }

  function save(event) {
    event.preventDefault()
    if (!draft.title.trim()) {
      setError("Dê um nome para a tarefa.")
      return
    }
    const steps = draft.stepsText.split("\n").map((item) => item.trim()).filter(Boolean)
    const max = Math.max(0, ...tasks.map((item) => item.sort))
    saveTask({
      id: draft.id || uid("tarefa"),
      childId: child.id,
      title: draft.title.trim(),
      icon: draft.icon,
      category: draft.category,
      period: draft.period,
      time: draft.time,
      points: Number(draft.points) || 0,
      skill: draft.skill,
      confirm: draft.confirm,
      days: draft.days,
      steps: steps.length ? steps : ["Fazer a atividade"],
      sort: draft.sort || max + 10,
      status: draft.status || "todo",
      date: draft.date || iso(new Date()),
      durationSec: draft.durationSec || 20,
      chosen: draft.chosen || null,
      approvedBy: draft.approvedBy || null,
    })
    setDraft(null)
  }

  return (
    <Shell area="pais">
      <header className="page-head">
        <p className="eyebrow">Tarefas</p>
        <h1>Rotina de {child.name}</h1>
      </header>
      <div className="page-switch" style={{ marginBottom: "0.8rem" }}><ChildSwitch /></div>
      <div className="stack">
        {draft ? (
          <form className="card form" onSubmit={save}>
            <h2>{draft.id ? "Editar tarefa" : "Nova tarefa"}</h2>
            <label>Título
              <input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
            </label>
            {error ? <p className="error" role="alert">{error}</p> : null}
            <div>
              <span>Ícone</span>
              <div className="icon-picker">
                {ICONS.map((icon) => (
                  <button type="button" key={icon} aria-label={icon} aria-pressed={draft.icon === icon} onClick={() => setDraft({ ...draft, icon })}>{icon}</button>
                ))}
              </div>
            </div>
            <label>Categoria
              <select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}>
                {["Cuidado", "Escola", "Casa", "Brincar"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Período
              <select value={draft.period} onChange={(event) => setDraft({ ...draft, period: event.target.value })}>
                {PERIODS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
            <label>Horário
              <input type="time" value={draft.time} onChange={(event) => setDraft({ ...draft, time: event.target.value })} />
            </label>
            <label>Pontos
              <input type="number" min="0" value={draft.points} onChange={(event) => setDraft({ ...draft, points: event.target.value })} />
            </label>
            <label>Habilidade
              <select value={draft.skill} onChange={(event) => setDraft({ ...draft, skill: event.target.value })}>
                {child.skills.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
            <label>Confirmação
              <select value={draft.confirm} onChange={(event) => setDraft({ ...draft, confirm: event.target.value })}>
                <option value="responsavel">Responsável confirma</option>
                <option value="confianca">Confiança, vale na hora</option>
              </select>
            </label>
            <label>Recorrência
              <select value={draft.days} onChange={(event) => setDraft({ ...draft, days: event.target.value })}>
                <option value="todos">Todo dia</option>
                <option value="aula">Dias de aula</option>
                <option value="hoje">Só hoje</option>
              </select>
            </label>
            <label>Etapas, uma por linha
              <textarea value={draft.stepsText} onChange={(event) => setDraft({ ...draft, stepsText: event.target.value })} />
            </label>
            <div className="row">
              <button className="btn btn-primary" type="submit">Salvar</button>
              <button className="btn btn-ghost" type="button" onClick={() => setDraft(null)}>Cancelar</button>
            </div>
          </form>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => { setError(""); setDraft({ ...EMPTY }) }}>Nova tarefa</button>
        )}
        {tasks.map((item) => (
          <article className="task-row" key={item.id}>
            <span className="icon-tile" aria-hidden="true">{item.icon}</span>
            <div className="stack">
              <strong>{item.title}</strong>
              <p className="muted">{item.time} · {item.points} pontos · {item.days === "aula" ? "Dias de aula" : item.days === "hoje" ? "Só hoje" : "Todo dia"}</p>
              <div className="row">
                <button type="button" className="btn btn-ghost" onClick={() => edit(item)}>Editar</button>
                <button type="button" className="btn btn-ghost" onClick={() => deleteTask(item.id)}>Excluir</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  )
}
