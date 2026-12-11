interface AppMarkProps {
    size?: number
}

// Marca do MoneyLance: uma lança (latão) atravessa e divide a moeda (marfim), sobre ameixa.
// Mesmo desenho do favicon e do ícone do app; usa o corte para tamanhos pequenos (fresta mais larga).
export default function AppMark({ size = 32 }: AppMarkProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 256 256" aria-hidden="true">
            <rect width="256" height="256" rx="57.6" fill="#2A1B3D" />
            <g transform="translate(35.84 35.84) scale(0.72) rotate(45 128 128)">
                <path fill="#F4EFE6" d="M100 55.2A78 78 0 0 0 100 200.8Z" />
                <path fill="#F4EFE6" d="M156 55.2A78 78 0 0 1 156 200.8Z" />
                <path fill="#D9A441" d="M114 214V44l14-32 14 32v170z" />
            </g>
        </svg>
    )
}
