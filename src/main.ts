import { calculateSummary, createExpense, filterByCategory, formatCurrency } from './expenseUtils.ts';
import type { Expense } from './types.ts';

const expenses: Expense[] = [
  {
    id: "exp-101",
    title: "Zomato Dinner Order",
    amount: 450,
    category: "food",
    date: "2026-12-03",
    notes: "Paneer tikka and butter naan",
  },
  {
    id: "exp-102",
    title: "Uber Cab to Railway Station",
    amount: 320,
    category: "travel",
    date: "2026-12-02",
  },
  {
    id: "exp-103",
    title: "Electricity Bill",
    amount: 1850,
    category: "bills",
    date: "2026-12-01",
    notes: "November month bill",
  },
  {
    id: "exp-104",
    title: "Winter Jacket",
    amount: 2499,
    category: "shopping",
    date: "2026-11-29",
    notes: "Ordered from Myntra",
  },
  {
    id: "exp-105",
    title: "Morning Chai & Snacks",
    amount: 80,
    category: "food",
    date: "2026-11-28",
  },
  {
    id: "exp-106",
    title: "Mobile Recharge",
    amount: 299,
    category: "bills",
    date: "2026-11-25",
    notes: "Jio 28 days plan",
  },
  {
    id: "exp-107",
    title: "Gift for Friend",
    amount: 750,
    category: "other",
    date: "2026-11-22",
    notes: "Birthday gift",
  },
  {
    id: "exp-108",
    title: "Train Ticket Booking",
    amount: 1120,
    category: "travel",
    date: "2026-11-20",
    notes: "IRCTC 3AC ticket",
  },
];

console.log("summery-> ", calculateSummary(expenses));
console.log(`filterByCategory -> ${filterByCategory(expenses, "bills")} \n`);
console.log(`formatCurrency -> ${formatCurrency(599)} \n`);

const expense = createExpense("Ant Esports Mouse", 549, "shopping");
console.log(`->createExpense -> ${expense}`);