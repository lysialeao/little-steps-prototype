export function iso(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

export function parseISO(value) {
  const [y, m, d] = value.split("-").map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(value, amount) {
  const date = parseISO(value)
  date.setDate(date.getDate() + amount)
  return iso(date)
}

export function weekdayLabel(value) {
  return ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"][parseISO(value).getDay()]
}

export function formatLong(value) {
  const text = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(parseISO(value))
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function formatWhen(value) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value))
}

export function weekDates(today) {
  const date = parseISO(today)
  const day = date.getDay()
  const monday = new Date(date)
  monday.setDate(date.getDate() + (day === 0 ? -6 : 1 - day))
  return Array.from({ length: 7 }, (_, index) => {
    const next = new Date(monday)
    next.setDate(monday.getDate() + index)
    return iso(next)
  })
}

export function occursOn(task, day) {
  if (task.days === "hoje") return task.date === day
  if (task.days === "todos") return true
  if (task.days === "aula") {
    const weekday = parseISO(day).getDay()
    return weekday >= 1 && weekday <= 5
  }
  return false
}

export function statusOn(task, day, today) {
  if (day < today) return "done"
  if (day > today) return "todo"
  return task.status
}

export function dayProgress(date = new Date()) {
  const minutes = date.getHours() * 60 + date.getMinutes()
  const start = 6 * 60
  const end = 22 * 60
  const t = Math.min(1, Math.max(0, (minutes - start) / (end - start)))
  let period = "manha"
  if (date.getHours() >= 18) period = "noite"
  else if (date.getHours() >= 12) period = "tarde"
  return { t, period }
}

export const PERIODS = [
  { id: "manha", label: "Manhã" },
  { id: "tarde", label: "Tarde" },
  { id: "noite", label: "Noite" },
]

export function money(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function formatClock(total) {
  const safe = Math.max(0, total)
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${minutes}:${String(seconds).padStart(2, "0")}`
}
