import type { ReactNode } from "react"
import styles from "./SectionCard.module.css"

interface SectionCardProps {
    title?: string
    subtitle?: string
    /** Apresentação: "card" (superfície branca, padrão) ou "plain" (direto sobre o fundo) */
    variant?: "card" | "plain"
    /** Classe extra (ex.: posição no grid do dashboard) */
    className?: string
    children: ReactNode
}

export default function SectionCard({ title, subtitle, variant = "card", className, children }: SectionCardProps) {
    return (
        <section className={`${styles.section} ${variant === "plain" ? styles.plain : styles.card} ${className ?? ""}`}>
            {title ? (
                <div className={styles.header}>
                    <h2 className={styles.title}>{title}</h2>
                    {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
                </div>
            ) : null}
            {children}
        </section>
    )
}
