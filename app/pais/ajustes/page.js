"use client"

import { Shell } from "../../../components/Shell"
import { useStore } from "../../../lib/store"

export default function SettingsPage() {
  const { state, setPrefs, toast, reset } = useStore()
  const prefs = state.prefs

  function pick(patch, message) {
    setPrefs(patch)
    toast(message)
  }

  return (
    <Shell area="pais">
      <header className="page-head">
        <p className="eyebrow">Ajustes</p>
        <h1>Leitura e calma</h1>
        <p className="muted">Vale para a criança e para os responsáveis, e fica salvo neste navegador.</p>
      </header>
      <p className="card" style={{ padding: "1rem", marginBottom: "0.8rem" }}>A Maya lê esta frase no tamanho, na fonte e no contraste escolhidos.</p>
      <fieldset>
        <legend>Tamanho da leitura</legend>
        <div className="choice-row">
          {[1, 2, 3, 4].map((level) => (
            <button key={level} type="button" aria-pressed={prefs.fontScale === level} onClick={() => pick({ fontScale: level }, "Tamanho da leitura atualizado.")}>
              {["P", "M", "G", "XG"][level - 1]}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Cores</legend>
        <div className="choice-row">
          <button type="button" aria-pressed={prefs.theme === "light"} onClick={() => pick({ theme: "light" }, "Tema claro.")}>Claro</button>
          <button type="button" aria-pressed={prefs.theme === "dark"} onClick={() => pick({ theme: "dark" }, "Tema escuro.")}>Escuro</button>
          <button type="button" aria-pressed={prefs.contrast === "default"} onClick={() => pick({ contrast: "default" }, "Contraste padrão.")}>Contraste padrão</button>
          <button type="button" aria-pressed={prefs.contrast === "high"} onClick={() => pick({ contrast: "high" }, "Contraste alto.")}>Contraste alto</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>Fonte</legend>
        <div className="choice-row">
          <button type="button" aria-pressed={!prefs.dyslexia} onClick={() => pick({ dyslexia: false }, "Fonte padrão.")}>Padrão</button>
          <button type="button" aria-pressed={prefs.dyslexia} onClick={() => pick({ dyslexia: true }, "Fonte de leitura facilitada.")}>Leitura facilitada</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>Complexidade</legend>
        <div className="choice-row">
          <button type="button" aria-pressed={!prefs.simple} onClick={() => pick({ simple: false }, "Interface padrão.")}>Padrão</button>
          <button type="button" aria-pressed={prefs.simple} onClick={() => pick({ simple: true }, "Modo simples: uma coisa por tela.")}>Simples</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>Baixo estímulo</legend>
        <div className="choice-row">
          <button type="button" aria-pressed={!prefs.reduceMotion} onClick={() => pick({ reduceMotion: false }, "Movimento ligado.")}>Movimento</button>
          <button type="button" aria-pressed={prefs.reduceMotion} onClick={() => pick({ reduceMotion: true }, "Movimento reduzido.")}>Menos movimento</button>
          <button type="button" aria-pressed={prefs.sound} onClick={() => pick({ sound: true }, "Sons ligados.")}>Som ligado</button>
          <button type="button" aria-pressed={!prefs.sound} onClick={() => pick({ sound: false }, "Sons desligados.")}>Som desligado</button>
        </div>
      </fieldset>
      <button type="button" className="btn btn-ghost" onClick={reset}>Restaurar dados de exemplo</button>
    </Shell>
  )
}
