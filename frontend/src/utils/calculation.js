// ===============================
// FINANCIAL DATA ENGINE (LOW LEVEL)
// ===============================

// Create standardized transaction object
export function createTransaction({
  amount,
  type, // "income" | "expense"
  bank,
  category,
  contact,
  status = "completed",
  date = new Date(),
}) {
  return {
    id: Date.now(),
    amount: Number(amount),
    type,
    bank,
    category,
    contact,
    status,
    date: new Date(date),
  }
}

// Basic math helpers
export function calculateTotalIncome(transactions) {
  return transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calculateTotalExpense(transactions) {
  return transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)
}

export function calculateBalance(transactions) {
  return calculateTotalIncome(transactions) -
         calculateTotalExpense(transactions)
}