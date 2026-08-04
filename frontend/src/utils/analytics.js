// ==============================================
// FINANCIAL INTELLIGENCE ANALYTICS ENGINE
// ==============================================



// ==============================================
// CASHFLOW SUMMARY
// ==============================================

export function calculateSummary(transactions = []) {

  const income = transactions
    .filter(tx => tx.type === "income")
    .reduce(
      (sum, tx) => sum + Number(tx.amount || 0),
      0
    )

  const expense = transactions
    .filter(tx => tx.type === "expense")
    .reduce(
      (sum, tx) => sum + Number(tx.amount || 0),
      0
    )

  return {
    income,
    expense,
    balance: income - expense
  }

}



// ==============================================
// TOP SPENDING CATEGORY
// (Highest amount spent, not transaction count)
// ==============================================

export function mostUsedCategory(transactions = []) {

  const spending = {}

  transactions
    .filter(tx => tx.type === "expense")
    .forEach(tx => {

      const category =
        tx.category || "Uncategorized"

      spending[category] =
        (spending[category] || 0) +
        Number(tx.amount || 0)

    })

  const ranked = Object.entries(spending)
    .sort((a, b) => b[1] - a[1])

  return ranked.length
    ? ranked[0][0]
    : "None"

}



// ==============================================
// PRIMARY BANK / INSTITUTION
// Based on total money moved
// ==============================================

export function mostUsedBank(transactions = []) {

  const totals = {}

  transactions.forEach(tx => {

    if (!tx.bank) return

    totals[tx.bank] =
      (totals[tx.bank] || 0) +
      Number(tx.amount || 0)

  })

  const ranked = Object.entries(totals)
    .sort((a, b) => b[1] - a[1])

  return ranked.length
    ? ranked[0][0]
    : "None"

}



// ==============================================
// EXPENSE BREAKDOWN
// ==============================================

export function categoryBreakdown(transactions = []) {

  const breakdown = {}

  transactions
    .filter(tx => tx.type === "expense")
    .forEach(tx => {

      const category =
        tx.category || "Uncategorized"

      breakdown[category] =
        (breakdown[category] || 0) +
        Number(tx.amount || 0)

    })

  return Object.entries(breakdown).map(
    ([name, value]) => ({
      name,
      value
    })
  )

}



// ==============================================
// MONTHLY SPENDING TREND
// ==============================================

export function monthlyTrend(transactions = []) {

  const months = {}

  transactions
    .filter(tx => tx.type === "expense")
    .forEach(tx => {

      if (!tx.date) return

      const month =
        new Date(tx.date).toLocaleString(
          "default",
          { month: "short" }
        )

      months[month] =
        (months[month] || 0) +
        Number(tx.amount || 0)

    })

  return Object.entries(months).map(
    ([month, value]) => ({
      month,
      value
    })
  )

}



// ==============================================
// AVERAGE TRANSACTION
// ==============================================

export function averageTransaction(transactions = []) {

  if (!transactions.length)
    return 0

  const total = transactions.reduce(
    (sum, tx) =>
      sum + Number(tx.amount || 0),
    0
  )

  return Math.round(total / transactions.length)

}



// ==============================================
// LARGEST EXPENSE
// ==============================================

export function highestExpense(transactions = []) {

  const expenses =
    transactions.filter(
      tx => tx.type === "expense"
    )

  if (!expenses.length)
    return null

  return expenses.reduce((largest, current) =>

    Number(current.amount) >
    Number(largest.amount)

      ? current
      : largest

  )

}



// ==============================================
// FINANCIAL HEALTH SCORE
// ==============================================

export function financialHealth(transactions = []) {

  if (!transactions.length)
    return 100

  const income = transactions
    .filter(tx => tx.type === "income")
    .reduce(
      (sum, tx) =>
        sum + Number(tx.amount || 0),
      0
    )

  const expense = transactions
    .filter(tx => tx.type === "expense")
    .reduce(
      (sum, tx) =>
        sum + Number(tx.amount || 0),
      0
    )

  if (income === 0)
    return 50

  const score =
    ((income - expense) / income) * 100

  return Math.max(
    0,
    Math.min(
      100,
      Math.round(score)
    )
  )

}



// ==============================================
// BORROWED SPENDING TOTAL
// ==============================================

export function overdraftUsed(transactions = []) {

  const borrowed = transactions
    .filter(
      tx => tx.fundingType === "borrowed"
    )
    .reduce(
      (sum, tx) =>
        sum + Number(tx.amount || 0),
      0
    )

  return borrowed > 0
    ? `KES ${borrowed.toLocaleString()}`
    : "None"

}



// ==============================================
// BORROWED SPENDING BREAKDOWN
// ==============================================

export function borrowedSpendingBreakdown(
  transactions = []
) {

  const breakdown = {}

  transactions
    .filter(
      tx => tx.fundingType === "borrowed"
    )
    .forEach(tx => {

      const source =
        tx.fundingSource || "Unknown"

      breakdown[source] =
        (breakdown[source] || 0) +
        Number(tx.amount || 0)

    })

  return Object.entries(breakdown)
    .map(([source, amount]) => ({
      source,
      amount
    }))
    .sort((a, b) => b.amount - a.amount)

}



// ==============================================
// COMPATIBILITY EXPORT
// ==============================================

export function financialHealthScore(transactions = []) {
  return financialHealth(transactions)
}



// ==============================================
// SMART ALERTS
// ==============================================

export function generateAlerts(transactions = []) {

  const alerts = []

  const summary = calculateSummary(transactions)

  if (summary.expense > summary.income) {
    alerts.push("Expenses exceed income.")
  }

  if (overdraftUsed(transactions) !== "None") {
    alerts.push("Borrowed spending detected.")
  }

  const largest = highestExpense(transactions)

  if (largest && Number(largest.amount) > summary.income * 0.3) {
    alerts.push("Large single expense detected.")
  }

  return alerts
}