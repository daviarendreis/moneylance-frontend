import toYMD from "../logic/toYMD";
import type { Bill } from "../types/bill";

// Datas relativas a hoje: o mock sempre mostra uma conta atrasada, contas a vencer e contas pagas
function daysFromToday(days: number) {
    const date = new Date()
    date.setDate(date.getDate() + days)
    return toYMD(date)
}

const mockBills: Bill[] = [
    {
        id: crypto.randomUUID(),
        description: "Aluguel",
        amount: 1850.0,
        dueDate: daysFromToday(3),
        isRecurring: true,
        isPaid: false,
        createdAt: "2026-11-02T12:00:00.000Z",
    },
    {
        id: crypto.randomUUID(),
        description: "Conta de luz",
        amount: 237.45,
        dueDate: daysFromToday(-2),
        isRecurring: true,
        isPaid: false,
        createdAt: "2026-11-04T12:00:00.000Z",
    },
    {
        id: crypto.randomUUID(),
        description: "Internet",
        amount: 119.9,
        dueDate: daysFromToday(-6),
        isRecurring: true,
        isPaid: true,
        createdAt: "2026-11-01T12:00:00.000Z",
    },
    {
        id: crypto.randomUUID(),
        description: "Conserto do notebook",
        amount: 640.0,
        dueDate: daysFromToday(16),
        isRecurring: false,
        isPaid: false,
        createdAt: "2026-11-09T12:00:00.000Z",
    },
    {
        id: crypto.randomUUID(),
        description: "Assinatura de streaming",
        amount: 39.9,
        dueDate: daysFromToday(-4),
        isRecurring: true,
        isPaid: true,
        createdAt: "2026-11-03T12:00:00.000Z",
    }
]

export default function getBills (): Promise<Bill[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockBills), (500))
    })
}