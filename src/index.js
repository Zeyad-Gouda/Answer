import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
//import { SourceTextModule } from "node:vm";
import { loadTransactions } from "./storage.js";
import {
  addTransaction,
  deleteTransaction,
  filterByCategory,
  searchTransactions,
} from "./transactions.js";
import {
  calculateBalance,
  calculateTotalExpenses,
  calculateTotalIncome,
} from "./statistics.js";

const rl = createInterface({ input, output });

async function showMenu() {
  console.log(`
===============================
       EXPENSE TRACKER
===============================
1. Add transaction
2. View all transactions
3. View balance and statistics
4. Search transactions
5. Filter by category
6. Delete transaction
0. Exit
`);
}

async function main() {
  let isRunning = true;

  while (isRunning) {
    await showMenu();
    const choice = (await rl.question("Choose an option: ")).trim();
    let transactions;

    switch (choice) {

      case "1":
        console.log(`
          =========== Enter Transaction Details ================

          type : expense / income
          description:
          amount:
          category:
          date: YYYY-MM-DD

          ================================================
          `);

        const type = (await rl.question("Type: ")).trim();
        const description = (await rl.question("Description: ")).trim();
        const amount = Number((await rl.question("amount: ")).trim());
        const category = (await rl.question("Category: ")).trim();
        const date = (await rl.question("Date: ")).trim();
        transactions = await loadTransactions();

        let transaction = {
          id: transactions.length,
          type: type,
          description: description,
          amount: amount,
          category: category,
          date: date,
        };

        addTransaction(transactions, transaction);

        break;

      case "2":
        transactions = await loadTransactions();
        console.log(transactions);

        break;

      case "3":
        transactions = await loadTransactions();
        console.log(
          "Total Income = ",
          calculateTotalIncome(transactions),
          "\nTotal Expenses= ",
          calculateTotalExpenses(transactions),
          "\nU currently have : ",
          calculateBalance(transactions),
        );

        break;


      case "4":
        let d = (await rl.question("Describe what are you looking for: "))
          .trim()
          .toLowerCase();
        transactions = await loadTransactions();
        let x = await searchTransactions(transactions, d);
        console.log(x);
        break;

      case "5":
        const c = (await rl.question("Which category do you want: "))
          .trim()
          .toLowerCase();
        transactions = await loadTransactions();
        let arr = await filterByCategory(transactions, c);
        for (let t of arr) {
          console.log(t, "\n");
        }
        break;

      case "6":
        console.log("Which Transaction will you DELETE");
        let id = Number(
          (await rl.question("Delete Transaction with ID : ")).trim(),
        );
        transactions = await loadTransactions();
        const deleted = await deleteTransaction(transactions, id);
        console.log(
          deleted ? "Transaction deleted." : "No transaction with that ID.",
        );
        break;

      case "0":
        isRunning = false;
        console.log("Goodbye!");
        break;

      default:
        console.log("Invalid option. Please choose 0–6.");
    }
  }

  rl.close();
}

main().catch((error) => {
  console.error("Application error:", error);
  rl.close();
  process.exitCode = 1;
});
