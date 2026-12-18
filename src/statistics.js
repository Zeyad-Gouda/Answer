// Put calculations and summaries in this file.

export function calculateTotalIncome(transactions) {
  // TODO: Use reduce() to sum income transactions.
  let sum = 0;
  for(let transaction of transactions){
    sum += transaction.type === 'income' ? transaction.amount : 0;
  }
  return sum;
}

export function calculateTotalExpenses(transactions) {
  // TODO: Use reduce() to sum expense transactions.
  let sum = 0;
  for(let transaction of transactions){
    sum += transaction.type === 'expense' ? transaction.amount : 0;
  }
  return sum;
}

export function calculateBalance(transactions) {
  // TODO: Income minus expenses.
  return (calculateTotalIncome(transactions) - calculateTotalExpenses(transactions));
}
