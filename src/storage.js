// Use Node.js built-in file-system and path modules here.
// Suggested data file: data/transactions.json

import { readFile, writeFile } from "node:fs/promises";

export async function loadTransactions() {
  // TODO: Read and parse the JSON file.
  // If the file does not exist yet, return an empty array.
  let transactions;
  try {    
    let f = await readFile('./data/transactions.json','utf8');
    transactions = JSON.parse(f);

    for (let transaction of transactions) {
      transaction.description = transaction.description.toLowerCase();
      transaction.category = transaction.category.toLowerCase();
    }

    return transactions;
  }
  catch (error) {
    console.log(error.message);
    transactions = new Array();
    return transactions;
  }
}


export async function saveTransactions(transactions) {
  // TODO: Create the data directory if needed, then write JSON.
  let data = JSON.stringify(transactions);
  try {
    await writeFile('./data/transactions.json', data, 'utf8');
  }
  catch (error) {
    console.log(error.message);
  }
}