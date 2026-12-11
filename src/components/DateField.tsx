import { useId, useState } from "react"
import Calendar from "./ui/Calendar"
import { CalendarIcon, ChevronDownIcon } from "./ui/icons"
import forms from "./forms.module.css"
import styles from "./DateField.module.css"

// Campo de data com o calendário do shadcn (date picker): um botão no estilo dos outros campos
// que abre o calendário logo abaixo, dentro do próprio formulário (sem popover, para não ser
// cortado pela folha no celular).
// O valor entra e sai como texto "AAAA-MM-DD", igual ao <input type="date"> que ele substitui.

interface DateFieldProps {
    id: string
    label: string
    value: string
    onChange: (value: string) => void
    required?: boolean
}

function toDate(value: string): Date | undefined {
    if (!value) return undefined
    const [y, m, d] = value.split("-").map(Number)
    return new Date(y, m - 1, d)
}

function toValue(date: Date): string {
    const pad = (n: number) => String(n).padStart(2, "0")
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export default function DateField({ id, label, value, onChange, required }: DateFieldProps) {
    const [open, setOpen] = useState(false)
    const panelId = useId()
    const selected = toDate(value)
    const text = selected
        ? selected.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })
        : "Selecione uma data"

    return (
        <div className={forms.field}>
            <label htmlFor={id} className={forms.label}>{label}</label>
            <div className={forms.glideWrap}>
                <button
                    type="button"
                    id={id}
                    className={`${forms.input} ${styles.trigger}`}
                    data-empty={!selected}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen(o => !o)}
                >
                    <CalendarIcon size={20} />
                    <span className={styles.text}>{text}</span>
                    <span className={styles.chevron} data-open={open}><ChevronDownIcon size={18} /></span>
                </button>
                {/* O botão não participa da validação do formulário: este campo invisível mantém o "required" */}
                {required && (
                    <input
                        className={forms.glideRequired}
                        name={id}
                        value={value}
                        onChange={() => {}}
                        tabIndex={-1}
                        aria-hidden="true"
                        required
                    />
                )}
            </div>
            {open && (
                <div id={panelId} className={styles.panel}>
                    <Calendar
                        mode="single"
                        selected={selected}
                        defaultMonth={selected}
                        onSelect={(date) => {
                            if (!date) return
                            onChange(toValue(date))
                            setOpen(false)
                        }}
                    />
                </div>
            )}
        </div>
    )
}
