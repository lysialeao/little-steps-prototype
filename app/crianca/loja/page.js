"use client"

import { Shell } from "../../../components/Shell"
import { money } from "../../../lib/dates"
import { selectChild, useStore } from "../../../lib/store"

export default function ShopPage() {
  const { state, redeem } = useStore()
  const child = selectChild(state)
  return (
    <Shell area="crianca">
      <header className="page-head">
        <p className="eyebrow">Loja de trocas</p>
        <h1>Experiências</h1>
        <p className="muted">Você tem {child.points} pontos. A troca é um tempo com a família, não um prêmio de prateleira.</p>
      </header>
      <div className="stack">
        {state.rewards.map((reward) => {
          const owned = reward.redeemedBy.includes(child.id)
          const short = child.points < reward.cost
          return (
            <article className="card stack" key={reward.id}>
              <div className="hero-top">
                <span className="icon-tile" aria-hidden="true">{reward.icon}</span>
                <div>
                  <h2>{reward.title}</h2>
                  <p className="muted">{reward.detail}</p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                disabled={owned || short}
                onClick={() => redeem(reward.id, child.id)}
              >
                {owned ? "Combinado com a família" : short ? `Faltam ${reward.cost - child.points} pontos` : `Trocar por ${reward.cost} pontos`}
              </button>
            </article>
          )
        })}
        <p className="muted">A mesada combinada desta semana é {money(child.mesada.base)} e não entra nesta loja.</p>
      </div>
    </Shell>
  )
}
