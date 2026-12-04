import { money } from "../lib/dates"

export function Jar({ mesada }) {
  const pct = Math.round((mesada.earned / mesada.cap) * 100)
  return (
    <div className="card jar-card">
      <div className="jar" aria-hidden="true">
        <div className="jar-fill" style={{ height: `${pct}%` }} />
      </div>
      <div className="stack">
        <p className="eyebrow">Mesada</p>
        <strong>Cofrinho {money(mesada.earned)} de {money(mesada.cap)}</strong>
        <p className="muted">Combinado da semana: {money(mesada.base)}. Este valor não depende das tarefas. O cofrinho enche quando a família confirma uma habilidade.</p>
      </div>
    </div>
  )
}
