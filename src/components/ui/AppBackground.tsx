import { useEffect, useState } from "react"
import Dither from "./Dither/Dither"

// Fundo do app: ondas em dither (React Bits), em tons da marca e bem discretas.
// As cores acompanham o tema (claro/escuro, inclusive a escolha manual no app).

type Theme = "light" | "dark"

// Paleta fechada: só tons da marca, do fundo para o latão (sem pontos coloridos)
const PALETTE: Record<Theme, string[]> = {
    light: ["#ece6da", "#e3d8c3", "#d6c49f"], // marfim → latão apagado
    dark: ["#151315", "#221d19", "#3a2e1f"],  // grafite → latão escuro
}

function readTheme(): Theme {
    const chosen = document.documentElement.dataset.theme
    if (chosen === "light" || chosen === "dark") return chosen
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export default function AppBackground() {
    const [theme, setTheme] = useState<Theme>(readTheme)

    useEffect(() => {
        const update = () => setTheme(readTheme())
        const media = window.matchMedia("(prefers-color-scheme: dark)")
        media.addEventListener("change", update)
        const observer = new MutationObserver(update)
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
        return () => {
            media.removeEventListener("change", update)
            observer.disconnect()
        }
    }, [])

    const palette = PALETTE[theme]

    // Só no topo da tela, sumindo para baixo: não fica atrás das listas
    const fade = "linear-gradient(180deg, #000 0%, #000 35%, transparent 100%)"

    return (
        <div
            aria-hidden="true"
            style={{
                position: "absolute", inset: "0 0 auto", height: 480, zIndex: -2, pointerEvents: "none",
                maskImage: fade, WebkitMaskImage: fade,
            }}
        >
            <Dither
                palette={palette}
                backgroundColor={palette[0]}
                waveColor={palette[2]}
                colorNum={3}
                pixelSize={4}
                waveSpeed={0.02}
                waveFrequency={2.5}
                waveAmplitude={0.25}
                enableMouseInteraction={false}
                clickRipple={false}
            />
        </div>
    )
}
