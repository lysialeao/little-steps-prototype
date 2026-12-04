"use client"

import { useEffect, useState } from "react"
import { ChildSwitch } from "../../../components/ChildSwitch"
import { Jar } from "../../../components/Jar"
import { Shell } from "../../../components/Shell"
import { selectChild, uid, useStore } from "../../../lib/store"

export default function RewardsPage() {
  const { state, setMesada, addReward, deleteReward } = useStore()
  const child = selectChild(state)
  const [base, setBase] = useState(String(child.mesada.base))
  const [title, setTitle] = useState("")
  useEffect(() => { setBase(String(child.mesada.base)) }, [child.id, child.mesada.base])
  const [cost, setCost] = useState("30")
  const [error, setError] = useState("")

  return (
    <Shell area="pais">
      <header className="page-head">
        <p className="eyebrow">Recompensas</p>
        <h1>Mesada e experiências</h1>
      </header>
      <div className="page-switch" style={{ marginBottom: "0.8rem" }}><ChildSwitch /></div>
      <div className="split">
        <section className="stack">
          <Jar mesada={child.mesada} />
          <form
            className="card form"
            onSubmit={(event) => {
              event.preventDefault()
              const value = Number(base)
              if (Number.isNaN(value) || value < 0) return
              setMesada(child.id, value)
            }}
          >
            <label>Valor combinado da semana
              <input type="number" min="0" value={base} onChange={(event) => setBase(event.target.value)} />
            </label>
            <button className="btn btn-primary" type="submit">Salvar mesada</button>
          </form>
        </section>
        <section className="stack">
          {state.rewards.map((reward) => (
            <article className="card stack" key={reward.id}>
              <h2>{reward.icon} {reward.title}</h2>
              <p className="muted">{reward.cost} pontos · {reward.detail}</p>
              <p className="muted">{reward.redeemedBy.length ? `Já trocada por ${reward.redeemedBy.map((id) => state.children.find((person) => person.id === id)?.name).filter(Boolean).join(", ")}` : "Ainda disponível"}</p>
              <button type="button" className="btn btn-ghost" onClick={() => deleteReward(reward.id)}>Excluir</button>
            </article>
          ))}
          <form
            className="card form"
            onSubmit={(event) => {
              event.preventDefault()
              if (!title.trim()) {
                setError("Dê um nome para a experiência.")
                return
              }
              addReward({ id: uid("exp"), title: title.trim(), detail: "Combinada pela família.", cost: Number(cost) || 0, icon: "✨", redeemedBy: [] })
              setTitle("")
              setError("")
            }}
          >
            <h2>Nova experiência</h2>
            <label>Nome
              <input value={title} onChange={(event) => setTitle(event.target.value)} />
            </label>
            {error ? <p className="error" role="alert">{error}</p> : null}
            <label>Custo em pontos
              <input type="number" min="0" value={cost} onChange={(event) => setCost(event.target.value)} />
            </label>
            <button className="btn btn-primary" type="submit">Adicionar</button>
          </form>
        </section>
      </div>
    </Shell>
  )
}
