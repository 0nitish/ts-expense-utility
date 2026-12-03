import type { Category, Expense, ExpenseSummery } from './types.ts';

// 1. `createExpense` — title, amount, category, aur optional notes le
//    Rule: Agar amount <= 0 ya title.trim() khali ho, toh Error throw karo
//    Return: naya Expense object (id: crypto.randomUUID(), date: new Date().toISOString().slice(0, 10))
export const createExpense = (title: string, amount: number, category: Category, notes?: string): Expense => {


    if (amount <= 0 || title.trim() === '') throw new Error("amount 0 ya title empty hai");
    return {
        id: crypto.randomUUID(),
        title: title, amount: amount,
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

    const byCategory = { food: 0, travel: 0, bills: 0, shopping: 0, other: 0 };
    for (const expense of expenses) {
        switch (expense.category) {
            case "food": byCategory.food += 1;
                break;
            case "travel": byCategory.travel += 1;
                break;
            case "bills": byCategory.bills += 1;

                break;

            case "shopping": byCategory.shopping += 1;
                break;
            case "other": byCategory.other += 1;
                break;
            default: {
                byCategory.food += 1;
                byCategory.travel += 1;
                byCategory.bills += 1;
                byCategory.shopping += 1;
                byCategory.other += 1;
            }
        }
    }
    const totalAmount = expenses.reduce((accu, exp) => accu + exp.amount, 0);
    return { totalAmount: totalAmount, count: expenses.length, byCategory: byCategory }
}

// 4. `formatCurrency` — amount (number) le aur "₹1,250.00" format mein string return kare
//    Hint: `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
export const formatCurrency = (amount: number): string => `₹${amount}`;