import { useEffect, useLayoutEffect, useRef, useState } from "react"
import SlideCommit from "./ui/SlideCommit"
import forms from "./forms.module.css"

interface SlideSubmitProps {
    label: string
}

/*
 * "Arraste para adicionar" no lugar do botão de enviar.
 * Só muda a interface: fica desabilitado até todos os campos obrigatórios estarem preenchidos
 * e, ao chegar no fim, envia o formulário como o botão fazia — o onSubmit não muda.
 * A confirmação fica só com o toast: o slide não mostra efeito de "adicionado".
 */
export default function SlideSubmit({ label }: SlideSubmitProps) {
    const wrapRef = useRef<HTMLDivElement>(null)
    const [width, setWidth] = useState(0)
    const [valid, setValid] = useState(false)

    const form = () => wrapRef.current?.closest("form") ?? null

    // O componente pede a largura em pixels: acompanha a largura do formulário
    useLayoutEffect(() => {
        const el = wrapRef.current
        if (!el) return
        const observer = new ResizeObserver(() => setWidth(Math.round(el.clientWidth)))
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    // Validade do formulário: confere a cada digitação e a cada renderização
    // (a categoria muda por estado do React, sem evento de input)
    // Sem lista de dependências de propósito; só atualiza quando muda, então não entra em loop
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        const next = form()?.checkValidity() ?? false
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (next !== valid) setValid(next)
    })
    useEffect(() => {
        const f = form()
        if (!f) return
        const check = () => setValid(f.checkValidity())
        f.addEventListener("input", check)
        f.addEventListener("change", check)
        return () => {
            f.removeEventListener("input", check)
            f.removeEventListener("change", check)
        }
    }, [])

    return (
        <div ref={wrapRef} className={forms.slide}>
            {width > 0 ? (
                <SlideCommit
                    label={label}
                    doneLabel=""
                    errorLabel="Preencha os campos"
                    disabled={!valid}
                    onConfirm={() => { form()?.requestSubmit() }}
                    width={width}
                    height={58}
                    radius={18}
                    weight={0.85}
                    holdMs={0}
                    landingDip={0}
                    trackColor="var(--color-expense-strong)"
                    handleColor="#ffffff"
                    successColor="#ffffff"
                    dangerColor="#e5484d"
                />
            ) : null}
            {/* Enter num campo continua enviando o formulário, como antes */}
            <button type="submit" className={forms.srOnly} tabIndex={-1} aria-hidden="true">Adicionar</button>
        </div>
    )
}
