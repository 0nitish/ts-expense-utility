import { calculateSummary, filterByCategory, formatCurrency } from './expenseUtils.ts';
import { getExpenses, addExpense, deleteExpense, sortExpenses, type SortBy, type ActionResult } from './expenseStore.ts';

import type { Expense, Category } from './types.ts';
import "./style.css";

const expenseForm = document.querySelector<HTMLFormElement>("#expense-form");
const inputTitle = document.querySelector<HTMLInputElement>("#title");
const inputAmount = document.querySelector<HTMLInputElement>("#amount");
const inputNotes = document.querySelector<HTMLInputElement>("#notes");
const selectCategory = document.querySelector<HTMLSelectElement>("#category");
const selectFilterCategory = document.querySelector<HTMLSelectElement>("#filter-category");
const selectSortBy = document.querySelector<HTMLSelectElement>("#sort-by");
const formError = document.querySelector<HTMLParagraphElement>("#form-error");
const emptyState = document.querySelector<HTMLParagraphElement>("#empty-state");
const summeryGrid = document.querySelector<HTMLDivElement>("#summary-grid");
const expenseList = document.querySelector<HTMLUListElement>("#expense-list");

if (!expenseForm || !inputTitle
  || !inputAmount || !inputNotes
  || !selectCategory || !selectFilterCategory
  || !selectSortBy || !formError
  || !emptyState || !summeryGrid
  || !expenseList
) throw new Error("Missing DOM element");



let expenses: Expense[] = getExpenses();
let selectedCategory: Category | "all" = "all";
let selectedSort: SortBy = "date-desc";

const render = (): void => {


  const filtered = filterByCategory(expenses, selectedCategory);
  const visibleExpenses = sortExpenses(filtered, selectedSort);

  let { totalAmount, count } = calculateSummary(visibleExpenses);
  summeryGrid.textContent = `Total Amount: ${formatCurrency(totalAmount)}\n Total Count: ${count}`;

  expenseList.textContent = "";

  if (visibleExpenses.length === 0)
    emptyState.style.display = "block"
  else {
    emptyState.style.display = "none";
    visibleExpenses.forEach((exp) => {
      const li = document.createElement("li");
      const divExpenseInfo = document.createElement("div");
      const divExpenseAction = document.createElement("div");

      li.className = "expense-item";
      divExpenseAction.className = "expense-action";
      divExpenseInfo.className = "expense-info";


      divExpenseInfo.textContent = `Title: ${exp.title}\nNote: ${exp.notes}\nCategory: ${exp.category}\nDate: ${exp.date}`;
      divExpenseAction.textContent = `Amount: ${formatCurrency(exp.amount)}`;

      const delButton = document.createElement("button");
      delButton.type = "button";
      delButton.dataset.deleteId = exp.id;
      delButton.textContent = "Delete";
      divExpenseAction.appendChild(delButton);
      li.appendChild(divExpenseInfo);
      li.appendChild(divExpenseAction)

      expenseList.appendChild(li);




    });
  }

}




expenseForm.addEventListener("submit", (ev) => {
  ev.preventDefault();

  const title = inputTitle.value.trim();
  const amount = Number(inputAmount.value);
  const category = selectCategory.value as Category;
  const notes = inputNotes.value.trim() || undefined;

  if (!title || !Number.isFinite(amount) || amount <= 0) {
    formError.textContent = "title and amount must be valid";
    return;
  }
  const result: ActionResult<Expense[]> = addExpense(title, amount, category, notes);
  if (!result.ok) {
    formError.textContent = result.error;
  } else {
    expenses = result.data;
    formError.textContent = "";
    expenseForm.reset()
    render();


  }

});
expenseList.addEventListener("click", (ev) => {

  if (ev.target instanceof HTMLElement && ev.target.closest("button[data-delete-id]")) {
    const delButton = ev.target;

    const id: string | undefined = delButton.dataset.deleteId;
    if (id && id.length > 0) {


      expenses = deleteExpense(id);
      render();
    } else {
      console.error("failed to delete  expense invalid id");
    }




  }

});
selectFilterCategory.addEventListener("change", () => {

  selectedCategory = selectFilterCategory.value.trim() as Category | "all";
  render();
}
);
selectSortBy.addEventListener("change", () => {

  selectedSort = selectSortBy.value.trim() as SortBy;
  render();

});

render();

