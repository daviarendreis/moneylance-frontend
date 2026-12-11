import { DayPicker, getDefaultClassNames } from "react-day-picker"
import { ptBR } from "react-day-picker/locale"
import type { ComponentProps } from "react"
import styles from "./Calendar.module.css"

// Calendário do shadcn/ui (variante "base"), adaptado para CSS Modules e para as cores do tema.
// Mesma estrutura do original: DayPicker do react-day-picker, com as mesmas partes e estados.
// https://ui.shadcn.com/docs/components/base/calendar

type CalendarProps = ComponentProps<typeof DayPicker>

function Chevron({ orientation }: { orientation?: "left" | "right" | "up" | "down" }) {
    const d = orientation === "left" ? "M15 6l-6 6 6 6" : orientation === "right" ? "M9 6l6 6-6 6" : "M6 9l6 6 6-6"
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    )
}

export default function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
    const d = getDefaultClassNames()
    const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(" ")

    return (
        <DayPicker
            locale={ptBR}
            showOutsideDays={showOutsideDays}
            className={cx(styles.calendar, className)}
            classNames={{
                root: cx(styles.root, d.root),
                months: cx(styles.months, d.months),
                month: cx(styles.month, d.month),
                nav: cx(styles.nav, d.nav),
                button_previous: cx(styles.navButton, d.button_previous),
                button_next: cx(styles.navButton, d.button_next),
                month_caption: cx(styles.caption, d.month_caption),
                caption_label: cx(styles.captionLabel, d.caption_label),
                month_grid: cx(styles.grid, d.month_grid),
                weekdays: cx(styles.weekdays, d.weekdays),
                weekday: cx(styles.weekday, d.weekday),
                week: cx(styles.week, d.week),
                day: cx(styles.day, d.day),
                day_button: cx(styles.dayButton, d.day_button),
                today: cx(styles.today, d.today),
                selected: cx(styles.selected, d.selected),
                outside: cx(styles.outside, d.outside),
                disabled: cx(styles.disabled, d.disabled),
                hidden: cx(styles.hidden, d.hidden),
                ...classNames,
            }}
            components={{ Chevron }}
            {...props}
        />
    )
}
