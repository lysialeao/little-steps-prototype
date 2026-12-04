"use client"

import Link from "next/link"
import { Shell } from "../../../components/Shell"

const LINKS = [
  { href: "/pais/recompensas", title: "Recompensas", text: "Mesada e experiências" },
  { href: "/pais/agenda", title: "Agenda", text: "Relógio do dia e escola" },
  { href: "/pais/ajustes", title: "Ajustes", text: "Fonte, contraste, calma" },
]

export default function MorePage() {
  return (
    <Shell area="pais">
      <header className="page-head">
        <p className="eyebrow">Mais</p>
        <h1>Outras áreas</h1>
      </header>
      <div className="stack">
        {LINKS.map((item) => (
          <Link className="task-row" key={item.href} href={item.href}>
            <span className="icon-tile" aria-hidden="true">{item.title.slice(0, 1)}</span>
            <div>
              <strong>{item.title}</strong>
              <p className="muted">{item.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </Shell>
  )
}
