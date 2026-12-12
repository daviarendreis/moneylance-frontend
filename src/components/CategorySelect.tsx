import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Category } from "../types/category";
import type { CategoriesType } from "../types/categoriesType";
import GlideSelect from "./ui/GlideSelect";
import { PlusIcon } from "./ui/icons";
import forms from "./forms.module.css";
import styles from "./CategorySelect.module.css";
import type { TransactionsType } from "../types/transactionsType";

interface CategorySelectProps {
    categories: Category[]
    value: string
    onChange: (categoryId: string) => void
    transactionType: TransactionsType
}

const TYPE_OPTIONS: { value: CategoriesType; label: string }[] = [
    { value: "expense", label: "Saída" },
    { value: "income", label: "Entrada" },
    { value: "both", label: "As duas" },
]

export default function CategorySelect ({ categories, value, onChange, transactionType }: CategorySelectProps) {
    const visibleCategories = transactionType === "income" ?
     categories.filter(cat => cat.type === "income" || cat.type === "both") :
     categories.filter(cat => cat.type === "expense" || cat.type === "both")

    // Formulário de nova categoria (só interface por enquanto)
    const [creating, setCreating] = useState(false)
    const [newName, setNewName] = useState("")
    const [newType, setNewType] = useState<CategoriesType>(transactionType)
    const nameRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (creating) nameRef.current?.focus()
    }, [creating])

    function openCreate() {
        setNewName("")
        setNewType(transactionType)
        setCreating(true)
    }

    function cancelCreate() {
        setCreating(false)
        setNewName("")
    }

    function handleCreate() {
        if (newName.trim() === "") {
            nameRef.current?.focus()
            return
        }
        // TODO: criar a categoria de verdade com { name: newName.trim(), type: newType }
        cancelCreate()
    }

    // Este bloco fica dentro do <form> da transação: Enter não pode enviar a transação, e Esc só fecha este bloco
    function onCreateKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (event.key === "Enter" && event.target instanceof HTMLInputElement && event.target.type === "text") {
            event.preventDefault()
            handleCreate()
        } else if (event.key === "Escape") {
            event.preventDefault()
            cancelCreate()
        }
    }

    return (
        <div className={forms.field}>
            <label htmlFor="categories" className={forms.label}>Categoria</label>
            <div className={forms.glideWrap}>
                <GlideSelect
                    id="categories"
                    ariaLabel="Categoria"
                    placeholder="Selecione uma categoria"
                    options={visibleCategories.map(cat => ({ value: cat.id, label: cat.name }))}
                    value={value}
                    onChange={(categoryId) => onChange(categoryId)}
                    size="lg"
                    radius={16}
                    menuWidth={0}
                    placement="bottom"
                    surfaceColor="var(--color-surface)"
                    highlightColor="var(--color-hover-fill)"
                    textColor="var(--color-ink)"
                    accentColor="var(--color-income)"
                    className={forms.glide}
                    footer={
                        <button type="button" className={styles.addOption} onClick={openCreate}>
                            <PlusIcon size={16} />
                            Nova categoria
                        </button>
                    }
                />
                {/* O botão não participa da validação do formulário: este campo invisível mantém o "required" */}
                <input
                    className={forms.glideRequired}
                    name="categories"
                    value={value}
                    onChange={() => {}}
                    tabIndex={-1}
                    aria-hidden="true"
                    required
                />
            </div>

            {creating ? (
                <div className={styles.create} role="group" aria-labelledby="new-category-title" onKeyDown={onCreateKeyDown}>
                    <p id="new-category-title" className={styles.createTitle}>Nova categoria</p>

                    <label htmlFor="new-category-name" className={forms.srOnly}>Nome da categoria</label>
                    <input
                        ref={nameRef}
                        type="text"
                        id="new-category-name"
                        className={forms.input}
                        placeholder="Ex.: Academia"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        maxLength={40}
                        autoComplete="off"
                    />

                    <fieldset className={styles.typeField}>
                        <legend className={forms.srOnly}>Usar em</legend>
                        <div className={styles.chips}>
                            {TYPE_OPTIONS.map((option) => (
                                <label key={option.value} className={styles.chip}>
                                    <input
                                        type="radio"
                                        name="new-category-type"
                                        value={option.value}
                                        checked={newType === option.value}
                                        onChange={() => setNewType(option.value)}
                                    />
                                    {option.label}
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <div className={styles.actions}>
                        <button type="button" className={styles.cancel} onClick={cancelCreate}>Cancelar</button>
                        <button type="button" className={styles.confirm} onClick={handleCreate}>Criar</button>
                    </div>
                </div>
            ) : null}
        </div>
    )
}
