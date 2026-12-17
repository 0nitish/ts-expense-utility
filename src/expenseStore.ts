import type { Category, Expense } from "./types";
import { createExpense } from "./expenseUtils";
import { loadFromStorage, saveToStorage } from "./storage";

const STORAGE_KEY = "ts_expenses_v1";

// Discriminated Union for safe action results
export type ActionResult<T> =
    | { ok: true; data: T }
    | { ok: false; error: string };

export type SortBy = "date-desc" | "amount-desc" | "amount-asc";

// Type guard: check karo ki parsed unknown data ek valid Expense[] array hai ya nahi
export const isExpenseArray = (data: unknown): data is Expense[] => {
    return Array.isArray(data) && data.every((obj) =>
        obj != null &&
        typeof obj === "object" &&
        typeof obj.id === "string" &&
        typeof obj.title === "string" &&
        typeof obj.amount === "number" &&
        typeof obj.category === "string" &&
        typeof obj.date === "string"
    );
};

// 1. `getExpenses(): Expense[]` — loadFromStorage use karke expenses load karo (fallback: [])
export const getExpenses = (): Expense[] => {
    return loadFromStorage<Expense[]>(STORAGE_KEY, [], isExpenseArray);
};

// 2. `addExpense(title, amount, category, notes?): ActionResult<Expense[]>`
//    - try/catch mein `createExpense(...)` call karo
//    - Purane expenses load karo, naya expense prepend karo (`[newExpense, ...existing]`)
//    - `saveToStorage` se save karo aur `{ ok: true, data: updated }` return karo
//    - Catch block (`err: unknown`) mein `{ ok: false, error: message }` return karo
export const addExpense = (
    title: string,
    amount: number,
    category: Category,
    notes?: string
): ActionResult<Expense[]> => {

    try {
        const expense = createExpense(title, amount, category, notes);
        const puranaExpense = getExpenses();
        const newExpense: Expense[] = [expense, ...puranaExpense];
        if (saveToStorage(STORAGE_KEY, newExpense)) {
            return { ok: true, data: newExpense };
        }
        throw new Error("failed to save to loal storagw");

    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return { ok: false, error: message };

    }



};

// 3. `deleteExpense(id: string): Expense[]`
//    - `.filter()` se us `id` ko hatao, `saveToStorage` karo, aur naya array return karo
export const deleteExpense = (id: string): Expense[] => {
    const filteredExpense = getExpenses().filter((exp) => exp.id != id);
    if (filteredExpense.length > 0) {
        saveToStorage(STORAGE_KEY, filteredExpense);

    }
    return getExpenses();

};

// 4. `sortExpenses(expenses: Expense[], sortBy: SortBy): Expense[]`
//    - IMPORTANT: Original `expenses` array mutate NAHI hona chahiye! (Pehle `[...expenses]` copy banao)
//    - `"date-desc"`: newest date pehle (`b.date.localeCompare(a.date)`)
//    - `"amount-desc"`: bada amount pehle
//    - `"amount-asc"`: chhota amount pehle
export const sortExpenses = (expenses: Expense[], sortBy: SortBy): Expense[] => {
    const cpyexpense = [...expenses];
    switch (sortBy) {
        case "date-desc": return cpyexpense.sort((a, b) => b.date.localeCompare(a.date));
        case "amount-desc": return cpyexpense.sort((a, b) => b.amount - a.amount);
        case "amount-asc": return cpyexpense.sort((a, b) => a.amount - b.amount);


    }

};
