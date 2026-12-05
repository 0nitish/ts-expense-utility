import type { Category, Expense, ExpenseSummery } from './types.ts';

// 1. `createExpense` — title, amount, category, aur optional notes le
//    Rule: Agar amount <= 0 ya title.trim() khali ho, toh Error throw karo
//    Return: naya Expense object (id: crypto.randomUUID(), date: new Date().toISOString().slice(0, 10))
export const createExpense = (title: string, amount: number, category: Category, notes?: string): Expense => {


    if (amount <= 0 || title.trim() === '') throw new Error("amount 0 ya title empty hai");
    return {
        id: crypto.randomUUID(),
        title: title,
        amount: amount,
        category: category,
        date: new Date().toISOString().slice(0, 10),
        notes: notes ?? "Note is Empty"
    };
};



// 2. `filterByCategory` — expenses array aur ek category (ya "all") le
//    Return: Expense[] (agar "all" ho toh saare expenses return karo, bina mutate kiye)
export const filterByCategory = (expenses: Expense[], category: Category | "all"): Expense[] => {
    if (category === "all") return expenses;
    return expenses.filter((exp) => exp.category === category);
}

// 3. `calculateSummary` — expenses array le aur ExpenseSummary return kare
//    Hint: byCategory ko pehle { food: 0, travel: 0, bills: 0, shopping: 0, other: 0 } se initialize karo
export const calculateSummary = (expenses: Expense[]): ExpenseSummery => {

    const byCategory: Record<Category, number> = { food: 0, travel: 0, bills: 0, shopping: 0, other: 0 };
    let totalAmount = 0;
    for (const expense of expenses) {

        totalAmount += expense.amount;
        byCategory[expense.category] += expense.amount;

    }

    return { totalAmount: totalAmount, count: expenses.length, byCategory: byCategory };
}

// 4. `formatCurrency` — amount (number) le aur "₹1,250.00" format mein string return kare
//    Hint: `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
export const formatCurrency = (amount: number): string => `₹${amount}`;


// AI-generated code (AUDIT THIS!)
export const splitExpense = (totalAmount: number, peopleCount: number): number[] => {
    if (totalAmount <= 0 || !Number.isFinite(totalAmount)) {
        throw new Error("Total amount 0 se bada hona chahiye.");
    }
    if (peopleCount <= 0 || !Number.isInteger(peopleCount)) {
        throw new Error("People count kam se kam 1 (whole number) hona chahiye.");
    }

    const totalPaise = Math.round(totalAmount * 100);
    const basePaise = Math.floor(totalPaise / peopleCount);
    let remainder = totalPaise % peopleCount;

    const result: number[] = [];
    for (let i = 0; i < peopleCount; i++) {
        const sharePaise = basePaise + (remainder > 0 ? 1 : 0);
        if (remainder > 0) remainder--;
        result.push(sharePaise / 100);
    }

    return result;
};
