import { tag } from "@/pages/cart/shared"
import type { Condition } from "@/types/product"

export function UsedRecordBadge({ conditions, className = "" }: {
    conditions: readonly (Condition | null | undefined)[]
    className?: string
}) {
    if (!conditions.length || !conditions.every(condition => condition && condition !== "NEW")) return null

    return <span className={`${tag} ${className}`}>Begagnad</span>
}
