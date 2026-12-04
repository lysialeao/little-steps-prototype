"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from "react"
import { TimerRing } from "../../../../components/TimerRing"
import { useStore } from "../../../../lib/store"

export default function FocusPage() {
  const { id } = useParams()
  const { state, askHelp } = useStore()
  const task = state.tasks.find((item) => item.id === id)
  const [running, setRunning] = useState(true)
  const [done, setDone] = useState(false)

  if (!task) return <div className="focus-screen"><p>Não encontrei esta atividade.</p><Link href="/crianca">Voltar</Link></div>

  return (
    <div className="focus-screen">
      <p className="eyebrow">Modo foco</p>
      <h1>{task.title}</h1>
      <TimerRing
        total={task.durationSec}
        running={running && !done}
        onDone={() => setDone(true)}
        caption={done ? "Tempo encerrado. Sem pressa para fechar." : "Sem outras notificações nesta tela."}
      />
      <div className="row" style={{ width: "min(100%, 24rem)" }}>
        <button type="button" className="btn btn-ghost" onClick={() => setRunning((value) => !value)}>
          {running && !done ? "Pausar" : "Continuar"}
        </button>
        <button type="button" className="btn btn-clay" onClick={() => askHelp(task.id)}>Preciso de ajuda</button>
      </div>
      <Link className="btn btn-primary" href={`/crianca/tarefa/${task.id}`}>Sair do modo foco</Link>
    </div>
  )
}
