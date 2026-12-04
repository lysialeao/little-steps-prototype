"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useStore } from "../lib/store"
import { ChildSwitch } from "./ChildSwitch"

function Mark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 23c4 0 5-12 11-12s7 12 11 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="5" cy="23" r="2.2" fill="currentColor" />
      <circle cx="16" cy="11" r="2.2" fill="currentColor" />
      <circle cx="27" cy="23" r="2.2" fill="currentColor" />
    </svg>
  )
}

export function Shell({ area, children }) {
  const pathname = usePathname()
  const { state } = useStore()
  const child = state.children.find((item) => item.id === state.activeChildId)
  const waiting = state.tasks.filter((item) => item.childId === state.activeChildId && (item.status === "waiting" || item.status === "help")).length
  const childNav = [
    { href: "/crianca", label: "Meu dia", on: pathname === "/crianca" || pathname.startsWith("/crianca/tarefa") || pathname.startsWith("/crianca/escolher") || pathname.startsWith("/crianca/ordem") },
    { href: "/crianca/progresso", label: "Progresso", on: pathname.startsWith("/crianca/progresso") },
    { href: "/crianca/loja", label: "Loja", on: pathname.startsWith("/crianca/loja") },
  ]
  const parentNav = [
    { href: "/pais", label: "Semana", on: pathname === "/pais" },
    { href: "/pais/confirmar", label: "Fila", badge: waiting, on: pathname.startsWith("/pais/confirmar") },
    { href: "/pais/tarefas", label: "Tarefas", on: pathname.startsWith("/pais/tarefas") },
    { href: "/pais/recompensas", label: "Recompensas", on: pathname.startsWith("/pais/recompensas") },
    { href: "/pais/agenda", label: "Agenda", on: pathname.startsWith("/pais/agenda") },
    { href: "/pais/ajustes", label: "Ajustes", on: pathname.startsWith("/pais/ajustes") },
  ]
  const mobileNav = area === "crianca"
    ? childNav
    : [
        parentNav[0],
        parentNav[1],
        parentNav[2],
        { href: "/pais/mais", label: "Mais", on: ["/pais/mais", "/pais/recompensas", "/pais/agenda", "/pais/ajustes"].includes(pathname) },
      ]
  const links = area === "crianca" ? childNav : parentNav

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link href="/" className="logo">
          <Mark />
          <strong>Little Steps</strong>
        </Link>
        {area === "pais" ? <ChildSwitch /> : (
          <div className="avatar" aria-hidden="true">{child.name.slice(0, 1)}</div>
        )}
        <nav className="nav" aria-label={area === "crianca" ? "Área da criança" : "Área dos pais"}>
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link" aria-current={item.on ? "page" : undefined}>
              {item.label}
              {item.badge ? <span className="badge">{item.badge}</span> : null}
            </Link>
          ))}
        </nav>
        <div className="side-foot">
          <Link href={area === "crianca" ? "/pais" : "/crianca"} className="text-link">
            {area === "crianca" ? "Área dos pais" : `Ver como ${child.name}`}
          </Link>
          <Link href="/" className="text-link">Trocar pessoa</Link>
          <p className="muted side-note">Um passo de cada vez.</p>
        </div>
      </aside>
      <div className="content">
        <header className="topbar">
          <Link href="/"><strong>Little Steps</strong></Link>
          <Link href={area === "crianca" ? "/pais" : "/crianca"} className="text-link">
            {area === "crianca" ? "Pais" : child.name}
          </Link>
        </header>
        <div className="main">{children}</div>
        <nav className="bottom-nav" aria-label="Seções">
          {mobileNav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.on ? "page" : undefined}>
              {item.label}
              {item.badge ? <span className="badge">{item.badge}</span> : null}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
