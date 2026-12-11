import type { Category } from "../types/category";
import GlideSelect from "./ui/GlideSelect";
import forms from "./forms.module.css";
import type { TransactionsType } from "../types/transactionsType";

interface CategorySelectProps {
    categories: Category[]
    value: string
    onChange: (categoryId: string) => void
    transactionType: TransactionsType
}

export default function CategorySelect ({ categories, value, onChange, transactionType }: CategorySelectProps) {
    const visibleCategories = transactionType === "income" ?
     categories.filter(cat => cat.type === "income" || cat.type === "both") :
     categories.filter(cat => cat.type === "expense" || cat.type === "both")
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
        </div>
    )
}
