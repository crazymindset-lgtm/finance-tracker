import { useState } from "react"
import KPIcard from "../components/KPIcard"
import TransactionTable from "../components/Transactiontable"
import TransactionForm from "../components/TransactionForm"

export default function Dashboard() {

  const [transactions, setTransactions] = useState([])

  function addTransaction(tx) {
    setTransactions([tx, ...transactions])
  }

  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpense

  return (
    <div>

      <h1>Financial Overview</h1>

      {/* KPI GRID */}
      <div className="kpi-grid">

        <KPIcard title="Total Income" value={`KES ${totalIncome}`} />
        <KPIcard title="Total Expense" value={`KES ${totalExpense}`} />
        <KPIcard title="Net Balance" value={`KES ${balance}`} />
        <KPIcard title="Transactions" value={transactions.length} />

      </div>

      {/* FORM + TABLE GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "20px", marginTop: "20px" }}>

        <TransactionForm onAdd={addTransaction} />

        <TransactionTable transactions={transactions} />

      </div>

    </div>
  )
}