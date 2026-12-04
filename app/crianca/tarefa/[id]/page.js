"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from "react"
import { Shell } from "../../../../components/Shell"
import { TimerRing } from "../../../../components/TimerRing"
import { useStore } from "../../../../lib/store"

export default function TaskPage() {
  const { id } = useParams()
  const { state, openTask, completeTask, askHelp } = useStore()
  const task = state.tasks.find((item) => item.id === id)
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(true)
  const [finishedClock, setFinishedClock] = useState(false)

  if (!task) {
    return <Shell area="crianca"><p>Não encontrei esta atividade.</p><Link href="/crianca">Voltar</Link></Shell>
  }

  const locked = task.status === "done" || task.status === "waiting"

  function next() {
    openTask(task.id)
    if (step >= task.steps.length - 1) {
      completeTask(task.id)
      return
    }
    setStep((value) => value + 1)
  }

  return (
    <Shell area="crianca">
      <header className="page-head">
        <p className="eyebrow">{task.time} · {task.category}</p>
        <h1>{task.icon} {task.title}</h1>
        {task.chosen ? <p>Você escolheu: {task.chosen.label}.</p> : null}
        {task.confirm === "confianca" ? <p className="muted">Esta você pode concluir sem esperar a família. Os pontos entram na hora.</p> : null}
      </header>
      {locked ? (
        <section className="card stack">
          <h2>{task.status === "done" ? "Pronta." : "Com a família agora."}</h2>
          <p className="muted">
            {task.status === "done"
              ? `Registrada por ${task.approvedBy || "a família"}.`
              : "Quando confirmarem, os pontos e o cofrinho entram. Pedir ajuda não tira nada."}
          </p>
          <Link className="btn btn-primary" href="/crianca">Voltar ao meu dia</Link>
        </section>
      ) : (
        <div className="task-layout">
          <TimerRing
            total={task.durationSec}
            running={running && !finishedClock}
            onDone={() => setFinishedClock(true)}
            caption={finishedClock ? "O tempo desta atividade acabou. Você pode terminar no seu ritmo." : "Relógio de demonstração, 20 segundos."}
          />
          <div className="stack">
            <p className="eyebrow">Etapa {Math.min(step + 1, task.steps.length)} de {task.steps.length}</p>
            <ol className="steps">
              {task.steps.map((item, index) => (
                <li key={item} className={index === step ? "is-current" : index < step ? "is-done" : ""}>
                  <strong>{item}</strong>
                </li>
              ))}
            </ol>
            <div className="row">
              <button type="button" className="btn btn-ghost" onClick={() => setRunning((value) => !value)}>
                {running && !finishedClock ? "Pausar" : "Continuar"}
              </button>
              <Link className="btn btn-ghost" href={`/crianca/foco/${task.id}`}>Modo foco</Link>
            </div>
            <button type="button" className="btn btn-primary btn-block" onClick={next}>
              {step >= task.steps.length - 1 ? "Terminei" : "Próxima etapa"}
            </button>
            <button type="button" className="btn btn-clay btn-block" onClick={() => askHelp(task.id)}>
              Preciso de ajuda
            </button>
            <p className="muted">Pedir ajuda não tira pontos.</p>
          </div>
        </div>
      )}
    </Shell>
  )
}
