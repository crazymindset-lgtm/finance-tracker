// ===============================
// FINANCIAL INTELLIGENCE ENGINE
// ===============================

// Most used category
export function mostUsedCategory(transactions) {
  const map = {}

  transactions.forEach(t => {
    map[t.category] = (map[t.category] || 0) + 1
  })

  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"
}

// Most used bank
export function mostUsedBank(transactions) {
  const map = {}

  transactions.forEach(t => {
    map[t.bank] = (map[t.bank] || 0) + 1
  })

  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"
}

// Spending concentration (risk analysis)
export function spendingConcentration(transactions) {
  const expenses = transactions.filter(t => t.type === "expense")

  const map = {}
  let total = 0

  expenses.forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount
    total += t.amount
  })

  return Object.entries(map).map(([cat, value]) => ({
    category: cat,
    percentage: total ? ((value / total) * 100).toFixed(1) : 0
  }))
}

// Financial health score (CORE METRIC)
export function financialHealthScore(transactions) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const savingsRatio = income ? (income - expense) / income : 0

  const stabilityScore = transactions.length > 5 ? 20 : 10

  const score =
    Math.min(Math.max(savingsRatio * 70, 0), 70) +
    stabilityScore

  return Math.round(score)
}

// Simple alert generator
export function generateAlerts(transactions) {
  const alerts = []

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  if (expense > income) {
    alerts.push("⚠ You are spending more than you earn")
  }

  if (transactions.length > 10) {
    alerts.push("📊 Good tracking consistency")
  }

  return alerts
}