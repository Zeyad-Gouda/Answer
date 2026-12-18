// Keep transaction-related operations in this file.

import { loadTransactions, saveTransactions } from "./storage.js";

// Suggested transaction shape:
// {
//   id: 1,
//   type: "expense", // "income" or "expense"
//   description: "Groceries",
//   amount: 450,
//   category: "Food",
//   date: "2026-12-14"
// }


export async function addTransaction(transactions, transaction) {
  // TODO: Add a new transaction and return the updated array.
  transactions = await loadTransactions();
  transactions.push(transaction);
  await saveTransactions(transactions);
  return transactions;
}

export async function deleteTransaction(transactions, id) {
  // TODO: Return an array without the transaction matching id.
  let d = transactions.findIndex(transaction => transaction.id === id);
  if (d === -1) return false;

  transactions.splice(d, 1)
  await saveTransactions(transactions);
  return true
}

export function searchTransactions(transactions, searchText) {
  // TODO: Search descriptions (case-insensitively).
  const s = searchText.toLowerCase();
  return transactions.filter(t => t.description.toLowerCase().includes(s));
}

export function filterByCategory(transactions, category) {

  var array = [];
  for (let t of transactions) {
    if (t.category.toLowerCase() === category.toLowerCase()) {
      array.push(t);
    }
  }

  return array;
  // TODO: Return transactions matching the category.
}
