export type Category = "food" | "travel" | "bills" | "shopping" | "other";
export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: Category;
    date: string;
    notes?: string;
};
export interface ExpenseSummery {
    totalAmount: number;
    count: number;
    byCategory: Record<Category, number>;
};