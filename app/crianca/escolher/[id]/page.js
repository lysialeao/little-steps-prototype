"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Shell } from "../../../../components/Shell"
import { useStore } from "../../../../lib/store"

export default function ChoosePage() {
  const { id } = useParams()
  const router = useRouter()
  const { state, choose } = useStore()
  const task = state.tasks.find((item) => item.id === id)

  if (!task) {
    return <Shell area="crianca"><p>Não encontrei esta atividade.</p><Link href="/crianca">Voltar</Link></Shell>
  }

  return (
    <Shell area="crianca">
      <header className="page-head">
        <p className="eyebrow">Eu escolho</p>
        <h1>{task.title}</h1>
        <p className="muted">Uma das três opções combinadas com a família.</p>
      </header>
      <div className="choice-grid">
        {(task.choices || []).map((choice) => (
          <button
            key={choice.id}
            type="button"
            className="choice-card"
            onClick={() => {
              choose(task.id, choice)
              router.push(`/crianca/tarefa/${task.id}`)
            }}
          >
            {choice.label}
          </button>
        ))}
      </div>
    </Shell>
  )
}
