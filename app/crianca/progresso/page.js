"use client"

import { Jar } from "../../../components/Jar"
import { Shell } from "../../../components/Shell"
import { selectChild, useStore } from "../../../lib/store"

export default function ProgressPage() {
  const { state } = useStore()
  const child = selectChild(state)
  return (
    <Shell area="crianca">
      <header className="page-head">
        <p className="eyebrow">Meu progresso</p>
        <h1>{child.points} pontos</h1>
        <p className="muted">Os pontos mostram prática. O nível mostra a habilidade, não só a quantidade.</p>
      </header>
      <div className="split">
        <ol className="path card" style={{ padding: "1rem" }}>
          {child.skills.map((skill) => (
            <li key={skill.id}>
              <span className="node">{skill.level}</span>
              <div>
                <strong>{skill.name}</strong>
                <p className="muted">Nível {skill.level} de {skill.max}</p>
                <div className="bar" aria-hidden="true"><span style={{ width: `${((skill.xp % 25) / 25) * 100}%` }} /></div>
              </div>
            </li>
          ))}
        </ol>
        <Jar mesada={child.mesada} />
      </div>
    </Shell>
  )
}
