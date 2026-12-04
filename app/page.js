"use client"

import Link from "next/link"
import { useStore } from "../lib/store"

export default function HomePage() {
  const { setChild } = useStore()
  return (
    <div className="landing">
      <div>
        <p className="eyebrow">Família</p>
        <h1>Little Steps</h1>
        <p className="lede">A rotina da casa e da escola, um passo de cada vez. A criança escolhe, pede ajuda sem perder pontos, e a família acompanha a semana.</p>
      </div>
      <div className="landing-cards">
        <Link href="/crianca" className="person maya" onClick={() => setChild("maya")}>
          <span>M</span>
          <div>
            <strong>Maya</strong>
            <small>8 anos · 3º ano</small>
          </div>
        </Link>
        <Link href="/crianca" className="person leo" onClick={() => setChild("leo")}>
          <span>L</span>
          <div>
            <strong>Leo</strong>
            <small>11 anos · 6º ano</small>
          </div>
        </Link>
        <Link href="/pais" className="person parent">
          <span>R</span>
          <div>
            <strong>Sou responsável</strong>
            <small>Semana, confirmação, mesada e agenda</small>
          </div>
        </Link>
      </div>
    </div>
  )
}
