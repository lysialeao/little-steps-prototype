export function applyPrefs(prefs) {
  if (typeof document === "undefined") return
  const root = document.documentElement
  const layout = prefs.layout || "auto"
  const wide = window.matchMedia("(min-width: 980px)").matches
  const desktop = layout === "desktop" || (layout === "auto" && wide)
  root.dataset.font = String(prefs.fontScale || 2)
  root.dataset.theme = prefs.theme || "light"
  root.dataset.contrast = prefs.contrast || "default"
  root.dataset.face = prefs.dyslexia ? "dyslexia" : "default"
  root.dataset.motion = prefs.reduceMotion ? "reduce" : "full"
  root.dataset.simple = prefs.simple ? "1" : "0"
  root.dataset.frame = desktop ? "desktop" : "mobile"
  root.dataset.bezel = layout === "mobile" && wide ? "1" : "0"
}
