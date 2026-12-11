import { useLayoutEffect, useRef, useState } from "react"
import SlideCommit from "./ui/SlideCommit"
import forms from "./forms.module.css"

interface SlideSubmitProps {
    label: string
    doneLabel: string
}

/*
 * "Arraste para adicionar" no lugar do botão de enviar.
 * Só muda a interface: ao chegar no fim, valida o formulário (mesmos "required" de antes)
 * e, se estiver tudo certo, envia o formulário como o botão fazia — o onSubmit não muda.
 */
export default function SlideSubmit({ label, doneLabel }: SlideSubmitProps) {
    const wrapRef = useRef<HTMLDivElement>(null)
    const [width, setWidth] = useState(0)

    // O componente pede a largura em pixels: acompanha a largura do formulário
    useLayoutEffect(() => {
        const el = wrapRef.current
        if (!el) return
        const observer = new ResizeObserver(() => setWidth(Math.round(el.clientWidth)))
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    const form = () => wrapRef.current?.closest("form") ?? null

    return (
        <div ref={wrapRef} className={forms.slide}>
            {width > 0 ? (
                <SlideCommit
                    label={label}
                    doneLabel={doneLabel}
                    errorLabel="Preencha os campos"
                    onConfirm={() => {
                        const f = form()
                        // Campo faltando: mostra o aviso do navegador e o slide volta tremendo
                        if (f && !f.checkValidity()) {
                            f.reportValidity()
                            throw new Error("invalid")
                        }
                    }}
                    // Mostra o ✓ por um instante e então envia (a folha fecha e aparece o toast)
                    onDone={() => window.setTimeout(() => form()?.requestSubmit(), 450)}
                    width={width}
                    height={58}
                    radius={18}
                    holdMs={0}
                    trackColor="var(--color-expense-strong)"
                    handleColor="#ffffff"
                    successColor="#2b78c9"
                    dangerColor="#e5484d"
                />
            ) : null}
            {/* Enter num campo continua enviando o formulário, como antes */}
            <button type="submit" className={forms.srOnly} tabIndex={-1} aria-hidden="true">Adicionar</button>
        </div>
    )
}
