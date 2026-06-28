import { useState } from "react"
import ChartCard from "../components/ChartCard"
import {
  spendingConcentration,
  financialHealthScore,
  generateAlerts
} from "../utils/analytics"

export default function Analytics() {

  const [transactions] = useState([
    { id: 1, amount: 5000, type: "income", category: "Salary", bank: "KCB" },
    { id: 2, amount: 1200, type: "expense", category: "Food", bank: "Equity" },
    { id: 3, amount: 800, type: "expense", category: "Transport", bank: "KCB" },
    { id: 4, amount: 2000, type: "income", category: "Freelance", bank: "Equity" },
    { id: 5, amount: 600, type: "expense", category: "Food", bank: "KCB" }
  ])

  const health = financialHealthScore(transactions)
  const alerts = generateAlerts(transactions)
  const spending = spendingConcentration(transactions)

  return (
    <div>

      <h1>Analytics Dashboard</h1>

      {/* HEALTH SCORE */}
      <div className="card">
        <h2>Financial Health Score</h2>
        <h1 style={{ color: "#22c55e" }}>{health} / 100</h1>
      </div>

      {/* ALERTS */}
      <div className="card" style={{ marginTop: "15px" }}>
        <h3>Alerts</h3>
        {alerts.map((a, i) => (
          <p key={i} className="muted">{a}</p>
        ))}
      </div>

      {/* CHARTS */}

      <ChartCard
        title="Spending by Category (%)"
        data={spending}
        type="pie"
        dataKey="percentage"
        xKey="category"
      />

      <ChartCard
        title="Category Spending Trend"
        data={spending}
        type="bar"
        dataKey="percentage"
        xKey="category"
      />

    </div>
  )
}