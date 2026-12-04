import { Atkinson_Hyperlegible, Fraunces, Nunito } from "next/font/google"
import { StoreProvider } from "../lib/store"
import { AppFrame } from "../components/AppFrame"
import "./globals.css"

const body = Nunito({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-body" })
const display = Fraunces({ subsets: ["latin"], variable: "--font-display" })
const dyslexia = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-dyslexia" })

export const metadata = {
  title: "Little Steps",
  description: "Protótipo da rotina da família, no computador e no celular.",
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
}

const boot = `
try {
  var saved = JSON.parse(localStorage.getItem('trilha-prototipo-v1') || 'null');
  var prefs = (saved && saved.prefs) || {};
  var root = document.documentElement;
  var wide = window.matchMedia('(min-width: 980px)').matches;
  var layout = prefs.layout || 'auto';
  var desktop = layout === 'desktop' || (layout === 'auto' && wide);
  root.dataset.font = String(prefs.fontScale || 2);
  root.dataset.theme = prefs.theme || 'light';
  root.dataset.contrast = prefs.contrast || 'default';
  root.dataset.face = prefs.dyslexia ? 'dyslexia' : 'default';
  root.dataset.motion = prefs.reduceMotion ? 'reduce' : 'full';
  root.dataset.simple = prefs.simple ? '1' : '0';
  root.dataset.frame = desktop ? 'desktop' : 'mobile';
  root.dataset.bezel = layout === 'mobile' && wide ? '1' : '0';
} catch (e) {}
`

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${display.variable} ${dyslexia.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <StoreProvider>
          <AppFrame>{children}</AppFrame>
        </StoreProvider>
      </body>
    </html>
  )
}
