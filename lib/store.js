"use client"

import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react"
import { addDays, iso } from "./dates"
import { chime } from "./chime"
import { applyPrefs } from "./prefs"

export const STORAGE_KEY = "trilha-prototipo-v1"

let seq = 0
export function uid(prefix) {
  seq += 1
  return `${prefix}-${Date.now().toString(36)}-${seq}`
}

export function createInitialState() {
  const today = iso(new Date())
  return {
    version: 1,
    activeChildId: "maya",
    prefs: {
      fontScale: 2,
      theme: "light",
      contrast: "default",
      dyslexia: false,
      simple: false,
      reduceMotion: false,
      sound: false,
      layout: "auto",
    },
    children: [
      {
        id: "maya",
        name: "Maya",
        age: 8,
        grade: "3º ano",
        points: 86,
        mesada: { base: 20, earned: 6, cap: 15 },
        skills: [
          { id: "manha", name: "Rotina da manhã", level: 2, max: 5, xp: 40 },
          { id: "autonomia", name: "Autonomia", level: 1, max: 5, xp: 15 },
          { id: "organizacao", name: "Organização", level: 3, max: 5, xp: 62 },
        ],
      },
      {
        id: "leo",
        name: "Leo",
        age: 11,
        grade: "6º ano",
        points: 40,
        mesada: { base: 25, earned: 4, cap: 15 },
        skills: [
          { id: "manha", name: "Rotina da manhã", level: 2, max: 5, xp: 30 },
          { id: "autonomia", name: "Autonomia", level: 2, max: 5, xp: 35 },
          { id: "organizacao", name: "Organização", level: 1, max: 5, xp: 10 },
        ],
      },
    ],
    tasks: [
      task("maya-cama", "maya", "Arrumar a cama", "🛏️", "Casa", "manha", "07:00", 8, "organizacao", "responsavel", ["Esticar o lençol", "Ajeitar o travesseiro", "Dobrar o cobertor"], 10, "waiting"),
      task("maya-escovar", "maya", "Escovar os dentes", "🦷", "Cuidado", "manha", "07:10", 10, "manha", "responsavel", ["Pegar a escova", "Colocar a pasta", "Escovar com calma", "Enxaguar"], 20, "todo"),
      task("maya-uniforme", "maya", "Vestir o uniforme", "👕", "Cuidado", "manha", "07:25", 8, "manha", "responsavel", ["Calça", "Camiseta", "Tênis"], 30, "todo"),
      task("maya-cafe", "maya", "Café da manhã", "🥣", "Cuidado", "manha", "07:40", 6, "manha", "responsavel", ["Sentar à mesa", "Comer sem pressa", "Levar o prato"], 40, "todo"),
      task("maya-licao", "maya", "Lição de matemática", "📚", "Escola", "tarde", "14:00", 15, "organizacao", "responsavel", ["Abrir o caderno", "Ler o enunciado", "Fazer o primeiro exercício"], 50, "todo", "aula"),
      {
        ...task("maya-ler", "maya", "Hora de ler", "📖", "Escola", "noite", "19:30", 12, "autonomia", "responsavel", ["Escolher o que ler", "Ler um trecho", "Contar uma coisa que gostou"], 60, "todo"),
        choices: [
          { id: "historia", label: "Um livro de história" },
          { id: "hq", label: "Uma revista em quadrinhos" },
          { id: "livre", label: "Eu escolho o que ler" },
        ],
      },
      task("maya-mochila", "maya", "Guardar a mochila", "🎒", "Casa", "noite", "20:10", 8, "organizacao", "confianca", ["Tirar o lanche", "Guardar o estojo", "Pendurar a mochila"], 70, "todo"),
      task("leo-banho", "leo", "Tomar banho", "🚿", "Cuidado", "manha", "06:50", 8, "manha", "responsavel", ["Pegar a toalha", "Tomar banho", "Vestir a roupa"], 10, "todo"),
      task("leo-ingles", "leo", "Lição de inglês", "📘", "Escola", "tarde", "16:00", 15, "organizacao", "responsavel", ["Abrir o livro", "Ouvir o áudio", "Responder as perguntas"], 20, "waiting", "aula"),
      task("leo-quarto", "leo", "Deixar o quarto pronto", "🧹", "Casa", "noite", "20:30", 10, "autonomia", "confianca", ["Juntar a roupa", "Apagar a luz da mesa"], 30, "todo"),
    ],
    events: [
      { id: "maya-livro", childId: "maya", date: today, time: "13:20", title: "Levar o livro de ciências", period: "tarde" },
      { id: "maya-redacao", childId: "maya", date: addDays(today, 3), time: "08:00", title: "Entrega da redação", period: "manha" },
      { id: "maya-prova", childId: "maya", date: addDays(today, 6), time: "09:10", title: "Prova de ciências", period: "manha" },
      { id: "leo-trabalho", childId: "leo", date: addDays(today, 2), time: "10:00", title: "Apresentação de inglês", period: "manha" },
    ],
    rewards: [
      { id: "filme", title: "Escolher o filme", detail: "A família assiste junta.", cost: 40, icon: "🎬", redeemedBy: [] },
      { id: "cozinhar", title: "Cozinhar juntos", detail: "Escolher a receita e fazer junto.", cost: 70, icon: "🍳", redeemedBy: [] },
      { id: "parque", title: "Passeio no parque", detail: "Um horário só para sair.", cost: 100, icon: "🌳", redeemedBy: [] },
    ],
    history: [
      { id: "h1", childId: "maya", title: "Guardar a roupa", at: new Date(Date.now() - 86400000).toISOString(), by: "Responsável" },
    ],
    toasts: [],
  }
}

function task(id, childId, title, icon, category, period, time, points, skill, confirm, steps, sort, status, days = "todos") {
  return {
    id,
    childId,
    title,
    icon,
    category,
    period,
    time,
    points,
    skill,
    confirm,
    steps,
    sort,
    status,
    days,
    date: iso(new Date()),
    durationSec: 20,
    chosen: null,
    approvedBy: null,
  }
}

function rewardChild(child, item) {
  return {
    ...child,
    points: child.points + item.points,
    mesada: {
      ...child.mesada,
      earned: Math.min(child.mesada.cap, child.mesada.earned + 2),
    },
    skills: child.skills.map((skill) => {
      if (skill.id !== item.skill) return skill
      const xp = skill.xp + 20
      return { ...skill, xp, level: Math.min(skill.max, Math.floor(xp / 25) + 1) }
    }),
  }
}

function applyDone(state, taskId, by) {
  const current = state.tasks.find((item) => item.id === taskId)
  if (!current) return state
  const child = state.children.find((item) => item.id === current.childId)
  const entry = {
    id: uid("h"),
    childId: current.childId,
    title: current.title,
    at: new Date().toISOString(),
    by,
  }
  return {
    ...state,
    children: state.children.map((item) => (item.id === child.id ? rewardChild(item, current) : item)),
    tasks: state.tasks.map((item) => (item.id === taskId ? { ...item, status: "done", approvedBy: by } : item)),
    history: [entry, ...state.history].slice(0, 12),
  }
}

function patchTask(state, id, patch) {
  return { ...state, tasks: state.tasks.map((item) => (item.id === id ? { ...item, ...patch } : item)) }
}

export function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE": {
      const base = createInitialState()
      return { ...base, ...action.payload, prefs: { ...base.prefs, ...action.payload.prefs }, toasts: [] }
    }
    case "SET_PREFS":
      return { ...state, prefs: { ...state.prefs, ...action.prefs } }
    case "SET_CHILD":
      return { ...state, activeChildId: action.id }
    case "TOAST":
      return { ...state, toasts: [...state.toasts.slice(-2), action.toast] }
    case "DISMISS":
      return { ...state, toasts: state.toasts.filter((item) => item.id !== action.id) }
    case "OPEN":
      return patchTask(state, action.id, state.tasks.find((item) => item.id === action.id)?.status === "todo" ? { status: "doing" } : {})
    case "CHOOSE":
      return patchTask(state, action.id, { chosen: action.choice })
    case "MAKE_NEXT": {
      const current = state.tasks.find((item) => item.id === action.id)
      const peers = state.tasks.filter((item) => item.childId === current.childId && item.period === current.period && ["todo", "doing", "help"].includes(item.status))
      const min = Math.min(...peers.map((item) => item.sort))
      return patchTask(state, action.id, { sort: min - 1 })
    }
    case "ASK_HELP":
      return patchTask(state, action.id, { status: "help" })
    case "RESOLVE_HELP":
      return patchTask(state, action.id, { status: "doing" })
    case "COMPLETE": {
      const current = state.tasks.find((item) => item.id === action.id)
      if (!current || !["todo", "doing", "help"].includes(current.status)) return state
      if (current.confirm === "confianca") {
        const child = state.children.find((item) => item.id === current.childId)
        return applyDone(state, current.id, `${child.name} (confiança)`)
      }
      return patchTask(state, action.id, { status: "waiting" })
    }
    case "CONFIRM": {
      const current = state.tasks.find((item) => item.id === action.id)
      if (!current || current.status !== "waiting") return state
      return applyDone(state, action.id, "Responsável")
    }
    case "CONFIRM_ALL": {
      const ids = state.tasks.filter((item) => item.childId === action.childId && item.status === "waiting").map((item) => item.id)
      return ids.reduce((next, id) => applyDone(next, id, "Responsável"), state)
    }
    case "SAVE_TASK": {
      const exists = state.tasks.some((item) => item.id === action.task.id)
      const tasks = exists
        ? state.tasks.map((item) => (item.id === action.task.id ? { ...item, ...action.task, status: item.status } : item))
        : [...state.tasks, action.task]
      return { ...state, tasks }
    }
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((item) => item.id !== action.id) }
    case "SET_MESADA":
      return {
        ...state,
        children: state.children.map((child) =>
          child.id === action.childId ? { ...child, mesada: { ...child.mesada, base: action.base } } : child
        ),
      }
    case "ADD_REWARD":
      return { ...state, rewards: [...state.rewards, action.reward] }
    case "DELETE_REWARD":
      return { ...state, rewards: state.rewards.filter((item) => item.id !== action.id) }
    case "REDEEM": {
      const reward = state.rewards.find((item) => item.id === action.rewardId)
      const child = state.children.find((item) => item.id === action.childId)
      if (!reward || !child || child.points < reward.cost || reward.redeemedBy.includes(child.id)) return state
      return {
        ...state,
        children: state.children.map((item) => (item.id === child.id ? { ...item, points: item.points - reward.cost } : item)),
        rewards: state.rewards.map((item) =>
          item.id === reward.id ? { ...item, redeemedBy: [...item.redeemedBy, child.id] } : item
        ),
      }
    }
    case "ADD_EVENT":
      return { ...state, events: [...state.events, action.event] }
    case "DELETE_EVENT":
      return { ...state, events: state.events.filter((item) => item.id !== action.id) }
    case "RESET": {
      const next = createInitialState()
      next.prefs = state.prefs
      next.activeChildId = state.activeChildId
      return next
    }
    default:
      return state
  }
}

export function selectChild(state, id = state.activeChildId) {
  return state.children.find((child) => child.id === id) || state.children[0]
}

const StoreContext = createContext(null)

export function useStore() {
  const value = useContext(StoreContext)
  if (!value) throw new Error("useStore fora do provedor")
  return value
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, createInitialState)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const payload = JSON.parse(raw)
        if (payload.version === 1) dispatch({ type: "HYDRATE", payload })
      }
    } catch {
      /* dados locais inválidos não bloqueiam o protótipo */
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    const { toasts, ...rest } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rest))
  }, [state, ready])

  useEffect(() => {
    applyPrefs(state.prefs)
    const media = window.matchMedia("(min-width: 980px)")
    const onChange = () => applyPrefs(state.prefs)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [state.prefs])

  const api = useMemo(() => {
    const toast = (message) => {
      const item = { id: uid("toast"), message }
      dispatch({ type: "TOAST", toast: item })
      setTimeout(() => dispatch({ type: "DISMISS", id: item.id }), 3400)
    }
    const sound = () => chime(state.prefs.sound)

    return {
      state,
      ready,
      toast,
      setPrefs: (prefs) => dispatch({ type: "SET_PREFS", prefs }),
      setChild: (id) => dispatch({ type: "SET_CHILD", id }),
      openTask: (id) => dispatch({ type: "OPEN", id }),
      choose: (id, choice) => {
        dispatch({ type: "CHOOSE", id, choice })
        toast(`Você escolheu: ${choice.label}.`)
      },
      makeNext: (id) => {
        dispatch({ type: "MAKE_NEXT", id })
        toast("Esta ficou para agora.")
      },
      askHelp: (id) => {
        dispatch({ type: "ASK_HELP", id })
        toast("Avisamos quem cuida de você. Seus pontos continuam iguais.")
      },
      resolveHelp: (id) => {
        dispatch({ type: "RESOLVE_HELP", id })
        toast("Ajuda registrada. A tarefa segue sem desconto.")
      },
      completeTask: (id) => {
        const current = state.tasks.find((item) => item.id === id)
        if (!current) return
        dispatch({ type: "COMPLETE", id })
        if (current.confirm === "confianca") {
          sound()
          toast(`${current.title} concluída. +${current.points} pontos, na hora.`)
        } else {
          toast(`${current.title} foi para a confirmação da família.`)
        }
      },
      confirmTask: (id) => {
        const current = state.tasks.find((item) => item.id === id)
        if (!current) return
        const child = selectChild(state, current.childId)
        const skill = child.skills.find((item) => item.id === current.skill)
        const nextLevel = Math.min(skill.max, Math.floor((skill.xp + 20) / 25) + 1)
        dispatch({ type: "CONFIRM", id })
        sound()
        let message = `${current.title} confirmada. +${current.points} pontos.`
        if (nextLevel > skill.level) message += ` ${skill.name} foi para o nível ${nextLevel}.`
        if (child.mesada.earned < child.mesada.cap) message += " Cofrinho +R$ 2."
        toast(message)
      },
      confirmAll: (childId) => {
        const count = state.tasks.filter((item) => item.childId === childId && item.status === "waiting").length
        if (!count) return
        dispatch({ type: "CONFIRM_ALL", childId })
        sound()
        toast(`${count} ${count === 1 ? "tarefa confirmada" : "tarefas confirmadas"}.`)
      },
      saveTask: (item) => {
        dispatch({ type: "SAVE_TASK", task: item })
        toast(state.tasks.some((task) => task.id === item.id) ? "Tarefa atualizada." : "Tarefa criada.")
      },
      deleteTask: (id) => {
        dispatch({ type: "DELETE_TASK", id })
        toast("Tarefa excluída.")
      },
      setMesada: (childId, base) => {
        dispatch({ type: "SET_MESADA", childId, base })
        toast("Mesada combinada atualizada.")
      },
      addReward: (reward) => {
        dispatch({ type: "ADD_REWARD", reward })
        toast("Experiência adicionada à loja.")
      },
      deleteReward: (id) => {
        dispatch({ type: "DELETE_REWARD", id })
        toast("Experiência removida.")
      },
      redeem: (rewardId, childId) => {
        const reward = state.rewards.find((item) => item.id === rewardId)
        const child = selectChild(state, childId)
        if (!reward) return
        if (reward.redeemedBy.includes(childId)) {
          toast("Esta troca já foi combinada.")
          return
        }
        if (child.points < reward.cost) {
          toast(`Faltam ${reward.cost - child.points} pontos.`)
          return
        }
        dispatch({ type: "REDEEM", rewardId, childId })
        sound()
        toast(`Você trocou ${reward.cost} pontos por ${reward.title.toLowerCase()}.`)
      },
      addEvent: (event) => {
        dispatch({ type: "ADD_EVENT", event })
        toast("Evento da escola na agenda.")
      },
      deleteEvent: (id) => {
        dispatch({ type: "DELETE_EVENT", id })
        toast("Evento removido da agenda.")
      },
      reset: () => {
        dispatch({ type: "RESET" })
        toast("Protótipo voltou aos dados de exemplo.")
      },
    }
  }, [state, ready])

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>
}
